import assert from "node:assert/strict";
import test from "node:test";

import { CONSENT_STORAGE_KEY, readConsent, saveConsent, cookiesToClear } from "./consent.ts";

function withWindow(run: () => void) {
  const values = new Map<string, string>();
  const originalWindow = globalThis.window;
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: {
      localStorage: {
        getItem: (key: string) => values.get(key) ?? null,
        setItem: (key: string, value: string) => values.set(key, value),
      },
      dispatchEvent: () => true,
    },
  });
  try {
    run();
  } finally {
    Object.defineProperty(globalThis, "window", { configurable: true, value: originalWindow });
  }
}

test("consent defaults to necessary only", () => {
  withWindow(() => {
    assert.equal(readConsent(), null);
    const saved = saveConsent();
    assert.deepEqual(
      { analytics: saved.analytics, marketing: saved.marketing, decision: saved.decision },
      { analytics: false, marketing: false, decision: "necessary" },
    );
    assert.equal(CONSENT_STORAGE_KEY, "madeira-mosaic-consent-v4");
    assert.deepEqual(readConsent(), saved);
  });
});

test("consent records analytics and marketing choices separately", () => {
  withWindow(() => {
    assert.equal(saveConsent({ analytics: true, marketing: true }).decision, "all");
    assert.equal(saveConsent({ analytics: true, marketing: false }).decision, "custom");
    assert.deepEqual(
      { analytics: readConsent()?.analytics, marketing: readConsent()?.marketing },
      { analytics: true, marketing: false },
    );
  });
});

const all = [
  "_ga",
  "_ga_ABC123",
  "_gid",
  "_gcl_au",
  "_ym_uid",
  "lang",
  "madeira-mosaic-consent-v4",
];

test("withdrawing everything clears Google and Metrica cookies, keeps own ones", () => {
  assert.deepEqual(cookiesToClear(all, { analytics: false, marketing: false }), [
    "_ga",
    "_ga_ABC123",
    "_gid",
    "_gcl_au",
    "_ym_uid",
  ]);
});

test("keeping analytics only clears advertising cookies", () => {
  assert.deepEqual(cookiesToClear(all, { analytics: true, marketing: false }), ["_gcl_au"]);
});

test("full consent clears nothing", () => {
  assert.deepEqual(cookiesToClear(all, { analytics: true, marketing: true }), []);
});

test("a v3 visitor who declined analytics is not asked again; one who allowed it is", () => {
  withWindow(() => {
    window.localStorage.setItem(
      "madeira-mosaic-consent-v3",
      JSON.stringify({ necessary: true, analytics: false, marketing: true, version: 3 }),
    );
    const migrated = readConsent();
    assert.equal(migrated?.analytics, false);
    assert.equal(migrated?.marketing, true);
    assert.equal(migrated?.version, 4);
  });
  withWindow(() => {
    window.localStorage.setItem(
      "madeira-mosaic-consent-v3",
      JSON.stringify({ necessary: true, analytics: true, marketing: true, version: 3 }),
    );
    assert.equal(readConsent(), null);
  });
});
