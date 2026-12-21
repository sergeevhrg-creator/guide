import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { readConsent, saveConsent } from "@/lib/consent";
import { useLang } from "@/lib/i18n/lang";
import { applyConsent } from "@/lib/tracking";

const copy = {
  ru: {
    short:
      "Cookies Google Analytics, Google Ads и Яндекс Метрики — только с вашего согласия. Сайт работает одинаково при любом выборе.",
    title: "Cookies и аналитика",
    text: "Сайт хранит язык и настройки интерфейса. С вашего согласия мы также используем Google Analytics, Google Ads и Яндекс Метрику, чтобы понимать, какие страницы и реклама полезны. Вы можете согласиться или отказаться — сайт работает одинаково.",
    acceptAll: "Принять все",
    necessaryOnly: "Только необходимые",
    customise: "Настроить",
    save: "Сохранить выбор",
    hideDetails: "Скрыть настройки",
    necessary: "Необходимые — всегда включены",
    necessaryHelp:
      "Выбранный язык и решение об этом уведомлении; отметки текущей сессии; источник перехода на время сессии, чтобы указать его в вашем сообщении Павлу; закрытые подсказки — до 7 дней.",
    analytics: "Аналитика",
    analyticsHelp:
      "Google Analytics и Яндекс Метрика: просмотры страниц, нажатия кнопок и отправка формы, а в Метрике — ещё запись действий на странице (Вебвизор), чтобы улучшать сайт. Данные Метрики обрабатывает ООО «Яндекс» (Россия). Без согласия cookies аналитики не ставятся.",
    marketing: "Реклама",
    marketingHelp:
      "Google Ads: измерение заявок с рекламы и подбор аудитории. Без согласия рекламные cookies не ставятся и данные для персонализации не передаются.",
  },
  en: {
    short:
      "Google Analytics, Google Ads and Yandex Metrica cookies only with your consent. The site works the same either way.",
    title: "Cookies and analytics",
    text: "The site stores your language and interface settings. With your consent we also use Google Analytics, Google Ads and Yandex Metrica to understand which pages and ads are useful. You can accept or decline — the site works the same either way.",
    acceptAll: "Accept all",
    necessaryOnly: "Necessary only",
    customise: "Customise",
    save: "Save choice",
    hideDetails: "Hide settings",
    necessary: "Necessary — always on",
    necessaryHelp:
      "Your selected language and this notice decision; current-session markers; the visit source for this session so it can be added to your message to Pavel; dismissed prompts for up to 7 days.",
    analytics: "Analytics",
    analyticsHelp:
      "Google Analytics and Yandex Metrica: page views, button clicks and form submissions, plus in Metrica a recording of actions on the page (Session Replay), to improve the site. Metrica data is processed by Yandex LLC (Russia). No analytics cookies are set without consent.",
    marketing: "Advertising",
    marketingHelp:
      "Google Ads: measuring enquiries from ads and audience matching. Without consent no advertising cookies are set and no data is shared for personalisation.",
  },
  de: {
    short:
      "Cookies von Google Analytics, Google Ads und Yandex Metrica nur mit Ihrer Zustimmung. Die Website funktioniert in jedem Fall gleich.",
    title: "Cookies und Analyse",
    text: "Die Website speichert Ihre Sprache und Oberflächeneinstellungen. Mit Ihrer Zustimmung nutzen wir außerdem Google Analytics, Google Ads und Yandex Metrica, um zu verstehen, welche Seiten und Anzeigen nützlich sind. Sie können zustimmen oder ablehnen — die Website funktioniert in jedem Fall gleich.",
    acceptAll: "Alle akzeptieren",
    necessaryOnly: "Nur notwendige",
    customise: "Anpassen",
    save: "Auswahl speichern",
    hideDetails: "Einstellungen ausblenden",
    necessary: "Notwendig — immer aktiv",
    necessaryHelp:
      "Ihre gewählte Sprache und Ihre Entscheidung zu diesem Hinweis; Markierungen der aktuellen Sitzung; die Herkunft des Besuchs für diese Sitzung, damit sie Ihrer Nachricht an Pavel hinzugefügt werden kann; geschlossene Hinweise für bis zu 7 Tage.",
    analytics: "Analyse",
    analyticsHelp:
      "Google Analytics und Yandex Metrica: Seitenaufrufe, Klicks auf Schaltflächen und Formularübermittlungen, in Metrica zusätzlich eine Aufzeichnung der Aktionen auf der Seite (Webvisor), um die Website zu verbessern. Metrica-Daten verarbeitet Yandex LLC (Russland). Ohne Zustimmung werden keine Analyse-Cookies gesetzt.",
    marketing: "Werbung",
    marketingHelp:
      "Google Ads: Messung von Anfragen aus Anzeigen und Zielgruppenabgleich. Ohne Zustimmung werden keine Werbe-Cookies gesetzt und keine Daten zur Personalisierung weitergegeben.",
  },
  fr: {
    short:
      "Cookies Google Analytics, Google Ads et Yandex Metrica uniquement avec votre accord. Le site fonctionne de la même façon dans tous les cas.",
    title: "Cookies et mesure d’audience",
    text: "Le site enregistre votre langue et vos réglages d’interface. Avec votre accord, nous utilisons aussi Google Analytics, Google Ads et Yandex Metrica pour comprendre quelles pages et quelles annonces sont utiles. Vous pouvez accepter ou refuser — le site fonctionne de la même façon dans tous les cas.",
    acceptAll: "Tout accepter",
    necessaryOnly: "Uniquement nécessaires",
    customise: "Personnaliser",
    save: "Enregistrer mon choix",
    hideDetails: "Masquer les réglages",
    necessary: "Nécessaires — toujours actifs",
    necessaryHelp:
      "Votre langue et votre choix concernant cet avis ; des marqueurs de la session en cours ; la provenance de la visite pour cette session, afin de l’ajouter à votre message à Pavel ; les suggestions fermées pendant 7 jours maximum.",
    analytics: "Mesure d’audience",
    analyticsHelp:
      "Google Analytics et Yandex Metrica : pages vues, clics sur les boutons et envois de formulaire, et dans Metrica un enregistrement des actions sur la page (Webvisor), pour améliorer le site. Les données de Metrica sont traitées par Yandex LLC (Russie). Aucun cookie de mesure n’est déposé sans accord.",
    marketing: "Publicité",
    marketingHelp:
      "Google Ads : mesure des demandes issues des annonces et ciblage d’audience. Sans accord, aucun cookie publicitaire n’est déposé et aucune donnée n’est partagée pour la personnalisation.",
  },
  be: {
    short:
      "Cookies Google Analytics, Google Ads і Яндекс Метрыкі — толькі з вашай згоды. Сайт працуе аднолькава пры любым выбары.",
    title: "Cookies і аналітыка",
    text: "Сайт захоўвае мову і налады інтэрфейсу. З вашай згоды мы таксама выкарыстоўваем Google Analytics, Google Ads і Яндекс Метрыку, каб разумець, якія старонкі і рэклама карысныя. Вы можаце пагадзіцца або адмовіцца — сайт працуе аднолькава.",
    acceptAll: "Прыняць усе",
    necessaryOnly: "Толькі неабходныя",
    customise: "Наладзіць",
    save: "Захаваць выбар",
    hideDetails: "Схаваць налады",
    necessary: "Неабходныя — заўсёды ўключаны",
    necessaryHelp:
      "Выбраная мова і рашэнне пра гэтае паведамленне; адзнакі бягучай сесіі; крыніца пераходу на час сесіі, каб пазначыць яе ў вашым паведамленні Паўлу; закрытыя падказкі — да 7 дзён.",
    analytics: "Аналітыка",
    analyticsHelp:
      "Google Analytics і Яндекс Метрыка: прагляды старонак, націсканні кнопак і адпраўка формы, а ў Метрыцы — яшчэ запіс дзеянняў на старонцы (Вэбвізар), каб паляпшаць сайт. Даныя Метрыкі апрацоўвае ТАА «Яндэкс» (Расія). Без згоды cookies аналітыкі не ставяцца.",
    marketing: "Рэклама",
    marketingHelp:
      "Google Ads: вымярэнне заявак з рэкламы і падбор аўдыторыі. Без згоды рэкламныя cookies не ставяцца і даныя для персаналізацыі не перадаюцца.",
  },
  uk: {
    short:
      "Cookies Google Analytics, Google Ads і Яндекс Метрики — лише за вашою згодою. Сайт працює однаково за будь-якого вибору.",
    title: "Cookies і аналітика",
    text: "Сайт зберігає мову й налаштування інтерфейсу. За вашою згодою ми також використовуємо Google Analytics, Google Ads і Яндекс Метрику, щоб розуміти, які сторінки й реклама корисні. Ви можете погодитися або відмовитися — сайт працює однаково.",
    acceptAll: "Прийняти всі",
    necessaryOnly: "Лише необхідні",
    customise: "Налаштувати",
    save: "Зберегти вибір",
    hideDetails: "Сховати налаштування",
    necessary: "Необхідні — завжди ввімкнені",
    necessaryHelp:
      "Вибрана мова й рішення щодо цього повідомлення; позначки поточної сесії; джерело переходу на час сесії, щоб зазначити його у вашому повідомленні Павлу; закриті підказки — до 7 днів.",
    analytics: "Аналітика",
    analyticsHelp:
      "Google Analytics і Яндекс Метрика: перегляди сторінок, натискання кнопок і надсилання форми, а в Метриці — ще запис дій на сторінці (Вебвізор), щоб покращувати сайт. Дані Метрики обробляє ТОВ «Яндекс» (Росія). Без згоди cookies аналітики не встановлюються.",
    marketing: "Реклама",
    marketingHelp:
      "Google Ads: вимірювання заявок із реклами та підбір аудиторії. Без згоди рекламні cookies не встановлюються й дані для персоналізації не передаються.",
  },
};

export function CookieConsent() {
  const { lang } = useLang();
  const t = copy[lang];
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const panelRef = useRef<HTMLElement | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const current = readConsent();
    if (!current) setOpen(true);
    else {
      setAnalytics(current.analytics);
      setMarketing(current.marketing);
    }

    const reopen = () => {
      const saved = readConsent();
      setAnalytics(saved?.analytics ?? false);
      setMarketing(saved?.marketing ?? false);
      returnFocusRef.current = document.activeElement as HTMLElement | null;
      setDetails(true);
      setOpen(true);
      window.requestAnimationFrame(() => panelRef.current?.focus());
    };
    window.addEventListener("madeira-open-cookie-settings", reopen);
    return () => window.removeEventListener("madeira-open-cookie-settings", reopen);
  }, []);

  function decide(choice: { analytics: boolean; marketing: boolean }) {
    const saved = saveConsent(choice);
    applyConsent(saved);
    setAnalytics(saved.analytics);
    setMarketing(saved.marketing);
    setOpen(false);
    returnFocusRef.current?.focus();
    returnFocusRef.current = null;
  }

  if (!open) return null;

  const compactButton =
    "h-auto min-h-11 whitespace-normal px-2 py-2 text-center text-xs font-bold leading-4";
  const toggle = "mt-1 h-5 w-5 shrink-0 cursor-pointer accent-mosaic-deep";

  return (
    <aside
      ref={panelRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-notice-title"
      aria-describedby="cookie-notice-description"
      className={
        details
          ? "fixed inset-x-3 bottom-3 z-50 mx-auto max-h-[min(80dvh,42rem)] max-w-xl overflow-y-auto rounded-2xl border border-border bg-background p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] shadow-2xl sm:inset-x-6"
          : "fixed inset-x-2 bottom-2 z-50 mx-auto max-w-xl rounded-xl border border-border bg-background px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] pt-3 shadow-xl sm:inset-x-6"
      }
    >
      {/* First view stays a slim bar: a visitor from an ad sees the page, not the notice. */}
      <h2
        id="cookie-notice-title"
        className={details ? "font-display text-xl font-extrabold text-mosaic-deep" : "sr-only"}
      >
        {t.title}
      </h2>
      <p
        id="cookie-notice-description"
        className={
          details
            ? "mt-2 text-sm leading-6 text-muted-foreground"
            : "text-xs leading-5 text-muted-foreground"
        }
      >
        {details ? t.text : t.short}
      </p>
      <div className={details ? "mt-4 space-y-4" : "mt-2"}>
        {details && (
          <div className="space-y-4 rounded-xl bg-mosaic-mist p-4">
            <div>
              <strong>{t.necessary}</strong>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">{t.necessaryHelp}</p>
            </div>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                className={toggle}
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
              />
              <span>
                <strong>{t.analytics}</strong>
                <span className="mt-1 block text-sm leading-6 text-muted-foreground">
                  {t.analyticsHelp}
                </span>
              </span>
            </label>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                className={toggle}
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
              />
              <span>
                <strong>{t.marketing}</strong>
                <span className="mt-1 block text-sm leading-6 text-muted-foreground">
                  {t.marketingHelp}
                </span>
              </span>
            </label>
          </div>
        )}
        <div className={details ? "grid gap-2 sm:grid-cols-2" : "grid grid-cols-3 gap-2"}>
          <Button
            className={
              details
                ? "h-auto min-h-11 whitespace-normal py-3 text-center font-bold"
                : compactButton
            }
            onClick={() => decide({ analytics: true, marketing: true })}
          >
            {t.acceptAll}
          </Button>
          <Button
            variant="outline"
            className={
              details
                ? "h-auto min-h-11 whitespace-normal py-3 text-center font-bold"
                : compactButton
            }
            onClick={() => decide({ analytics: false, marketing: false })}
          >
            {t.necessaryOnly}
          </Button>
          {details ? (
            <>
              <Button
                variant="outline"
                className="h-auto min-h-11 whitespace-normal py-3 text-center font-bold"
                onClick={() => decide({ analytics, marketing })}
              >
                {t.save}
              </Button>
              <Button
                variant="ghost"
                className="h-auto min-h-11 whitespace-normal py-3 text-center font-bold"
                onClick={() => setDetails(false)}
              >
                {t.hideDetails}
              </Button>
            </>
          ) : (
            <Button variant="ghost" className={compactButton} onClick={() => setDetails(true)}>
              {t.customise}
            </Button>
          )}
        </div>
      </div>
    </aside>
  );
}
