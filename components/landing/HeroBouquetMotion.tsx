"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import { BouquetAsset, getAssetDef } from "@/components/bouquet/BouquetAsset";
import { BouquetCanvas } from "@/components/bouquet/BouquetCanvas";
import { HERO_SHED_PETALS } from "@/lib/flora/heroSprites";
import type { Bouquet } from "@/lib/bouquet/types";

/**
 * PHOTOREALISTIC BOUQUET SLOT — the single swap point for the hero art.
 * Drop the final transparent WebP/AVIF in public/flora/ and set this to its
 * path plus its intrinsic size (keep 4:5, or update the aspect ratio below).
 * Leave it null to render the live bouquet canvas instead.
 */
interface HeroBouquetPhoto {
  src: string;
  width: number;
  height: number;
}
const HERO_BOUQUET_PHOTO: HeroBouquetPhoto | null = null;

/**
 * The hero bouquet plus its arrival choreography. The bouquet is presented
 * borderless and edge-blended into the warm ivory page rather than boxed in a
 * card. The glide and petal shed are pure CSS (see .hero-bouquet-arrive /
 * .hero-shed-petal in globals.css); this component only pauses them when the
 * card is off-screen or the tab is hidden.
 */
export function HeroBouquetMotion({ bouquet }: { bouquet: Bouquet }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let inView = true;
    const setPaused = (paused: boolean) => {
      for (const animation of root.getAnimations({ subtree: true })) {
        if (paused && animation.playState === "running") animation.pause();
        else if (!paused && animation.playState === "paused") animation.play();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        setPaused(!inView || document.hidden);
      },
      { threshold: 0 }
    );
    observer.observe(root);

    const onVisibility = () => setPaused(!inView || document.hidden);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="hero-bouquet-arrive relative mx-auto aspect-[4/5] w-full max-w-sm"
    >
      <div className="hero-bouquet-fade h-full w-full">
        {HERO_BOUQUET_PHOTO ? (
          <div className="hero-bouquet-photo-mask h-full w-full">
            <Image
              src={HERO_BOUQUET_PHOTO.src}
              width={HERO_BOUQUET_PHOTO.width}
              height={HERO_BOUQUET_PHOTO.height}
              alt=""
              sizes="(min-width: 1024px) 384px, 90vw"
              fetchPriority="high"
              className="h-full w-full object-contain"
            />
          </div>
        ) : (
          <BouquetCanvas bouquet={bouquet} bare className="rounded-none" />
        )}
      </div>

      {/* Flora shed while the bouquet travels in. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {HERO_SHED_PETALS.map((petal, i) => {
          const def = getAssetDef(petal.id);
          if (!def) return null;
          const vars = {
            width: petal.size,
            height: petal.size,
            top: `${petal.anchorY * 100}%`,
            "--shed-x": `${petal.x}px`,
            "--shed-y": `${petal.y}px`,
            "--shed-r": `${petal.rotation}deg`,
            "--shed-delay": `${petal.delay}s`,
          } as CSSProperties;
          return (
            <span
              key={`${petal.id}-${i}`}
              className={`hero-shed-petal absolute left-1/2 block ${i >= 4 ? "hidden lg:block" : ""}`}
              style={vars}
            >
              <BouquetAsset type={petal.id} category={def.category} className="h-full w-full" />
            </span>
          );
        })}
      </div>
    </div>
  );
}
