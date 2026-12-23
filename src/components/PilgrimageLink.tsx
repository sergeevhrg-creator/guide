import { useLang, type Lang } from "@/lib/i18n/lang";
import { track } from "@/lib/tracking";

/** Pavel's pilgrimage site. It is in Russian only, so the other languages say so. */
export const PILGRIMAGE_URL = "https://orthodoxpilgrims.com/";

const footerLabel: Record<Lang, string> = {
  ru: "Православные паломничества",
  uk: "Православні паломництва (російською)",
  be: "Праваслаўныя паломніцтвы (па-руску)",
  en: "Orthodox pilgrimages (in Russian)",
  de: "Orthodoxe Pilgerreisen (auf Russisch)",
  fr: "Pèlerinages orthodoxes (en russe)",
};

const aboutCopy: Record<Lang, { text: string; link: string }> = {
  ru: {
    text: "Я ещё вожу группы по святым местам: Афон, Святая Земля, Бари, Кипр.",
    link: "Паломнические поездки с отцом Павлом",
  },
  uk: {
    text: "Я також вожу групи святими місцями: Афон, Свята Земля, Барі, Кіпр.",
    link: "Паломницькі поїздки з отцем Павлом (сайт російською)",
  },
  be: {
    text: "Я таксама ваджу групы па святых месцах: Афон, Святая Зямля, Бары, Кіпр.",
    link: "Паломніцкія паездкі з айцом Паўлам (сайт па-руску)",
  },
  en: {
    text: "I also lead groups to holy places: Mount Athos, the Holy Land, Bari and Cyprus.",
    link: "Orthodox pilgrimages with Father Pavel (site in Russian)",
  },
  de: {
    text: "Ich begleite auch Gruppen zu heiligen Stätten: Athos, Heiliges Land, Bari und Zypern.",
    link: "Orthodoxe Pilgerreisen mit Vater Pavel (Website auf Russisch)",
  },
  fr: {
    text: "J’accompagne aussi des groupes vers les lieux saints : mont Athos, Terre sainte, Bari et Chypre.",
    link: "Pèlerinages orthodoxes avec le père Pavel (site en russe)",
  },
};

/** Footer link, shown next to Instagram and photo credits. */
export function PilgrimageLink({ className = "" }: { className?: string }) {
  const { lang } = useLang();
  return (
    <a
      href={PILGRIMAGE_URL}
      target="_blank"
      rel="noopener"
      onClick={() => track("cta_click", { cta_location: "footer_pilgrimage", lang })}
      className={`underline underline-offset-4 hover:text-primary-foreground ${className}`}
    >
      {footerLabel[lang]}
    </a>
  );
}

/** One line under Pavel's introduction on the home page. */
export function PilgrimageNote({ lang }: { lang: Lang }) {
  const t = aboutCopy[lang];
  return (
    <p className="mt-4 border-l-2 border-mosaic-gold pl-3 text-sm leading-6 text-foreground/75">
      {t.text}{" "}
      <a
        href={PILGRIMAGE_URL}
        target="_blank"
        rel="noopener"
        onClick={() => track("cta_click", { cta_location: "home_pavel_pilgrimage", lang })}
        className="font-bold text-mosaic-deep underline underline-offset-4 hover:text-mosaic-ocean"
      >
        {t.link}
      </a>
    </p>
  );
}
