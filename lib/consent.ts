/**
 * Advertising consent, stored per browser. "unset" means the visitor has not
 * chosen yet, and no ad script may load in that state.
 */
export type AdConsent = "granted" | "denied" | "unset";

export const AD_CONSENT_KEY = "bloomstory:ad-consent";
const CONSENT_EVENT = "bloomstory:ad-consent-change";

export function readAdConsent(): AdConsent {
  if (typeof window === "undefined") return "unset";
  try {
    const value = window.localStorage.getItem(AD_CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : "unset";
  } catch {
    return "unset";
  }
}

export function writeAdConsent(value: "granted" | "denied"): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(AD_CONSENT_KEY, value);
  } catch {
    // Storage blocked (private mode / quota): fall back to not showing ads.
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

/** Revokes the stored choice so the consent banner appears again. */
export function clearAdConsent(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(AD_CONSENT_KEY);
  } catch {
    // ignore
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

export function subscribeAdConsent(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(CONSENT_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CONSENT_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}
