// Encrypts a guide PDF for /public/guides. The key comes from GUIDE_SECRET,
// the same Cloudflare secret the site uses to decrypt it.
// Usage: GUIDE_SECRET=... node scripts/encrypt-guide.mjs path/to/guide.pdf ru
import { readFile, writeFile } from "node:fs/promises";

const [, , input, lang] = process.argv;
const secret = process.env.GUIDE_SECRET;
if (!input || !lang || !secret) {
  console.error("Usage: GUIDE_SECRET=... node scripts/encrypt-guide.mjs <pdf> <lang>");
  process.exit(1);
}

const raw = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`enc:${secret}`));
const key = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["encrypt"]);
const iv = crypto.getRandomValues(new Uint8Array(12));
const data = await readFile(input);
const cipher = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, data));
const out = new Uint8Array(12 + cipher.length);
out.set(iv);
out.set(cipher, 12);
const target = `public/guides/madeira-guide-${lang}.bin`;
await writeFile(target, out);
console.log(`${target} ${out.length} bytes`);
