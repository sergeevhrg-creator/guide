import { useEffect, useState } from "react";
import { Quote } from "lucide-react";
import { track } from "@/lib/tracking";
import type { Lang } from "@/lib/i18n/lang";
import {
  REVIEWS,
  VIDEO_REVIEWS,
  type VideoReview,
  initials,
  localizeReview,
  reviewsCopy,
  reviewsForLang,
  type Review,
} from "@/lib/reviews";

const langLabel: Record<Lang, string> = {
  ru: "RU",
  en: "EN",
  de: "DE",
  fr: "FR",
  be: "BE",
  uk: "UK",
};

/** ?reviews=demo shows empty sample cards so the layout can be checked before real reviews exist. */
function useDemo() {
  const [demo, setDemo] = useState(false);
  useEffect(() => {
    setDemo(new URLSearchParams(window.location.search).get("reviews") === "demo");
  }, []);
  return demo;
}

function Avatar({ review }: { review: Review }) {
  if (review.photo) {
    return (
      <img
        src={review.photo}
        alt={review.name}
        width={56}
        height={56}
        loading="lazy"
        className="h-14 w-14 shrink-0 rounded-full object-cover"
      />
    );
  }
  return (
    <span
      aria-hidden
      className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-mosaic-flower font-display text-lg font-extrabold text-mosaic-deep"
    >
      {initials(review.name)}
    </span>
  );
}

function Card({
  review,
  lang,
  demoLabel,
}: {
  review: Review;
  lang: Lang;
  demoLabel?: string | undefined;
}) {
  const view = localizeReview(review, lang);
  return (
    <figure
      className={`flex h-full flex-col rounded-2xl border bg-card p-6 ${
        demoLabel ? "border-dashed border-mosaic-ocean/40" : "border-border"
      }`}
    >
      {demoLabel && (
        <p className="mb-3 text-xs font-bold uppercase tracking-wide text-mosaic-ocean">
          {demoLabel}
        </p>
      )}
      <Quote className="h-6 w-6 text-mosaic-flower" aria-hidden />
      <blockquote lang={view.textLang} className="mt-3 flex-1 leading-7 text-foreground">
        {view.text}
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <Avatar review={review} />
        <span className="min-w-0">
          <span className="block font-bold text-mosaic-deep">{view.name}</span>
          {(view.from || view.trip) && (
            <span className="block text-sm text-muted-foreground">
              {[view.from, view.trip].filter(Boolean).join(" · ")}
            </span>
          )}
        </span>
        {view.textLang !== lang && (
          <span className="ml-auto rounded bg-mosaic-mist px-2 py-0.5 text-xs font-bold text-mosaic-deep">
            {langLabel[view.textLang]}
          </span>
        )}
      </figcaption>
      {view.translatedFrom && (
        <p className="mt-3 text-xs text-muted-foreground">
          {reviewsCopy[lang].translated} · {langLabel[view.translatedFrom]}
        </p>
      )}
    </figure>
  );
}

const videoLabel: Record<Lang, string> = {
  ru: "Видеоотзыв",
  uk: "Відеовідгук",
  be: "Відэаводгук",
  en: "Video review",
  de: "Video-Bewertung",
  fr: "Avis vidéo",
};

function VideoCard({ review, lang }: { review: VideoReview; lang: Lang }) {
  const pick = (v: Partial<Record<Lang, string>>) => v[lang] ?? v.en ?? v.ru ?? "";
  return (
    <figure className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card">
      <video
        src={review.src}
        poster={review.poster}
        controls
        playsInline
        preload="none"
        className="aspect-[9/16] w-full bg-black object-cover"
        aria-label={`${videoLabel[lang]}: ${pick(review.who)}`}
        onPlay={() => track("cta_click", { cta_location: "video_review", lang })}
      />
      <figcaption className="p-5">
        <p className="text-xs font-bold uppercase tracking-wide text-mosaic-ocean">
          {videoLabel[lang]}
        </p>
        <p className="mt-2 leading-7 text-foreground">{pick(review.quote)}</p>
        <p className="mt-3 font-bold text-mosaic-deep">{pick(review.who)}</p>
        <p className="text-sm text-muted-foreground">{pick(review.trip)}</p>
      </figcaption>
    </figure>
  );
}

const videoCopy: Record<Lang, { title: string; lead: string }> = {
  ru: { title: "Видеоотзывы", lead: "Гости записали сами, прямо на экскурсии." },
  uk: { title: "Відеовідгуки", lead: "Гості записали самі, просто на екскурсії." },
  be: { title: "Відэаводгукі", lead: "Госці запісалі самі, проста на экскурсіі." },
  en: { title: "Video reviews", lead: "Recorded by guests themselves, right on the tour." },
  de: {
    title: "Video-Bewertungen",
    lead: "Von den Gästen selbst aufgenommen, direkt auf der Tour.",
  },
  fr: {
    title: "Avis vidéo",
    lead: "Enregistrés par les voyageurs eux-mêmes, pendant l’excursion.",
  },
};

/** Video reviews block, shown above the text reviews; renders nothing while the list is empty. */
export function VideoReviews({ lang }: { lang: Lang }) {
  if (VIDEO_REVIEWS.length === 0) return null;
  const t = videoCopy[lang];
  return (
    <section id="video-reviews" className="scroll-mt-40 bg-background pt-16 sm:pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-extrabold text-mosaic-deep">{t.title}</h2>
        <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">{t.lead}</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VIDEO_REVIEWS.map((v) => (
            <VideoCard key={v.src} review={v} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Guest reviews; renders nothing until real reviews are added to src/lib/reviews.ts. */
export function Reviews({ lang }: { lang: Lang }) {
  const demo = useDemo();
  const t = reviewsCopy[lang];
  const real = reviewsForLang(REVIEWS, lang);
  if (real.length === 0 && !demo) return null;

  const sample: Review = { name: t.demoName, text: t.demoText, lang };
  const cards = real.length > 0 ? real : demo ? [sample, sample, sample] : [];

  return (
    <section
      id="reviews"
      className="scroll-mt-40 bg-background pb-16 pt-8 sm:pb-20 sm:pt-10"
      data-reviews
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-extrabold text-mosaic-deep">{t.title}</h2>
        <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">{t.lead}</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((review, i) => (
            <Card
              key={`${review.name}-${i}`}
              review={review}
              lang={lang}
              demoLabel={real.length === 0 ? t.demo : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
