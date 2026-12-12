/**
 * Server side of the guide download.
 *
 * The PDFs are not public: /public/guides holds only AES-GCM encrypted copies
 * (12-byte IV + ciphertext). After the form is sent, the browser asks
 * POST /api/guide-link for a link that is signed with HMAC and valid for 24 hours.
 * GET /api/guide/<lang>?e=<expiry>&s=<signature> checks the signature, decrypts
 * the file and returns the PDF.
 *
 * Both keys are derived from one Cloudflare secret, GUIDE_SECRET (set for Production and Previews).
 * To re-encrypt a new PDF: GUIDE_SECRET=... node scripts/encrypt-guide.mjs <pdf> <lang>
 */

export const GUIDE_LANGS = ["en", "de", "fr", "ru", "uk", "be"] as const;
export type GuideLang = (typeof GUIDE_LANGS)[number];

export const LINK_TTL_SECONDS = 24 * 60 * 60;

export function encryptedPath(lang: GuideLang): string {
  return `/guides/madeira-guide-${lang}.bin`;
}

export function downloadName(lang: GuideLang): string {
  return `madeira-guide-madeira-mosaic-${lang}.pdf`;
}

function isGuideLang(value: unknown): value is GuideLang {
  return typeof value === "string" && (GUIDE_LANGS as readonly string[]).includes(value);
}

const encoder = new TextEncoder();

function toBase64Url(bytes: ArrayBuffer): string {
  let binary = "";
  for (const b of new Uint8Array(bytes)) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function macKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(`mac:${secret}`),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
}

export async function encryptionKey(secret: string): Promise<CryptoKey> {
  const raw = await crypto.subtle.digest("SHA-256", encoder.encode(`enc:${secret}`));
  return crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["encrypt", "decrypt"]);
}

export async function signLink(secret: string, lang: GuideLang, expiry: number): Promise<string> {
  const sig = await crypto.subtle.sign(
    "HMAC",
    await macKey(secret),
    encoder.encode(`${lang}.${expiry}`),
  );
  return toBase64Url(sig);
}

function sameString(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function verifyLink(
  secret: string,
  lang: GuideLang,
  expiry: number,
  signature: string,
  nowSeconds: number,
): Promise<"ok" | "expired" | "invalid"> {
  if (!Number.isFinite(expiry) || !signature) return "invalid";
  const expected = await signLink(secret, lang, expiry);
  if (!sameString(expected, signature)) return "invalid";
  return expiry < nowSeconds ? "expired" : "ok";
}

export async function decryptGuide(secret: string, data: ArrayBuffer): Promise<ArrayBuffer> {
  const bytes = new Uint8Array(data);
  return crypto.subtle.decrypt(
    { name: "AES-GCM", iv: bytes.slice(0, 12) },
    await encryptionKey(secret),
    bytes.slice(12),
  );
}

function validEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

function validWhatsApp(value: string): boolean {
  return /^\+?\d{8,15}$/.test(value.replace(/[\s\-().]/g, ""));
}

type Env = {
  GUIDE_SECRET?: string;
  ASSETS?: { fetch: (request: Request) => Promise<Response> };
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

const expiredPage = (lang: GuideLang) =>
  new Response(
    `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>Madeira Mosaic</title>` +
      `<p style="font:18px system-ui;max-width:32rem;margin:4rem auto;line-height:1.5">` +
      `The download link has expired. / Ссылка устарела.<br>` +
      `<a href="/?lang=${lang}#guide-download">Get a new link / Получить новую ссылку</a></p>`,
    {
      status: 410,
      headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex" },
    },
  );

/**
 * Handles /api/guide-link and /api/guide/<lang>. Returns null for every other path,
 * so the normal site handler can take the request.
 */
export async function handleGuideRequest(
  request: Request,
  env: Env | undefined,
  now: () => number = () => Date.now(),
): Promise<Response | null> {
  const url = new URL(request.url);
  if (url.pathname !== "/api/guide-link" && !url.pathname.startsWith("/api/guide/")) return null;

  const secret = env?.GUIDE_SECRET;
  if (!secret) {
    console.error("GUIDE_SECRET is not set");
    return json({ error: "unavailable", reason: env ? "no-secret" : "no-env" }, 503);
  }

  if (url.pathname === "/api/guide-link") {
    if (request.method !== "POST") return json({ error: "method" }, 405);
    let body: Record<string, unknown>;
    try {
      body = (await request.json()) as Record<string, unknown>;
    } catch {
      return json({ error: "invalid" }, 400);
    }
    const { lang, name, email, whatsapp } = body;
    if (
      !isGuideLang(lang) ||
      typeof name !== "string" ||
      !name.trim() ||
      typeof email !== "string" ||
      !validEmail(email) ||
      typeof whatsapp !== "string" ||
      !validWhatsApp(whatsapp)
    ) {
      return json({ error: "invalid" }, 400);
    }
    const expiry = Math.floor(now() / 1000) + LINK_TTL_SECONDS;
    const sig = await signLink(secret, lang, expiry);
    return json({ url: `/api/guide/${lang}?e=${expiry}&s=${sig}` });
  }

  const lang = url.pathname.slice("/api/guide/".length);
  if (!isGuideLang(lang)) return new Response("Not found", { status: 404 });
  const check = await verifyLink(
    secret,
    lang,
    Number(url.searchParams.get("e")),
    url.searchParams.get("s") ?? "",
    Math.floor(now() / 1000),
  );
  if (check !== "ok") return expiredPage(lang);

  if (!env?.ASSETS) return json({ error: "unavailable" }, 503);
  const file = await env.ASSETS.fetch(new Request(new URL(encryptedPath(lang), url)));
  if (!file.ok) return new Response("Not found", { status: 404 });
  let pdf: ArrayBuffer;
  try {
    pdf = await decryptGuide(secret, await file.arrayBuffer());
  } catch (error) {
    console.error("guide decrypt failed", error);
    return json({ error: "unavailable" }, 503);
  }
  return new Response(pdf, {
    headers: {
      "content-type": "application/pdf",
      "content-disposition": `attachment; filename="${downloadName(lang)}"`,
      "cache-control": "private, no-store",
      "x-robots-tag": "noindex, nofollow",
    },
  });
}
