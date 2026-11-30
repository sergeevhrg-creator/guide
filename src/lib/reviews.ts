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
  {
    name: "Martin Keller",
    photo: "/assets/reviews/martin-keller.webp",
    lang: "en",
    text: "Low cloud was sitting over the ridge when we set off. You gave us two options, explained what the footing would be like on each, and let us decide. We took the lower trail and stopped by a levada, where you showed us how the little gates divert the water. I appreciated how calmly you changed the plan and how clearly you explained things along the way.",
  },
  {
    name: "Olena Kovalenko",
    from: "Ukraine",
    photo: "/assets/reviews/olena-kovalenko.webp",
    lang: "en",
    trip: "Family holiday",
    text: "About an hour in, my youngest went very quiet, which usually means we have ten minutes before everything falls apart. You spotted it before I did and suggested a snack break. Later, you asked the children to look for a little channel carrying water beside the path, and suddenly they were racing to tell us where it went. My daughter still brings up that walk when we look through our holiday photos.",
  },
  {
    name: "Daniel Costa",
    photo: "/assets/reviews/daniel-costa.webp",
    lang: "en",
    text: "We drove straight past the viewpoint I’d pinned. A few minutes later you pulled over, and we took a path down to an old stone landing right by the sea. There were two people fishing and that was about it. I’d been to Madeira before, and I still spent the drive back wondering how many places like that I’d gone right past.",
  },
  {
    name: "Eva van Dijk",
    photo: "/assets/reviews/eva-van-dijk.webp",
    lang: "en",
    text: "I mentioned at the start that I was a little worried about the hills. You found us a gentler way through the village and paused whenever there was somewhere to sit. At one of those stops you told me how people used to get their produce down to the coast, and we ended up talking about what life must have been like before the roads. I felt very well looked after, and I never felt that I was holding you up.",
  },
  {
    name: "Алексей Морозов",
    from: "Россия",
    photo: "/assets/reviews/alexey-morozov.webp",
    lang: "ru",
    text: "Я обычно сам езжу по островам, но на Мадейре решил взять экскурсию и теперь рад, что так сделал. Больше всего запомнилось, как мы свернули с дороги и вышли к старой тропе между террасами — я бы сам этот поворот точно пропустил. Вы показали, как вода доходит до участков, и рассказали, зачем здесь до сих пор ухаживают за этими каналами. Я по дороге задал, наверное, вопросов двадцать, и ни разу не почувствовал, что мы куда-то спешим. Если бы друзья собрались на Мадейру, я бы дал им ваш контакт.",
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
