import Link from "next/link";
import { ArticleShell } from "@/components/content/ArticleShell";

const title = "Flower Meanings: A Guide to Floriography";
const description =
  "What roses, peonies, tulips, lilies, sunflowers and other bouquet flowers mean, what flower colors symbolize, and how to build a bouquet that says one clear thing.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/guides/flower-meanings" },
  openGraph: { title, description },
  twitter: { card: "summary_large_image", title, description },
};

const FLOWERS = [
  {
    name: "Rose",
    meaning: "Deep love and passion",
    note: "The classic declaration. Red says romance outright; pale pink softens it into admiration; white suggests new beginnings and quiet respect.",
  },
  {
    name: "Peony",
    meaning: "Prosperity and romance",
    note: "Full, generous blooms that carry a sense of good fortune. A good pick for new homes, new years, and weddings.",
  },
  {
    name: "Tulip",
    meaning: "Perfect love",
    note: "Neat, upright, and hopeful. Tulips suit a first declaration better than a dramatic rose because their message is bright rather than heavy.",
  },
  {
    name: "Lily",
    meaning: "Purity and devotion",
    note: "Tall and fragrant. White lilies are a standard gesture of sympathy and remembrance as well as devotion.",
  },
  {
    name: "Daisy",
    meaning: "Innocence and joy",
    note: "An easygoing flower for friendship, a thank-you, or a day that needs gentle cheer rather than grand emotion.",
  },
  {
    name: "Sunflower",
    meaning: "Loyalty and warmth",
    note: "Unmistakably cheerful. Sunflowers say you are glad someone is in your life without leaning on romance.",
  },
  {
    name: "Orchid",
    meaning: "Rare beauty and strength",
    note: "An elegant, long-lasting bloom. Orchids suit admiration, a promotion, or a quiet thank-you for someone who held things together.",
  },
  {
    name: "Carnation",
    meaning: "Love and admiration",
    note: "A traditional bouquet flower with a long history in gift giving. Red suggests admiration, pink affection, and white remembrance.",
  },
  {
    name: "Dahlia",
    meaning: "Elegance and dignity",
    note: "Layered and dramatic. Dahlias work for formal milestones, celebrations of resilience, and any bouquet meant to feel confident.",
  },
  {
    name: "Ranunculus",
    meaning: "Charm and radiance",
    note: "Many thin petals wrapped tightly into a bright, almost luminous head. A favorite for spring arrangements and romantic gestures.",
  },
  {
    name: "Anemone",
    meaning: "Anticipation and sincerity",
    note: "Delicate and striking. Anemones fit new chapters, quiet hopes, and honest, understated affection.",
  },
  {
    name: "Zinnia",
    meaning: "Lasting affection",
    note: "A sturdy, brightly colored flower that blooms for a long season. Zinnias say friendship and loyalty that hold up over time.",
  },
];

const COLORS = [
  { color: "#b82e3c", name: "Red", text: "Passionate love, courage, and celebration. Use it when the message should be unmistakable." },
  { color: "#e8a0b8", name: "Pink", text: "Affection, admiration, and gratitude. Pink is the safest sweet gesture and works for new romance or long friendship." },
  { color: "#f4f1e6", name: "White", text: "Purity, new beginnings, and remembrance. Elegant for weddings, apologies that want to feel clean and serious, and sympathy." },
  { color: "#eec33e", name: "Yellow", text: "Warmth, joy, and loyalty. Not a jealousy flower in a modern bouquet — it carries sunshine and welcome." },
  { color: "#f4c8a8", name: "Peach", text: "Sincerity and thanks. A gentle middle ground between affection and warmth." },
  { color: "#c4a8d4", name: "Purple", text: "Admiration, royal elegance, and a touch of mystery. Works well for milestones and formal thanks." },
  { color: "#8fa8d1", name: "Blue", text: "Calm, honesty, and peace. A good note for an apology or a quiet check-in." },
  { color: "#8a9a7e", name: "Green", text: "Renewal and growth. Foliage gives the eye a rest and makes the flowers around it feel fuller and fresher." },
];

const SIGNATURES = [
  {
    title: "For romance",
    body: "Build around one main bloom and let it repeat. A red rose with peonies and eucalyptus reads as warm and committed; a tulip and ranunculus bouquet in peach and pink reads as sweet but new.",
  },
  {
    title: "For gratitude",
    body: "Use a bright, open palette — yellow, white, and soft green. Sunflowers, daisies, and a little baby's breath are friendly without implying romance.",
  },
  {
    title: "For an apology",
    body: "Keep the palette quiet: white lilies, pale blue or lavender accents, and a few ferns. Let the note carry the words; the flowers keep the mood calm instead of loud.",
  },
];

const SECTION_HEADING = "font-display text-2xl text-charcoal sm:text-3xl";
const SUB_HEADING = "font-display text-lg text-charcoal";

export default function FlowerMeaningsPage() {
  return (
    <ArticleShell
      eyebrow="floriography"
      title="What every flower means"
      intro="A bouquet can carry a sentence before anyone reads your note. The language of flowers gives each bloom a meaning and each color a tone. This guide covers the most common bouquet flowers, what colors add, and how to combine them so the message stays clear."
      crumbs={[
        { href: "/guides", label: "Guides" },
        { href: "/guides/flower-meanings", label: "Flower meanings" },
      ]}
      related={[
        {
          href: "/guides/gifting-occasions",
          title: "Flowers and notes for every occasion",
          body: "Match a meaning to a birthday, anniversary, apology, or milestone, with note starters for each.",
        },
        {
          href: "/guides/bouquet-care",
          title: "How to keep cut flowers fresh longer",
          body: "Simple steps for trimming, clean water, and keeping a real bouquet looking full for longer.",
        },
      ]}
    >
      <section aria-labelledby="what-is-floriography">
        <h2 id="what-is-floriography" className={SECTION_HEADING}>
          What is floriography?
        </h2>
        <p>
          Floriography is the practice of giving flowers a language. In Europe it became especially
          popular in the nineteenth century, when rings, fan movements, and carefully chosen
          bouquets were used to pass messages that were not spoken aloud. Many of those meanings
          grew from older traditions as well, and different countries still attach different
          meanings to the same bloom. A white lily is a symbol of purity and devotion in some
          places and a flower of mourning in others; chrysanthemums are celebratory in parts of
          Asia and associated with remembrance in much of Europe.
        </p>
        <p>
          That means flower meanings are a shared suggestion, not a fixed code. The strongest
          bouquet uses the traditional meaning as a starting point, then adds a personal note in
          your own words. If the recipient knows the flower or color matters to you, the choice
          works even without a glossary.
        </p>
      </section>

      <section aria-labelledby="common-flowers">
        <h2 id="common-flowers" className={SECTION_HEADING}>
          A quick guide to common bouquet flowers
        </h2>
        <p>
          These are the blooms most often used in bouquets, along with the meaning they are
          usually given. Treat the notes as a practical starting point rather than a rulebook.
        </p>
        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {FLOWERS.map((f) => (
            <li key={f.name} className="rounded-2xl border border-charcoal/10 bg-paper p-5">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className={SUB_HEADING}>{f.name}</h3>
                <span className="shrink-0 font-script text-sm italic text-burgundy">
                  {f.meaning}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{f.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="flower-colors">
        <h2 id="flower-colors" className={SECTION_HEADING}>
          What flower colors say
        </h2>
        <p>
          Color sets the tone of a bouquet faster than any single flower. A single red bloom in a
          white arrangement reads more strongly than an entire red bouquet; mixing too many strong
          colors can blur the message. Choose one dominant color, one supporting color, and
          greenery to hold it together.
        </p>
        <ul className="mt-6 space-y-3">
          {COLORS.map((c) => (
            <li
              key={c.name}
              className="flex items-start gap-4 rounded-2xl border border-charcoal/10 bg-paper px-5 py-4"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 h-8 w-8 shrink-0 rounded-full border border-charcoal/10"
                style={{ backgroundColor: c.color }}
              />
              <div>
                <h3 className="font-display text-base text-charcoal">{c.name}</h3>
                <p className="mt-0.5 text-sm leading-relaxed text-charcoal-soft">{c.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="build-one-message">
        <h2 id="build-one-message" className={SECTION_HEADING}>
          How to build a bouquet with one clear message
        </h2>
        <p>
          Treat a bouquet like a short sentence: one main flower as the subject, one or two
          supporting stems as the verb, and foliage or filler as punctuation. Repeating a single
          type of flower reads calmer and more intentional than collecting many different blooms.
        </p>
        <div className="mt-6 space-y-4">
          {SIGNATURES.map((s) => (
            <div key={s.title} className="rounded-2xl border border-charcoal/10 bg-paper p-5">
              <h3 className={SUB_HEADING}>{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="meanings-in-bloomstory">
        <h2 id="meanings-in-bloomstory" className={SECTION_HEADING}>
          Meanings in the BloomStory editor
        </h2>
        <p>
          Every bloom in the BloomStory editor carries a short meaning under its name, so you can
          check what a flower says while you arrange it. The homepage
          {" "}<Link href="/#library" className="font-medium text-burgundy underline-offset-2 hover:underline">flower library</Link>{" "}
          shows the full set, and the{" "}
          <Link href="/quotes" className="font-medium text-burgundy underline-offset-2 hover:underline">card message library</Link>{" "}
          has ready-to-send notes for love, birthdays, thanks, missing someone, encouragement, and
          friendship. When you are ready,{" "}
          <Link href="/create" className="font-medium text-burgundy underline-offset-2 hover:underline">build a bouquet</Link>{" "}
          and send the whole thing as one link.
        </p>
      </section>
    </ArticleShell>
  );
}
