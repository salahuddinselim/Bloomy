import type { Bouquet } from "@/lib/bouquet/types";
import { HeroBouquetMotion } from "./HeroBouquetMotion";

/**
 * Hero centerpiece. The orbiting background blooms and their rotate/offset
 * motion were removed for a quieter, editorial look; the bouquet itself now
 * carries the only motion. Kept as the hero entry point so the page and the
 * motion data stay decoupled.
 */
export function SolarSystem({ bouquet }: { bouquet: Bouquet }) {
  return <HeroBouquetMotion bouquet={bouquet} />;
}
