import { GuideDownload } from "@/components/GuideDownload";
import { localizedSeoLinks } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronRight, Menu, Mail, MessageCircle, Phone, Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MosaicLogo } from "@/components/MosaicLogo";
import { MadeiraHeroMotion } from "@/components/MadeiraHeroMotion";
import { PhotoCreditsLink } from "@/components/PhotoCreditsLink";
import { InstagramLink } from "@/components/InstagramLink";
import { LanguageSwitcher, useLang } from "@/lib/i18n/lang";
import { heroPriceLine, replyPromise } from "@/lib/trust-content";
import { Reviews, VideoReviews } from "@/components/Reviews";
import { BookingSteps, Faq, PriceIncludes, CarBlock } from "@/components/TrustBlocks";
import { CONTACTS, contactUrl, QUICK_INQUIRY } from "@/lib/contacts";
import { pavelImages } from "@/lib/poster-assets";
import { imageCredits } from "@/lib/image-credits";
import { mosaicContent } from "@/lib/mosaic-content";
import { salesTours, type SalesTour } from "@/lib/sales";
import { salesCopy } from "@/lib/sales-copy";
import { pavelIntroductionRu } from "@/lib/sales-editorial";
import {
  SalesTourCard,
  TourDetailsDialog,
  featuredTourIds,
  transportNote,
  introduction,
  introductionTitle,
} from "@/components/SalesCatalog";
import { QuickContact } from "@/components/QuickContact";
import { CustomRouteOffer } from "@/components/CustomRouteOffer";
import { RequestCta } from "@/components/RequestCta";
import { useOpenRequest } from "@/lib/use-open-request";
export const Route = createFileRoute("/")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { lang?: "en" | "ru" | "be" | "uk" | "de" | "fr" } => {
    const lang = search["lang"];
    return lang === "en" ||
      lang === "ru" ||
      lang === "be" ||
      lang === "uk" ||
      lang === "de" ||
      lang === "fr"
      ? { lang }
      : {};
  },
  head: ({ match }) => {
    const lang = match.search.lang ?? "en";
    const seo = {
      en: {
        title: "Madeira Private Tours & Shore Excursions with a Local Guide",
        description:
          "Private Madeira tours and Funchal shore excursions with local guide Pavel for 1–4 guests: mountains, levadas, ocean pools, Funchal. Own route: €40/hour.",
        keywords:
          "Madeira private tours, private guided tours Madeira, Madeira day tours, Funchal private tours, Funchal shore excursions, Pico do Areeiro sunrise tour",
      },
      de: {
        title: "Private Touren auf Madeira & Landausflüge mit lokalem Guide",
        description:
          "Private Touren auf Madeira und Landausflüge ab Funchal mit Guide Pavel für 1–4 Gäste, auf Englisch: Berge, Levadas, Naturpools, Funchal. Eigene Route: 40 €/Stunde.",
        keywords:
          "Madeira private Touren, Madeira Ausflüge, Madeira Tagestouren, privater Guide Madeira, Landausflug Funchal, Pico do Areeiro Sonnenaufgang Tour",
      },
      fr: {
        title: "Excursions privées à Madère avec un guide local",
        description:
          "Excursions privées à Madère et escales à Funchal avec Pavel, guide local (excursion en anglais), pour 1 à 4 personnes : montagne, levadas, piscines naturelles, Funchal. Itinéraire libre : 40 €/h.",
        keywords:
          "excursion privée Madère, guide privé Madère, visite guidée Madère, excursions Funchal, excursion escale Funchal, lever du soleil Pico do Areeiro",
      },
      ru: {
        title: "Экскурсии на Мадейре на русском — частный гид Павел",
        description:
          "Индивидуальные экскурсии по Мадейре на русском языке с гидом Павлом для 1–4 гостей: горы, левады, океан, Фуншал, экскурсии из порта. Свой маршрут — 40 €/час.",
        keywords:
          "индивидуальные экскурсии на Мадейре, экскурсии на Мадейре на русском языке, частные экскурсии по Мадейре, экскурсия из порта Фуншал",
      },
      be: {
        title: "Экскурсіі па Мадэйры па-беларуску — гід Павел | Madeira Mosaic",
        description:
          "Індывідуальныя экскурсіі па Мадэйры па-беларуску з гідам Паўлам для 1–4 гасцей: горы, левады, акіян, Фуншал. Свой маршрут — 40 € / гадзіна.",
        keywords:
          "індывідуальныя экскурсіі па Мадэйры, экскурсіі па Мадэйры, беларускамоўны гід на Мадэйры, прыватныя туры па Мадэйры",
      },
      uk: {
        title: "Індивідуальні екскурсії Мадейрою з гідом | Madeira Mosaic",
        description:
          "Індивідуальні екскурсії Мадейрою з гідом Павлом для 1–4 гостей: гори, левади, океан, Фуншал, екскурсії з порту. Свій маршрут — 40 € / година.",
        keywords:
          "індивідуальні екскурсії на Мадейрі, екскурсії на Мадейрі, приватні тури Мадейрою, екскурсія з порту Фуншал",
      },
    }[lang];
    const canonical = `https://privateguidemadeira.com/?lang=${lang}`;
    return {
      meta: [
        { title: seo.title },
        {
          name: "description",
          content: seo.description,
        },
        { name: "keywords", content: seo.keywords },
        { property: "og:title", content: seo.title },
        { property: "og:site_name", content: "Madeira Mosaic" },
        {
          property: "og:description",
          content: seo.description,
        },
        { property: "og:type", content: "website" },
        { property: "og:url", content: canonical },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [
        // Hero photo is the largest element on phones: fetch it before scripts and styles finish.
        { rel: "preload", as: "image", href: "/assets/pico-arieiro.webp", fetchPriority: "high" },
        ...localizedSeoLinks("/", lang),
      ],
    };
  },
  component: HomePage,
});

const contactPavelLabel = {
  en: "Contact Pavel",
  de: "Pavel kontaktieren",
  fr: "Contacter Pavel",
  be: "Звязацца з Паўлам",
  uk: "Зв’язатися з Павлом",
  ru: "Связаться с Павлом",
} as const;

const brandDescriptor = {
  en: "Madeira Mosaic — private Madeira tours with Pavel.",
  de: "Madeira Mosaic — private Touren auf Madeira mit Pavel.",
  fr: "Madeira Mosaic — excursions privées à Madère avec Pavel.",
  be: "Madeira Mosaic («Мадэйра Мазаіка») — прыватныя экскурсіі па востраве з Паўлам.",
  uk: "Madeira Mosaic («Мадейра Мозаїка») — приватні екскурсії островом із Павлом.",
  ru: "Madeira Mosaic («Мадейра Мозаика») — индивидуальные экскурсии по острову с Павлом.",
} as const;

const sevenDayLabel = {
  en: "7 DAYS",
  de: "7 TAGE",
  fr: "7 JOURS",
  be: "7 ДЗЁН",
  uk: "7 ДНІВ",
  ru: "7 ДНЕЙ",
} as const;

function HomePage() {
  const { lang, setLang } = useLang();
  const t = mosaicContent[lang];
  const search = Route.useSearch();
  useEffect(() => {
    if (search.lang) setLang(search.lang);
  }, [search.lang, setLang]);
  const [selectedTour, setSelectedTour] = useState<SalesTour | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const mobileNavButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavContainerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!mobileNavOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileNavOpen(false);
        mobileNavButtonRef.current?.focus();
      }
    };
    const closeOnPointerDown = (event: PointerEvent) => {
      if (!mobileNavContainerRef.current?.contains(event.target as Node)) setMobileNavOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnPointerDown);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnPointerDown);
    };
  }, [mobileNavOpen]);
  const featured = featuredTourIds
    .map((id) => salesTours.find((x) => x.id === id))
    .filter((x): x is SalesTour => x !== undefined);
  const programs = [t.products[2], t.products[1]].filter((p) => p !== undefined);
  const openRequest = useOpenRequest("home");
  function openOrder(title?: string, from = "home") {
    setSelectedTour(null);
    openRequest(title, from);
  }
  const pavelParagraphs = (lang === "ru" ? pavelIntroductionRu : introduction[lang]).split("\n\n");
  const pavelCta = {
    ru: "Подобрать экскурсию с Павлом",
    en: "Plan a tour with Pavel",
    de: "Tour mit Pavel planen",
    fr: "Préparer une excursion avec Pavel",
    be: "Падабраць экскурсію з Паўлам",
    uk: "Підібрати екскурсію з Павлом",
  }[lang];
  const pavelCall = {
    ru: "Позвонить",
    en: "Call",
    de: "Anrufen",
    fr: "Appeler",
    be: "Патэлефанаваць",
    uk: "Зателефонувати",
  }[lang];
  const pavelMore = {
    ru: "Подробнее о Павле",
    en: "More about Pavel",
    de: "Mehr über Pavel",
    fr: "En savoir plus sur Pavel",
    be: "Больш пра Паўла",
    uk: "Докладніше про Павла",
  }[lang];
  const mobileMenuLabel = {
    ru: "Меню",
    en: "Menu",
    de: "Menü",
    fr: "Menu",
    be: "Меню",
    uk: "Меню",
  }[lang];
  const mobileMenuCloseLabel = {
    ru: "Закрыть меню",
    en: "Close menu",
    de: "Menü schließen",
    fr: "Fermer le menu",
    be: "Закрыць меню",
    uk: "Закрити меню",
  }[lang];
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:flex sm:px-6 lg:px-8">
          <a href="#top" className="min-w-0">
            <MosaicLogo />
          </a>
          <nav
            className="ml-auto hidden gap-5 text-sm font-bold lg:flex"
            aria-label="Main navigation"
          >
            <a href="#pavel">{t.nav[3]}</a>
            <a href="#tours">{t.nav[0]}</a>
            <a href="#products">{t.nav[1]}</a>
            <Link to="/madeira-guide" search={{ lang }}>
              {t.nav[2]}
            </Link>
          </nav>
          <div
            ref={mobileNavContainerRef}
            className="relative ml-auto flex items-center gap-2 lg:ml-0"
          >
            <LanguageSwitcher />
            <Button
              ref={mobileNavButtonRef}
              type="button"
              size="icon"
              variant="outline"
              className="shrink-0 lg:hidden"
              aria-label={mobileNavOpen ? mobileMenuCloseLabel : mobileMenuLabel}
              aria-expanded={mobileNavOpen}
              aria-controls="mobile-main-navigation"
              onClick={() => setMobileNavOpen((open) => !open)}
            >
              {mobileNavOpen ? <X aria-hidden /> : <Menu aria-hidden />}
            </Button>
            <Button
              size="sm"
              className="hidden bg-mosaic-leaf font-bold hover:bg-mosaic-deep sm:inline-flex"
              onClick={() => openOrder(undefined, "home_header")}
            >
              <Mail />
              {
                {
                  ru: "Оставить заявку",
                  en: "Request a tour",
                  de: "Tour anfragen",
                  fr: "Demander une excursion",
                  be: "Пакінуць заяўку",
                  uk: "Залишити заявку",
                }[lang]
              }
            </Button>
            <Button
              asChild
              size="sm"
              variant="outline"
              className="hidden shrink-0 border-mosaic-leaf font-bold text-mosaic-deep hover:bg-mosaic-mist sm:inline-flex"
            >
              <a href={CONTACTS.whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle />
                WhatsApp
              </a>
            </Button>
            <Button
              asChild
              size="icon"
              variant="outline"
              className="hidden h-9 w-9 shrink-0 border-mosaic-deep/20 text-mosaic-deep hover:bg-mosaic-mist sm:inline-flex"
            >
              <a
                href={contactUrl("telegram", QUICK_INQUIRY[lang])}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                title="Telegram"
              >
                <Send aria-hidden />
              </a>
            </Button>
            {mobileNavOpen && (
              <nav
                id="mobile-main-navigation"
                aria-label={mobileMenuLabel}
                className="absolute right-0 top-[calc(100%+0.75rem)] z-50 grid w-[min(20rem,calc(100vw-2rem))] gap-1 rounded-xl border border-border bg-background p-2 text-sm font-bold shadow-xl lg:hidden"
              >
                <a
                  href="#pavel"
                  onClick={() => setMobileNavOpen(false)}
                  className="rounded-lg px-4 py-3 hover:bg-mosaic-mist focus-visible:bg-mosaic-mist"
                >
                  {t.nav[3]}
                </a>
                <a
                  href="#tours"
                  onClick={() => setMobileNavOpen(false)}
                  className="rounded-lg px-4 py-3 hover:bg-mosaic-mist focus-visible:bg-mosaic-mist"
                >
                  {t.nav[0]}
                </a>
                <a
                  href="#products"
                  onClick={() => setMobileNavOpen(false)}
                  className="rounded-lg px-4 py-3 hover:bg-mosaic-mist focus-visible:bg-mosaic-mist"
                >
                  {t.nav[1]}
                </a>
                <Link
                  to="/madeira-guide"
                  search={{ lang }}
                  onClick={() => setMobileNavOpen(false)}
                  className="rounded-lg px-4 py-3 hover:bg-mosaic-mist focus-visible:bg-mosaic-mist"
                >
                  {t.nav[2]}
                </Link>
                <a
                  href={`/request?lang=${lang}`}
                  onClick={(event) => {
                    event.preventDefault();
                    setMobileNavOpen(false);
                    openOrder(undefined, "home_menu");
                  }}
                  className="mt-1 flex min-h-11 touch-manipulation select-none items-center gap-2 rounded-lg bg-mosaic-leaf px-4 py-3 text-primary-foreground transition-transform duration-150 ease-out hover:bg-mosaic-deep focus-visible:bg-mosaic-deep active:scale-[0.97]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  {contactPavelLabel[lang]}
                </a>
              </nav>
            )}
          </div>
        </div>
      </header>
      <main>
        <section
          id="top"
          data-hero
          className="relative min-h-[min(680px,80svh)] overflow-hidden text-primary-foreground"
        >
          <MadeiraHeroMotion />
          <div className="absolute inset-0 bg-gradient-to-r from-mosaic-deep/90 via-mosaic-deep/45 to-transparent" />
          <div className="relative mx-auto flex min-h-[min(680px,80svh)] max-w-7xl items-end px-4 pb-12 pt-20 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <a
                href="#pavel"
                data-hero-guide
                className="mb-6 inline-flex items-center gap-3 rounded-full bg-mosaic-deep/55 py-1.5 pl-1.5 pr-4 backdrop-blur-sm hover:bg-mosaic-deep/75"
              >
                <img
                  src={pavelImages.portrait}
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-full object-cover object-top"
                />
                <span className="text-left text-sm leading-5">
                  <span className="block font-extrabold">
                    {
                      {
                        en: "Hi, I’m Pavel — your guide",
                        de: "Hallo, ich bin Pavel — Ihr Guide",
                        fr: "Bonjour, je suis Pavel — votre guide",
                        be: "Прывітанне, я Павел — ваш гід",
                        uk: "Вітаю, я Павло — ваш гід",
                        ru: "Здравствуйте, я Павел — ваш гид",
                      }[lang]
                    }
                  </span>
                  <span className="block text-primary-foreground/80">
                    {
                      {
                        en: "I live on Madeira and show guests around the island myself",
                        de: "Ich lebe auf Madeira und zeige Gästen die Insel selbst — auf Englisch",
                        fr: "Je vis à Madère et je fais moi-même découvrir l’île à mes visiteurs, en anglais",
                        be: "Жыву на Мадэйры і сам вазію гасцей па востраве",
                        uk: "Живу на Мадейрі й сам вожу гостей островом",
                        ru: "Живу на Мадейре и сам вожу гостей по острову",
                      }[lang]
                    }
                  </span>
                </span>
              </a>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-1 w-12 bg-mosaic-flower" />
                <span className="text-sm font-extrabold uppercase text-primary-foreground/90">
                  {t.heroSub}
                </span>
              </div>
              <h1 className="font-display text-4xl font-extrabold leading-[1.04] sm:text-7xl">
                {t.heroTitle}
              </h1>
              <p className="mt-6 max-w-2xl text-lg font-medium leading-8 text-primary-foreground/90 sm:text-xl">
                {t.heroText}
              </p>
              <p
                data-hero-price
                className="mt-5 inline-flex rounded-full bg-primary-foreground/15 px-4 py-2 text-sm font-extrabold text-primary-foreground sm:text-base"
              >
                {heroPriceLine[lang]}
              </p>
              <p className="mt-3 max-w-2xl text-sm font-semibold leading-6 text-primary-foreground/80">
                {brandDescriptor[lang]}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="h-13 bg-mosaic-flower px-6 font-extrabold text-mosaic-deep hover:bg-primary-foreground"
                >
                  <a href="#tours">
                    {t.toursCta}
                    <ArrowRight />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-13 border-primary-foreground/70 bg-primary-foreground/10 px-6 font-extrabold text-primary-foreground hover:bg-primary-foreground hover:text-mosaic-deep"
                >
                  <a
                    href={`/request?lang=${lang}`}
                    onClick={(event) => {
                      event.preventDefault();
                      openOrder(undefined, "home_hero");
                    }}
                  >
                    {t.journeyCta}
                    <ChevronRight />
                  </a>
                </Button>
              </div>
              <p className="mt-4 text-xs font-semibold text-primary-foreground/80">
                {
                  {
                    en: "Tell Pavel what you would like to see, and he’ll personally suggest a fitting route.",
                    de: "Sagen Sie Pavel, was Sie sehen möchten, und er schlägt Ihnen persönlich eine passende Route vor.",
                    fr: "Dites à Pavel ce que vous aimeriez voir, et il vous proposera personnellement un itinéraire adapté.",
                    be: "Раскажыце Паўлу, што хочаце ўбачыць, — ён асабіста прапануе прыдатны маршрут.",
                    uk: "Розкажіть Павлу, що хочете побачити, — він особисто запропонує відповідний маршрут.",
                    ru: "Расскажите Павлу, что хотите увидеть, — он лично предложит подходящий маршрут.",
                  }[lang]
                }{" "}
                {replyPromise[lang]}
              </p>
            </div>
          </div>
        </section>

        <section id="pavel" className="scroll-mt-20 bg-background py-16 sm:py-24">
          <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
            <div className="grid gap-3 lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-border bg-mosaic-mist p-3 shadow-sm sm:p-4">
                <img
                  src={pavelImages.portrait}
                  alt={
                    {
                      en: "Pavel Sergeev in Madeira",
                      de: "Pavel Sergeev auf Madeira",
                      fr: "Pavel Sergeev à Madère",
                      be: "Павел Сяргееў на Мадэйры",
                      uk: "Павло Сергєєв на Мадейрі",
                      ru: "Павел Сергеев на Мадейре",
                    }[lang]
                  }
                  className="block h-auto w-full rounded-xl object-contain"
                  loading="lazy"
                  width="1450"
                  height="1085"
                />
              </div>
              <div
                className="grid grid-cols-2 gap-3"
                aria-label={
                  lang === "ru" ? "Мадейра глазами Павла" : "Madeira through Pavel's eyes"
                }
              >
                <img
                  src={imageCredits["pico-arieiro"].src}
                  alt={lang === "ru" ? "Горы Мадейры" : "Madeira mountains"}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
                <img
                  src={imageCredits["home-coast"].src}
                  alt={lang === "ru" ? "Побережье Мадейры" : "Madeira coast"}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
              </div>
            </div>
            <div className="flex min-w-0 flex-col justify-center lg:col-span-7 lg:py-2">
              <SectionHeading label={t.aboutLabel} title={introductionTitle[lang]} />
              <div className="mt-4 space-y-3 text-[0.95rem] leading-6 text-foreground/75">
                {pavelParagraphs.slice(0, 2).map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {t.aboutPoints.map((point) => (
                  <span
                    key={point}
                    className="rounded-full border border-mosaic-ocean/20 bg-mosaic-mist px-4 py-2 text-sm font-extrabold text-mosaic-deep"
                  >
                    {point}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                <Button
                  onClick={() => openOrder(undefined, "home_pavel")}
                  className="h-auto min-h-11 whitespace-normal bg-mosaic-deep py-3 text-center font-bold hover:bg-mosaic-ocean"
                >
                  {pavelCta}
                  <ArrowRight />
                </Button>
                <div className="flex flex-wrap gap-3">
                  <Button
                    asChild
                    variant="outline"
                    className="h-auto min-h-11 whitespace-normal border-mosaic-deep/25 py-3 text-center font-bold text-mosaic-deep hover:bg-mosaic-mist"
                  >
                    <a
                      href={contactUrl("whatsapp", QUICK_INQUIRY[lang])}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle />
                      WhatsApp
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="ghost"
                    className="h-auto min-h-11 whitespace-normal py-3 text-center font-bold text-mosaic-deep hover:bg-mosaic-mist"
                  >
                    <a
                      href={contactUrl("telegram", QUICK_INQUIRY[lang])}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Send />
                      Telegram
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="ghost"
                    className="h-auto min-h-11 whitespace-normal py-3 text-center font-bold text-mosaic-deep hover:bg-mosaic-mist"
                  >
                    <a
                      href={CONTACTS.phoneUrl}
                      aria-label={`${pavelCall}: ${CONTACTS.phoneNumber}`}
                    >
                      <Phone />
                      {pavelCall}
                    </a>
                  </Button>
                </div>
              </div>
              {pavelParagraphs.length > 2 && (
                <details className="group mt-6 rounded-xl border border-border bg-card p-4">
                  <summary className="cursor-pointer list-none font-bold text-mosaic-deep marker:hidden">
                    {pavelMore}
                    <ChevronRight className="ml-1 inline h-4 w-4 transition-transform group-open:rotate-90" />
                  </summary>
                  <div className="mt-4 space-y-3 text-[0.95rem] leading-6 text-foreground/75">
                    {pavelParagraphs.slice(2).map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>
                </details>
              )}
              <p className="mt-4 border-l-2 border-mosaic-gold pl-3 text-sm leading-6 text-foreground/75">
                {transportNote[lang]}
              </p>
            </div>
          </div>
        </section>

        <section id="tours" className="scroll-mt-40 bg-mosaic-mist py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading label={t.catalogLabel} title={t.catalogTitle} />
            <p className="mt-5 max-w-3xl leading-7 text-muted-foreground">{t.catalogIntro}</p>
            <div
              data-sales-grid
              className="mt-10 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 auto-rows-fr"
            >
              {featured.map((tour) => (
                <SalesTourCard
                  key={tour.id}
                  tour={tour}
                  onDetails={() => setSelectedTour(tour)}
                  onDiscuss={(title) => openOrder(title, "home_catalog")}
                />
              ))}
            </div>
            <CustomRouteOffer
              className="mt-6"
              onDiscuss={(title) => openOrder(title, "home_custom_route")}
            />
            <div className="mt-10 flex justify-center">
              <Button
                asChild
                size="lg"
                className="bg-mosaic-deep font-extrabold hover:bg-mosaic-ocean"
              >
                <Link to="/tours" search={{ lang }}>
                  {allToursLabel[lang]}
                  <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </section>
        <div className="bg-background px-4 pt-16 sm:px-6 sm:pt-24">
          <div className="mx-auto max-w-5xl">
            <GuideDownload location="home" />
          </div>
        </div>
        <section id="guide" className="scroll-mt-24 bg-background py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5">
              <SectionHeading label={t.guideLabel} title={t.guideTitle} />
              <p className="mt-5 max-w-xl leading-7 text-muted-foreground">{t.guideText}</p>
              <Button
                asChild
                size="lg"
                className="mt-7 bg-mosaic-deep font-extrabold hover:bg-mosaic-ocean"
              >
                <Link to="/madeira-guide" search={{ lang }}>
                  {t.guideLink}
                  <ArrowRight />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-3 lg:col-span-7" aria-label={t.guideTitle}>
              <img
                src={imageCredits["seixal"].src}
                alt={imageCredits["seixal"].alt[lang]}
                loading="lazy"
                className="col-span-2 aspect-[16/7] w-full rounded-2xl object-cover"
              />
              <img
                src={imageCredits["food"].src}
                alt={imageCredits["food"].alt[lang]}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
              <img
                src={imageCredits["fireworks"].src}
                alt={imageCredits["fireworks"].alt[lang]}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </section>
        <section id="products" className="scroll-mt-40 bg-background py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading label={sevenDayLabel[lang]} title={salesCopy.programs[lang]} />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {programs.map((p, i) => (
                <article
                  key={p.title}
                  className="flex min-w-0 flex-col overflow-hidden rounded-md border border-border bg-card"
                >
                  <img
                    src={imageCredits[i === 0 ? "fanal" : "seixal"].src}
                    alt={imageCredits[i === 0 ? "fanal" : "seixal"].alt[lang]}
                    loading="lazy"
                    className="aspect-[7/5] w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-2xl font-extrabold text-mosaic-deep">
                      {p.title}
                    </h3>
                    <p className="mt-4 leading-7 text-muted-foreground">{p.body}</p>
                    <strong className="mt-5 text-mosaic-deep">{salesCopy.request[lang]}</strong>
                    <div className="mt-auto flex flex-wrap gap-3 pt-6">
                      <Button asChild variant="outline">
                        <Link
                          to={i === 0 ? "/week-of-silence" : "/return-to-what-matters"}
                          search={{ lang }}
                        >
                          {t.details}
                          <ChevronRight />
                        </Link>
                      </Button>
                      <Button
                        onClick={() => openOrder(p.title, "home_programs")}
                        className="bg-mosaic-deep hover:bg-mosaic-ocean"
                      >
                        {salesCopy.discuss[lang]}
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <VideoReviews lang={lang} />
        <Reviews lang={lang} />
        <section id="booking" className="scroll-mt-40 bg-mosaic-mist py-16 sm:py-20">
          <BookingSteps lang={lang} />
          <div className="mt-12">
            <PriceIncludes lang={lang} />
          </div>
          <div className="mt-12">
            <CarBlock lang={lang} />
          </div>
        </section>
        <section id="faq" className="scroll-mt-40 bg-background py-16 sm:py-20">
          <Faq lang={lang} />
        </section>
        <section id="contact" className="scroll-mt-40 bg-mosaic-mist px-4 py-16 sm:px-6 sm:py-24">
          <RequestCta onOpen={() => openOrder(undefined, "home_bottom")} />
        </section>
      </main>
      <footer className="bg-mosaic-deep px-4 pb-24 pt-10 text-primary-foreground sm:pb-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
          <MosaicLogo compact onDark />
          <p className="text-center text-sm leading-6 text-primary-foreground/75 sm:text-right">
            {t.footer}
            <br />
            {t.footerNote}
            <br />
            <InstagramLink /> · <PhotoCreditsLink />
          </p>
        </div>
      </footer>
      <TourDetailsDialog
        tour={selectedTour}
        onClose={() => setSelectedTour(null)}
        onDiscuss={(title) => openOrder(title, "home_tour_dialog")}
      />
      <QuickContact onOpenForm={() => openOrder(undefined, "home_quick_contact")} />
    </div>
  );
}
function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div>
      <p className="text-xs font-extrabold uppercase text-mosaic-ocean">{label}</p>
      <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold leading-tight text-mosaic-deep sm:text-5xl">
        {title}
      </h2>
    </div>
  );
}

const allToursLabel = {
  ru: "Посмотреть все экскурсии",
  en: "View all tours",
  de: "Alle Touren ansehen",
  fr: "Voir toutes les excursions",
  be: "Паглядзець усе экскурсіі",
  uk: "Переглянути всі екскурсії",
};
