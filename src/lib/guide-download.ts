import type { Lang } from "@/lib/i18n/lang";

/** Set after a successful signup, so a returning visitor sees the download link straight away. */
export const GUIDE_SUBSCRIBED_KEY = "mm_guide_subscribed";

const GUIDE_LANGS: Lang[] = ["en", "de", "fr", "ru", "uk", "be"];

/** Every site language has its own guide. */
export function hasGuide(lang: Lang): boolean {
  return GUIDE_LANGS.includes(lang);
}

export type GuideContact = { name: string; email: string; whatsapp: string };

/** Saved after a successful signup so a returning visitor can get a fresh link without the form. */
export function readSavedContact(): GuideContact | null {
  try {
    const raw = window.localStorage.getItem(GUIDE_SUBSCRIBED_KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as Partial<GuideContact>;
    if (value.name && value.email && value.whatsapp) return value as GuideContact;
  } catch {
    /* storage unavailable or an old timestamp value */
  }
  return null;
}

export function saveContact(contact: GuideContact): void {
  try {
    window.localStorage.setItem(GUIDE_SUBSCRIBED_KEY, JSON.stringify(contact));
  } catch {
    /* storage unavailable */
  }
}

/** Asks the server for a signed download link that works for 24 hours. */
export async function requestGuideLink(lang: Lang, contact: GuideContact): Promise<string | null> {
  try {
    const res = await fetch("/api/guide-link", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ lang, ...contact }),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { url?: unknown };
    return typeof data.url === "string" ? data.url : null;
  } catch {
    return null;
  }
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
  kicker: "Безкоштовний PDF українською · 22 сторінки",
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
  kicker: "Бясплатны PDF па-беларуску · 22 старонкі",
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

const en: Copy = {
  kicker: "Free PDF · 22 pages",
  title: "The complete Madeira guide",
  text: "Everything Pavel tells guests in the car, in one file. Leave your details and the download link appears straight away.",
  points: [
    "3, 5 and 7-day itineraries",
    "Weather by altitude and season, what to wear",
    "What to eat: dishes, fish, fruit, poncha, Michelin",
    "Beaches on a map, levadas and 2026–2027 trail fees",
    "What to do if your plane can't land because of wind",
  ],
  name: "Name",
  email: "Email",
  whatsapp: "WhatsApp with country code",
  consent:
    "I agree to receive the guide and useful Madeira tips by email and WhatsApp. I can unsubscribe at any time.",
  privacy: "Privacy policy",
  button: "Get the guide",
  sending: "Sending…",
  invalid: "Please fill in your name, email, WhatsApp with country code and tick the consent box.",
  failed: "Couldn't send. Please try again or message Pavel on WhatsApp.",
  done: "Thank you! The guide is yours.",
  download: "Download PDF",
};

const de: Copy = {
  kicker: "Kostenloses PDF · 23 Seiten",
  title: "Der komplette Madeira-Reiseführer",
  text: "Alles, was Pavel seinen Gästen im Auto erzählt, in einer Datei. Hinterlassen Sie Ihre Kontaktdaten, dann erscheint der Download-Link sofort.",
  points: [
    "Routen für 3, 5 und 7 Tage",
    "Wetter nach Höhe und Jahreszeit, was man anzieht",
    "Was man probieren sollte: Gerichte, Fisch, Obst, Poncha, Michelin",
    "Strände auf der Karte, Levadas und Wandergebühren 2026–2027",
    "Was tun, wenn das Flugzeug wegen Wind nicht landen kann",
  ],
  name: "Name",
  email: "E-Mail",
  whatsapp: "WhatsApp mit Ländervorwahl",
  consent:
    "Ich möchte den Reiseführer und nützliche Madeira-Tipps per E-Mail und WhatsApp erhalten. Abmelden ist jederzeit möglich.",
  privacy: "Datenschutz",
  button: "Reiseführer erhalten",
  sending: "Wird gesendet…",
  invalid:
    "Bitte Name, E-Mail, WhatsApp mit Ländervorwahl ausfüllen und die Einwilligung ankreuzen.",
  failed: "Senden fehlgeschlagen. Bitte erneut versuchen oder Pavel auf WhatsApp schreiben.",
  done: "Danke! Der Reiseführer gehört Ihnen.",
  download: "PDF herunterladen",
};

const fr: Copy = {
  kicker: "PDF gratuit · 23 pages",
  title: "Le guide complet de Madère",
  text: "Tout ce que Pavel raconte à ses hôtes en voiture, dans un seul fichier. Laissez vos coordonnées et le lien de téléchargement s'affiche aussitôt.",
  points: [
    "Itinéraires de 3, 5 et 7 jours",
    "La météo selon l'altitude et la saison, que porter",
    "Que goûter : plats, poissons, fruits, poncha, Michelin",
    "Les plages sur une carte, les levadas et les redevances 2026–2027",
    "Que faire si votre avion ne peut pas atterrir à cause du vent",
  ],
  name: "Prénom",
  email: "E-mail",
  whatsapp: "WhatsApp avec l'indicatif du pays",
  consent:
    "J'accepte de recevoir le guide et des conseils utiles sur Madère par e-mail et WhatsApp. Je peux me désabonner à tout moment.",
  privacy: "Politique de confidentialité",
  button: "Recevoir le guide",
  sending: "Envoi…",
  invalid:
    "Indiquez votre prénom, votre e-mail, votre WhatsApp avec l'indicatif et cochez le consentement.",
  failed: "L'envoi a échoué. Réessayez ou écrivez à Pavel sur WhatsApp.",
  done: "Merci ! Le guide est à vous.",
  download: "Télécharger le PDF",
};

const COPY: Record<Lang, Copy> = { en, de, fr, ru, uk, be };

export function guideCopy(lang: Lang): Copy | null {
  return COPY[lang] ?? null;
}
