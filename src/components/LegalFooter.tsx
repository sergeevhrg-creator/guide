import { Link } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n/lang";

const copy = {
  ru: {
    privacy: "Конфиденциальность",
    cookies: "Cookies",
    settings: "Настройки cookies",
    complaints: "Книга жалоб (Livro de Reclamações)",
  },
  en: {
    privacy: "Privacy",
    cookies: "Cookies",
    settings: "Cookie settings",
    complaints: "Complaints book (Livro de Reclamações)",
  },
  de: {
    privacy: "Datenschutz",
    cookies: "Cookies",
    settings: "Cookie-Einstellungen",
    complaints: "Beschwerdebuch (Livro de Reclamações)",
  },
  fr: {
    privacy: "Confidentialité",
    cookies: "Cookies",
    settings: "Réglages des cookies",
    complaints: "Livre de réclamations (Livro de Reclamações)",
  },
  be: {
    privacy: "Канфідэнцыяльнасць",
    cookies: "Cookies",
    settings: "Налады cookies",
    complaints: "Кніга скаргаў (Livro de Reclamações)",
  },
  uk: {
    privacy: "Конфіденційність",
    cookies: "Cookies",
    settings: "Налаштування cookies",
    complaints: "Книга скарг (Livro de Reclamações)",
  },
};

export function LegalFooter() {
  const { lang } = useLang();
  const t = copy[lang];
  return (
    <div className="border-t border-border bg-background px-4 py-4 text-sm text-muted-foreground">
      <nav
        aria-label="Legal"
        className="mx-auto flex max-w-7xl flex-wrap justify-center gap-x-5 gap-y-2"
      >
        <Link to="/privacy" search={{ lang }}>
          {t.privacy}
        </Link>
        <Link to="/cookies" search={{ lang }}>
          {t.cookies}
        </Link>
        <button
          type="button"
          className="underline-offset-4 hover:underline"
          onClick={() => window.dispatchEvent(new Event("madeira-open-cookie-settings"))}
        >
          {t.settings}
        </button>
        <a
          href="https://www.livroreclamacoes.pt/Inicio/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline-offset-4 hover:underline"
        >
          {t.complaints}
        </a>
      </nav>
    </div>
  );
}
