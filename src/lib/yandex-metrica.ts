/**
 * Yandex Metrica counter 115022960, loaded only after analytics consent (applyConsent).
 * Without consent nothing is requested from Yandex and no _ym cookies are set.
 */
export const YANDEX_METRICA_ID = 115022960;

/** Site events that are also Metrica goals (JavaScript-event goals with the same identifiers). */
export const METRICA_GOALS = new Set(["generate_lead", "contact_click", "guide_signup"]);

type Ym = ((id: number, method: string, ...args: unknown[]) => void) & {
  a?: unknown[];
  l?: number;
};
type MetricaWindow = Window & { ym?: Ym } & Record<string, unknown>;

let loaded = false;

export function loadYandexMetrica() {
  if (typeof window === "undefined") return;
  const w = window as unknown as MetricaWindow;
  w[`disableYaCounter${YANDEX_METRICA_ID}`] = false;
  if (loaded) return;
  loaded = true;
  const ym: Ym =
    w.ym ??
    Object.assign(
      (...args: unknown[]) => {
        (ym.a = ym.a ?? []).push(args);
      },
      { l: Date.now() },
    );
  w.ym = ym;
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://mc.yandex.ru/metrika/tag.js";
  document.head.appendChild(script);
  ym(YANDEX_METRICA_ID, "init", {
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
    webvisor: true,
  });
}

/** Stops sending after consent is withdrawn (Yandex's documented opt-out flag); cookies are cleared in consent.ts. */
export function disableYandexMetrica() {
  if (typeof window === "undefined") return;
  (window as unknown as MetricaWindow)[`disableYaCounter${YANDEX_METRICA_ID}`] = true;
}

/** Page view for client-side navigation; the first view is sent by init. */
let lastHref = "";
export function metricaHit(href: string) {
  if (!loaded || typeof window === "undefined") return;
  if (!lastHref) {
    lastHref = href;
    return;
  }
  if (href === lastHref) return;
  const referer = lastHref;
  lastHref = href;
  (window as unknown as MetricaWindow).ym?.(YANDEX_METRICA_ID, "hit", href, { referer });
}

export function metricaGoal(event: string, params: Record<string, unknown> = {}) {
  if (!loaded || !METRICA_GOALS.has(event) || typeof window === "undefined") return;
  (window as unknown as MetricaWindow).ym?.(YANDEX_METRICA_ID, "reachGoal", event, params);
}
