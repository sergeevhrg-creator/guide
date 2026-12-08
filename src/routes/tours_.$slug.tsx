import { createFileRoute, notFound } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Clock3,
  MapPin,
  MessageCircle,
  Church,
  Route as RouteIcon,
  Send,
  Users,
} from "lucide-react";

import { MosaicLogo } from "@/components/MosaicLogo";
import { PhotoCreditsLink } from "@/components/PhotoCreditsLink";
import { QuickContact } from "@/components/QuickContact";
import { SalesInquiryForm } from "@/components/SalesInquiryForm";
import { Button } from "@/components/ui/button";
import photoTourCover from "@/assets/sales/31-photo-tour-madeira-textless-v1.webp";
import { contactUrl } from "@/lib/contacts";
import { generatedTourCovers } from "@/lib/generated-tour-covers";
import { imageCredits } from "@/lib/image-credits";
import { useLang } from "@/lib/i18n/lang";
import { salesEditorialEn } from "@/lib/sales-editorial-en";
import { salesEditorialRu } from "@/lib/sales-editorial";
import { salesCopy } from "@/lib/sales-copy";
import { salesDescriptions } from "@/lib/sales-descriptions";
import { titleWithBrand, tourMetaDescription } from "@/lib/seo";
import { salesTours } from "@/lib/sales";
import {
  displayTourPrice,
  publicTourParagraphs,
  tourExtrasNote,
  tourPriceEur,
} from "@/lib/tour-pricing";
import { TourPrice } from "@/components/TourPrice";
import { trailFeeNote } from "@/lib/trail-fees";
import { Reviews } from "@/components/Reviews";
import {
  BookingSteps,
  CruiseGuarantee,
  Faq,
  PriceIncludes,
  CarBlock,
} from "@/components/TrustBlocks";
import { getTourPageBySlug, tourPages, type TourPageLang } from "@/lib/tour-pages";
import { churchCopy, churchesForTour, churchLabel } from "@/lib/tour-churches";
import type { TourPageConfig } from "@/lib/tour-pages";

const photoTourPageAlt: Record<TourPageLang, string> = {
  en: "Illustration of a photographer creating a portrait at a Madeira Atlantic viewpoint",
  de: "Illustration eines Fotografen, der an einem Atlantik-Aussichtspunkt auf Madeira ein Porträt aufnimmt",
  fr: "Illustration d’un photographe réalisant un portrait sur un belvédère de l’Atlantique à Madère",
  be: "Ілюстрацыя фатографа, які стварае партрэт на акіянскай агляднай пляцоўцы Мадэйры",
  uk: "Ілюстрація фотографа, який створює портрет на океанському оглядовому майданчику Мадейри",
  ru: "Иллюстрация фотосессии на океанской смотровой Мадейры",
};

function getTourPageImage(page: TourPageConfig) {
  if (page.tourId === "photo-tour") {
    return { src: photoTourCover, alt: photoTourPageAlt, portrait: true };
  }
  const generatedCover = generatedTourCovers[page.tourId];
  if (generatedCover) {
    return { src: generatedCover.src, alt: generatedCover.alt, portrait: true };
  }
  const image = imageCredits[page.imageId];
  return { src: image.src, alt: image.alt, portrait: false };
}

const pageCopy = {
  en: {
    back: "All tours",
    privateDay: "Your private Madeira day",
    cruiseDay: "A private day ashore, planned around your ship",
    photoDay: "A scenic Madeira route for your photographs",
    route: "Route",
    duration: "Duration",
    format: "Format",
    price: "Price",
    guests: "1–4 guests",
    wholeCar: "per whole car",
    details: "What your day can feel like",
    important: "Planned personally for you",
    transport: "Travel with Pavel",
    transportText:
      "For a private outing of up to four guests, Pavel welcomes you in his sky-blue Volkswagen T-Cross.",
    whatsapp: "Discuss on WhatsApp",
    telegram: "Discuss on Telegram",
    contact: "Contact Pavel",
    other: "Other private tours",
    viewTour: "View tour",
    notFound: "This tour page could not be found.",
    catalogue: "Return to the tour catalogue",
    footer: "Madeira Mosaic · Private tours in Madeira",
  },
  de: {
    back: "Alle Touren",
    privateDay: "Ihr privater Tag auf Madeira",
    cruiseDay: "Ein privater Tag an Land, abgestimmt auf Ihr Schiff",
    photoDay: "Eine malerische Route über Madeira für Ihre Fotos",
    route: "Route",
    duration: "Dauer",
    format: "Format",
    price: "Preis",
    guests: "1–4 Gäste",
    wholeCar: "für das ganze Auto",
    details: "Wie sich Ihr Tag anfühlen kann",
    important: "Persönlich für Sie geplant",
    transport: "Unterwegs mit Pavel",
    transportText:
      "Für eine private Tour mit bis zu vier Gästen empfängt Pavel Sie in seinem himmelblauen Volkswagen T-Cross. Die Tour findet auf Englisch statt.",
    whatsapp: "Per WhatsApp besprechen",
    telegram: "Per Telegram besprechen",
    contact: "Pavel kontaktieren",
    other: "Weitere private Touren",
    viewTour: "Tour ansehen",
    notFound: "Diese Tourseite wurde nicht gefunden.",
    catalogue: "Zurück zum Tourenkatalog",
    footer: "Madeira Mosaic · Private Touren auf Madeira",
  },
  fr: {
    back: "Toutes les excursions",
    privateDay: "Votre journée privée à Madère",
    cruiseDay: "Une journée privée à terre, organisée autour de votre navire",
    photoDay: "Un itinéraire panoramique à Madère pour vos photos",
    route: "Itinéraire",
    duration: "Durée",
    format: "Format",
    price: "Prix",
    guests: "1 à 4 personnes",
    wholeCar: "pour toute la voiture",
    details: "À quoi peut ressembler votre journée",
    important: "Organisé personnellement pour vous",
    transport: "En route avec Pavel",
    transportText:
      "Pour une sortie privée jusqu’à quatre personnes, Pavel vous accueille dans son Volkswagen T-Cross bleu ciel. L’excursion se déroule en français.",
    whatsapp: "En parler sur WhatsApp",
    telegram: "En parler sur Telegram",
    contact: "Contacter Pavel",
    other: "Autres excursions privées",
    viewTour: "Voir l’excursion",
    notFound: "Cette page d’excursion est introuvable.",
    catalogue: "Retour au catalogue des excursions",
    footer: "Madeira Mosaic · Excursions privées à Madère",
  },
  ru: {
    back: "Все экскурсии",
    privateDay: "Ваш индивидуальный день на Мадейре",
    cruiseDay: "Индивидуальный день на берегу по расписанию вашего лайнера",
    photoDay: "Живописный маршрут по Мадейре для ваших фотографий",
    route: "Маршрут",
    duration: "Продолжительность",
    format: "Формат",
    price: "Стоимость",
    guests: "1–4 гостя",
    wholeCar: "за всю машину",
    details: "Как пройдёт ваш день",
    important: "Подберём маршрут для вас",
    transport: "Поездка с Павлом",
    transportText:
      "Для камерной поездки до четырёх гостей Павел приглашает вас в свой небесно-голубой Volkswagen T-Cross.",
    whatsapp: "Обсудить в WhatsApp",
    telegram: "Обсудить в Telegram",
    contact: "Связаться с Павлом",
    other: "Другие индивидуальные экскурсии",
    viewTour: "Посмотреть экскурсию",
    notFound: "Такая страница экскурсии не найдена.",
    catalogue: "Вернуться в каталог экскурсий",
    footer: "Madeira Mosaic · Индивидуальные экскурсии по Мадейре",
  },
  be: {
    back: "Усе экскурсіі",
    privateDay: "Ваш індывідуальны дзень на Мадэйры",
    cruiseDay: "Індывідуальны дзень на беразе паводле раскладу вашага лайнера",
    photoDay: "Маляўнічы маршрут па Мадэйры для вашых фатаграфій",
    route: "Маршрут",
    duration: "Працягласць",
    format: "Фармат",
    price: "Кошт",
    guests: "1–4 госці",
    wholeCar: "за ўсю машыну",
    details: "Як пройдзе ваш дзень",
    important: "Падбяром маршрут для вас",
    transport: "Паездка з Паўлам",
    transportText:
      "Для камернай паездкі да чатырох гасцей Павел запрашае вас у свой нябесна-блакітны Volkswagen T-Cross.",
    whatsapp: "Абмеркаваць у WhatsApp",
    telegram: "Абмеркаваць у Telegram",
    contact: "Звязацца з Паўлам",
    other: "Іншыя індывідуальныя экскурсіі",
    viewTour: "Паглядзець экскурсію",
    notFound: "Такая старонка экскурсіі не знойдзена.",
    catalogue: "Вярнуцца ў каталог экскурсій",
    footer: "Madeira Mosaic · Індывідуальныя экскурсіі па Мадэйры",
  },
  uk: {
    back: "Усі екскурсії",
    privateDay: "Ваш індивідуальний день на Мадейрі",
    cruiseDay: "Індивідуальний день на березі за розкладом вашого лайнера",
    photoDay: "Мальовничий маршрут Мадейрою для ваших фотографій",
    route: "Маршрут",
    duration: "Тривалість",
    format: "Формат",
    price: "Вартість",
    guests: "1–4 гості",
    wholeCar: "за всю машину",
    details: "Як мине ваш день",
    important: "Підберемо маршрут для вас",
    transport: "Поїздка з Павлом",
    transportText:
      "Для камерної поїздки до чотирьох гостей Павло запрошує вас у свій небесно-блакитний Volkswagen T-Cross.",
    whatsapp: "Обговорити у WhatsApp",
    telegram: "Обговорити у Telegram",
    contact: "Зв’язатися з Павлом",
    other: "Інші індивідуальні екскурсії",
    viewTour: "Переглянути екскурсію",
    notFound: "Таку сторінку екскурсії не знайдено.",
    catalogue: "Повернутися до каталогу екскурсій",
    footer: "Madeira Mosaic · Індивідуальні екскурсії Мадейрою",
  },
} as const;

function getTour(page: TourPageConfig) {
  return salesTours.find((tour) => tour.id === page.tourId);
}

function getPageTitle(page: TourPageConfig, lang: TourPageLang) {
  if (lang === "ru" || lang === "en" || lang === "de" || lang === "fr") return page.h1[lang];
  return getTour(page)?.title[lang] ?? page.h1.en;
}

function getSeoTitle(page: TourPageConfig, lang: TourPageLang) {
  if (lang === "ru" || lang === "en" || lang === "de" || lang === "fr")
    return titleWithBrand(page.seoTitle[lang]);
  return titleWithBrand(getPageTitle(page, lang));
}

function getDurationLabel(page: TourPageConfig, lang: TourPageLang) {
  const tour = getTour(page);
  return (
    page.durationLabel?.[lang] ??
    `${tour?.hours ?? ""} ${
      { en: "hours", de: "Stunden", fr: "heures", be: "гадзін", uk: "годин", ru: "часов" }[lang]
    }`.trim()
  );
}

function getKeywords(page: TourPageConfig, lang: TourPageLang) {
  if (lang === "ru" || lang === "en" || lang === "de" || lang === "fr") return page.keywords[lang];
  return `${getPageTitle(page, lang)}, Madeira, Madeira Mosaic`;
}

function getEditorial(tourId: TourPageConfig["tourId"], lang: TourPageLang) {
  if (lang === "ru" || lang === "en" || lang === "de" || lang === "fr") {
    const editorial = lang === "ru" ? salesEditorialRu[tourId] : salesEditorialEn[tourId];
    if (!editorial) throw new Error(`Missing ${lang} editorial copy for ${tourId}`);
    return editorial;
  }

  const tour = salesTours.find((item) => item.id === tourId);
  if (!tour) throw new Error(`Missing tour data for ${tourId}`);
  const short = salesDescriptions[tourId]?.[lang] ?? tour.route[lang];
  const intro =
    lang === "be"
      ? "Я падрыхтую гэтую паездку з улікам таго, што вы хочаце ўбачыць."
      : "Я підготую цю поїздку з урахуванням того, що ви хочете побачити.";
  return {
    title: tour.title[lang],
    short,
    full: [intro, short].join("\n\n"),
  };
}

const tourPageLanguages = [
  "en",
  "de",
  "fr",
  "be",
  "uk",
  "ru",
] as const satisfies readonly TourPageLang[];

function isTourPageLang(value: unknown): value is TourPageLang {
  return typeof value === "string" && tourPageLanguages.includes(value as TourPageLang);
}

export const Route = createFileRoute("/tours_/$slug")({
  beforeLoad: ({ params }) => {
    if (!getTourPageBySlug(params.slug)) throw notFound();
  },
  validateSearch: (search: Record<string, unknown>): { lang?: TourPageLang } => {
    const lang = search["lang"];
    return isTourPageLang(lang) ? { lang } : {};
  },
  head: ({ match }) => {
    const page = getTourPageBySlug(match.params.slug);
    const lang: TourPageLang = isTourPageLang(match.search.lang) ? match.search.lang : "en";
    if (!page) {
      return {
        meta: [
          {
            title: `${pageCopy[lang].notFound} | Madeira Mosaic`,
          },
          { name: "robots", content: "noindex, nofollow" },
        ],
      };
    }

    const editorial = getEditorial(page.tourId, lang);
    const description = tourMetaDescription(lang, getDurationLabel(page, lang), editorial.short);
    const canonical = `https://privateguidemadeira.com/tours/${page.slug}?lang=${lang}`;
    const image = getTourPageImage(page);
    const absoluteImage = `https://privateguidemadeira.com${image.src}`;
    const title = getSeoTitle(page, lang);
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
        { name: "keywords", content: getKeywords(page, lang) },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "Madeira Mosaic" },
        { property: "og:locale", content: ogLocale },
        { property: "og:url", content: canonical },
        { property: "og:image", content: absoluteImage },
        { property: "og:image:alt", content: image.alt[lang] },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: absoluteImage },
        { name: "twitter:image:alt", content: image.alt[lang] },
      ],
      links: [
        { rel: "canonical", href: canonical },
        ...tourPageLanguages.map((code) => ({
          rel: "alternate",
          hrefLang: code,
          href: `https://privateguidemadeira.com/tours/${page.slug}?lang=${code}`,
        })),
        {
          rel: "alternate",
          hrefLang: "x-default",
          href: `https://privateguidemadeira.com/tours/${page.slug}?lang=en`,
        },
      ],
    };
  },
  component: TourPage,
});

function TourPage() {
  const { slug } = Route.useParams();
  const search = Route.useSearch();
  const { lang: contextLang, setLang } = useLang();
  const lang: TourPageLang = isTourPageLang(search.lang) ? search.lang : contextLang;
  const t = pageCopy[lang];
  const page = getTourPageBySlug(slug);
  const formTitle = page ? (getEditorial(page.tourId, lang).title ?? getPageTitle(page, lang)) : "";
  const [selection, setSelection] = useState(formTitle);
  const relatedPages = useMemo(() => {
    if (!page) return [];
    const currentCategory = salesTours.find((item) => item.id === page.tourId)?.category;
    return tourPages
      .filter((item) => item.slug !== page.slug)
      .sort((left, right) => {
        const leftCategory = salesTours.find((item) => item.id === left.tourId)?.category;
        const rightCategory = salesTours.find((item) => item.id === right.tourId)?.category;
        return Number(rightCategory === currentCategory) - Number(leftCategory === currentCategory);
      })
      .slice(0, 3);
  }, [page]);

  useEffect(() => {
    if (isTourPageLang(search.lang)) setLang(search.lang);
  }, [search.lang, setLang]);

  useEffect(() => {
    setSelection(formTitle);
  }, [formTitle]);

  if (!page) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-mosaic-mist px-4">
        <div className="max-w-lg rounded-xl bg-background p-8 text-center shadow-sm">
          <h1 className="font-display text-3xl font-extrabold text-mosaic-deep">{t.notFound}</h1>
          <Button asChild className="mt-6 bg-mosaic-deep hover:bg-mosaic-ocean">
            <a href={`/tours?lang=${lang}`}>{t.catalogue}</a>
          </Button>
        </div>
      </main>
    );
  }

  const tour = getTour(page);
  if (!tour) return null;

  const editorial = getEditorial(page.tourId, lang);
  const pageTitle = getPageTitle(page, lang);
  const image = getTourPageImage(page);
  const paragraphs = publicTourParagraphs(editorial.full, lang);
  const canonical = `https://privateguidemadeira.com/tours/${page.slug}?lang=${lang}`;
  const absoluteImage = `https://privateguidemadeira.com${image.src}`;
  const eyebrow =
    page.kind === "cruise" ? t.cruiseDay : page.kind === "photo" ? t.photoDay : t.privateDay;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Service", "TouristTrip"],
        "@id": `${canonical}#service`,
        name: pageTitle,
        description: editorial.short,
        url: canonical,
        image: absoluteImage,
        inLanguage: lang,
        serviceType: {
          en: "Private tour",
          de: "Private Tour",
          fr: "Excursion privée",
          be: "Індывідуальная экскурсія",
          uk: "Індивідуальна екскурсія",
          ru: "Индивидуальная экскурсия",
        }[lang],
        touristType: {
          en: "Small private group (1–4 guests)",
          de: "Kleine private Gruppe (1–4 Gäste)",
          fr: "Petit groupe privé (1 à 4 personnes)",
          be: "Невялікая група (1–4 госці)",
          uk: "Невелика група (1–4 гості)",
          ru: "Небольшая группа (1–4 гостя)",
        }[lang],
        areaServed: { "@type": "AdministrativeArea", name: "Madeira" },
        itinerary: { "@type": "ItemList", name: tour.route[lang] },
        provider: {
          "@id": "https://privateguidemadeira.com/#organization",
        },
        offers: {
          "@type": "Offer",
          availability: "https://schema.org/InStock",
          url: `https://privateguidemadeira.com/request?lang=${lang}&tour=${page.tourId}`,
          description: displayTourPrice(page.tourId, lang),
          ...(tourPriceEur(page.tourId)
            ? { price: tourPriceEur(page.tourId), priceCurrency: "EUR" }
            : {}),
        },
      },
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
            name: {
              en: "Tours",
              de: "Touren",
              fr: "Excursions",
              be: "Экскурсіі",
              uk: "Екскурсії",
              ru: "Экскурсии",
            }[lang],
            item: `https://privateguidemadeira.com/tours?lang=${lang}`,
          },
          { "@type": "ListItem", position: 3, name: pageTitle, item: canonical },
        ],
      },
    ],
  };
  const message = {
    en: `Hello Pavel! I would like to discuss the “${pageTitle}”. Could you please let me know which dates are available?`,
    de: `Hallo Pavel! Ich möchte die Tour „${pageTitle}“ besprechen. Können Sie mir sagen, welche Termine frei sind?`,
    fr: `Bonjour Pavel ! J’aimerais parler de l’excursion « ${pageTitle} ». Pourriez-vous m’indiquer les dates disponibles ?`,
    be: `Добры дзень, Павел! Хачу абмеркаваць экскурсію «${pageTitle}». Падкажыце, калі ласка, якія даты даступныя.`,
    uk: `Добрий день, Павле! Хочу обговорити екскурсію «${pageTitle}». Підкажіть, будь ласка, які дати доступні.`,
    ru: `Здравствуйте, Павел! Хочу обсудить экскурсию «${pageTitle}». Подскажите, пожалуйста, какие даты доступны.`,
  }[lang];
  function scrollToForm() {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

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
          <nav
            className="ml-auto flex flex-wrap items-center justify-end gap-1"
            aria-label="Language"
          >
            {tourPageLanguages.map((code) => (
              <a
                key={code}
                href={`/tours/${page.slug}?lang=${code}`}
                hrefLang={code}
                aria-current={lang === code ? "page" : undefined}
                className={`rounded-md px-2 py-2 text-xs font-extrabold transition sm:px-3 sm:text-sm ${
                  lang === code
                    ? "bg-mosaic-deep text-primary-foreground"
                    : "text-muted-foreground hover:bg-mosaic-mist hover:text-mosaic-deep"
                }`}
              >
                {code.toUpperCase()}
              </a>
            ))}
          </nav>
          <Button
            asChild
            size="icon"
            className="h-11 w-11 shrink-0 touch-manipulation select-none bg-mosaic-leaf transition-transform duration-150 ease-out hover:bg-mosaic-deep active:scale-[0.97] sm:hidden"
          >
            <a href="#contact" aria-label={t.contact} title={t.contact}>
              <MessageCircle aria-hidden />
            </a>
          </Button>
        </div>
      </header>

      <main>
        <section data-hero className="bg-mosaic-mist py-8 sm:py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <a
              href={`/tours?lang=${lang}`}
              className="inline-flex items-center gap-2 text-sm font-bold text-mosaic-ocean hover:text-mosaic-deep"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              {t.back}
            </a>
            <div className="mt-6 grid items-center gap-8 [&>*]:min-w-0 break-words hyphens-auto lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
              <img
                src={image.src}
                alt={image.alt[lang]}
                width={image.portrait ? 960 : 1280}
                height={image.portrait ? 1200 : 960}
                fetchPriority="high"
                className={
                  image.portrait
                    ? "aspect-[4/5] max-h-[42rem] w-full max-w-[33.6rem] justify-self-center rounded-xl object-contain shadow-sm"
                    : "aspect-[4/3] w-full rounded-xl object-cover shadow-sm"
                }
              />
              <div>
                <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-mosaic-ocean">
                  {eyebrow}
                </p>
                <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight text-mosaic-deep sm:text-5xl">
                  {pageTitle}
                </h1>
                <p className="mt-6 text-lg leading-8 text-foreground">{editorial.short}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button
                    asChild
                    size="lg"
                    className="h-auto min-h-11 whitespace-normal bg-mosaic-leaf font-bold hover:bg-mosaic-deep"
                  >
                    <a
                      href={contactUrl("whatsapp", message)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle aria-hidden />
                      {t.whatsapp}
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="h-auto min-h-11 whitespace-normal font-bold"
                  >
                    <a
                      href={contactUrl("telegram", message)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Send aria-hidden />
                      {t.telegram}
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-background py-8">
          <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
            <Fact icon={MapPin} label={t.route} value={tour.route[lang]} />
            <Fact icon={Clock3} label={t.duration} value={getDurationLabel(page, lang)} />
            <Fact icon={Users} label={t.format} value={t.guests} />
            <Fact
              icon={RouteIcon}
              label={t.price}
              value={
                <>
                  <TourPrice id={page.tourId} lang={lang} />
                  <span className="mt-1 block text-xs font-normal leading-5 text-muted-foreground">
                    {tourExtrasNote[lang]}
                  </span>
                  {trailFeeNote(page.tourId, lang) && (
                    <span
                      data-trail-fee
                      className="mt-1 block text-xs font-semibold leading-5 text-mosaic-deep"
                    >
                      {trailFeeNote(page.tourId, lang)}
                    </span>
                  )}
                </>
              }
            />
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:px-8">
            <article>
              <h2 className="font-display text-3xl font-extrabold text-mosaic-deep sm:text-4xl">
                {t.details}
              </h2>
              <div className="mt-7 space-y-5 text-base leading-8 text-foreground sm:text-lg">
                {paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
              <section
                data-tour-church
                className="mt-10 rounded-xl border border-mosaic-deep/10 bg-mosaic-mist p-6"
              >
                <h3 className="flex items-center gap-2 font-display text-2xl font-extrabold text-mosaic-deep">
                  <Church className="h-6 w-6 text-mosaic-roof" aria-hidden="true" />
                  {churchCopy.label[lang]}
                </h3>
                <p className="mt-3 leading-7 text-foreground">{churchCopy.intro[lang]}</p>
                <ul className="mt-5 space-y-4">
                  {churchesForTour(page.tourId).map((church) => (
                    <li key={church.name.en}>
                      <p className="font-bold text-mosaic-deep">{churchLabel(church, lang)}</p>
                      <p className="mt-1 leading-7 text-muted-foreground">{church.note[lang]}</p>
                    </li>
                  ))}
                </ul>
              </section>
            </article>
            <aside className="h-fit rounded-xl border border-mosaic-deep/10 bg-mosaic-mist p-6 lg:sticky lg:top-24">
              <h2 className="font-display text-2xl font-extrabold text-mosaic-deep">
                {t.important}
              </h2>
              <p className="mt-4 leading-7 text-foreground">
                {salesDescriptions[page.tourId]?.[lang] ?? editorial.short}
              </p>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                {salesCopy.checks[lang]}
              </p>
              <p data-child-seat className="mt-4 font-bold leading-6 text-mosaic-leaf">
                {salesCopy.childSeat[lang]}
              </p>
              <Button
                onClick={scrollToForm}
                className="mt-6 h-auto min-h-11 w-full whitespace-normal bg-mosaic-deep font-bold hover:bg-mosaic-ocean"
              >
                {
                  {
                    en: "Send an inquiry",
                    de: "Anfrage senden",
                    fr: "Envoyer une demande",
                    be: "Адправіць заяўку",
                    uk: "Надіслати заявку",
                    ru: "Отправить заявку",
                  }[lang]
                }
              </Button>
            </aside>
          </div>
        </section>

        {page.kind === "cruise" ? (
          <section className="px-4 pb-14 sm:px-6 sm:pb-20 lg:px-8">
            <CruiseGuarantee lang={lang} />
          </section>
        ) : null}

        <section className="bg-mosaic-deep py-12 text-primary-foreground">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-extrabold">{t.transport}</h2>
            <p className="mt-4 max-w-4xl leading-8 text-primary-foreground/85">{t.transportText}</p>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-extrabold text-mosaic-deep">{t.other}</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {relatedPages.map((related) => {
                const relatedTour = salesTours.find((item) => item.id === related.tourId);
                const relatedImage = getTourPageImage(related);
                if (!relatedTour) return null;
                return (
                  <article
                    key={related.slug}
                    className="overflow-hidden rounded-xl border border-border bg-card"
                  >
                    <img
                      src={relatedImage.src}
                      alt={relatedImage.alt[lang]}
                      width={768}
                      height={576}
                      loading="lazy"
                      className={`aspect-[4/3] w-full ${related.tourId === "photo-tour" ? "bg-mosaic-mist object-contain" : "object-cover"}`}
                    />
                    <div className="p-5">
                      <h3 className="font-display text-xl font-extrabold leading-snug text-mosaic-deep">
                        {getPageTitle(related, lang)}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-muted-foreground">
                        {relatedTour.route[lang]}
                      </p>
                      <a
                        href={`/tours/${related.slug}?lang=${lang}`}
                        className="mt-5 inline-flex font-bold text-mosaic-ocean hover:text-mosaic-deep"
                      >
                        {t.viewTour}
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <Reviews lang={lang} />
        <section className="bg-mosaic-mist py-14 sm:py-20">
          <BookingSteps lang={lang} />
          <div className="mt-12">
            <PriceIncludes lang={lang} />
          </div>
          <div className="mt-12">
            <CarBlock lang={lang} />
          </div>
        </section>
        <section className="bg-background py-14 sm:py-20">
          <Faq lang={lang} />
        </section>

        <section id="contact" className="scroll-mt-24 bg-mosaic-mist px-4 py-14 sm:px-6 sm:py-20">
          <SalesInquiryForm
            key={`${lang}-${page.slug}`}
            products={[formTitle]}
            selected={selection}
            onSelect={setSelection}
            mode={page.tourId === "cruise-two" ? "cruise-two" : (page.kind ?? "standard")}
            location="tour_page"
          />
        </section>
      </main>

      <footer className="bg-mosaic-deep px-4 pb-24 pt-10 text-primary-foreground sm:pb-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
          <MosaicLogo compact onDark />
          <p className="text-center text-sm leading-6 text-primary-foreground/75 sm:text-right">
            {t.footer}
            <br />
            <PhotoCreditsLink />
          </p>
        </div>
      </footer>
      <QuickContact onOpenForm={scrollToForm} />
    </div>
  );
}

function Fact({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Clock3;
  label: string;
  value: ReactNode;
}) {
  return (
    <div className="flex min-w-0 items-start gap-3 rounded-xl bg-mosaic-mist/65 p-4">
      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-mosaic-ocean" aria-hidden />
      <div className="min-w-0">
        <p className="text-xs font-extrabold uppercase tracking-wide text-muted-foreground">
          {label}
        </p>
        <div className="mt-1 break-words font-bold leading-6 text-mosaic-deep">{value}</div>
      </div>
    </div>
  );
}
