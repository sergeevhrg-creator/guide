import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, Check, Mail, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MosaicLogo } from "@/components/MosaicLogo";
import { PhotoCreditsLink } from "@/components/PhotoCreditsLink";
import { QuickContact } from "@/components/QuickContact";
import { CustomRouteOffer } from "@/components/CustomRouteOffer";
import { RequestCta } from "@/components/RequestCta";
import { useOpenRequest } from "@/lib/use-open-request";
import { SalesTourCard, TourDetailsDialog } from "@/components/SalesCatalog";
import { LanguageSwitcher, useLang, type Lang } from "@/lib/i18n/lang";
import { CONTACTS, contactUrl, QUICK_INQUIRY } from "@/lib/contacts";
import { mosaicContent } from "@/lib/mosaic-content";
import { heroPriceLine, replyPromise } from "@/lib/trust-content";
import { salesTours, type SalesTour } from "@/lib/sales";

export const Route = createFileRoute("/tours")({
  validateSearch: (search: Record<string, unknown>): { lang?: "en" | "ru" | "be" | "uk" } => {
    const lang = search["lang"];
    return lang === "en" || lang === "ru" || lang === "be" || lang === "uk" ? { lang } : {};
  },
  head: ({ match }) => {
    const lang = match.search.lang ?? "en";
    const seo = {
      en: {
        title: "All Madeira Private Tours & Day Trips | Madeira Mosaic",
        description:
          "16 private Madeira day tours with a local guide for 1–4 guests: Pico do Areeiro sunrise, levadas, Porto Moniz pools, Funchal, wine and cruise shore excursions.",
        keywords:
          "Madeira private tours, Madeira day tours, private guided tours Madeira, Funchal shore excursions, Pico do Areeiro sunrise tour, Porto Moniz Seixal Fanal tour",
      },
      ru: {
        title: "Все экскурсии по Мадейре на русском | Madeira Mosaic",
        description:
          "16 индивидуальных экскурсий по Мадейре с русским гидом для 1–4 гостей: рассвет на Пику-ду-Арейру, левады, Порту-Мониш, Фуншал, вино, экскурсии из порта.",
        keywords:
          "индивидуальные экскурсии на Мадейре, экскурсии по Мадейре на русском языке, русский гид на Мадейре, рассвет на Пику-ду-Арейру, экскурсия по Фуншалу",
      },
      be: {
        title: "Усе экскурсіі па Мадэйры | Madeira Mosaic",
        description:
          "Выберыце індывідуальную экскурсію па Мадэйры для групы да 4 гасцей: горы, акіян, Фуншал, Фанал і іншыя маршруты.",
        keywords:
          "індывідуальныя экскурсіі па Мадэйры, прыватныя туры па Мадэйры, світанак на Pico do Areeiro, экскурсія па Фуншале",
      },
      uk: {
        title: "Усі екскурсії Мадейрою | Madeira Mosaic",
        description:
          "Оберіть індивідуальну екскурсію Мадейрою для групи до 4 гостей: гори, океан, Фуншал, Фанал та інші маршрути.",
        keywords:
          "індивідуальні екскурсії на Мадейрі, приватні тури Мадейрою, світанок на Pico do Areeiro, екскурсія Фуншалом",
      },
    }[lang];
    const canonical = `https://privateguidemadeira.com/tours?lang=${lang}`;
    return {
      meta: [
        { title: seo.title },
        { name: "description", content: seo.description },
        { name: "keywords", content: seo.keywords },
        { property: "og:title", content: seo.title },
        { property: "og:site_name", content: "Madeira Mosaic" },
        { property: "og:description", content: seo.description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: canonical },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [
        { rel: "canonical", href: canonical },
        {
          rel: "alternate",
          hrefLang: "en",
          href: "https://privateguidemadeira.com/tours?lang=en",
        },
        {
          rel: "alternate",
          hrefLang: "ru",
          href: "https://privateguidemadeira.com/tours?lang=ru",
        },
        {
          rel: "alternate",
          hrefLang: "be",
          href: "https://privateguidemadeira.com/tours?lang=be",
        },
        {
          rel: "alternate",
          hrefLang: "uk",
          href: "https://privateguidemadeira.com/tours?lang=uk",
        },
        {
          rel: "alternate",
          hrefLang: "x-default",
          href: "https://privateguidemadeira.com/tours?lang=en",
        },
      ],
    };
  },
  component: ToursPage,
});

const heading = {
  ru: "Все экскурсии по Мадейре",
  en: "All Madeira tours",
  be: "Усе экскурсіі па Мадэйры",
  uk: "Усі екскурсії Мадейрою",
};
const back = { ru: "На главную", en: "Home", be: "На галоўную", uk: "На головну" };
const contactPavelLabel = {
  ru: "Связаться с Павлом",
  en: "Contact Pavel",
  be: "Звязацца з Паўлам",
  uk: "Зв’язатися з Павлом",
} as const;

/** Facts a visitor from an ad needs before writing: who drives, price terms, pick-up. Confirmed by Pavel (see trust-content.ts). */
const trustFacts: Record<Lang, string[]> = {
  en: [
    "Private: only your group in my car, a Volkswagen T-Cross, 1–4 guests",
    "Pick-up at your hotel anywhere on Madeira or at Funchal cruise port",
    "No prepayment: pay on the day, free cancellation",
  ],
  ru: [
    "Только ваша компания в моей машине Volkswagen T-Cross, 1–4 гостя",
    "Заберу из отеля в любой части Мадейры или из круизного порта Фуншала",
    "Без предоплаты: оплата в день поездки, бесплатная отмена",
  ],
  uk: [
    "Лише ваша компанія в моєму авто Volkswagen T-Cross, 1–4 гості",
    "Заберу з готелю в будь-якій частині Мадейри або з круїзного порту Фуншала",
    "Без передоплати: оплата в день поїздки, безкоштовне скасування",
  ],
  be: [
    "Толькі ваша кампанія ў маёй машыне Volkswagen T-Cross, 1–4 госці",
    "Забяру з гатэля ў любой частцы Мадэйры або з круізнага порта Фуншала",
    "Без перадаплаты: аплата ў дзень паездкі, бясплатная адмена",
  ],
};
const guideLine: Record<Lang, string> = {
  en: "Pavel, your local guide and driver",
  ru: "Павел, ваш гид и водитель",
  uk: "Павло, ваш гід і водій",
  be: "Павел, ваш гід і кіроўца",
};
const whatsappCta: Record<Lang, string> = {
  en: "Message Pavel on WhatsApp",
  ru: "Написать Павлу в WhatsApp",
  uk: "Написати Павлу у WhatsApp",
  be: "Напісаць Паўлу ў WhatsApp",
};

function ToursPage() {
  const { lang, setLang } = useLang();
  const search = Route.useSearch();
  useEffect(() => {
    if (search.lang) setLang(search.lang);
  }, [search.lang, setLang]);
  const t = mosaicContent[lang];
  const [selectedTour, setSelectedTour] = useState<SalesTour | null>(null);
  const openRequest = useOpenRequest("tours");
  function openOrder(title?: string, from = "tours") {
    setSelectedTour(null);
    openRequest(title, from);
  }
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/" search={{ lang }} className="min-w-0">
            <MosaicLogo />
          </Link>
          <div className="ml-auto flex items-center gap-3">
            <LanguageSwitcher />
            <Button
              asChild
              size="icon"
              className="h-11 w-11 shrink-0 touch-manipulation select-none bg-mosaic-leaf transition-transform duration-150 ease-out hover:bg-mosaic-deep active:scale-[0.97] sm:hidden"
            >
              <a
                href={`/request?lang=${lang}`}
                onClick={(event) => {
                  event.preventDefault();
                  openOrder(undefined, "tours_header");
                }}
                aria-label={contactPavelLabel[lang]}
                title={contactPavelLabel[lang]}
              >
                <MessageCircle aria-hidden />
              </a>
            </Button>
            <Button
              size="sm"
              className="hidden bg-mosaic-leaf font-bold hover:bg-mosaic-deep sm:inline-flex"
              onClick={() => openOrder(undefined, "tours_header")}
            >
              <Mail />
              {
                {
                  ru: "Оставить заявку",
                  en: "Request a tour",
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
          </div>
        </div>
      </header>
      <main>
        <section className="bg-mosaic-mist py-12 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              to="/"
              search={{ lang }}
              className="inline-flex items-center gap-2 text-sm font-bold text-mosaic-ocean"
            >
              <ArrowLeft className="h-4 w-4" />
              {back[lang]}
            </Link>
            <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-mosaic-deep sm:text-5xl">
              {heading[lang]}
            </h1>
            <p className="mt-5 max-w-3xl leading-7 text-muted-foreground">{t.catalogIntro}</p>
            <div
              data-tours-trust
              className="mt-6 grid gap-5 rounded-xl border border-border bg-background p-5 shadow-sm sm:p-6 lg:grid-cols-[auto_1fr_auto] lg:items-center"
            >
              <div className="flex items-center gap-3">
                <img
                  src="/assets/pavel-carapuca.jpg"
                  alt={guideLine[lang]}
                  width={64}
                  height={64}
                  className="h-16 w-16 shrink-0 rounded-full object-cover"
                />
                <p className="font-display text-sm font-extrabold text-mosaic-deep lg:max-w-40">
                  {guideLine[lang]}
                </p>
              </div>
              <div className="grid gap-2">
                <p className="font-extrabold text-mosaic-deep">{heroPriceLine[lang]}</p>
                <ul className="grid gap-1 text-sm leading-6 text-muted-foreground">
                  {trustFacts[lang].map((fact) => (
                    <li key={fact} className="flex gap-2">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-mosaic-leaf" aria-hidden />
                      {fact}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid gap-2">
                <Button asChild size="lg" className="bg-mosaic-leaf font-bold hover:bg-mosaic-deep">
                  <a
                    href={contactUrl("whatsapp", QUICK_INQUIRY[lang])}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle />
                    {whatsappCta[lang]}
                  </a>
                </Button>
                <p className="text-center text-xs font-semibold text-mosaic-deep">
                  {replyPromise[lang]}
                </p>
              </div>
            </div>
            <div
              data-sales-grid
              className="mt-10 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-4"
            >
              {salesTours.map((tour) => (
                <SalesTourCard
                  key={tour.id}
                  tour={tour}
                  onDetails={() => setSelectedTour(tour)}
                  onDiscuss={(title) => openOrder(title, "tours_catalog")}
                />
              ))}
            </div>
            <CustomRouteOffer
              className="mt-6"
              onDiscuss={(title) => openOrder(title, "tours_custom_route")}
            />
          </div>
        </section>
        <section id="contact" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24">
          <RequestCta onOpen={() => openOrder(undefined, "tours_bottom")} />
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
            <PhotoCreditsLink />
          </p>
        </div>
      </footer>
      <TourDetailsDialog
        tour={selectedTour}
        onClose={() => setSelectedTour(null)}
        onDiscuss={(title) => openOrder(title, "tours_tour_dialog")}
      />
      <QuickContact onOpenForm={() => openOrder(undefined, "tours_quick_contact")} />
    </div>
  );
}
