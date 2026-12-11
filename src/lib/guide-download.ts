import type { Lang } from "@/lib/i18n/lang";

/** Set after a successful signup, so a returning visitor sees the download link straight away. */
export const GUIDE_SUBSCRIBED_KEY = "mm_guide_subscribed";

/** PDFs that exist in /public/guides. Languages without one show no offer. */
const PDFS: Partial<Record<Lang, string>> = {
  ru: "/guides/madeira-guide-madeira-mosaic-ru.pdf",
  uk: "/guides/madeira-guide-madeira-mosaic-ru.pdf",
  be: "/guides/madeira-guide-madeira-mosaic-ru.pdf",
};

export function guidePdfFor(lang: Lang): string | null {
  return PDFS[lang] ?? null;
}

export function validEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

/** International number: optional +, 8–15 digits, spaces/dashes/brackets allowed. */
export function validWhatsApp(value: string): boolean {
  const digits = value.replace(/[\s\-().]/g, "");
  return /^\+?\d{8,15}$/.test(digits);
}

type Copy = {
  kicker: string;
  title: string;
  text: string;
  points: string[];
  name: string;
  email: string;
  whatsapp: string;
  consent: string;
  privacy: string;
  button: string;
  sending: string;
  invalid: string;
  failed: string;
  done: string;
  download: string;
};

const ru: Copy = {
  kicker: "Бесплатный PDF · 22 страницы",
  title: "Полный путеводитель по Мадейре",
  text: "Всё, что Павел рассказывает гостям в машине, — в одном файле. Оставьте контакты, и ссылка на скачивание появится сразу.",
  points: [
    "Маршруты на 3, 5 и 7 дней",
    "Погода по высотам и сезонам, что надеть",
    "Что попробовать: блюда, рыба, фрукты, понша, Мишлен",
    "Пляжи на карте, левады и сборы за тропы 2026–2027",
    "Что делать, если самолёт не сел из-за ветра",
  ],
  name: "Имя",
  email: "Email",
  whatsapp: "WhatsApp с кодом страны",
  consent:
    "Согласен(на) получить путеводитель и полезные советы о Мадейре по email и в WhatsApp. Отписаться можно в любой момент.",
  privacy: "Политика конфиденциальности",
  button: "Получить путеводитель",
  sending: "Отправляем…",
  invalid: "Заполните имя, email, WhatsApp с кодом страны и отметьте согласие.",
  failed: "Не удалось отправить. Попробуйте ещё раз или напишите Павлу в WhatsApp.",
  done: "Спасибо! Путеводитель ваш.",
  download: "Скачать PDF",
};

const uk: Copy = {
  ...ru,
  kicker: "Безкоштовний PDF російською · 22 сторінки",
  title: "Повний путівник по Мадейрі",
  text: "Усе, що Павло розповідає гостям у машині, — в одному файлі. Залиште контакти, і посилання на завантаження з’явиться одразу.",
  points: [
    "Маршрути на 3, 5 і 7 днів",
    "Погода за висотами й сезонами, що вдягнути",
    "Що скуштувати: страви, риба, фрукти, понча, Мішлен",
    "Пляжі на карті, левади та збори за стежки 2026–2027",
    "Що робити, якщо літак не сів через вітер",
  ],
  name: "Ім’я",
  whatsapp: "WhatsApp з кодом країни",
  consent:
    "Погоджуюся отримати путівник і корисні поради про Мадейру на email і в WhatsApp. Відписатися можна будь-коли.",
  privacy: "Політика конфіденційності",
  button: "Отримати путівник",
  sending: "Надсилаємо…",
  invalid: "Заповніть ім’я, email, WhatsApp з кодом країни та позначте згоду.",
  failed: "Не вдалося надіслати. Спробуйте ще раз або напишіть Павлу у WhatsApp.",
  done: "Дякуємо! Путівник ваш.",
  download: "Завантажити PDF",
};

const be: Copy = {
  ...ru,
  kicker: "Бясплатны PDF па-руску · 22 старонкі",
  title: "Поўны даведнік па Мадэйры",
  text: "Усё, што Павел расказвае гасцям у машыне, — у адным файле. Пакіньце кантакты, і спасылка на спампоўванне з’явіцца адразу.",
  points: [
    "Маршруты на 3, 5 і 7 дзён",
    "Надвор’е па вышынях і сезонах, што апрануць",
    "Што паспрабаваць: стравы, рыба, садавіна, понча, Мішлен",
    "Пляжы на карце, левады і зборы за сцежкі 2026–2027",
    "Што рабіць, калі самалёт не сеў праз вецер",
  ],
  name: "Імя",
  whatsapp: "WhatsApp з кодам краіны",
  consent:
    "Згодны(ая) атрымаць даведнік і карысныя парады пра Мадэйру па email і ў WhatsApp. Адпісацца можна ў любы момант.",
  privacy: "Палітыка канфідэнцыяльнасці",
  button: "Атрымаць даведнік",
  sending: "Адпраўляем…",
  invalid: "Запоўніце імя, email, WhatsApp з кодам краіны і адзначце згоду.",
  failed: "Не ўдалося адправіць. Паспрабуйце яшчэ раз або напішыце Паўлу ў WhatsApp.",
  done: "Дзякуй! Даведнік ваш.",
  download: "Спампаваць PDF",
};

const COPY: Partial<Record<Lang, Copy>> = { ru, uk, be };

export function guideCopy(lang: Lang): Copy | null {
  return COPY[lang] ?? null;
}
