import { useEffect, useState, type FormEvent } from "react";
import { BookOpen, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n/lang";
import { sendLeadEmail } from "@/lib/lead-email";
import {
  guideCopy,
  hasGuide,
  readSavedContact,
  requestGuideLink,
  saveContact,
  validEmail,
  validWhatsApp,
} from "@/lib/guide-download";
import { leadSourceParams, readAttribution, sourceLine, track } from "@/lib/tracking";

type State = "idle" | "invalid" | "sending" | "failed" | "done";

/**
 * "Download the Madeira guide" offer: name + email + WhatsApp + consent, then the PDF link.
 * The contact goes to Pavel's inbox through the same Web3Forms channel as tour requests.
 * Renders nothing for languages that do not have a PDF yet.
 */
export function GuideDownload({ location }: { location: string }) {
  const { lang } = useLang();
  const t = guideCopy(lang);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [agree, setAgree] = useState(false);
  const [state, setState] = useState<State>("idle");
  const [link, setLink] = useState<string | null>(null);

  useEffect(() => {
    // A returning subscriber gets a fresh 24-hour link without filling the form again.
    const saved = readSavedContact();
    if (!saved) return;
    let cancelled = false;
    void requestGuideLink(lang, saved).then((url) => {
      if (cancelled || !url) return;
      setLink(url);
      setState("done");
    });
    return () => {
      cancelled = true;
    };
  }, [lang]);

  if (!hasGuide(lang) || !t) return null;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending" || !t) return;
    if (!name.trim() || !validEmail(email) || !validWhatsApp(whatsapp) || !agree) {
      setState("invalid");
      return;
    }
    setState("sending");
    const ok = await sendLeadEmail({
      name: name.trim(),
      contact: email.trim(),
      channel: "Email + WhatsApp",
      product: "Путеводитель по Мадейре (подписка)",
      message: [
        "Подписка: скачал(а) путеводитель по Мадейре",
        `Имя: ${name.trim()}`,
        `Email: ${email.trim()}`,
        `WhatsApp: ${whatsapp.trim()}`,
        "Согласие на сообщения: да",
        `Страница: ${window.location.href.split("?")[0]}`,
        `Язык: ${lang.toUpperCase()}`,
        sourceLine(lang, readAttribution()),
      ]
        .filter(Boolean)
        .join("\n"),
      lang,
    });
    if (!ok) {
      setState("failed");
      return;
    }
    const contact = { name: name.trim(), email: email.trim(), whatsapp: whatsapp.trim() };
    const url = await requestGuideLink(lang, contact);
    if (!url) {
      setState("failed");
      return;
    }
    saveContact(contact);
    setLink(url);
    track("guide_signup", { form_location: location, lang, ...leadSourceParams() });
    setState("done");
  }

  const input =
    "h-12 w-full min-w-0 rounded-md border border-border bg-white px-3 text-base text-foreground";

  return (
    <section
      id="guide-download"
      aria-label={t.title}
      data-track-location={`guide_${location}`}
      className="scroll-mt-24 overflow-hidden rounded-2xl border border-mosaic-ocean/30 bg-mosaic-deep text-primary-foreground"
    >
      <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <p className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide text-amber-200">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
            {t.kicker}
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold leading-tight sm:text-3xl">
            {t.title}
          </h2>
          <p className="mt-3 leading-7 text-primary-foreground/85">{t.text}</p>
          <ul className="mt-4 grid gap-1.5 text-sm text-primary-foreground/85">
            {t.points.map((p) => (
              <li key={p}>• {p}</li>
            ))}
          </ul>
        </div>

        {state === "done" && link ? (
          <div className="rounded-xl bg-white p-5 text-foreground">
            <p role="status" className="font-bold text-mosaic-deep">
              {t.done}
            </p>
            <a
              href={link}
              onClick={() => track("guide_download", { form_location: location, lang })}
              className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-md bg-mosaic-leaf px-5 font-extrabold text-white hover:bg-mosaic-ocean"
            >
              <Download className="h-5 w-5" aria-hidden="true" />
              {t.download}
            </a>
          </div>
        ) : (
          <form
            onSubmit={submit}
            noValidate
            className="grid gap-3 rounded-xl bg-white p-5 text-foreground"
          >
            <label className="grid gap-1 text-sm font-bold">
              {t.name}
              <input
                className={input}
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label className="grid gap-1 text-sm font-bold">
              {t.email}
              <input
                className={input}
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label className="grid gap-1 text-sm font-bold">
              {t.whatsapp}
              <input
                className={input}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+351 912 345 678"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
              />
            </label>
            <label className="flex items-start gap-2 text-sm leading-5">
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--color-mosaic-ocean)]"
              />
              <span>
                {t.consent}{" "}
                <a href={`/privacy?lang=${lang}`} className="text-mosaic-ocean underline">
                  {t.privacy}
                </a>
              </span>
            </label>
            {state === "invalid" && (
              <p role="alert" className="text-sm font-bold text-red-700">
                {t.invalid}
              </p>
            )}
            {state === "failed" && (
              <p role="alert" className="text-sm font-bold text-red-700">
                {t.failed}
              </p>
            )}
            <Button
              type="submit"
              disabled={state === "sending"}
              className="h-12 bg-mosaic-leaf font-extrabold hover:bg-mosaic-ocean"
            >
              {state === "sending" ? t.sending : t.button}
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
