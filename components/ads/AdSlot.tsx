"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { AdSenseLoader } from "./AdSenseLoader";
import { useAdConsent } from "./useAdConsent";

const SIZES: Record<string, string> = {
  banner: "h-24 w-full max-w-3xl",
  leaderboard: "h-20 w-full",
  square: "h-40 w-40",
};

const AD_CLIENT = "ca-pub-9963403374347904";
const AD_SLOT = "2797558849";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * Reserved ad placement. Renders a real AdSense unit in production; shows a
 * subtle outline in development so layout can be checked without pushing
 * dev/localhost traffic to AdSense.
 */
export function AdSlot({
  position,
  size = "banner",
  className,
}: {
  position: string;
  size?: keyof typeof SIZES;
  className?: string;
}) {
  const pushed = useRef(false);
  const consent = useAdConsent();

  useEffect(() => {
    if (consent !== "granted") return;
    if (process.env.NODE_ENV !== "production" || pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense script blocked (ad blocker, offline) — fail silently, this is a non-critical placement.
    }
  }, [consent]);

  if (process.env.NODE_ENV !== "development") {
    // No consent, no ad script, no ad slot. The sized placeholder keeps the
    // reserved space so granting consent can't shift the layout.
    if (consent !== "granted") {
      return <div aria-hidden="true" className={cn(SIZES[size], className)} />;
    }
    return (
      <>
        <AdSenseLoader />
        <ins
          className={cn("adsbygoogle", SIZES[size], className)}
          style={{ display: "block" }}
          data-ad-client={AD_CLIENT}
          data-ad-slot={AD_SLOT}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </>
    );
  }
  return (
    <div
      data-ad-slot={position}
      className={cn(
        "mx-auto flex items-center justify-center rounded-lg border border-dashed border-charcoal/15 bg-charcoal/[0.02] text-xs tracking-wide text-charcoal/35",
        SIZES[size],
        className
      )}
    >
      Ad slot · {position}
    </div>
  );
}
