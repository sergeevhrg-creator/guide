import { useEffect, useState } from "react";
import { ChevronRight, Clock3, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TourPrice } from "@/components/TourPrice";
import {
  SalesTourCard,
  TourArt,
  discussRoute,
  tourDuration,
  tourTitle,
} from "@/components/SalesCatalog";
import { useLang, type Lang } from "@/lib/i18n/lang";
import { mosaicContent } from "@/lib/mosaic-content";
import { salesTours, type SalesTour } from "@/lib/sales";
import { getTourPageSlug } from "@/lib/tour-pages";

type Text = Record<Lang, string>;

/** The three routes most visitors ask for first: east, west and north coast, the mountains. */
export const topRoutes: Array<{ id: string; area: Text }> = [
  {
    id: "east-north",
    area: {
      ru: "Восток",
      uk: "Схід",
      be: "Усход",
      en: "The east",
      de: "Der Osten",
      fr: "L’est",
    },
  },
  {
    id: "family-west",
    area: {
      ru: "Запад и север",
      uk: "Захід і північ",
      be: "Захад і поўнач",
      en: "West & north coast",
      de: "Westen & Nordküste",
      fr: "Ouest & côte nord",
    },
  },
  {
    id: "sunrise",
    area: {
      ru: "Горы",
      uk: "Гори",
      be: "Горы",
      en: "The mountains",
      de: "Die Berge",
      fr: "Les montagnes",
    },
  },
];

const topTitle: Text = {
  ru: "Три главных маршрута",
  uk: "Три головні маршрути",
  be: "Тры галоўныя маршруты",
  en: "The three routes guests choose most",
  de: "Die drei beliebtesten Routen",
  fr: "Les trois itinéraires les plus demandés",
};
const topLead: Text = {
  ru: "С них начинают почти все, кто впервые на Мадейре.",
  uk: "З них починають майже всі, хто вперше на Мадейрі.",
  be: "З іх пачынаюць амаль усе, хто ўпершыню на Мадэйры.",
  en: "Almost everyone on Madeira for the first time starts with one of these.",
  de: "Fast alle, die zum ersten Mal auf Madeira sind, beginnen mit einer dieser Routen.",
  fr: "Presque tous ceux qui découvrent Madère commencent par l’un d’eux.",
};

function findTour(id: string): SalesTour | undefined {
  return salesTours.find((tour) => tour.id === id);
}

/** Prototype switch for choosing the layout on a preview: ?layout=b shows the compact strip. */
export function useHomeLayout(): "a" | "b" {
  const [layout, setLayout] = useState<"a" | "b">("a");
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("layout") === "b") setLayout("b");
  }, []);
  return layout;
}

/** Variant A: a section of three full tour cards right after the hero. */
export function TopRoutesCards({ onDiscuss }: { onDiscuss: (title: string) => void }) {
  const { lang } = useLang();
  return (
    <section id="top-routes" className="scroll-mt-20 bg-mosaic-mist py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-extrabold text-mosaic-deep sm:text-4xl">
          {topTitle[lang]}
        </h2>
        <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">{topLead[lang]}</p>
        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {topRoutes.map(({ id, area }) => {
            const tour = findTour(id);
            if (!tour) return null;
            return (
              <div key={id} className="flex flex-col">
                <span className="mb-2 text-sm font-extrabold uppercase tracking-wide text-mosaic-roof">
                  {area[lang]}
                </span>
                <SalesTourCard tour={tour} onDetails={() => {}} onDiscuss={onDiscuss} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Variant B: three compact tiles that overlap the bottom of the hero. */
export function TopRoutesStrip({ onDiscuss }: { onDiscuss: (title: string) => void }) {
  const { lang } = useLang();
  const t = mosaicContent[lang];
  return (
    <section
      id="top-routes"
      className="relative z-20 -mt-10 scroll-mt-20 px-4 sm:-mt-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl rounded-2xl bg-background p-4 shadow-xl sm:p-6">
        <h2 className="font-display text-2xl font-extrabold text-mosaic-deep sm:text-3xl">
          {topTitle[lang]}
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {topRoutes.map(({ id, area }) => {
            const tour = findTour(id);
            if (!tour) return null;
            const slug = getTourPageSlug(tour.id);
            return (
              <article
                key={id}
                data-top-route={id}
                className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-border"
              >
                <div className="relative h-44 overflow-hidden [&>div]:!aspect-auto [&>div]:h-full [&>div>div:last-child]:hidden [&>img]:!aspect-auto [&>img]:h-full">
                  <TourArt tour={tour} />
                  <span className="absolute left-3 top-3 rounded-full bg-mosaic-deep/85 px-3 py-1 text-xs font-extrabold uppercase text-white">
                    {area[lang]}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-display text-lg font-extrabold leading-snug text-mosaic-deep">
                    {tourTitle(tour, lang)}
                  </h3>
                  <p className="mt-2 flex items-center gap-2 text-sm font-bold">
                    <Clock3 className="h-4 w-4 text-mosaic-ocean" />
                    {tourDuration(tour, lang)}
                  </p>
                  <p className="mt-1 text-mosaic-deep">
                    <TourPrice id={tour.id} lang={lang} />
                  </p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-4">
                    {slug && (
                      <Button asChild variant="outline" size="sm">
                        <a href={`/tours/${slug}?lang=${lang}`}>
                          {t.details}
                          <ChevronRight />
                        </a>
                      </Button>
                    )}
                    <Button
                      size="sm"
                      className="bg-mosaic-deep hover:bg-mosaic-ocean"
                      onClick={() => onDiscuss(tourTitle(tour, lang))}
                    >
                      {discussRoute[lang]}
                      <MessageCircle />
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Ready-made sets of three tours for the most common situations. */
export const routeCollections: Array<{ id: string; label: Text; tours: string[] }> = [
  {
    id: "cruise",
    label: {
      ru: "С круизного лайнера",
      uk: "З круїзного лайнера",
      be: "З круізнага лайнера",
      en: "From a cruise ship",
      de: "Vom Kreuzfahrtschiff",
      fr: "Depuis un bateau de croisière",
    },
    tours: ["cruise-one", "funchal", "camara"],
  },
  {
    id: "kids",
    label: {
      ru: "С детьми",
      uk: "З дітьми",
      be: "З дзецьмі",
      en: "With children",
      de: "Mit Kindern",
      fr: "Avec des enfants",
    },
    tours: ["family-west", "screen-free", "curral"],
  },
  {
    id: "hikes",
    label: {
      ru: "Горы и левады",
      uk: "Гори й левади",
      be: "Горы і левады",
      en: "Mountains & levadas",
      de: "Berge & Levadas",
      fr: "Montagnes & levadas",
    },
    tours: ["pico-ruivo", "levada-25-fontes", "caldeirao-verde"],
  },
  {
    id: "half-day",
    label: {
      ru: "На полдня",
      uk: "На пів дня",
      be: "На паўдня",
      en: "Half a day",
      de: "Ein halber Tag",
      fr: "Une demi-journée",
    },
    tours: ["funchal", "food", "balcoes"],
  },
];

const collectionsTitle: Text = {
  ru: "Подборки под ваш случай",
  uk: "Добірки під ваш випадок",
  be: "Падборкі пад ваш выпадак",
  en: "Picked for your situation",
  de: "Passend zu Ihrer Reise",
  fr: "Sélections selon votre séjour",
};

export function RouteCollections({
  onDiscuss,
  onDetails,
}: {
  onDiscuss: (title: string) => void;
  onDetails: (tour: SalesTour) => void;
}) {
  const { lang } = useLang();
  const [active, setActive] = useState("cruise");
  const collection = routeCollections.find((c) => c.id === active);
  if (!collection) return null;
  return (
    <div data-route-collections>
      <h3 className="font-display text-2xl font-extrabold text-mosaic-deep">
        {collectionsTitle[lang]}
      </h3>
      <div role="tablist" className="mt-4 flex flex-wrap gap-2">
        {routeCollections.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={c.id === active}
            onClick={() => setActive(c.id)}
            className={`rounded-full border px-4 py-2 text-sm font-extrabold transition-colors ${
              c.id === active
                ? "border-mosaic-deep bg-mosaic-deep text-white"
                : "border-border bg-background text-mosaic-deep hover:border-mosaic-deep"
            }`}
          >
            {c.label[lang]}
          </button>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
        {collection.tours.map((id) => {
          const tour = findTour(id);
          if (!tour) return null;
          return (
            <SalesTourCard
              key={id}
              tour={tour}
              onDetails={() => onDetails(tour)}
              onDiscuss={onDiscuss}
            />
          );
        })}
      </div>
    </div>
  );
}
