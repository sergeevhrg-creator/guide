import { test } from "node:test";
import assert from "node:assert/strict";
import { REVIEWS, initials, reviewsForLang, type Review } from "./reviews.ts";

test("no invented reviews ship: every review has a name, text and language", () => {
  for (const r of REVIEWS) {
    assert.ok(r.name.trim().length > 0);
    assert.ok(r.text.trim().length > 0);
    assert.ok(["ru", "en", "be", "uk"].includes(r.lang));
    if (r.photo) assert.match(r.photo, /^\/assets\/reviews\/[\w.-]+\.(webp|jpg|jpeg|png)$/);
  }
});

test("initials", () => {
  assert.equal(initials("Анна Петрова"), "АП");
  assert.equal(initials("john"), "J");
  assert.equal(initials("  Mary Ann Smith "), "MA");
});

test("page-language reviews come first", () => {
  const list: Review[] = [
    { name: "A", text: "x", lang: "en" },
    { name: "B", text: "y", lang: "ru" },
    { name: "C", text: "z", lang: "en" },
  ];
  assert.deepEqual(
    reviewsForLang(list, "ru").map((r) => r.name),
    ["B", "A", "C"],
  );
});
