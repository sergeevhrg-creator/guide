import { ArrowRight } from "lucide-react";
import type { Lang } from "@/lib/i18n/lang";
import { track } from "@/lib/tracking";

/** The retreat programme lives on its own site; RU/UK/BE open the Russian page, others the English one. */
export const RETREAT_URL: Record<Lang, string> = {
  ru: "https://retreat.orthodoxmadeira.com/",
  uk: "https://retreat.orthodoxmadeira.com/",
  be: "https://retreat.orthodoxmadeira.com/",
  en: "https://retreat.orthodoxmadeira.com/en/",
  de: "https://retreat.orthodoxmadeira.com/en/",
  fr: "https://retreat.orthodoxmadeira.com/en/",
};

const copy: Record<
  Lang,
  { kicker: string; title: string; text: string; facts: string[]; button: string; alt: string }
> = {
  ru: {
    kicker: "Сайт программы ретрита",
    title: "Неделя тишины: программа по дням, даты групп и цены",
    text: "Всё о ретрите — на отдельном сайте: как устроен каждый день, ближайшие группы, что входит в стоимость, и форма заявки.",
    facts: ["7 дней в Машику", "группа от 3 до 16 человек", "от 700 € за неделю"],
    button: "Перейти на сайт ретрита",
    alt: "Павел с крестом и книгой на скалах у океана на Мадейре",
  },
  uk: {
    kicker: "Сайт програми ретриту",
    title: "Тиждень тиші: програма по днях, дати груп і ціни",
    text: "Усе про ретрит — на окремому сайті (російською): як влаштований кожен день, найближчі групи, що входить у вартість, і форма заявки.",
    facts: ["7 днів у Машику", "група від 3 до 16 осіб", "від 700 € за тиждень"],
    button: "Перейти на сайт ретриту",
    alt: "Павло з хрестом і книгою на скелях біля океану на Мадейрі",
  },
  be: {
    kicker: "Сайт праграмы рэтрыту",
    title: "Тыдзень цішыні: праграма па днях, даты груп і цэны",
    text: "Усё пра рэтрыт — на асобным сайце (па-руску): як уладкаваны кожны дзень, бліжэйшыя групы, што ўваходзіць у кошт, і форма заяўкі.",
    facts: ["7 дзён у Машыку", "група ад 3 да 16 чалавек", "ад 700 € за тыдзень"],
    button: "Перайсці на сайт рэтрыту",
    alt: "Павел з крыжам і кнігай на скалах ля акіяна на Мадэйры",
  },
  en: {
    kicker: "The retreat's own website",
    title: "A Week of Silence: day-by-day programme, group dates and prices",
    text: "Everything about the retreat is on its own website: how each day runs, upcoming groups, what the price includes, and the application form.",
    facts: ["7 days in Machico", "groups of 3 to 16", "from €700 for the week"],
    button: "Go to the retreat website",
    alt: "Pavel holding a cross and a book on the rocks by the ocean in Madeira",
  },
  de: {
    kicker: "Eigene Website des Retreats",
    title: "Woche der Stille: Programm Tag für Tag, Gruppentermine und Preise",
    text: "Alles zum Retreat steht auf einer eigenen Website (auf Englisch): wie jeder Tag abläuft, die nächsten Gruppen, was im Preis enthalten ist, und das Anmeldeformular.",
    facts: ["7 Tage in Machico", "Gruppen von 3 bis 16", "ab 700 € pro Woche"],
    button: "Zur Website des Retreats",
    alt: "Pavel mit Kreuz und Buch auf den Felsen am Ozean auf Madeira",
  },
  fr: {
    kicker: "Le site de la retraite",
    title: "Semaine du silence : programme jour par jour, dates des groupes et prix",
    text: "Tout sur la retraite se trouve sur son propre site (en anglais) : le déroulement de chaque journée, les prochains groupes, ce que comprend le prix et le formulaire d’inscription.",
    facts: ["7 jours à Machico", "groupes de 3 à 16 personnes", "à partir de 700 € la semaine"],
    button: "Aller sur le site de la retraite",
    alt: "Pavel tenant une croix et un livre sur les rochers au bord de l’océan à Madère",
  },
};

export function RetreatBanner({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const url = RETREAT_URL[lang];
  return (
    <section className="bg-background px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8" data-retreat-banner>
      <a
        href={url}
        target="_blank"
        rel="noopener"
        onClick={() => track("cta_click", { cta_location: "retreat_banner", lang })}
        className="group mx-auto grid max-w-7xl overflow-hidden rounded-2xl border-2 border-mosaic-flower bg-mosaic-deep text-primary-foreground shadow-xl transition hover:border-amber-300 md:grid-cols-[2fr_3fr]"
      >
        <img
          src="/assets/retreat-week-of-silence.webp"
          alt={t.alt}
          width={1200}
          height={630}
          loading="eager"
          className="h-56 w-full object-cover md:h-full"
        />
        <div className="flex flex-col justify-center gap-4 p-6 sm:p-10">
          <p className="text-sm font-extrabold uppercase tracking-wide text-amber-200">
            {t.kicker}
          </p>
          <h2 className="font-display text-2xl font-extrabold leading-tight sm:text-4xl">
            {t.title}
          </h2>
          <p className="max-w-2xl leading-7 text-primary-foreground/85">{t.text}</p>
          <ul className="flex flex-wrap gap-2 text-sm font-bold">
            {t.facts.map((fact) => (
              <li key={fact} className="rounded-full bg-primary-foreground/15 px-3 py-1">
                {fact}
              </li>
            ))}
          </ul>
          <span className="mt-2 inline-flex min-h-12 w-fit items-center gap-2 rounded-md bg-amber-300 px-6 text-base font-extrabold text-mosaic-deep transition group-hover:bg-primary-foreground">
            {t.button}
            <ArrowRight className="h-5 w-5" aria-hidden />
          </span>
          <span className="text-sm text-primary-foreground/70">retreat.orthodoxmadeira.com</span>
        </div>
      </a>
    </section>
  );
}
