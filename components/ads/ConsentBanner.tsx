"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAdConsent } from "./useAdConsent";
import { writeAdConsent } from "@/lib/consent";

/**
 * Lightweight first-party consent gate for advertising. No ad script loads
 * until the visitor explicitly accepts. It is deliberately suppressed on the
 * recipient reveal (/b), which carries no ads at all and should never show a
 * cookie prompt over someone's gift.
 *
 * Note: Google's AdSense policy for the EEA/UK asks for a Google-certified
 * CMP. This is a minimal in-house gate, not a certified CMP.
 */
export function ConsentBanner() {
  const consent = useAdConsent();
  const pathname = usePathname();

  if (consent !== "unset" || pathname?.startsWith("/b/")) return null;

  return (
    <div
      role="dialog"
      aria-label="Advertising consent"
      aria-describedby="consent-desc"
      className="fixed inset-x-4 bottom-4 z-[100] mx-auto max-w-2xl rounded-2xl border border-charcoal/10 bg-paper/95 p-4 shadow-2xl backdrop-blur sm:p-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p id="consent-desc" className="text-sm leading-relaxed text-charcoal-soft">
            We show Google AdSense ads on some pages to keep BloomStory free. Ads load only if
            you accept. The bouquet reveal page never shows ads.
          </p>
          <Link href="/privacy" className="mt-1 inline-block text-xs text-burgundy underline-offset-2 hover:underline">
            Read the privacy policy
          </Link>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => writeAdConsent("denied")}
            className="rounded-full border border-charcoal/15 px-4 py-2 text-xs font-medium text-charcoal-soft transition hover:border-burgundy/40 hover:text-burgundy"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => writeAdConsent("granted")}
            className="rounded-full bg-burgundy px-4 py-2 text-xs font-medium text-ivory transition hover:bg-burgundy-dark"
          >
            Accept ads
          </button>
        </div>
      </div>
    </div>
  );
}
