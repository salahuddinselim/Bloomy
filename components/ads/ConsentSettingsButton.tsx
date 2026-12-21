"use client";

import { useAdConsent } from "./useAdConsent";
import { clearAdConsent } from "@/lib/consent";

/** Footer/privacy control to revoke or change the stored ad consent. */
export function ConsentSettingsButton({ className }: { className?: string }) {
  const consent = useAdConsent();
  return (
    <button type="button" onClick={clearAdConsent} className={className}>
      {consent === "granted" ? "Change ad consent" : "Ad consent settings"}
    </button>
  );
}
