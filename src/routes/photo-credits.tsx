import { SiteHeader } from "@/components/SiteHeader";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ExternalLink } from "lucide-react";

import { useLang } from "@/lib/i18n/lang";
import { imageCredits, isOwnPhoto } from "@/lib/image-credits";

export const Route = createFileRoute("/photo-credits")({
  head: () => ({
    meta: [
      { title: "Photo credits — Madeira Mosaic" },
      {
        name: "description",
        content: "Sources, authors and licenses for photographs in the Madeira Mosaic guide.",
      },
      { property: "og:title", content: "Photo credits — Madeira Mosaic" },
      {
        property: "og:description",
        content: "Photograph authors, source links and licenses for Madeira Mosaic.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://privateguidemadeira.com/photo-credits" }],
  }),
  component: PhotoCreditsPage,
});

const copy = {
  en: {
    title: "Photo credits",
    intro:
      "Photographs on this site that were not taken by Pavel, with their authors, sources and licences.",
    back: "Back to home",
    source: "Source",
    license: "License",
  },
  de: {
    title: "Bildnachweise",
    intro:
      "Fotos auf dieser Website, die nicht von Pavel stammen, mit Urhebern, Quellen und Lizenzen.",
    back: "Zurück zur Startseite",
    source: "Quelle",
    license: "Lizenz",
  },
  fr: {
    title: "Crédits photo",
    intro: "Photos de ce site qui ne sont pas de Pavel, avec leurs auteurs, sources et licences.",
    back: "Retour à l’accueil",
    source: "Source",
    license: "Licence",
  },
  be: {
    title: "Аўтары фотаздымкаў",
    intro: "Фотаздымкі на сайце, зробленыя не Паўлам, з аўтарамі, крыніцамі і ліцэнзіямі.",
    back: "На галоўную",
    source: "Крыніца",
    license: "Ліцэнзія",
  },
  uk: {
    title: "Автори фотографій",
    intro: "Фотографії на сайті, зроблені не Павлом, з авторами, джерелами та ліцензіями.",
    back: "На головну",
    source: "Джерело",
    license: "Ліцензія",
  },
  ru: {
    title: "Фотографии",
    intro: "Фотографии на сайте, снятые не Павлом, с авторами, источниками и лицензиями.",
    back: "На главную",
    source: "Источник",
    license: "Лицензия",
  },
} as const;

function PhotoCreditsPage() {
  const { lang } = useLang();
  const t = copy[lang];
  return (
    <div className="min-h-screen bg-mosaic-mist">
      <SiteHeader from="credits_header" />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-mosaic-ocean">
          <ArrowLeft className="h-4 w-4" />
          {t.back}
        </Link>
        <h1 className="mt-7 font-display text-4xl font-extrabold text-mosaic-deep sm:text-6xl">
          {t.title}
        </h1>
        <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">{t.intro}</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {Object.values(imageCredits)
            .filter((credit) => !isOwnPhoto(credit))
            .map((credit) => (
              <article
                key={credit.id}
                className="overflow-hidden rounded-md bg-card shadow-[0_12px_34px_-24px_var(--shadow-color)]"
              >
                <img
                  src={credit.src}
                  alt={credit.alt[lang]}
                  className="aspect-[16/9] w-full object-cover"
                  loading="lazy"
                />
                <div className="p-5">
                  <h2 className="font-display text-lg font-extrabold text-mosaic-deep">
                    {credit.slot[lang]}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">© {credit.author}</p>
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-mosaic-ocean">
                    <a
                      href={credit.sourceUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 underline underline-offset-4"
                    >
                      {t.source}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={credit.licenseUrl || credit.sourceUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="underline underline-offset-4"
                    >
                      {t.license}: {credit.license}
                    </a>
                  </div>
                </div>
              </article>
            ))}
        </div>
      </main>
    </div>
  );
}
