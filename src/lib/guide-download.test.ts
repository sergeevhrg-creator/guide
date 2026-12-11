import { test } from "node:test";
import assert from "node:assert/strict";
import { guideCopy, guidePdfFor, validEmail, validWhatsApp } from "./guide-download.ts";

test("guide offer only for languages with a PDF", () => {
  assert.equal(guidePdfFor("ru"), "/guides/madeira-guide-madeira-mosaic-ru.pdf");
  assert.equal(guidePdfFor("en"), null);
  assert.ok(guideCopy("uk"));
  assert.equal(guideCopy("de"), null);
});

test("email and WhatsApp validation", () => {
  assert.ok(validEmail("anna@example.com"));
  assert.ok(!validEmail("anna@example"));
  assert.ok(validWhatsApp("+351 912 345 678"));
  assert.ok(validWhatsApp("+7 (702) 260-22-55"));
  assert.ok(!validWhatsApp("12345"));
});
