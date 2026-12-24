import Link from "next/link";
import { ArticleShell } from "@/components/content/ArticleShell";

const title = "Flowers and Notes for Every Occasion";
const description =
  "How to choose flowers and write a note for birthdays, anniversaries, apologies, thank-yous, and milestones — with flower suggestions and message starters for each occasion.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/guides/gifting-occasions" },
  openGraph: { title, description },
  twitter: { card: "summary_large_image", title, description },
};

const OCCASIONS = [
  {
    id: "birthdays",
    label: "Birthdays",
    flowers: "Sunflowers, daisies, ranunculus, or a bright mixed bouquet in yellow, peach, and pink.",
    approach:
      "Birthday flowers should feel personal and light. Pick one detail you actually admire in the person — their patience, their laugh, the way they show up for others — and lead with that. Avoid generic lines about getting older.",
    sample: "Wishing you a day that feels as bright as these flowers. I am so glad you were born.",
  },
  {
    id: "anniversaries",
    label: "Anniversaries",
    flowers: "Roses, peonies, tulips, or a single-color bouquet in deep red, blush, or white.",
    approach:
      "An anniversary note works best when it remembers something specific: the first conversation, a difficult year you got through, a small habit you still love. One true detail is worth more than a long paragraph.",
    sample: "Another year of choosing you, and I would choose you again. Here is to all the ordinary days that became ours.",
  },
  {
    id: "apologies",
    label: "Apologies",
    flowers: "White lilies, pale blue or lavender accents, ferns, and quiet greenery.",
    approach:
      "Keep the flowers calm rather than grand, and make the note direct. Name what you did, say you are sorry without an excuse attached, and leave room for the other person to respond when they are ready. Do not use flowers to pressure a quick forgiveness.",
    sample: "I was wrong, and I am sorry. I have been thinking about how my words landed, and I wanted to say so plainly.",
  },
  {
    id: "milestones",
    label: "Milestones & congratulations",
    flowers: "Dahlias, orchids, lilies, or sunflowers for a graduation, new job, new home, or a finished project.",
    approach:
      "Milestone bouquets celebrate effort. Acknowledge the work behind the result, not only the result itself, and keep the note proud and specific.",
    sample: "You worked for this for a long time, and I watched you keep going. Congratulations — you earned every bit of it.",
  },
  {
    id: "thank-you",
    label: "Thank-yous",
    flowers: "Peach roses, daisies, mixed pastel bouquets, and anything with a friendly, open shape.",
    approach:
      "Name the kindness and what it made possible. A thank-you that mentions the exact favour or the exact moment feels far more sincere than a long list of adjectives.",
    sample: "Thank you for showing up when it mattered. I have not forgotten it.",
  },
  {
    id: "just-because",
    label: "Just because",
    flowers: "Zinnias, cosmos, a simple bunch of tulips, or whatever is in season.",
    approach:
      "The note can be short. Say you were thinking of them, or that you hope today is gentle. No occasion is needed, and a small surprise often lands more warmly than a formal gift.",
    sample: "No occasion. I was just thinking of you and wanted you to know.",
  },
];

const STEPS = [
  {
    title: "Decide the feeling first",
    body: "Before you pick a single flower, name what you want the recipient to feel: celebrated, comforted, missed, appreciated, or simply seen.",
  },
  {
    title: "Choose flowers that match",
    body: "Use the flower meanings guide to pick two or three blooms that carry that feeling, then keep the palette to one dominant color and one supporting color.",
  },
  {
    title: "Write a short, specific note",
    body: "Two or three honest sentences are enough. Mention something real about the person or the moment, and sign your name.",
  },
  {
    title: "Send it as one link",
    body: "In BloomStory, arrange the bouquet, add the note to the envelope, and share the link. The recipient opens it straight from any messaging app.",
  },
];

const SECTION_HEADING = "font-display text-2xl text-charcoal sm:text-3xl";
const SUB_HEADING = "font-display text-lg text-charcoal";

export default function GiftingOccasionsPage() {
  return (
    <ArticleShell
      eyebrow="gifting"
      title="Flowers and notes for every occasion"
      intro="Choosing flowers is half the gesture. The other half is the note. This guide walks through the moments people most often send flowers for, with flower suggestions, a way to think about the message, and a short line you can borrow or adapt."
      crumbs={[
        { href: "/guides", label: "Guides" },
        { href: "/guides/gifting-occasions", label: "Gifting occasions" },
      ]}
      related={[
        {
          href: "/guides/flower-meanings",
          title: "What every flower means",
          body: "The meaning behind roses, peonies, tulips, lilies, and the colors that change their tone.",
        },
        {
          href: "/quotes",
          title: "Bouquet card library",
          body: "Ready-to-send card messages for love, birthdays, thanks, missing someone, encouragement, and friendship.",
        },
      ]}
    >
      <section aria-labelledby="occasions">
        <h2 id="occasions" className={SECTION_HEADING}>
          Choosing flowers and words by occasion
        </h2>
        <div className="mt-6 space-y-5">
          {OCCASIONS.map((o) => (
            <article
              key={o.id}
              id={o.id}
              className="rounded-2xl border border-charcoal/10 bg-paper p-6"
            >
              <h3 className={`${SUB_HEADING} text-xl`}>{o.label}</h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">
                <strong className="font-medium text-charcoal">Flowers to reach for:</strong> {o.flowers}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">
                <strong className="font-medium text-charcoal">What to write:</strong> {o.approach}
              </p>
              <p className="mt-3 border-l-2 border-burgundy/30 pl-4 font-script text-base italic leading-snug text-burgundy">
                “{o.sample}”
              </p>
            </article>
          ))}
        </div>
        <p className="mt-5 text-sm text-charcoal-muted">
          Need more lines? The{" "}
          <Link href="/quotes" className="font-medium text-burgundy underline-offset-2 hover:underline">card message library</Link>{" "}
          has dozens of ready-to-send notes, and each one opens directly in the editor.
        </p>
      </section>

      <section aria-labelledby="how-to-send">
        <h2 id="how-to-send" className={SECTION_HEADING}>
          How to send a digital bouquet in four steps
        </h2>
        <ol className="mt-6 space-y-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex items-start gap-4 rounded-2xl border border-charcoal/10 bg-paper p-5">
              <span className="font-script text-2xl italic text-burgundy">{i + 1}</span>
              <div>
                <h3 className={SUB_HEADING}>{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-charcoal-soft">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-sm leading-relaxed">
          Start in the{" "}
          <Link href="/create" className="font-medium text-burgundy underline-offset-2 hover:underline">bouquet editor</Link>, or
          pick a starting point from the{" "}
          <Link href="/gallery" className="font-medium text-burgundy underline-offset-2 hover:underline">gallery</Link>.
          You can also add a voice-friendly audio note and choose a reveal style before you share.
        </p>
      </section>

      <section aria-labelledby="gifting-etiquette">
        <h2 id="gifting-etiquette" className={SECTION_HEADING}>
          A few small gifting habits
        </h2>
        <ul className="mt-5 list-disc space-y-2 pl-5 marker:text-burgundy">
          <li>Keep the note short. Two or three honest sentences read better than a paragraph.</li>
          <li>Mention the flowers only lightly. The message is about the person, not the arrangement.</li>
          <li>Send the bouquet at a reasonable hour for the recipient, especially across time zones.</li>
          <li>For sympathy or serious apologies, choose quiet colors and plain, direct words.</li>
          <li>Share the link only with the person it is meant for. Anyone who has the link can open it.</li>
        </ul>
      </section>

      <section aria-labelledby="digital-or-real">
        <h2 id="digital-or-real" className={SECTION_HEADING}>
          Digital bouquet, real flowers, or both?
        </h2>
        <p>
          A digital bouquet arrives instantly, costs nothing, and never wilts — useful for long
          distance, last-minute birthdays, or a quick “thinking of you” between visits. Real flowers
          are still the right choice when you can hand them over in person or want the weight of a
          physical gift. Many people send the link first and follow with a real bouquet for a
          special occasion. If you do get real flowers, the{" "}
          <Link href="/guides/bouquet-care" className="font-medium text-burgundy underline-offset-2 hover:underline">cut-flower care guide</Link>{" "}
          explains how to keep them fresh for as long as possible.
        </p>
      </section>
    </ArticleShell>
  );
}
