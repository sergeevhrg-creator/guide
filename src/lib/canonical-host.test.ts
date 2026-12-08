import { test } from "node:test";
import assert from "node:assert/strict";
import { canonicalRedirect } from "./canonical-host.ts";

test("old address redirects permanently to the new domain, keeping path and query", () => {
  const r = canonicalRedirect(
    new URL("https://guide.orthodoxmadeira.com/tours/fanal-northwest?lang=ru"),
  );
  assert.equal(r?.status, 301);
  assert.equal(
    r?.headers.get("location"),
    "https://privateguidemadeira.com/tours/fanal-northwest?lang=ru",
  );
});

test("www redirects to the bare domain", () => {
  const r = canonicalRedirect(new URL("https://www.privateguidemadeira.com/"));
  assert.equal(r?.headers.get("location"), "https://privateguidemadeira.com/");
});

test("the canonical host and previews are served normally", () => {
  assert.equal(canonicalRedirect(new URL("https://privateguidemadeira.com/tours")), null);
  assert.equal(
    canonicalRedirect(new URL("https://new-domain-icy-term-0486.sergeev-hrg.workers.dev/")),
    null,
  );
});
