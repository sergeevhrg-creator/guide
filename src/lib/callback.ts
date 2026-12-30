/** Callback banner: phone number check and when the banner may appear. */

/** Keeps the leading "+" and digits; returns null unless it is +, then 8–15 digits. */
export function normalizePhone(input: string): string | null {
  const trimmed = input.trim();
  // "00" is the international prefix people often type instead of "+".
  const international = trimmed.startsWith("00") ? `+${trimmed.slice(2)}` : trimmed;
  const hasPlus = international.startsWith("+");
  const digits = (hasPlus ? international.slice(1) : international).replace(/[\s().-]/g, "");
  if (!/^\d{8,15}$/.test(digits)) return null;
  if (!hasPlus) {
    // Without "+" accept only full international numbers (e.g. 380 95 123 4567).
    // Local formats (0…, 8…, 9 digits) are ambiguous, so ask for the country code.
    if (digits.length < 11 || digits.startsWith("0") || digits.startsWith("8")) return null;
  }
  return `+${digits}`;
}

export const CALLBACK_DELAY_MS = 5_000;
export const CALLBACK_DISMISSED_KEY = "mosaic-callback-dismissed";
export const CALLBACK_DISMISS_DAYS = 3;
export const CALLBACK_SENT_KEY = "mosaic-callback-sent";

/** Pages where the visitor is already filling in a request. */
export function callbackAllowedOnPath(pathname: string): boolean {
  return (
    !pathname.startsWith("/request") &&
    !pathname.startsWith("/privacy") &&
    !pathname.startsWith("/cookies")
  );
}

/** True while a dismissal made at `dismissedAt` (ms) still hides the banner. */
export function callbackDismissed(dismissedAt: number | null, now: number): boolean {
  if (!dismissedAt) return false;
  return now - dismissedAt < CALLBACK_DISMISS_DAYS * 24 * 60 * 60 * 1000;
}
