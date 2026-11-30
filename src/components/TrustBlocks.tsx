import { Car } from "lucide-react";
import type { Lang } from "@/lib/i18n/lang";
import {
  bookingSteps,
  bookingTitle,
  cruiseGuarantee,
  faqItems,
  faqJsonLd,
  faqTitle,
  priceIncludes,
  carBlock,
} from "@/lib/trust-content";

export function BookingSteps({ lang }: { lang: Lang }) {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" data-booking-steps>
      <h2 className="font-display text-3xl font-extrabold text-mosaic-deep">
        {bookingTitle[lang]}
      </h2>
      <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {bookingSteps.map((step, i) => (
          <li key={i} className="rounded-xl border border-border bg-card p-5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-mosaic-flower font-extrabold text-mosaic-deep">
              {i + 1}
            </span>
            <h3 className="mt-4 font-display text-lg font-extrabold text-mosaic-deep">
              {step.title[lang]}
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.body[lang]}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function CruiseGuarantee({ lang }: { lang: Lang }) {
  return (
    <div
      className="mx-auto max-w-7xl rounded-2xl border-2 border-mosaic-flower bg-card p-6 sm:p-8"
      data-cruise-guarantee
    >
      <h2 className="font-display text-2xl font-extrabold text-mosaic-deep sm:text-3xl">
        {cruiseGuarantee.title[lang]}
      </h2>
      <ul className="mt-5 grid gap-3">
        {cruiseGuarantee.points.map((point, i) => (
          <li key={i} className="flex gap-3 leading-7">
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-mosaic-flower" aria-hidden />
            <span>{point[lang]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Faq({ lang }: { lang: Lang }) {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8" data-faq>
      <h2 className="font-display text-3xl font-extrabold text-mosaic-deep">{faqTitle[lang]}</h2>
      <div className="mt-8 divide-y divide-border rounded-xl border border-border bg-card">
        {faqItems.map((item, i) => (
          <details key={i} className="group p-5">
            <summary className="cursor-pointer list-none font-bold text-mosaic-deep marker:hidden">
              <span className="flex items-center justify-between gap-4">
                {item.q[lang]}
                <span className="text-mosaic-ocean transition group-open:rotate-45" aria-hidden>
                  +
                </span>
              </span>
            </summary>
            <p className="mt-3 leading-7 text-muted-foreground">{item.a[lang]}</p>
          </details>
        ))}
      </div>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(lang)) }}
      />
    </div>
  );
}

export function PriceIncludes({ lang }: { lang: Lang }) {
  const t = priceIncludes;
  const list = (title: string, items: typeof t.included, mark: string, tone: string) => (
    <div className="rounded-xl border border-border bg-card p-5">
      <h3 className="font-display text-lg font-extrabold text-mosaic-deep">{title}</h3>
      <ul className="mt-3 grid gap-2">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2 leading-6">
            <span aria-hidden className={`shrink-0 font-extrabold ${tone}`}>
              {mark}
            </span>
            <span>{item[lang]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" data-price-includes>
      <h2 className="font-display text-2xl font-extrabold text-mosaic-deep sm:text-3xl">
        {t.title[lang]}
      </h2>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {list(t.includedTitle[lang], t.included, "✓", "text-mosaic-leaf")}
        {list(t.excludedTitle[lang], t.excluded, "–", "text-muted-foreground")}
      </div>
    </div>
  );
}

export function CarBlock({ lang }: { lang: Lang }) {
  const t = carBlock;
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" data-car-block>
      <div className="grid gap-6 rounded-2xl border border-border bg-card p-6 sm:p-8 md:grid-cols-[auto_1fr] md:items-start">
        {t.photo ? (
          <img
            src={t.photo}
            alt="Volkswagen T-Cross"
            loading="lazy"
            className="h-40 w-full rounded-xl object-cover md:h-44 md:w-72"
          />
        ) : (
          <span className="grid h-16 w-16 place-items-center rounded-full bg-mosaic-mist text-mosaic-ocean">
            <Car className="h-8 w-8" aria-hidden />
          </span>
        )}
        <div>
          <h2 className="font-display text-2xl font-extrabold text-mosaic-deep sm:text-3xl">
            {t.title[lang]}
          </h2>
          <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">{t.lead[lang]}</p>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {t.points.map((point, i) => (
              <li key={i} className="flex gap-2 leading-6">
                <span aria-hidden className="shrink-0 font-extrabold text-mosaic-leaf">
                  ✓
                </span>
                <span>{point[lang]}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
