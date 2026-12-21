"use client";

import { useEffect } from "react";

const AD_CLIENT = "ca-pub-9963403374347904";

/**
 * Loads the AdSense library once, and only on pages that actually render an
 * ad. It used to sit in the root layout, which meant the third-party script
 * also ran on the recipient's private reveal page (/b) even though that page
 * shows no ads. Keeping it next to AdSlot keeps ad scripts off every page
 * that has no ad.
 */
export function AdSenseLoader() {
  useEffect(() => {
    if (document.querySelector("script[data-bloomstory-adsense]")) return;
    const script = document.createElement("script");
    script.async = true;
    script.crossOrigin = "anonymous";
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${AD_CLIENT}`;
    script.dataset.bloomstoryAdsense = "true";
    document.head.appendChild(script);
  }, []);
  return null;
}
