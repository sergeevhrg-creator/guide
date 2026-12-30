import { useRef, useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Mail, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACTS, contactUrl, QUICK_INQUIRY } from "@/lib/contacts";
import { useLang, type Lang } from "@/lib/i18n/lang";
import { normalizePhone } from "@/lib/callback";
import { rememberLead, sourceLine, leadSourceParams, track, trackThen } from "@/lib/tracking";
import { leadEmailEnabled, sendLeadEmail } from "@/lib/lead-email";
import { replyPromise } from "@/lib/trust-content";
import { openMessenger } from "@/lib/messenger";

export type InquiryMode = "standard" | "cruise" | "cruise-two" | "photo";

const copy = {
  ru: {
    title: "Обсудить поездку с Павлом",
    note: "Оставьте имя и телефон — Павел сам свяжется с вами в WhatsApp или Telegram и подберёт маршрут.",
    tour: "Тур",
    name: "Имя",
    phone: "Телефон (WhatsApp / Telegram)",
    submit: "Отправить заявку",
    sending: "Отправляем…",
    errorName: "Напишите, как к вам обращаться.",
    errorPhone: "Введите номер с кодом страны, например +351 912 345 678",
    sendError: "Не удалось отправить заявку. Попробуйте ещё раз или напишите в WhatsApp.",
    or: "Или напишите Павлу сами:",
    qr: "Удобнее с телефона? Наведите камеру на код — откроется WhatsApp с Павлом.",
    empty: "Нужна помощь с выбором маршрута",
  },
  en: {
    title: "Discuss your trip with Pavel",
    note: "Leave your name and phone — Pavel will contact you on WhatsApp or Telegram and suggest a route.",
    tour: "Tour",
    name: "Name",
    phone: "Phone (WhatsApp / Telegram)",
    submit: "Send request",
    sending: "Sending…",
    errorName: "Please tell us your name.",
    errorPhone: "Enter the number with the country code, e.g. +44 7700 900123",
    sendError: "The request could not be sent. Please try again or write on WhatsApp.",
    or: "Or message Pavel directly:",
    qr: "Prefer your phone? Scan the code to open WhatsApp with Pavel.",
    empty: "I need help choosing a route",
  },
  de: {
    title: "Besprechen Sie Ihre Tour mit Pavel",
    note: "Hinterlassen Sie Namen und Telefonnummer — Pavel meldet sich per WhatsApp oder Telegram und schlägt eine Route vor.",
    tour: "Tour",
    name: "Name",
    phone: "Telefon (WhatsApp / Telegram)",
    submit: "Anfrage senden",
    sending: "Wird gesendet…",
    errorName: "Bitte nennen Sie Ihren Namen.",
    errorPhone: "Bitte die Nummer mit Ländervorwahl eingeben, z. B. +49 151 23456789",
    sendError:
      "Die Anfrage konnte nicht gesendet werden. Bitte erneut versuchen oder per WhatsApp schreiben.",
    or: "Oder schreiben Sie Pavel direkt:",
    qr: "Lieber am Handy? Scannen Sie den Code, um WhatsApp mit Pavel zu öffnen.",
    empty: "Ich brauche Hilfe bei der Routenwahl",
  },
  fr: {
    title: "Parlez de votre sortie avec Pavel",
    note: "Laissez votre nom et votre téléphone — Pavel vous contactera sur WhatsApp ou Telegram et vous proposera un itinéraire.",
    tour: "Excursion",
    name: "Nom",
    phone: "Téléphone (WhatsApp / Telegram)",
    submit: "Envoyer la demande",
    sending: "Envoi…",
    errorName: "Merci d’indiquer votre nom.",
    errorPhone: "Saisissez le numéro avec l’indicatif du pays, par ex. +33 6 12 34 56 78",
    sendError: "La demande n’a pas pu être envoyée. Réessayez ou écrivez sur WhatsApp.",
    or: "Ou écrivez directement à Pavel :",
    qr: "Plutôt sur votre téléphone ? Scannez le code pour ouvrir WhatsApp avec Pavel.",
    empty: "J’ai besoin d’aide pour choisir un itinéraire",
  },
  be: {
    title: "Абмеркаваць паездку з Паўлам",
    note: "Пакіньце імя і тэлефон — Павел сам звяжацца з вамі ў WhatsApp або Telegram і падбярэ маршрут.",
    tour: "Тур",
    name: "Імя",
    phone: "Тэлефон (WhatsApp / Telegram)",
    submit: "Адправіць заяўку",
    sending: "Адпраўляем…",
    errorName: "Напішыце, як да вас звяртацца.",
    errorPhone: "Увядзіце нумар з кодам краіны, напрыклад +375 29 123 45 67",
    sendError: "Не ўдалося адправіць заяўку. Паспрабуйце яшчэ раз або напішыце ў WhatsApp.",
    or: "Або напішыце Паўлу самі:",
    qr: "Зручней з тэлефона? Навядзіце камеру на код — адкрыецца WhatsApp з Паўлам.",
    empty: "Патрэбна дапамога з выбарам маршруту",
  },
  uk: {
    title: "Обговорити подорож із Павлом",
    note: "Залиште ім’я та телефон — Павло сам зв’яжеться з вами у WhatsApp або Telegram і підбере маршрут.",
    tour: "Тур",
    name: "Ім’я",
    phone: "Телефон (WhatsApp / Telegram)",
    submit: "Надіслати заявку",
    sending: "Надсилаємо…",
    errorName: "Напишіть, як до вас звертатися.",
    errorPhone: "Введіть номер із кодом країни, наприклад +380 67 123 45 67",
    sendError: "Не вдалося надіслати заявку. Спробуйте ще раз або напишіть у WhatsApp.",
    or: "Або напишіть Павлу самі:",
    qr: "Зручніше з телефона? Наведіть камеру на код — відкриється WhatsApp з Павлом.",
    empty: "Потрібна допомога з вибором маршруту",
  },
};

type FieldError = "name" | "phone" | null;

/** Short request form: name and phone with country code. Goes to Pavel by email. */
const tourInquiry: Record<Lang, string> = {
  ru: "Здравствуйте, Павел! Хочу узнать про экскурсию:",
  en: "Hello Pavel! I would like to ask about this tour:",
  de: "Hallo Pavel! Ich möchte mich nach dieser Tour erkundigen:",
  fr: "Bonjour Pavel ! J’aimerais me renseigner sur cette excursion :",
  uk: "Вітаю, Павле! Хочу дізнатися про екскурсію:",
  be: "Вітаю, Павел! Хачу даведацца пра экскурсію:",
};

export function SalesInquiryForm({
  selected,
  location = "page",
  hideIntro = false,
}: {
  products?: string[];
  selected: string;
  onSelect?: (value: string) => void;
  mode?: InquiryMode;
  /** Where the form is shown, for analytics (e.g. "request_page", "tour_page"). */
  location?: string;
  /** Hide the form's own heading and note when the page already explains the step. */
  hideIntro?: boolean;
}) {
  const { lang } = useLang();
  const t = copy[lang];
  const navigate = useNavigate();
  const [error, setError] = useState<FieldError>(null);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(false);
  const started = useRef(false);
  const product = selected || t.empty;
  // Messenger buttons carry the chosen tour, so Pavel sees what the visitor was looking at.
  const directMessage = selected ? `${tourInquiry[lang]} ${selected}` : QUICK_INQUIRY[lang];

  function markStarted() {
    if (started.current) return;
    started.current = true;
    track("form_start", { form_location: location, lang, product });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const phone = normalizePhone(String(form.get("phone") ?? ""));
    if (!name || !phone) {
      const field = !name ? "name" : "phone";
      track("form_error", { form_location: location, lang, product, field });
      return setError(field);
    }
    setError(null);

    const source = sourceLine(lang);
    const message = [
      "Madeira Mosaic",
      `${t.name}: ${name}`,
      `${t.phone}: ${phone}`,
      `${t.tour}: ${product}`,
      `Language: ${lang.toUpperCase()}`,
      source,
    ]
      .filter(Boolean)
      .join("\n");
    const params = {
      form_location: location,
      lang,
      product,
      ...leadSourceParams(),
    };

    if (!leadEmailEnabled()) {
      const url = contactUrl("whatsapp", message);
      rememberLead({ url, channel: "whatsapp", product });
      openMessenger(url, "generate_lead", { ...params, channel: "whatsapp" }, () =>
        navigate({ to: "/request/thanks", search: { lang } }),
      );
      return;
    }

    setSending(true);
    setSendError(false);
    const ok = await sendLeadEmail({
      name,
      contact: phone,
      channel: "Phone",
      product,
      message,
      lang,
    });
    setSending(false);
    if (!ok) {
      setSendError(true);
      return;
    }
    rememberLead({ url: "", channel: "email", product });
    trackThen("generate_lead", { ...params, channel: "email" }, () => {
      void navigate({ to: "/request/thanks", search: { lang } });
    });
  }

  const field =
    "mt-2 w-full min-w-0 rounded-md border border-input bg-background px-3 py-3 text-base font-normal text-foreground";
  const invalid = "border-destructive";

  return (
    <div className="mx-auto max-w-xl">
      {!hideIntro && (
        <>
          <h2 className="font-display text-3xl font-extrabold text-mosaic-deep sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-4 leading-7 text-muted-foreground">{t.note}</p>
        </>
      )}
      <form
        className="mt-8 grid gap-5"
        onSubmit={submit}
        onFocusCapture={markStarted}
        noValidate
        data-track-location={location}
      >
        {selected && (
          <p className="rounded-md bg-mosaic-mist px-3 py-2 text-sm text-mosaic-deep">
            <span className="font-bold">{t.tour}:</span> {selected}
          </p>
        )}
        <label className="text-sm font-bold">
          {t.name}
          <input
            name="name"
            autoComplete="name"
            maxLength={100}
            aria-invalid={error === "name"}
            className={`${field} ${error === "name" ? invalid : ""}`}
          />
        </label>
        <label className="text-sm font-bold">
          {t.phone}
          <input
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+351 912 345 678"
            maxLength={30}
            aria-invalid={error === "phone"}
            className={`${field} ${error === "phone" ? invalid : ""}`}
          />
        </label>
        {error && (
          <p role="alert" className="text-destructive">
            {error === "name" ? t.errorName : t.errorPhone}
          </p>
        )}
        {sendError && (
          <p role="alert" className="text-destructive">
            {t.sendError}
          </p>
        )}
        <Button
          type="submit"
          size="lg"
          disabled={sending}
          className="h-auto min-h-12 w-full whitespace-normal bg-mosaic-leaf py-3 text-center text-base font-bold hover:bg-mosaic-deep"
        >
          <Mail />
          {sending ? t.sending : t.submit}
        </Button>
        <p className="-mt-1 text-center text-sm font-semibold text-mosaic-deep">
          {replyPromise[lang]}
        </p>
        <div>
          <p className="text-sm text-muted-foreground">{t.or}</p>
          <div className="mt-2 flex flex-wrap gap-3">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-auto min-h-11 whitespace-normal py-3 text-center"
            >
              <a
                href={contactUrl("whatsapp", directMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle />
                WhatsApp {CONTACTS.whatsappNumber}
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-auto min-h-11 whitespace-normal py-3 text-center"
            >
              <a
                href={contactUrl("telegram", directMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Send />
                Telegram {CONTACTS.telegramHandle}
              </a>
            </Button>
          </div>
        </div>
        <div className="hidden items-center gap-4 rounded-md border border-border bg-background p-3 lg:flex">
          <img
            src="/assets/whatsapp-qr.svg"
            alt={`WhatsApp ${CONTACTS.whatsappNumber}`}
            width={96}
            height={96}
            className="h-24 w-24 shrink-0"
          />
          <p className="text-sm leading-6 text-muted-foreground">
            {t.qr}
            <br />
            <strong className="text-foreground">WhatsApp {CONTACTS.whatsappNumber}</strong>
          </p>
        </div>
      </form>
    </div>
  );
}
