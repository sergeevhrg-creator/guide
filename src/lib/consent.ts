export type ConsentDecision = "all" | "necessary" | "custom";

export type ConsentChoice = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  decision: ConsentDecision;
  version: 4;
};

// v3 introduced optional analytics and marketing (Google Tag Manager with Consent Mode v2).
// v4 adds Yandex Metrica to analytics, so earlier answers are asked again.
// Older v2 decisions (necessary-only, no trackers existed) are not reused, so visitors are asked again.
export const CONSENT_STORAGE_KEY = "madeira-mosaic-consent-v4";

export function readConsent(): ConsentChoice | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return migrateDeclinedAnalytics();
    const parsed = JSON.parse(raw) as Partial<ConsentChoice>;
    if (parsed.version !== 4 || parsed.necessary !== true) return null;
    const analytics = parsed.analytics === true;
    const marketing = parsed.marketing === true;
    return {
      necessary: true,
      analytics,
      marketing,
      decision: decisionFor(analytics, marketing),
      version: 4,
    };
  } catch {
    return null;
  }
}

const PREVIOUS_CONSENT_KEY = "madeira-mosaic-consent-v3";

/**
 * v4 only added Yandex Metrica to analytics. A visitor who declined analytics in v3 has nothing new
 * to decide, so their answer is carried over instead of showing the banner again; only those who
 * had allowed analytics are asked once more.
 */
export function migrateDeclinedAnalytics(): ConsentChoice | null {
  try {
    const raw = window.localStorage.getItem(PREVIOUS_CONSENT_KEY);
    if (!raw) return null;
    const old = JSON.parse(raw) as {
      version?: number;
      necessary?: boolean;
      analytics?: boolean;
      marketing?: boolean;
    };
    if (old.version !== 3 || old.necessary !== true || old.analytics === true) return null;
    return saveConsent({ analytics: false, marketing: old.marketing === true });
  } catch {
    return null;
  }
}

function decisionFor(analytics: boolean, marketing: boolean): ConsentDecision {
  if (analytics && marketing) return "all";
  if (!analytics && !marketing) return "necessary";
  return "custom";
}

export function saveConsent(
  choice: { analytics: boolean; marketing: boolean } = {
    analytics: false,
    marketing: false,
  },
) {
  const consent: ConsentChoice = {
    necessary: true,
    analytics: choice.analytics,
    marketing: choice.marketing,
    decision: decisionFor(choice.analytics, choice.marketing),
    version: 4,
  };
  window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(consent));
  clearDeclinedCookies(consent);
  window.dispatchEvent(new CustomEvent("madeira-consent-change", { detail: consent }));
  return consent;
}

const ANALYTICS_COOKIE = /^(_ga|_ga_.+|_gid|_gat.*|_ym_.+|_ym\d+.*|_ym_uid|_ym_d)$/;
const MARKETING_COOKIE = /^(_gcl_.+|_gac_.+|_fbp|_fbc)$/;

/** Names of first-party tracking cookies that must go when consent for their category is withdrawn. */
export function cookiesToClear(
  names: string[],
  consent: { analytics: boolean; marketing: boolean },
): string[] {
  return names.filter(
    (n) =>
      (!consent.analytics && ANALYTICS_COOKIE.test(n)) ||
      (!consent.marketing && MARKETING_COOKIE.test(n)),
  );
}

/** Deletes Google Analytics / Ads (and Metrica) cookies set earlier, once their consent is withdrawn. */
export function clearDeclinedCookies(consent: { analytics: boolean; marketing: boolean }) {
  if (typeof document === "undefined") return;
  const names = document.cookie
    .split(";")
    .map((c) => c.split("=")[0]?.trim() ?? "")
    .filter(Boolean);
  const host = window.location.hostname;
  const parts = host.split(".");
  const domains = ["", host, "." + host];
  if (parts.length > 2) domains.push("." + parts.slice(-2).join("."));
  for (const name of cookiesToClear(names, consent)) {
    for (const d of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ""}`;
    }
  }
}
