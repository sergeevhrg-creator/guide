import { GuideDownload } from "@/components/GuideDownload";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ExternalLink } from "lucide-react";

import { MosaicLogo } from "@/components/MosaicLogo";
import { PhotoCreditsLink } from "@/components/PhotoCreditsLink";
import { SalesInquiryForm } from "@/components/SalesInquiryForm";
import { articles, getArticle } from "@/lib/articles";
import { imageCredits } from "@/lib/image-credits";
import { LanguageSwitcher, useLang, type Lang } from "@/lib/i18n/lang";
import { salesTours } from "@/lib/sales";
import { getTourPageSlug } from "@/lib/tour-pages";
import {
  conciseMetaDescription,
  localizedSeoLinks,
  titleWithBrand,
  validateLangSearch,
} from "@/lib/seo";

const pageCopy = {
  en: {
    guide: "Madeira guide",
    back: "Madeira guide",
    updated: "Updated",
    tours: "Private tours on this topic",
    sources: "Sources",
    request: "Request a tour",
    more: "More articles",
    topTour: "Prefer not to plan it yourself?",
  },
  de: {
    guide: "Madeira-Reiseführer",
    back: "Madeira-Reiseführer",
    updated: "Aktualisiert",
    tours: "Private Touren zu diesem Thema",
    sources: "Quellen",
    request: "Tour anfragen",
    more: "Weitere Artikel",
    topTour: "Lieber nicht selbst planen?",
  },
  fr: {
    guide: "Guide de Madère",
    back: "Guide de Madère",
    updated: "Mis à jour",
    tours: "Excursions privées sur ce thème",
    sources: "Sources",
    request: "Demander une excursion",
    more: "Autres articles",
    topTour: "Vous préférez ne pas tout organiser vous-même ?",
  },
  be: {
    guide: "Гід па Мадэйры",
    back: "Гід па Мадэйры",
    updated: "Абноўлена",
    tours: "Экскурсіі па тэме",
    sources: "Крыніцы",
    request: "Заяўка на экскурсію",
    more: "Іншыя артыкулы",
    topTour: "Не хочаце разбірацца самі?",
  },
  uk: {
    guide: "Гід по Мадейрі",
    back: "Гід по Мадейрі",
    updated: "Оновлено",
    tours: "Екскурсії на цю тему",
    sources: "Джерела",
    request: "Заявка на екскурсію",
    more: "Інші статті",
    topTour: "Не хочете розбиратися самі?",
  },
  ru: {
    guide: "Гид по Мадейре",
    back: "Гид по Мадейре",
    updated: "Обновлено",
    tours: "Экскурсии по теме",
    sources: "Источники",
    request: "Заявка на экскурсию",
    more: "Другие статьи",
    topTour: "Не хотите разбираться самостоятельно?",
  },
} as const;

function formatDate(iso: string, lang: Lang) {
  const locale = { en: "en-GB", de: "de-DE", fr: "fr-FR", be: "be-BY", uk: "uk-UA", ru: "ru-RU" }[
    lang
  ];
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export const Route = createFileRoute("/articles/$slug")({
  beforeLoad: ({ params }) => {
    if (!getArticle(params.slug)) throw notFound();
  },
  validateSearch: validateLangSearch,
  head: ({ match }) => {
    const lang: Lang = match.search.lang ?? "en";
    const article = getArticle(match.params.slug);
    if (!article) {
      return {
        meta: [
          { title: "Madeira guide — Madeira Mosaic" },
          { name: "robots", content: "noindex, nofollow" },
        ],
      };
    }
    const copy = article.copy[lang];
    const title = titleWithBrand(copy.seoTitle);
    const description = conciseMetaDescription(copy.description);
    const path = `/articles/${article.slug}`;
    const canonical = `https://privateguidemadeira.com${path}?lang=${lang}`;
    const image = imageCredits[article.imageId];
    const ogLocale = {
      en: "en_GB",
      de: "de_DE",
      fr: "fr_FR",
      be: "be_BY",
      uk: "uk_UA",
      ru: "ru_RU",
    }[lang];
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:site_name", content: "Madeira Mosaic" },
        { property: "og:locale", content: ogLocale },
        { property: "og:url", content: canonical },
        { property: "og:image", content: `https://privateguidemadeira.com${image.src}` },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
      ],
      links: localizedSeoLinks(path, lang),
    };
  },
  component: ArticlePage,
});

function ArticlePage() {
  const { slug } = Route.useParams();
  const search = Route.useSearch();
  const { lang: contextLang } = useLang();
  const lang: Lang = search.lang ?? contextLang;
  const article = getArticle(slug);
  if (!article) return null;

  const copy = article.copy[lang];
  const t = pageCopy[lang];
  const image = imageCredits[article.imageId];
  const canonical = `https://privateguidemadeira.com/articles/${article.slug}?lang=${lang}`;
  const tours = article.relatedTours.flatMap((id) => {
    const tour = salesTours.find((item) => item.id === id);
    const pageSlug = getTourPageSlug(id);
    return tour && pageSlug
      ? [
          {
            id,
            title: tour.title[lang],
            route: tour.route[lang],
            href: `/tours/${pageSlug}?lang=${lang}`,
          },
        ]
      : [];
  });
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: copy.title,
    description: copy.description,
    inLanguage: lang,
    dateModified: article.updated,
    image: `https://privateguidemadeira.com${image.src}`,
    mainEntityOfPage: canonical,
    author: { "@type": "Person", name: "Pavel Sergeev" },
    publisher: { "@type": "Organization", name: "Madeira Mosaic" },
  };

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <a href={`/?lang=${lang}`} className="min-w-0" aria-label="Madeira Mosaic home">
            <MosaicLogo />
          </a>
          <LanguageSwitcher className="ml-auto" />
        </div>
      </header>

      <main>
        <article data-article={article.slug}>
          <header className="bg-mosaic-deep px-4 py-12 text-primary-foreground sm:px-6 sm:py-16 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <a
                href={`/madeira-guide?lang=${lang}`}
                className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary-foreground/85 underline-offset-4 hover:underline"
              >
                <ArrowLeft className="h-4 w-4" />
                {t.back}
              </a>
              <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight sm:text-5xl">
                {copy.title}
              </h1>
              <p className="mt-5 text-lg leading-8 text-primary-foreground/85">{copy.lead}</p>
              <p className="mt-4 text-sm text-primary-foreground/70">
                {t.updated}: {formatDate(article.updated, lang)}
              </p>
            </div>
          </header>

          <img
            src={image.src}
            alt={image.alt[lang]}
            width={1600}
            height={900}
            className="mx-auto aspect-[16/7] w-full max-w-5xl object-cover"
          />

          <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
            {tours[0] && (
              <a
                href={tours[0].href}
                data-article-top-tour={tours[0].id}
                className="mb-10 flex min-h-11 flex-col gap-1 rounded-xl border border-mosaic-ocean/40 bg-mosaic-mist p-4 transition-colors hover:border-mosaic-ocean sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="text-sm text-foreground/75">{t.topTour}</span>
                <span className="font-bold text-mosaic-deep underline-offset-4 hover:underline">
                  {tours[0].title} →
                </span>
              </a>
            )}
            {copy.sections.map((section, index) => (
              <section key={section.heading} className="mt-10 first:mt-0">
                <h2 className="font-display text-2xl font-extrabold text-mosaic-deep sm:text-3xl">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-4 text-lg leading-8 text-foreground/85">
                    {paragraph}
                  </p>
                ))}
                {section.list && (
                  <ul className="mt-4 grid gap-3">
                    {section.list.map((item) => (
                      <li key={item} className="flex gap-3 text-lg leading-8 text-foreground/85">
                        <span
                          aria-hidden
                          className="mt-3 h-2 w-2 shrink-0 rounded-full bg-mosaic-ocean"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {index === 0 && article.infographic && (
                  <figure className="mt-8">
                    <a href={article.infographic.src[lang]} target="_blank" rel="noopener">
                      <img
                        src={article.infographic.src[lang]}
                        alt={article.infographic.alt[lang]}
                        width={article.infographic.width}
                        height={article.infographic.height}
                        loading="lazy"
                        className="w-full rounded-xl border border-border"
                      />
                    </a>
                  </figure>
                )}
              </section>
            ))}

            {tours.length > 0 && (
              <nav aria-label={t.tours} className="mt-12">
                <h2 className="font-display text-2xl font-extrabold text-mosaic-deep">{t.tours}</h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {tours.map((tour) => (
                    <li key={tour.id}>
                      <a
                        href={tour.href}
                        className="block min-h-11 rounded-xl border border-border bg-card p-4 transition-colors hover:border-mosaic-ocean"
                      >
                        <span className="font-bold text-mosaic-deep">{tour.title}</span>
                        <span className="mt-1 block text-sm text-muted-foreground">
                          {tour.route}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            <div className="mt-12">
              <GuideDownload location={`article_${article.slug}`} />
            </div>

            <section
              id="request"
              className="mt-12 rounded-2xl border border-border bg-card p-6 sm:p-8"
              aria-label={t.request}
            >
              <h2 className="font-display text-2xl font-extrabold text-mosaic-deep">{t.request}</h2>
              <p className="mt-3 leading-7 text-foreground/80">{copy.cta}</p>
              <div className="mt-6">
                <SalesInquiryForm
                  selected={copy.title}
                  location={`article_${article.slug}`}
                  hideIntro
                />
              </div>
            </section>

            {article.sources.length > 0 && (
              <section className="mt-10">
                <h2 className="text-sm font-extrabold uppercase tracking-wide text-muted-foreground">
                  {t.sources}
                </h2>
                <ul className="mt-3 grid gap-2">
                  {article.sources.map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-bold text-mosaic-ocean underline underline-offset-4"
                      >
                        {source.label}
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <nav aria-label={t.more} className="mt-10 border-t border-border pt-8">
              <h2 className="font-display text-xl font-extrabold text-mosaic-deep">{t.more}</h2>
              <ul className="mt-4 grid gap-2">
                {articles
                  .filter((other) => other.slug !== article.slug)
                  .map((other) => (
                    <li key={other.slug}>
                      <a
                        href={`/articles/${other.slug}?lang=${lang}`}
                        className="font-bold text-mosaic-ocean underline underline-offset-4"
                      >
                        {other.copy[lang].title}
                      </a>
                    </li>
                  ))}
              </ul>
            </nav>
          </div>
        </article>
      </main>

      <footer className="border-t border-border px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-sm text-muted-foreground">
          <PhotoCreditsLink />
        </div>
      </footer>
    </div>
  );
}
