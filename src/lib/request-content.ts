import type { Lang } from "@/lib/i18n/lang";
import type { InquiryMode } from "@/components/SalesInquiryForm";
import { salesTours } from "@/lib/sales";
import { customRouteCopy } from "@/lib/custom-route";

export const CUSTOM_ROUTE_ID = "custom-route";

export type RequestSearch = {
  lang?: Lang;
  /** Tour id from the sales catalogue, or "custom-route". */
  tour?: string;
  /** Free product title (programmes such as Week of Silence). */
  product?: string;
  /** Where the visitor clicked, for analytics. */
  from?: string;
};

const LANGS: Lang[] = ["en", "de", "fr", "ru", "be", "uk"];
const clean = (value: unknown, max = 120) =>
  typeof value === "string" && value.trim() ? value.trim().slice(0, max) : undefined;

export function validateRequestSearch(search: Record<string, unknown>): RequestSearch {
  const lang = search["lang"];
  const out: RequestSearch = {};
  if (typeof lang === "string" && (LANGS as string[]).includes(lang)) out.lang = lang as Lang;
  const tour = clean(search["tour"], 40);
  if (tour && /^[a-z0-9-]+$/.test(tour)) out.tour = tour;
  const product = clean(search["product"], 250);
  if (product) out.product = product;
  const from = clean(search["from"], 40);
  if (from && /^[a-z0-9_-]+$/.test(from)) out.from = from;
  return out;
}

/** The tour id for a localized title, so CTAs can link by id. */
export function tourIdForTitle(title: string, titleOf: (id: string) => string): string | undefined {
  if (LANGS.some((l) => customRouteCopy[l].title === title)) return CUSTOM_ROUTE_ID;
  return salesTours.find((tour) => titleOf(tour.id) === title)?.id;
}

export function inquiryModeForTour(id: string | undefined): InquiryMode {
  if (id === "cruise-one") return "cruise";
  if (id === "cruise-two") return "cruise-two";
  if (id === "photo-tour") return "photo";
  return "standard";
}

export const requestCopy: Record<
  Lang,
  {
    seoTitle: string;
    seoDescription: string;
    eyebrow: string;
    title: string;
    intro: string;
    points: [string, string, string];
    back: string;
    thanksSeoTitle: string;
    thanksTitle: string;
    thanksText: (channel: string) => string;
    thanksReminder: string;
    reopen: (channel: string) => string;
    toTours: string;
    noLead: string;
    emailThanksTitle: string;
    emailThanksText: string;
  }
> = {
  ru: {
    seoTitle: "Заявка на экскурсию по Мадейре — Madeira Mosaic",
    seoDescription:
      "Оставьте заявку на индивидуальную экскурсию по Мадейре для 1–4 гостей. Павел ответит лично в WhatsApp или Telegram.",
    eyebrow: "Заявка",
    title: "Расскажите, какую поездку вы хотите",
    intro:
      "Оставьте имя и телефон — Павел сам свяжется с вами в WhatsApp или Telegram и предложит маршрут. Это займёт полминуты.",
    points: ["Отвечает лично Павел", "Группа от 1 до 4 гостей", "Маршрут под ваш темп и погоду"],
    back: "К экскурсиям",
    thanksSeoTitle: "Сообщение готово — Madeira Mosaic",
    thanksTitle: "Спасибо! Осталось нажать «Отправить»",
    thanksText: (channel) =>
      `Мы открыли ${channel} с готовым сообщением Павлу. Проверьте его и нажмите «Отправить» — Павел ответит лично.`,
    thanksReminder: "Если окно мессенджера не открылось, нажмите кнопку ниже.",
    reopen: (channel) => `Открыть ${channel} ещё раз`,
    toTours: "Вернуться к экскурсиям",
    noLead: "Чтобы написать Павлу, заполните форму заявки.",
    emailThanksTitle: "Спасибо! Заявка отправлена",
    emailThanksText:
      "Павел получил вашу заявку на почту и ответит лично по указанному контакту — обычно в течение часа.",
  },
  en: {
    seoTitle: "Request a private Madeira tour — Madeira Mosaic",
    seoDescription:
      "Request a private Madeira tour for 1–4 guests. Pavel replies personally on WhatsApp or Telegram.",
    eyebrow: "Request",
    title: "Tell Pavel about the trip you’d like",
    intro:
      "Leave your name and phone — Pavel will contact you on WhatsApp or Telegram and suggest a route. It takes half a minute.",
    points: [
      "Pavel replies personally",
      "1 to 4 guests",
      "Route matched to your pace and the weather",
    ],
    back: "Back to tours",
    thanksSeoTitle: "Your message is ready — Madeira Mosaic",
    thanksTitle: "Thank you! Just tap Send",
    thanksText: (channel) =>
      `We opened ${channel} with a ready message to Pavel. Check it and tap Send — Pavel will reply personally.`,
    thanksReminder: "If the messenger did not open, use the button below.",
    reopen: (channel) => `Open ${channel} again`,
    toTours: "Back to tours",
    noLead: "To message Pavel, please fill in the request form.",
    emailThanksTitle: "Thank you! Your request is sent",
    emailThanksText:
      "Pavel has received your request by email and will reply personally to the contact you gave, usually within an hour.",
  },
  de: {
    seoTitle: "Private Madeira-Tour anfragen — Madeira Mosaic",
    seoDescription:
      "Fragen Sie eine private Tour auf Madeira für 1–4 Gäste an. Pavel antwortet persönlich per WhatsApp oder Telegram. Tour auf Englisch.",
    eyebrow: "Anfrage",
    title: "Erzählen Sie Pavel von Ihrer Wunschtour",
    intro:
      "Hinterlassen Sie Namen und Telefonnummer — Pavel meldet sich per WhatsApp oder Telegram und schlägt eine Route vor. Das dauert eine halbe Minute.",
    points: [
      "Pavel antwortet persönlich",
      "1 bis 4 Gäste",
      "Route passend zu Ihrem Tempo und dem Wetter",
    ],
    back: "Zurück zu den Touren",
    thanksSeoTitle: "Ihre Nachricht ist bereit — Madeira Mosaic",
    thanksTitle: "Vielen Dank! Tippen Sie nur noch auf Senden",
    thanksText: (channel) =>
      `Wir haben ${channel} mit einer fertigen Nachricht an Pavel geöffnet. Prüfen Sie sie und tippen Sie auf Senden — Pavel antwortet persönlich.`,
    thanksReminder:
      "Falls sich der Messenger nicht geöffnet hat, nutzen Sie die Schaltfläche unten.",
    reopen: (channel) => `${channel} erneut öffnen`,
    toTours: "Zurück zu den Touren",
    noLead: "Um Pavel zu schreiben, füllen Sie bitte das Anfrageformular aus.",
    emailThanksTitle: "Vielen Dank! Ihre Anfrage ist gesendet",
    emailThanksText:
      "Pavel hat Ihre Anfrage per E-Mail erhalten und antwortet persönlich an den angegebenen Kontakt, meist innerhalb einer Stunde.",
  },
  fr: {
    seoTitle: "Demander une excursion privée à Madère — Madeira Mosaic",
    seoDescription:
      "Demandez une excursion privée à Madère pour 1 à 4 personnes, en français. Pavel répond personnellement sur WhatsApp ou Telegram.",
    eyebrow: "Demande",
    title: "Parlez à Pavel de la sortie qui vous fait envie",
    intro:
      "Laissez votre nom et votre téléphone — Pavel vous contactera sur WhatsApp ou Telegram et vous proposera un itinéraire. Cela prend trente secondes.",
    points: [
      "Pavel répond personnellement",
      "De 1 à 4 personnes",
      "Itinéraire adapté à votre rythme et à la météo",
    ],
    back: "Retour aux excursions",
    thanksSeoTitle: "Votre message est prêt — Madeira Mosaic",
    thanksTitle: "Merci ! Il ne reste qu’à appuyer sur Envoyer",
    thanksText: (channel) =>
      `Nous avons ouvert ${channel} avec un message prêt pour Pavel. Vérifiez-le et appuyez sur Envoyer — Pavel vous répondra personnellement.`,
    thanksReminder: "Si la messagerie ne s’est pas ouverte, utilisez le bouton ci-dessous.",
    reopen: (channel) => `Rouvrir ${channel}`,
    toTours: "Retour aux excursions",
    noLead: "Pour écrire à Pavel, merci de remplir le formulaire de demande.",
    emailThanksTitle: "Merci ! Votre demande est envoyée",
    emailThanksText:
      "Pavel a reçu votre demande par e-mail et répondra personnellement au contact indiqué, généralement dans l’heure.",
  },
  be: {
    seoTitle: "Заяўка на экскурсію па Мадэйры — Madeira Mosaic",
    seoDescription:
      "Пакіньце заяўку на індывідуальную экскурсію па Мадэйры для 1–4 гасцей. Павел адкажа асабіста ў WhatsApp ці Telegram.",
    eyebrow: "Заяўка",
    title: "Раскажыце, якую паездку вы хочаце",
    intro:
      "Пакіньце імя і тэлефон — Павел сам звяжацца з вамі ў WhatsApp або Telegram і прапануе маршрут. Гэта зойме паўхвіліны.",
    points: [
      "Адказвае асабіста Павел",
      "Група ад 1 да 4 гасцей",
      "Маршрут пад ваш тэмп і надвор’е",
    ],
    back: "Да экскурсій",
    thanksSeoTitle: "Паведамленне гатовае — Madeira Mosaic",
    thanksTitle: "Дзякуй! Засталося націснуць «Адправіць»",
    thanksText: (channel) =>
      `Мы адкрылі ${channel} з гатовым паведамленнем Паўлу. Праверце яго і націсніце «Адправіць» — Павел адкажа асабіста.`,
    thanksReminder: "Калі акно мэсенджара не адкрылася, націсніце кнопку ніжэй.",
    reopen: (channel) => `Адкрыць ${channel} яшчэ раз`,
    toTours: "Вярнуцца да экскурсій",
    noLead: "Каб напісаць Паўлу, запоўніце форму заяўкі.",
    emailThanksTitle: "Дзякуй! Заяўка адпраўлена",
    emailThanksText:
      "Павел атрымаў вашу заяўку на пошту і адкажа асабіста па пазначаным кантакце — звычайна на працягу гадзіны.",
  },
  uk: {
    seoTitle: "Заявка на екскурсію Мадейрою — Madeira Mosaic",
    seoDescription:
      "Залиште заявку на індивідуальну екскурсію Мадейрою для 1–4 гостей. Павло відповість особисто в WhatsApp або Telegram.",
    eyebrow: "Заявка",
    title: "Розкажіть, яку поїздку ви хочете",
    intro:
      "Залиште ім’я та телефон — Павло сам зв’яжеться з вами у WhatsApp або Telegram і запропонує маршрут. Це займе пів хвилини.",
    points: [
      "Відповідає особисто Павло",
      "Група від 1 до 4 гостей",
      "Маршрут під ваш темп і погоду",
    ],
    back: "До екскурсій",
    thanksSeoTitle: "Повідомлення готове — Madeira Mosaic",
    thanksTitle: "Дякуємо! Залишилося натиснути «Надіслати»",
    thanksText: (channel) =>
      `Ми відкрили ${channel} з готовим повідомленням Павлу. Перевірте його й натисніть «Надіслати» — Павло відповість особисто.`,
    thanksReminder: "Якщо вікно месенджера не відкрилося, натисніть кнопку нижче.",
    reopen: (channel) => `Відкрити ${channel} ще раз`,
    toTours: "Повернутися до екскурсій",
    noLead: "Щоб написати Павлу, заповніть форму заявки.",
    emailThanksTitle: "Дякуємо! Заявку надіслано",
    emailThanksText:
      "Павло отримав вашу заявку на пошту й відповість особисто за вказаним контактом — зазвичай протягом години.",
  },
};
