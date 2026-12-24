import Link from "next/link";
import { ArticleShell } from "@/components/content/ArticleShell";

const title = "How to Keep Cut Flowers Fresh Longer";
const description =
  "A practical guide to cut-flower care: trimming stems, changing water, using flower food, choosing the right spot, and looking after roses, tulips, peonies, lilies, and hydrangeas.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/guides/bouquet-care" },
  openGraph: { title, description },
  twitter: { card: "summary_large_image", title, description },
};

const STEPS = [
  {
    title: "Trim the stems at an angle",
    body: "Cut 2–3 cm off each stem with a sharp knife or clean scissors at a 45-degree angle. The angled cut keeps the base open instead of letting it sit flat against the bottom of the vase. Cut stems one at a time and avoid crushing the ends.",
  },
  {
    title: "Strip leaves below the waterline",
    body: "Leaves left under water rot quickly and cloud the vase. Remove every leaf that would sit below the water level, then check again once the stems are arranged.",
  },
  {
    title: "Start with a clean vase",
    body: "Rinse the vase with warm water and a little soap, then rinse again. Old residue and bacteria are the main reason cut flowers wilt early. Fill the vase about two-thirds full.",
  },
  {
    title: "Change the water every one to two days",
    body: "Lift the bouquet out, empty the vase, rinse it, and refill with fresh water. Re-trim the stem ends by a centimetre every second day so they can keep taking up water.",
  },
  {
    title: "Use flower food if you have it",
    body: "A sachet of flower food gives the stems sugar for energy and helps limit bacteria. If you do not have any, a drop of household bleach in a large vase is sometimes suggested to slow bacteria, but fresh water and a clean vase matter more. Do not mix bleach with flower food.",
  },
  {
    title: "Keep the bouquet cool and out of direct sun",
    body: "Place the vase away from radiators, sunny windowsills, and drafts. Keep it away from bowls of fruit, especially apples, bananas, and pears — ripening fruit releases ethylene gas, which speeds up wilting.",
  },
];

const FLOWER_NOTES = [
  {
    name: "Roses",
    body: "Roses are thirsty and have woody stems. Trim firmly at an angle and keep the water deep. A rose that droops after a few hours often revives in a cool room overnight after a fresh cut and a full vase.",
  },
  {
    name: "Tulips",
    body: "Tulips keep growing after they are cut and bend toward the light. Use a fairly shallow vase so the stems can stand straight, and rotate the bouquet daily if you want the bend to stay even.",
  },
  {
    name: "Peonies",
    body: "Peonies are fragile when fully open. Buy them in bud or half-open, keep them in cool water, and handle the heavy heads gently. Do not mist the petals.",
  },
  {
    name: "Lilies",
    body: "Remove the lower leaves before putting lilies in the vase. When the blooms open, pinch off the coloured anthers so pollen does not stain the petals, tablecloth, or the faces of curious pets. Lilies are toxic to cats, so keep them out of reach.",
  },
  {
    name: "Sunflowers",
    body: "Sunflowers have thick, hairy stems and take up water quickly. Give them a deep vase and plenty of room, and re-cut the ends every other day.",
  },
  {
    name: "Hydrangeas",
    body: "Hydrangeas wilt easily when they lose water. Cut the stems at an angle, keep the water level high, and mist the flower heads lightly. A wilting hydrangea can sometimes be revived by submerging the whole head in water for twenty minutes.",
  },
];

const TROUBLES = [
  {
    problem: "The water turns cloudy within a day",
    fix: "Bacteria are building up. Empty, wash the vase, re-cut the stems, and remove any leaves that sit below the waterline.",
  },
  {
    problem: "The leaves look healthy but the heads droop",
    fix: "The stem ends are blocked. Trim a few centimetres off and put the bouquet in fresh, cool water. Some flowers recover overnight in a cool room.",
  },
  {
    problem: "Tulips are bending in different directions",
    fix: "Tulips move toward light. Turn the vase each day, or wrap the stems loosely in paper for a few hours after arranging to hold them straight.",
  },
  {
    problem: "Flies gather around the vase",
    fix: "Old water and decaying leaves attract them. Change the water more often, remove fallen petals, and keep the vase away from fruit.",
  },
];

const SECTION_HEADING = "font-display text-2xl text-charcoal sm:text-3xl";
const SUB_HEADING = "font-display text-lg text-charcoal";

export default function BouquetCarePage() {
  return (
    <ArticleShell
      eyebrow="cut-flower care"
      title="How to keep cut flowers fresh longer"
      intro="Most cut flowers last between five and ten days depending on the type and how they are treated. A few simple habits — a clean vase, fresh water, angled trimming, and a cool spot — make the difference between a bouquet that lasts a couple of days and one that brightens a whole week."
      crumbs={[
        { href: "/guides", label: "Guides" },
        { href: "/guides/bouquet-care", label: "Bouquet care" },
      ]}
      related={[
        {
          href: "/guides/flower-meanings",
          title: "What every flower means",
          body: "A guide to the language of flowers, from roses and peonies to sunflowers and zinnias.",
        },
        {
          href: "/guides/gifting-occasions",
          title: "Flowers and notes for every occasion",
          body: "How to choose blooms and write a note for birthdays, anniversaries, apologies, and milestones.",
        },
      ]}
    >
      <section aria-labelledby="why-flowers-fade">
        <h2 id="why-flowers-fade" className={SECTION_HEADING}>
          Why cut flowers fade
        </h2>
        <p>
          Once a flower is cut from the plant, it loses its usual supply of water and nutrients.
          The stem can still take up water through its base, but a dirty vase, a blocked stem, or
          warm air can stop that from happening. Flowers also give off moisture from their petals
          and release small amounts of ethylene gas as they age. Managing water, bacteria, and
          heat is most of cut-flower care.
        </p>
      </section>

      <section aria-labelledby="care-steps">
        <h2 id="care-steps" className={SECTION_HEADING}>
          Six steps that make a real difference
        </h2>
        <ol className="mt-6 space-y-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-charcoal/10 bg-paper p-5">
              <div className="flex items-baseline gap-3">
                <span className="font-script text-2xl italic text-burgundy">{i + 1}</span>
                <h3 className={SUB_HEADING}>{s.title}</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="flower-by-flower">
        <h2 id="flower-by-flower" className={SECTION_HEADING}>
          Flower-by-flower care notes
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {FLOWER_NOTES.map((f) => (
            <div key={f.name} className="rounded-2xl border border-charcoal/10 bg-paper p-5">
              <h3 className={SUB_HEADING}>{f.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="troubleshooting">
        <h2 id="troubleshooting" className={SECTION_HEADING}>
          Common problems and quick fixes
        </h2>
        <div className="mt-6 space-y-3">
          {TROUBLES.map((t) => (
            <div key={t.problem} className="rounded-2xl border border-charcoal/10 bg-paper px-5 py-4">
              <h3 className="font-display text-base text-charcoal">{t.problem}</h3>
              <p className="mt-1 text-sm leading-relaxed text-charcoal-soft">{t.fix}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="quick-checklist">
        <h2 id="quick-checklist" className={SECTION_HEADING}>
          The one-minute checklist
        </h2>
        <ul className="mt-5 list-disc space-y-2 pl-5 marker:text-burgundy">
          <li>Trim the stems at an angle and remove leaves below the waterline.</li>
          <li>Use a washed vase and fresh, cool water.</li>
          <li>Keep the bouquet away from direct sun, heat, drafts, and fruit.</li>
          <li>Refresh the water and re-trim the stems every second day.</li>
          <li>Remove wilted blooms promptly so the rest stay fresh.</li>
        </ul>
      </section>

      <section aria-labelledby="digital-note">
        <h2 id="digital-note" className={SECTION_HEADING}>
          When the flowers are a link instead
        </h2>
        <p>
          A real bouquet needs trimming and fresh water. A BloomStory bouquet lives in a link, so
          it never wilts, and it arrives instantly across any distance. The same flowers you read
          about here are available in the editor — see the{" "}
          <Link href="/guides/flower-meanings" className="font-medium text-burgundy underline-offset-2 hover:underline">flower meanings guide</Link>{" "}
          to choose them, then{" "}
          <Link href="/create" className="font-medium text-burgundy underline-offset-2 hover:underline">arrange a digital bouquet</Link>{" "}
          with a note in a sealed envelope.
        </p>
      </section>
    </ArticleShell>
  );
}
