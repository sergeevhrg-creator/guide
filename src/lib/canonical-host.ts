/** The site's one public address. Other hosts that reach this worker redirect here permanently. */
export const CANONICAL_HOST = "privateguidemadeira.com";
const REDIRECT_HOSTS = new Set(["guide.orthodoxmadeira.com", "www.privateguidemadeira.com"]);

/** 301 to the canonical host, keeping path and query; null when the host needs no redirect. */
export function canonicalRedirect(url: URL): Response | null {
  if (!REDIRECT_HOSTS.has(url.hostname)) return null;
  const target = `https://${CANONICAL_HOST}${url.pathname}${url.search}`;
  return new Response(null, { status: 301, headers: { location: target } });
}
