import { FLOWERS } from "@/data/flowers";

/**
 * Hero bouquet motion data. The bouquet itself already carries its own
 * elements; these describe how the 12 canonical blooms move and shed while it
 * glides in from the left, so the choreography stays data-driven instead of
 * hard-coded in the component.
 */
export interface HeroStem {
  id: string;
  /** Paint order, back to front. */
  order: number;
  /** Bloom-head anchor inside the cutout (fraction from the top). */
  anchorY: number;
  /** Horizontal parallax during the glide, in px. */
  parallax: number;
  /** Extra rotation while travelling, in degrees. */
  rotate: number;
}

const HERO_FLOWER_IDS = [
  "rose",
  "peony",
  "tulip",
  "daisy",
  "sunflower",
  "orchid",
  "lily",
  "carnation",
  "ranunculus",
  "anemone",
  "dahlia",
  "zinnia",
] as const;

function anchorFor(id: string): number {
  return FLOWERS.find((flower) => flower.id === id)?.anchorY ?? 0.5;
}

export const HERO_STEMS: HeroStem[] = HERO_FLOWER_IDS.map((id, i) => ({
  id,
  order: i,
  anchorY: anchorFor(id),
  parallax: ((i % 5) - 2) * 6,
  rotate: (i % 2 === 0 ? 1 : -1) * (1.5 + (i % 3) * 0.8),
}));

export interface ShedPetal {
  id: string;
  /** Vertical origin of the petal, as a fraction of the hero card. */
  anchorY: number;
  delay: number;
  x: number;
  y: number;
  rotation: number;
  size: number;
}

/**
 * Ten petals at most (the motion spec's cap). The first four are shown below
 * `lg`; the rest are hidden by the component on small screens.
 */
export const HERO_SHED_PETALS: ShedPetal[] = HERO_STEMS.slice(0, 10).map((stem, i) => ({
  id: stem.id,
  anchorY: stem.anchorY,
  delay: 0.15 + i * 0.09,
  x: (i % 2 === 0 ? -1 : 1) * (28 + (i % 4) * 22),
  y: 120 + (i % 5) * 26,
  rotation: (i % 2 === 0 ? -1 : 1) * (90 + i * 12),
  size: 14 + (i % 4) * 4,
}));
