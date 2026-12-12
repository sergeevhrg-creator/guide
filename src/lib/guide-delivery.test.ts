import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { encryptionKey, handleGuideRequest, signLink, verifyLink } from "./guide-delivery.ts";

const SECRET = "test-secret";
const PDF = new TextEncoder().encode("%PDF-1.7 test guide");

async function encrypted(): Promise<ArrayBuffer> {
  const iv = new Uint8Array(12).fill(7);
  const cipher = new Uint8Array(
    await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await encryptionKey(SECRET), PDF),
  );
  const out = new Uint8Array(12 + cipher.length);
  out.set(iv);
  out.set(cipher, 12);
  return out.buffer;
}

const env = {
  GUIDE_SECRET: SECRET,
  ASSETS: {
    fetch: async (req: Request) =>
      new URL(req.url).pathname === "/guides/madeira-guide-ru.bin"
        ? new Response(await encrypted())
        : new Response("missing", { status: 404 }),
  },
};

const post = (body: unknown) =>
  new Request("https://site.test/api/guide-link", {
    method: "POST",
    body: JSON.stringify(body),
  });
const contact = { name: "Anna", email: "anna@example.com", whatsapp: "+351 912 345 678" };

test("other paths are left to the site", async () => {
  assert.equal(await handleGuideRequest(new Request("https://site.test/tours"), env), null);
});

test("a filled form gets a signed link that downloads the PDF", async () => {
  const res = await handleGuideRequest(post({ lang: "ru", ...contact }), env, () => 1_000_000);
  assert.equal(res?.status, 200);
  const { url } = (await res!.json()) as { url: string };
  assert.match(url, /^\/api\/guide\/ru\?e=\d+&s=/);

  const file = await handleGuideRequest(
    new Request(`https://site.test${url}`),
    env,
    () => 1_000_000,
  );
  assert.equal(file?.status, 200);
  assert.equal(file?.headers.get("content-type"), "application/pdf");
  assert.deepEqual(new Uint8Array(await file!.arrayBuffer()), PDF);
});

test("incomplete form data gets no link", async () => {
  const res = await handleGuideRequest(post({ lang: "ru", ...contact, email: "nope" }), env);
  assert.equal(res?.status, 400);
});

test("a forged or expired link does not download", async () => {
  const forged = await handleGuideRequest(
    new Request("https://site.test/api/guide/ru?e=9999999999&s=abc"),
    env,
  );
  assert.equal(forged?.status, 410);

  const expiry = 1000;
  const sig = await signLink(SECRET, "ru", expiry);
  assert.equal(await verifyLink(SECRET, "ru", expiry, sig, 2000), "expired");
  assert.equal(await verifyLink(SECRET, "en", expiry, sig, 500), "invalid");
});

test("without the secret nothing is served", async () => {
  const res = await handleGuideRequest(post({ lang: "ru", ...contact }), { ASSETS: env.ASSETS });
  assert.equal(res?.status, 503);
});

test("committed guide files are encrypted, not plain PDFs", async () => {
  for (const lang of ["en", "de", "fr", "ru", "uk", "be"]) {
    const head = new TextDecoder().decode(
      (await readFile(`public/guides/madeira-guide-${lang}.bin`)).subarray(0, 5),
    );
    assert.notEqual(head, "%PDF-");
  }
});
