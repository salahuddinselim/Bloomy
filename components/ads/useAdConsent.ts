"use client";

import { useSyncExternalStore } from "react";
import { readAdConsent, subscribeAdConsent, type AdConsent } from "@/lib/consent";

/** Live advertising-consent state; "unset" during SSR and until the visitor chooses. */
export function useAdConsent(): AdConsent {
  return useSyncExternalStore(subscribeAdConsent, readAdConsent, () => "unset" as const);
}
