import { useRef, useState } from "react";
import { MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { contactUrl } from "@/lib/contacts";
import { useLang } from "@/lib/i18n/lang";
import type { ImageId } from "@/lib/image-credits";
import { imageCredits } from "@/lib/image-credits";
import { openMessenger } from "@/lib/messenger";
import { leadSourceParams, sourceLine } from "@/lib/tracking";
import { sendLeadEmail } from "@/lib/lead-email";

type Selection = {
  title: string;
  photo?: ImageId;
  duration?: string;
  format?: string;
  price?: string;
};
const copy = {
  en: {
    title: "Discuss your journey",
    name: "Your name",
    contact: "Phone or email for Pavel’s reply (optional)",
    dates: "Dates or date range",
    adults: "Adults",
    children: "Children",
    ages: "Children’s ages, if any",
    wishes: "What would you love to see?",
    consent: "By tapping a button you send these details to Pavel in the messenger you choose.",
    more: "Details: guests, children, wishes (optional)",
    wa: "Write on WhatsApp",
    tg: "Write on Telegram",
    note: "A ready-to-send message to Pavel will open in your chosen messenger. Tap Send, and Pavel will reply personally to plan the details.",
    empty: "A route picked together with Pavel",
  },
  de: {
    title: "Ihre Reise besprechen",
    name: "Ihr Name",
    contact: "Telefon oder E-Mail für Pavels Antwort (optional)",
    dates: "Datum oder Zeitraum",
    adults: "Erwachsene",
    children: "Kinder",
    ages: "Alter der Kinder, falls vorhanden",
    wishes: "Was möchten Sie gern sehen?",
    consent:
      "Mit dem Tippen auf eine Schaltfläche senden Sie diese Angaben über den gewählten Messenger an Pavel.",
    more: "Details: Personen, Kinder, Wünsche (optional)",
    wa: "Per WhatsApp schreiben",
    tg: "Per Telegram schreiben",
    note: "In Ihrem gewählten Messenger öffnet sich eine fertige Nachricht an Pavel. Tippen Sie auf Senden, und Pavel antwortet persönlich, um die Details zu planen.",
    empty: "Eine gemeinsam mit Pavel gewählte Route",
  },
  fr: {
    title: "Parlons de votre voyage",
    name: "Votre nom",
    contact: "Téléphone ou e-mail pour la réponse de Pavel (facultatif)",
    dates: "Dates ou période",
    adults: "Adultes",
    children: "Enfants",
    ages: "Âge des enfants, le cas échéant",
    wishes: "Qu’aimeriez-vous voir ?",
    consent:
      "En appuyant sur un bouton, vous envoyez ces informations à Pavel via la messagerie choisie.",
    more: "Détails : personnes, enfants, souhaits (facultatif)",
    wa: "Écrire sur WhatsApp",
    tg: "Écrire sur Telegram",
    note: "Un message prêt à envoyer à Pavel s’ouvrira dans la messagerie choisie. Appuyez sur Envoyer, et Pavel vous répondra personnellement pour préparer les détails.",
    empty: "Un itinéraire choisi avec Pavel",
  },
  be: {
    title: "Абмеркаваць падарожжа",
    name: "Ваша імя",
    contact: "Тэлефон ці email для адказу (неабавязкова)",
    dates: "Даты ці прамежак дат",
    adults: "Дарослых",
    children: "Дзяцей",
    ages: "Узрост дзяцей, калі ёсць",
    wishes: "Што хацелі б убачыць?",
    consent: "Націскаючы кнопку, вы перадаяце гэтыя звесткі Паўлу праз абраны мэсенджар.",
    more: "Дэталі: колькасць гасцей, дзеці, пажаданні (неабавязкова)",
    wa: "Напісаць у WhatsApp",
    tg: "Напісаць ў Telegram",
    note: "У абраным мэсенджары адкрыецца гатовае паведамленне Паўлу. Націсніце «Адправіць» — Павел адкажа асабіста і дапаможа ўзгадніць дэталі.",
    empty: "Маршрут разам з Паўлам",
  },
  uk: {
    title: "Обговорити подорож",
    name: "Ваше ім’я",
    contact: "Телефон або email для відповіді (необов’язково)",
    dates: "Дати або період",
    adults: "Дорослих",
    children: "Дітей",
    ages: "Вік дітей, якщо є",
    wishes: "Що хотіли б побачити?",
    consent: "Натискаючи кнопку, ви передаєте ці дані Павлу через обраний месенджер.",
    more: "Деталі: гості, діти, побажання (необов’язково)",
    wa: "Написати у WhatsApp",
    tg: "Написати в Telegram",
    note: "У вибраному месенджері відкриється готове повідомлення Павлу. Натисніть «Надіслати» — Павло відповість особисто й допоможе узгодити деталі.",
    empty: "Маршрут разом із Павлом",
  },
  ru: {
    title: "Обсудить путешествие",
    name: "Ваше имя",
    contact: "Телефон или email для ответа (необязательно)",
    dates: "Даты или диапазон дат",
    adults: "Взрослых",
    children: "Детей",
    ages: "Возраст детей, если есть",
    wishes: "Что хотелось бы увидеть?",
    consent: "Нажимая кнопку, вы передаёте эти сведения Павлу через выбранный мессенджер.",
    more: "Подробности: гости, дети, пожелания (необязательно)",
    wa: "Написать в WhatsApp",
    tg: "Написать в Telegram",
    note: "В выбранном мессенджере откроется готовое сообщение Павлу. Нажмите «Отправить» — Павел ответит лично и поможет согласовать детали поездки.",
    empty: "Маршрут вместе с Павлом",
  },
} as const;

export function TourInquiryDialog({
  open,
  onOpenChange,
  selection,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selection: Selection | null;
}) {
  const { lang } = useLang();
  const t = copy[lang];
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [dates, setDates] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [ages, setAges] = useState("");
  const [wishes, setWishes] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  function continueTo(channel: "whatsapp" | "telegram") {
    if (!formRef.current?.reportValidity()) return;
    const cleanUrl = `${window.location.origin}${window.location.pathname}`;
    const message = [
      `Hello Pavel! / Здравствуйте, Павел! ${name.trim()} would like to discuss Madeira Mosaic: ${selection?.title ?? t.empty}.`,
      `Dates / Даты: ${dates.trim() || "—"}`,
      `Guests / Гости: ${adults} adults, ${children} children${ages.trim() ? ` (${ages.trim()})` : ""}`,
      `Language / Язык: ${lang.toUpperCase()}`,
      `Wishes / Пожелания: ${wishes.trim() || "—"}`,
      `Contact / Контакт: ${contact.trim() || "—"}`,
      `Page / Страница: ${cleanUrl}`,
    ].join("\n");
    // A copy by email, so the request is not lost if the visitor never taps Send.
    void sendLeadEmail({
      name: name.trim(),
      contact: contact.trim(),
      channel: channel === "telegram" ? "Telegram" : "WhatsApp",
      product: selection?.title ?? t.empty,
      message: `${message}\n${sourceLine(lang)}`,
      lang,
    });
    openMessenger(contactUrl(channel, message), "generate_lead", {
      form_location: "tour_dialog",
      lang,
      product: selection?.title ?? t.empty,
      channel,
      ...leadSourceParams(),
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92dvh] max-w-xl overflow-y-auto">
        <DialogTitle className="font-display text-2xl font-extrabold text-mosaic-deep">
          {t.title}
        </DialogTitle>
        <DialogDescription>{t.note}</DialogDescription>
        {selection && (
          <div className="flex min-w-0 items-center gap-3 border-y border-border py-3">
            {selection.photo && (
              <img
                src={imageCredits[selection.photo].src}
                alt={imageCredits[selection.photo].alt[lang]}
                className="h-16 w-20 shrink-0 rounded object-cover"
              />
            )}
            <div className="min-w-0">
              <strong className="block font-display text-sm text-mosaic-deep">
                {selection.title}
              </strong>
              <p className="text-xs text-muted-foreground">
                {[selection.duration, selection.format, selection.price]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            </div>
          </div>
        )}
        <form
          ref={formRef}
          className="grid gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            continueTo("whatsapp");
          }}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-xs font-bold text-foreground">
              {t.name}
              <input
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 h-11 w-full rounded border border-input bg-background px-3 text-sm"
              />
            </label>
            <label className="text-xs font-bold text-foreground">
              {t.dates}
              <input
                value={dates}
                onChange={(e) => setDates(e.target.value)}
                className="mt-1 h-11 w-full rounded border border-input bg-background px-3 text-sm"
              />
            </label>
          </div>
          <details className="rounded border border-border px-3 py-2 text-xs">
            <summary className="cursor-pointer font-bold text-mosaic-ocean">{t.more}</summary>
            <div className="mt-3 grid gap-3">
              <div className="grid grid-cols-2 gap-3">
                <label className="font-bold text-foreground">
                  {t.adults}
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={adults}
                    onChange={(e) => setAdults(Number(e.target.value))}
                    className="mt-1 h-11 w-full rounded border border-input bg-background px-3 text-sm"
                  />
                </label>
                <label className="font-bold text-foreground">
                  {t.children}
                  <input
                    type="number"
                    min="0"
                    max="20"
                    value={children}
                    onChange={(e) => setChildren(Number(e.target.value))}
                    className="mt-1 h-11 w-full rounded border border-input bg-background px-3 text-sm"
                  />
                </label>
              </div>
              {children > 0 && (
                <label className="font-bold text-foreground">
                  {t.ages}
                  <input
                    value={ages}
                    onChange={(e) => setAges(e.target.value)}
                    className="mt-1 h-11 w-full rounded border border-input bg-background px-3 text-sm"
                  />
                </label>
              )}
              <label className="font-bold text-foreground">
                {t.contact}
                <input
                  value={contact}
                  maxLength={150}
                  onChange={(e) => setContact(e.target.value)}
                  className="mt-1 h-11 w-full rounded border border-input bg-background px-3 text-sm"
                />
              </label>
              <label className="font-bold text-foreground">
                {t.wishes}
                <textarea
                  value={wishes}
                  onChange={(e) => setWishes(e.target.value)}
                  rows={2}
                  className="mt-1 w-full rounded border border-input bg-background p-3 text-sm"
                />
              </label>
            </div>
          </details>
          <div className="grid gap-2 sm:grid-cols-2">
            <Button type="submit" className="bg-mosaic-leaf font-bold hover:bg-mosaic-deep">
              <MessageCircle />
              {t.wa}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => continueTo("telegram")}
              className="border-mosaic-ocean font-bold text-mosaic-ocean"
            >
              <Send />
              {t.tg}
            </Button>
          </div>
          <p className="text-[11px] leading-4 text-muted-foreground">{t.consent}</p>
        </form>
      </DialogContent>
    </Dialog>
  );
}
