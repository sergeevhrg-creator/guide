import type { Lang } from "@/lib/i18n/lang";

/**
 * Real guest reviews only, each with the guest's permission (and for the photo too).
 * The block on the site stays hidden while this list is empty; never add invented reviews.
 *
 * photo: a file in public/assets/reviews/, e.g. "/assets/reviews/anna.webp" (square, ~200×200).
 * Without a photo the card shows the guest's initials.
 */
export type Review = {
  name: string;
  /** City or country, e.g. "Москва" or "London". */
  from?: string;
  photo?: string;
  /** Review text in the language the guest wrote it. */
  text: string;
  /** Language of the text; shown to every visitor, labelled when it differs from the page. */
  lang: Lang;
  /** Tour or month, e.g. "Пико-ду-Арейру, октябрь 2026". */
  trip?: string;
};

export const REVIEWS: Review[] = [
  {
    name: "Sophie Bennett",
    photo: "/assets/reviews/sophie-bennett.webp",
    lang: "en",
    text: "I’d already spent two days in Funchal and thought I’d seen most of the old town. Ten minutes into our walk, we turned down a lane I’d passed twice without noticing. You told me why the old shop doors were so wide, and after that I kept spotting them everywhere. I’m usually the first person to get bored on a guided walk, so that came as a bit of a surprise.",
  },
];

export const reviewsCopy: Record<
  Lang,
  { title: string; lead: string; demo: string; demoName: string; demoText: string }
> = {
  ru: {
    title: "Отзывы гостей",
    lead: "Что говорят те, кого Павел уже возил по Мадейре.",
    demo: "Пример карточки — здесь будет настоящий отзыв",
    demoName: "Имя гостя",
    demoText: "Здесь будет текст отзыва гостя: 2–4 предложения о поездке.",
  },
  en: {
    title: "Guest reviews",
    lead: "What travellers Pavel has already shown around Madeira say.",
    demo: "Sample card — a real review goes here",
    demoName: "Guest name",
    demoText: "The guest's review goes here: 2–4 sentences about the trip.",
  },
  be: {
    title: "Водгукі гасцей",
    lead: "Што кажуць тыя, каго Павел ужо вазіў па Мадэйры.",
    demo: "Прыклад карткі — тут будзе сапраўдны водгук",
    demoName: "Імя госця",
    demoText: "Тут будзе тэкст водгуку госця: 2–4 сказы пра паездку.",
  },
  uk: {
    title: "Відгуки гостей",
    lead: "Що кажуть ті, кого Павло вже возив Мадейрою.",
    demo: "Приклад картки — тут буде справжній відгук",
    demoName: "Ім’я гостя",
    demoText: "Тут буде текст відгуку гостя: 2–4 речення про поїздку.",
  },
};

/** "Анна Петрова" → "АП"; one word → first letter. */
export function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

/** Reviews in the page language first, then the rest in list order. */
export function reviewsForLang(reviews: Review[], lang: Lang): Review[] {
  return [...reviews.filter((r) => r.lang === lang), ...reviews.filter((r) => r.lang !== lang)];
}
