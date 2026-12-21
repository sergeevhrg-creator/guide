import assert from "node:assert/strict";
import test from "node:test";

import { articles } from "./articles.ts";

const languages = ["en", "de", "fr", "be", "uk", "ru"] as const;

test("every article is complete in all six languages with matching structure", () => {
  assert.equal(articles.length, 14);
  for (const article of articles) {
    const sectionCount = article.copy.ru.sections.length;
    for (const lang of languages) {
      const copy = article.copy[lang];
      for (const field of [copy.title, copy.seoTitle, copy.description, copy.lead, copy.cta]) {
        assert.ok(field.trim(), `${article.slug}/${lang}: empty field`);
      }
      assert.equal(copy.sections.length, sectionCount, `${article.slug}/${lang}: section count`);
      copy.sections.forEach((section, i) => {
        assert.equal(
          section.list?.length ?? 0,
          article.copy.ru.sections[i]?.list?.length ?? 0,
          `${article.slug}/${lang}: list length in section ${i}`,
        );
      });
    }
  }
});

test("trail fee article matches the official 2027 rates", () => {
  const fees = articles.find((a) => a.slug === "madeira-trail-fees");
  const text = JSON.stringify(fees?.copy.ru);
  for (const value of ["4,50 €", "10,50 €", "7,50 €", "15 €", "18 €", "662/2026"]) {
    assert.ok(text.includes(value), value);
  }
});

test("PR1 article states the one-way rule, the fee and links to the hike tour", () => {
  const pr1 = articles.find((a) => a.slug === "pr1-pico-do-areeiro-pico-ruivo");
  assert.ok(pr1);
  assert.equal(pr1.relatedTours[0], "pico-ruivo");
  const ru = JSON.stringify(pr1.copy.ru);
  for (const value of ["10,50 €", "18 €", "Ашада-ду-Тейшейра", "одну сторону"]) {
    assert.ok(ru.includes(value), value);
  }
});

test("carnival article uses the official 2027 dates and links to day tours", () => {
  const carnival = articles.find((a) => a.slug === "madeira-carnival-2027");
  assert.ok(carnival);
  assert.ok(carnival.relatedTours.includes("funchal"));
  const ru = JSON.stringify(carnival.copy.ru);
  for (const value of [
    "3 по 14 февраля",
    "5 и 6 февраля",
    "9 февраля",
    "4 февраля",
    "Avenida Arriaga",
    "первый ряд",
  ]) {
    assert.ok(ru.includes(value), value);
  }
});
