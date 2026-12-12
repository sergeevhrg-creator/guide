import { useEffect, useState } from "react";
import { BookOpen } from "lucide-react";
import { useLang } from "@/lib/i18n/lang";
import { GUIDE_SUBSCRIBED_KEY, guideCopy, guidePdfFor } from "@/lib/guide-download";
import { track } from "@/lib/tracking";

const LABEL: Record<string, { text: string; cta: string }> = {
  ru: { text: "Бесплатный путеводитель по Мадейре, 22 страницы", cta: "Скачать" },
  uk: { text: "Безкоштовний путівник по Мадейрі, 22 сторінки", cta: "Завантажити" },
  be: { text: "Бясплатны даведнік па Мадэйры, 22 старонкі", cta: "Спампаваць" },
  en: { text: "Free Madeira guide, 22 pages", cta: "Download" },
  de: { text: "Kostenloser Madeira-Reiseführer, 23 Seiten", cta: "Herunterladen" },
  fr: { text: "Guide gratuit de Madère, 23 pages", cta: "Télécharger" },
};

/** Thin bar above every page that leads to the guide download form. */
export function GuideStrip() {
  const { lang } = useLang();
  const [subscribed, setSubscribed] = useState(false);
  useEffect(() => {
    try {
      setSubscribed(Boolean(window.localStorage.getItem(GUIDE_SUBSCRIBED_KEY)));
    } catch {
      /* storage unavailable */
    }
  }, []);
  const pdf = guidePdfFor(lang);
  const label = LABEL[lang];
  if (!pdf || !guideCopy(lang) || !label) return null;

  function open(event: React.MouseEvent<HTMLAnchorElement>) {
    track("cta_click", { cta_location: "guide_strip", lang });
    const target = document.getElementById("guide-download");
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <a
      href={subscribed ? pdf : `/?lang=${lang}#guide-download`}
      onClick={subscribed ? undefined : open}
      download={subscribed || undefined}
      data-guide-strip
      className="flex min-h-10 items-center justify-center gap-2 bg-mosaic-deep px-4 py-2 text-center text-sm font-bold text-primary-foreground hover:bg-mosaic-ocean"
    >
      <BookOpen className="h-4 w-4 shrink-0 text-amber-200" aria-hidden="true" />
      <span>{label.text}</span>
      <span className="rounded bg-amber-300 px-2 py-0.5 font-extrabold text-mosaic-deep">
        {label.cta}
      </span>
    </a>
  );
}
