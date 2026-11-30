import { test } from "node:test";
import assert from "node:assert/strict";
import { REVIEWS, initials, localizeReview, reviewsForLang, type Review } from "./reviews.ts";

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

test("every review is translated for every site version", () => {
  for (const r of REVIEWS) {
    for (const lang of ["ru", "en", "be", "uk"] as const) {
      if (lang === r.lang) continue;
      assert.ok(r.translations?.[lang]?.trim(), `${r.name}: missing ${lang}`);
    }
  }
});

test("localizeReview shows the translation and marks it", () => {
  const r: Review = {
    name: "Анна",
    localizedName: { en: "Anna" },
    from: { ru: "Россия", en: "Russia" },
    lang: "ru",
    text: "Привет",
    translations: { en: "Hello" },
  };
  assert.deepEqual(localizeReview(r, "en"), {
    name: "Anna",
    from: "Russia",
    trip: undefined,
    text: "Hello",
    textLang: "en",
    translatedFrom: "ru",
  });
  const own = localizeReview(r, "ru");
  assert.equal(own.text, "Привет");
  assert.equal(own.translatedFrom, null);
  // No translation yet: original text, original-language country.
  assert.equal(localizeReview(r, "be").text, "Привет");
  assert.equal(localizeReview(r, "be").from, "Россия");
});
