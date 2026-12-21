import type { CSSProperties } from "react";
import { BouquetAsset } from "@/components/bouquet/BouquetAsset";
import { FLOWER_MEANINGS } from "@/data/flowers";
import type { ElementCategory } from "@/lib/bouquet/types";

export interface MeaningFlower {
  id: string;
  name: string;
  category: ElementCategory;
}

/**
 * The language-of-flowers grid. Replaced the old horizontal flip-card rail:
 * on a touch screen the hover-driven 3D flip left cards stuck on their back,
 * and the rail clipped the last card with no scroll affordance. Here every
 * flower and its meaning are visible at once, sized responsively, with a
 * restrained CSS stagger on load (never scroll-gated, so the content can't be
 * left invisible) and a lift on hover/focus.
 */
export function FlowerMeaningGrid({ flowers }: { flowers: MeaningFlower[] }) {
  return (
    <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {flowers.map((flower, i) => {
        const meaning = FLOWER_MEANINGS[flower.id] ?? "a quiet smile";
        return (
          <li
            key={flower.id}
            className="flower-card group"
            style={{ "--rise-delay": `${i * 40}ms` } as CSSProperties}
          >
            <div className="flex h-full flex-col items-center rounded-2xl border border-charcoal/8 bg-ivory-deep/30 p-5 text-center transition duration-300 hover:border-burgundy/25 hover:bg-paper hover:shadow-md motion-safe:hover:-translate-y-1">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-paper shadow-inner transition duration-300 group-hover:scale-105">
                <BouquetAsset
                  type={flower.id}
                  category={flower.category}
                  className="h-20 w-20"
                />
              </div>
              <p className="mt-4 font-display text-lg text-charcoal">{flower.name}</p>
              <p className="mt-1 font-script text-base italic leading-snug text-burgundy">
                &ldquo;{meaning}&rdquo;
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
