import { SiteHeader } from "@/components/SiteHeader";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ExternalLink, Image, MapPin } from "lucide-react";

import { LocationPhotoSlot } from "@/components/LocationPhotoSlot";
import { MosaicLogo } from "@/components/MosaicLogo";
import { PhotoCreditsLink } from "@/components/PhotoCreditsLink";
import { PilgrimageLink } from "@/components/PilgrimageLink";
import { InstagramLink } from "@/components/InstagramLink";
import { Button } from "@/components/ui/button";
import { getIndexableGuideCategory, indexableGuideCategoryIds } from "@/lib/guide-categories";
import { useLang, type Lang } from "@/lib/i18n/lang";
import { relatedToursFor, relatedToursHeading } from "@/lib/guide-related-tours";
import {
  conciseMetaDescription,
  localizedSeoLinks,
  titleWithBrand,
  validateLangSearch,
} from "@/lib/seo";

const pageCopy = {
  en: {
    guide: "Madeira guide",
    back: "All guide sections",
    area: "Area",
    expect: "What to expect",
    fit: "Who it suits",
    practical: "Practical notes",
    source: "Official source",
    checked: "Checked",
    more: "Explore another guide section",
  },
  de: {
    guide: "Madeira-Reiseführer",
    back: "Alle Abschnitte",
    area: "Gebiet",
    expect: "Was Sie erwartet",
    fit: "Für wen es passt",
    practical: "Praktische Hinweise",
    source: "Offizielle Quelle",
    checked: "Geprüft",
    more: "Einen anderen Abschnitt entdecken",
  },
  fr: {
    guide: "Guide de Madère",
    back: "Toutes les sections du guide",
    area: "Zone",
    expect: "À quoi s’attendre",
    fit: "Pour qui",
    practical: "Infos pratiques",
    source: "Source officielle",
    checked: "Vérifié",
    more: "Explorer une autre section du guide",
  },
  be: {
    guide: "Гід па Мадэйры",
    back: "Усе раздзелы гіда",
    area: "Раён",
    expect: "Што чакаць",
    fit: "Каму падыходзіць",
    practical: "Практычныя звесткі",
    source: "Афіцыйная крыніца",
    checked: "Праверана",
    more: "Іншы раздзел гіда",
  },
  uk: {
    guide: "Гід по Мадейрі",
    back: "Усі розділи гіда",
    area: "Район",
    expect: "Чого очікувати",
    fit: "Кому підходить",
    practical: "Практичні відомості",
    source: "Офіційне джерело",
    checked: "Перевірено",
    more: "Інший розділ гіда",
  },
  ru: {
    guide: "Гид по Мадейре",
    back: "Все разделы гида",
    area: "Район",
    expect: "Что ожидать",
    fit: "Кому подходит",
    practical: "Практические сведения",
    source: "Официальный источник",
    checked: "Проверено",
    more: "Другой раздел гида",
  },
} as const;

const essentialsHeading: Record<Lang, string> = {
  en: "Before you walk: the essentials",
  de: "Vor der Wanderung: das Wichtigste",
  fr: "Avant de partir : l'essentiel",
  be: "Перад прагулкай: галоўнае",
  uk: "Перед прогулянкою: головне",
  ru: "Перед прогулкой: главное",
};

const categorySeoTitles = {
  beaches: {
    en: "Madeira Beaches & Natural Swimming Pools",
    de: "Strände & Naturschwimmbecken auf Madeira",
    fr: "Plages & piscines naturelles de Madère",
    ru: "Пляжи Мадейры для купания и природные бассейны",
    be: "Пляжы Мадэйры і прыродныя басейны",
    uk: "Пляжі Мадейри для купання та природні басейни",
  },
  levadas: {
    en: "Madeira Levada Walks: Routes & Trail Rules",
    de: "Levada-Wanderungen auf Madeira: Routen & Regeln",
    fr: "Randonnées sur les levadas de Madère : itinéraires & règles",
    ru: "Левады Мадейры: маршруты и правила троп",
    be: "Левады Мадэйры: маршруты і правілы сцежак",
    uk: "Левади Мадейри: маршрути та правила стежок",
  },
  mountains: {
    en: "Madeira Mountains & Viewpoints: Pico do Areeiro & More",
    de: "Berge & Aussichtspunkte auf Madeira: Pico do Areeiro & mehr",
    fr: "Montagnes & belvédères de Madère : Pico do Areeiro & plus",
    ru: "Горы Мадейры и смотровые площадки: что посмотреть",
    be: "Горы Мадэйры і аглядныя пляцоўкі",
    uk: "Гори Мадейри та оглядові майданчики",
  },
  churches: {
    en: "Churches & Shrines of Madeira: History, Feasts, Pilgrimages",
    de: "Kirchen & Heiligtümer Madeiras: Geschichte, Feste, Wallfahrten",
    fr: "Églises & sanctuaires de Madère : histoire, fêtes, pèlerinages",
    ru: "Храмы и святыни Мадейры: история, праздники, православный храм",
    be: "Храмы і святыні Мадэйры: гісторыя і святы",
    uk: "Храми та святині Мадейри: історія і свята",
  },
} as const;

export const Route = createFileRoute("/madeira-guide_/$category")({
  beforeLoad: ({ params }) => {
    if (!getIndexableGuideCategory(params.category)) throw notFound();
  },
  validateSearch: validateLangSearch,
  head: ({ match }) => {
    const lang: Lang = match.search.lang ?? "en";
    const category = getIndexableGuideCategory(match.params.category);
    if (!category) {
      return {
        meta: [
          { title: `Madeira guide — Madeira Mosaic` },
          { name: "robots", content: "noindex, nofollow" },
        ],
      };
    }

    const title = titleWithBrand(
      categorySeoTitles[category.id as keyof typeof categorySeoTitles][lang],
    );
    const description = conciseMetaDescription(category.intro[lang]);
    const path = `/madeira-guide/${category.id}`;
    const canonical = `https://privateguidemadeira.com${path}?lang=${lang}`;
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
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "Madeira Mosaic" },
        { property: "og:locale", content: ogLocale },
        { property: "og:url", content: canonical },
        { name: "twitter:card", content: "summary" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
      ],
      links: localizedSeoLinks(path, lang),
    };
  },
  component: GuideCategoryPage,
});

function GuideCategoryPage() {
  const { category: categoryId } = Route.useParams();
  const search = Route.useSearch();
  const { lang: contextLang } = useLang();
  const lang: Lang = search.lang ?? contextLang;
  const category = getIndexableGuideCategory(categoryId);

  if (!category) return null;

  const copy = pageCopy[lang];
  const canonical = `https://privateguidemadeira.com/madeira-guide/${category.id}?lang=${lang}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: {
              en: "Home",
              de: "Startseite",
              fr: "Accueil",
              be: "Галоўная",
              uk: "Головна",
              ru: "Главная",
            }[lang],
            item: `https://privateguidemadeira.com/?lang=${lang}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: copy.guide,
            item: `https://privateguidemadeira.com/madeira-guide?lang=${lang}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: category.title[lang],
            item: canonical,
          },
        ],
      },
      {
        "@type": "ItemList",
        name: category.title[lang],
        numberOfItems: category.cards.length,
        itemListElement: category.cards.map((card, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: typeof card.name === "string" ? card.name : card.name[lang],
          url: `${canonical}#${card.id}`,
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteHeader from="guide_category_header" />

      <main>
        <section className="bg-mosaic-deep px-4 py-14 text-primary-foreground sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <a
              href={`/madeira-guide?lang=${lang}`}
              className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary-foreground/85 underline-offset-4 hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              {copy.back}
            </a>
            <p className="mt-5 text-sm font-extrabold uppercase tracking-wide text-mosaic-flower">
              {copy.guide}
            </p>
            <h1 className="mt-3 max-w-4xl font-display text-4xl font-extrabold leading-tight sm:text-6xl">
              {category.title[lang]}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-primary-foreground/85">
              {category.intro[lang]}
            </p>
          </div>
        </section>

        {category.essentials && category.essentials.length > 0 && (
          <section
            aria-labelledby="guide-essentials"
            className="bg-mosaic-mist px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
          >
            <div className="mx-auto max-w-7xl">
              <h2
                id="guide-essentials"
                className="font-display text-3xl font-extrabold text-mosaic-deep sm:text-4xl"
              >
                {essentialsHeading[lang]}
              </h2>
              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {category.essentials.map((block) => (
                  <section
                    key={block.heading.en}
                    className="rounded-xl border border-border bg-card p-5 sm:p-6"
                  >
                    <h3 className="font-display text-xl font-extrabold text-mosaic-deep">
                      {block.heading[lang]}
                    </h3>
                    {block.paragraphs.map((p) => (
                      <p key={p.en} className="mt-3 text-sm leading-6 text-foreground/80">
                        {p[lang]}
                      </p>
                    ))}
                    {block.list && (
                      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-foreground/80">
                        {block.list.map((item) => (
                          <li key={item.en}>{item[lang]}</li>
                        ))}
                      </ul>
                    )}
                    {block.link && (
                      <a
                        href={`${block.link.href}?lang=${lang}`}
                        className="mt-4 inline-flex min-h-11 items-center text-sm font-bold text-mosaic-ocean underline underline-offset-4"
                      >
                        {block.link.label[lang]}
                      </a>
                    )}
                  </section>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
            {category.cards.map((card) => {
              const name = typeof card.name === "string" ? card.name : card.name[lang];
              return (
                <article
                  key={card.id}
                  id={card.id}
                  className="scroll-mt-24 overflow-hidden rounded-xl border border-border bg-card shadow-[0_16px_40px_-32px_var(--shadow-color)]"
                >
                  {card.imageId && card.secondaryImageId ? (
                    <div className="grid grid-cols-2 gap-px bg-border">
                      <LocationPhotoSlot imageId={card.imageId} className="aspect-[4/3]" />
                      <LocationPhotoSlot imageId={card.secondaryImageId} className="aspect-[4/3]" />
                    </div>
                  ) : card.imageId ? (
                    <LocationPhotoSlot imageId={card.imageId} className="aspect-[16/8]" />
                  ) : (
                    <div
                      className="grid aspect-[16/8] place-items-center bg-mosaic-mist"
                      aria-hidden
                    >
                      <span className="grid h-12 w-12 place-items-center rounded-full bg-mosaic-ocean/10 text-mosaic-ocean">
                        <Image className="h-5 w-5" />
                      </span>
                    </div>
                  )}
                  <div className="p-5 sm:p-7">
                    <h2 className="font-display text-2xl font-extrabold leading-snug text-mosaic-deep">
                      {name}
                    </h2>
                    <p className="mt-2 flex items-center gap-2 text-sm font-bold text-muted-foreground">
                      <MapPin className="h-4 w-4 shrink-0 text-mosaic-roof" />
                      <span>
                        <span className="sr-only">{copy.area}: </span>
                        {card.area[lang]}
                      </span>
                    </p>
                    <p className="mt-5 leading-7 text-foreground/80">{card.description[lang]}</p>
                    <div className="mt-6 grid gap-4">
                      {[
                        [copy.expect, card.benefit[lang]],
                        [copy.fit, card.fit[lang]],
                        [copy.practical, card.practical[lang]],
                      ].map(([label, value]) => (
                        <section key={label} className="border-l-4 border-mosaic-ocean pl-4">
                          <h3 className="text-sm font-extrabold text-mosaic-deep">{label}</h3>
                          <p className="mt-1 text-sm leading-6 text-foreground/75">{value}</p>
                        </section>
                      ))}
                    </div>
                    <a
                      href={card.source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-mosaic-ocean underline underline-offset-4"
                    >
                      {copy.source} · {copy.checked} {card.source.checkedOn}
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <nav aria-label={relatedToursHeading[lang]} className="px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-display text-2xl font-extrabold text-mosaic-deep">
              {relatedToursHeading[lang]}
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {relatedToursFor(category.id as keyof typeof categorySeoTitles, lang).map((tour) => (
                <li key={tour.id}>
                  <a
                    href={tour.href}
                    className="block min-h-11 rounded-xl border border-border bg-card p-4 transition-colors hover:border-mosaic-ocean"
                  >
                    <span className="font-bold text-mosaic-deep underline-offset-4 hover:underline">
                      {tour.title}
                    </span>
                    <span className="mt-1 block text-sm text-muted-foreground">{tour.route}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <nav aria-label={copy.more} className="bg-mosaic-mist px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-display text-2xl font-extrabold text-mosaic-deep">{copy.more}</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {indexableGuideCategoryIds
                .filter((id) => id !== category.id)
                .map((id) => {
                  const other = getIndexableGuideCategory(id);
                  if (!other) return null;
                  return (
                    <Button
                      key={id}
                      asChild
                      variant="outline"
                      className="h-auto min-h-11 whitespace-normal py-3"
                    >
                      <a href={`/madeira-guide/${id}?lang=${lang}`}>{other.title[lang]}</a>
                    </Button>
                  );
                })}
            </div>
          </div>
        </nav>
      </main>

      <footer className="bg-mosaic-deep px-4 py-10 text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
          <MosaicLogo compact onDark />
          <p className="text-center text-sm text-primary-foreground/65 sm:text-right">
            Madeira Mosaic
            <br />
            <PilgrimageLink /> · <InstagramLink /> · <PhotoCreditsLink />
          </p>
        </div>
      </footer>
    </div>
  );
}
