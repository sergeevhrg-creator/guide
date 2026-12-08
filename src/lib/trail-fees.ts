import type { Lang } from "@/lib/i18n/lang";

/**
 * Official access fees for Madeira's classified walking trails (PR), per non-resident guest.
 * 2026: IFCN general fee 4.50 €, PR1 10.50 € (visitmadeira.com FAQ).
 * From 1 April 2027: Portaria n.º 662/2026, JORAM I Série n.º 213 of 25 Nov 2026 —
 * general 7.50 € (incl. Vereda do Areeiro up to Pedra Rija), 15 € for Pico Ruivo,
 * Ponta de São Lourenço, Caldeirão Verde and Balcões, 18 € for the full Vereda do Areeiro
 * and the Rabaçal network (25 Fontes). Paid online in advance on SIMplifica.
 */
export type TrailFee = {
  /** Trail code shown to guests, e.g. "PR11". */
  trail: string;
  now: number;
  from2027: number;
  /** The walk is an option on this tour, so the fee applies only if guests choose it. */
  optional?: boolean;
  /** Extra detail for the 2027 price, e.g. which section it covers. */
  note2027?: Record<Lang, string>;
};

export const TRAIL_FEES: Record<string, TrailFee> = {
  sunrise: {
    trail: "PR1",
    now: 10.5,
    from2027: 7.5,
    optional: true,
    note2027: {
      en: "up to the Pedra Rija viewpoint",
      de: "bis zum Aussichtspunkt Pedra Rija",
      fr: "jusqu’au belvédère de Pedra Rija",
      be: "да агляднай пляцоўкі Педра-Рыжа",
      uk: "до оглядового майданчика Педра-Ріжа",
      ru: "до смотровой Педра-Рижа",
    },
  },
  balcoes: { trail: "PR11", now: 4.5, from2027: 15 },
  "east-north": { trail: "PR8", now: 4.5, from2027: 15, optional: true },
  "levada-25-fontes": { trail: "PR6", now: 4.5, from2027: 18 },
  "pico-ruivo": { trail: "PR1", now: 10.5, from2027: 18 },
  "caldeirao-verde": { trail: "PR9", now: 4.5, from2027: 15 },
};

export function formatFee(amount: number, lang: Lang): string {
  const fixed = Number.isInteger(amount) ? String(amount) : amount.toFixed(2);
  return lang === "en" ? `€${fixed}` : `${fixed.replace(".", ",")} €`;
}

/** One-line fee note for a tour card or tour page, or null when the tour uses no paid trail. */
export function trailFeeNote(tourId: string, lang: Lang): string | null {
  const fee = TRAIL_FEES[tourId];
  if (!fee) return null;
  const now = formatFee(fee.now, lang);
  const later = formatFee(fee.from2027, lang);
  const note = fee.note2027 ? ` (${fee.note2027[lang]})` : "";
  const t = {
    en: {
      lead: fee.optional ? `If we walk trail ${fee.trail}: ` : `Trail fee ${fee.trail}: `,
      body: `${now} per person, paid online on SIMplifica. From 1 April 2027: ${later}${note}.`,
    },
    de: {
      lead: fee.optional ? `Wenn wir den Weg ${fee.trail} gehen: ` : `Weggebühr ${fee.trail}: `,
      body: `${now} pro Person, online bei SIMplifica zu zahlen. Ab 1. April 2027: ${later}${note}.`,
    },
    fr: {
      lead: fee.optional
        ? `Si nous empruntons le sentier ${fee.trail} : `
        : `Droit d’accès au sentier ${fee.trail} : `,
      body: `${now} par personne, à payer en ligne sur SIMplifica. À partir du 1er avril 2027 : ${later}${note}.`,
    },
    be: {
      lead: fee.optional ? `Калі ідзём па сцежцы ${fee.trail}: ` : `Збор за сцежку ${fee.trail}: `,
      body: `${now} з чалавека, аплата анлайн на SIMplifica. З 1 красавіка 2027 — ${later}${note}.`,
    },
    uk: {
      lead: fee.optional ? `Якщо йдемо стежкою ${fee.trail}: ` : `Збір за стежку ${fee.trail}: `,
      body: `${now} з особи, оплата онлайн на SIMplifica. З 1 квітня 2027 — ${later}${note}.`,
    },
    ru: {
      lead: fee.optional ? `Если идём по тропе ${fee.trail}: ` : `Сбор за тропу ${fee.trail}: `,
      body: `${now} с человека, оплата онлайн на SIMplifica. С 1 апреля 2027 — ${later}${note}.`,
    },
  }[lang];
  return t.lead + t.body;
}
