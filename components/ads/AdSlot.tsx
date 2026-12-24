"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { cn } from "@/lib/utils";
import { useAdConsent } from "./useAdConsent";

const SIZES: Record<string, string> = {
  banner: "h-24 w-full max-w-3xl",
  leaderboard: "h-20 w-full",
  square: "h-40 w-40",
};

const AD_CLIENT = "ca-pub-9963403374347904";
const AD_SLOT = "2797558849";

/*
 * AdSense is only allowed on public pages that carry substantial
 * server-rendered publisher content. Recipient reveals (/b/), short-link
 * redirects (/x/), the sender share screen (/s/), the bouquet builder
 * (/create), legal pages, loading states, and error/404 screens never render
 * an ad slot or load the AdSense script.
 */
const CONTENT_ROUTES = new Set([
  "/",
  "/guides",
  "/guides/flower-meanings",
  "/guides/bouquet-care",
  "/guides/gifting-occasions",
  "/faq",
]);

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * Reserved ad placement on content-rich public routes. Renders a real
 * AdSense unit in production only after the visitor grants consent in the
 * existing gate; shows a subtle outline in development so layout can be
 * checked without pushing dev/localhost traffic to AdSense. On every other
 * route it renders nothing at all.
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
  const pathname = usePathname();
  const pushed = useRef(false);
  const consent = useAdConsent();
  const isContentRoute = pathname !== null && CONTENT_ROUTES.has(pathname);

  useEffect(() => {
    if (!isContentRoute) return;
    if (consent !== "granted") return;
    if (process.env.NODE_ENV !== "production" || pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense script blocked (ad blocker, offline) — fail silently, this is a non-critical placement.
    }
  }, [consent, isContentRoute]);

  if (!isContentRoute) return null;

  if (process.env.NODE_ENV === "development") {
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

  // No consent, no ad script, no ad slot. The sized placeholder keeps the
  // reserved space so granting consent can't shift the layout.
  if (consent !== "granted") {
    return <div aria-hidden="true" className={cn(SIZES[size], className)} />;
  }

  return (
    <>
      <Script
        id="bloomstory-adsense"
        strategy="afterInteractive"
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${AD_CLIENT}`}
        crossOrigin="anonymous"
      />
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
