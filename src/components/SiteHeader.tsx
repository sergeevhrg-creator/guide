import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Mail, Menu, MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MosaicLogo } from "@/components/MosaicLogo";
import { LanguageSwitcher, useLang } from "@/lib/i18n/lang";
import { CONTACTS } from "@/lib/contacts";
import { mosaicContent } from "@/lib/mosaic-content";
import { useOpenRequest } from "@/lib/use-open-request";

const requestLabel = {
  ru: "Оставить заявку",
  en: "Request a tour",
  de: "Tour anfragen",
  fr: "Demander une excursion",
  be: "Пакінуць заяўку",
  uk: "Залишити заявку",
} as const;

const menuLabel = {
  ru: "Меню",
  en: "Menu",
  de: "Menü",
  fr: "Menu",
  be: "Меню",
  uk: "Меню",
} as const;
const closeLabel = {
  ru: "Закрыть меню",
  en: "Close menu",
  de: "Menü schließen",
  fr: "Fermer le menu",
  be: "Закрыць меню",
  uk: "Закрити меню",
} as const;

/**
 * One header for every inner page, so the main menu never disappears:
 * About Pavel · Tours · Journeys · Guide, language switch, request and WhatsApp.
 * The home page keeps its own header with in-page anchors.
 */
export function SiteHeader({
  from,
  languages,
  hideRequest = false,
}: {
  /** cta_location for analytics, e.g. "article_header". */
  from: string;
  /** Custom language links (tour pages link to the same tour in each language). */
  languages?: ReactNode;
  /** The request page itself does not need a request button. */
  hideRequest?: boolean;
}) {
  const { lang } = useLang();
  const t = mosaicContent[lang];
  const openOrder = useOpenRequest(from);
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onClick = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const links = [
    { href: `/?lang=${lang}#pavel`, label: t.nav[3] },
    { href: `/tours?lang=${lang}`, label: t.nav[0] },
    { href: `/?lang=${lang}#products`, label: t.nav[1] },
  ];
  const desktopLink = "text-sm font-bold text-foreground/70 transition hover:text-mosaic-ocean";
  const mobileLink = "rounded-lg px-4 py-3 hover:bg-mosaic-mist focus-visible:bg-mosaic-mist";

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:flex sm:px-6 lg:px-8">
        <Link to="/" search={{ lang }} className="min-w-0 text-mosaic-deep">
          <MosaicLogo />
        </Link>
        <nav className="ml-auto hidden items-center gap-5 lg:flex" aria-label="Main navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href} className={desktopLink}>
              {link.label}
            </a>
          ))}
          <Link to="/madeira-guide" search={{ lang }} className={desktopLink}>
            {t.nav[2]}
          </Link>
        </nav>
        <div ref={containerRef} className="relative ml-auto flex items-center gap-2 lg:ml-0">
          {languages ?? <LanguageSwitcher />}
          <Button
            ref={buttonRef}
            type="button"
            size="icon"
            variant="outline"
            className="shrink-0 lg:hidden"
            aria-label={open ? closeLabel[lang] : menuLabel[lang]}
            aria-expanded={open}
            aria-controls="site-mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </Button>
          {hideRequest ? null : (
            <Button
              size="sm"
              className="hidden bg-mosaic-leaf font-bold hover:bg-mosaic-deep sm:inline-flex"
              onClick={() => openOrder(undefined, from)}
            >
              <Mail />
              {requestLabel[lang]}
            </Button>
          )}
          <Button
            asChild
            size="sm"
            variant="outline"
            className="hidden shrink-0 border-mosaic-leaf font-bold text-mosaic-deep hover:bg-mosaic-mist sm:inline-flex"
          >
            <a href={CONTACTS.whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle />
              WhatsApp
            </a>
          </Button>
          {open && (
            <nav
              id="site-mobile-navigation"
              aria-label={menuLabel[lang]}
              className="absolute right-0 top-[calc(100%+0.75rem)] z-50 grid w-[min(20rem,calc(100vw-2rem))] gap-1 rounded-xl border border-border bg-background p-2 text-sm font-bold shadow-xl lg:hidden"
            >
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={mobileLink}
                >
                  {link.label}
                </a>
              ))}
              <Link
                to="/madeira-guide"
                search={{ lang }}
                onClick={() => setOpen(false)}
                className={mobileLink}
              >
                {t.nav[2]}
              </Link>
              {hideRequest ? null : (
                <a
                  href={`/request?lang=${lang}`}
                  onClick={(event) => {
                    event.preventDefault();
                    setOpen(false);
                    openOrder(undefined, `${from}_menu`);
                  }}
                  className={mobileLink}
                >
                  {requestLabel[lang]}
                </a>
              )}
              <a
                href={CONTACTS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className={mobileLink}
              >
                WhatsApp
              </a>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
