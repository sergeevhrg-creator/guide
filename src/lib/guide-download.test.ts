import { test } from "node:test";
import assert from "node:assert/strict";
import { guideCopy, hasGuide, validEmail, validWhatsApp } from "./guide-download.ts";

test("every site language has a guide and form copy", () => {
  for (const lang of ["en", "de", "fr", "ru", "uk", "be"] as const) {
    assert.ok(hasGuide(lang));
    assert.ok(guideCopy(lang)?.button);
  }
});

test("email and WhatsApp validation", () => {
  assert.ok(validEmail("anna@example.com"));
  assert.ok(!validEmail("anna@example"));
  assert.ok(validWhatsApp("+351 912 345 678"));
  assert.ok(validWhatsApp("+7 (702) 260-22-55"));
  assert.ok(!validWhatsApp("12345"));
});
