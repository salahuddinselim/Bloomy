import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArticleShell } from "@/components/content/ArticleShell";

const title = "Flower & Bouquet Guides";
const description =
  "Practical, original guides to flower meanings, cut-flower care, and what to write when giving flowers for birthdays, anniversaries, apologies, and milestones.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/guides" },
  openGraph: { title, description },
  twitter: { card: "summary_large_image", title, description },
};

const GUIDES = [
  {
    href: "/guides/flower-meanings",
    label: "Floriography",
    title: "What every flower means",
    body: "A clear guide to the language of flowers: the meaning of roses, peonies, tulips, lilies and more, plus what each color quietly adds to a bouquet.",
  },
  {
    href: "/guides/bouquet-care",
    label: "Cut-flower care",
    title: "How to keep cut flowers fresh longer",
    body: "Trimming, water changes, flower food, and the room conditions that decide how many days a real bouquet lasts — with notes for thirsty stems like roses and hydrangeas.",
  },
  {
    href: "/guides/gifting-occasions",
    label: "Gifting",
    title: "Flowers and notes for every occasion",
    body: "How to choose blooms and write a short, sincere note for birthdays, anniversaries, apologies, thank-yous, and milestones.",
  },
];

const SECTION_HEADING = "font-display text-2xl text-charcoal sm:text-3xl";
const CARD_LINK =
  "group flex h-full flex-col rounded-2xl border border-charcoal/10 bg-paper p-6 transition hover:border-burgundy/25 hover:shadow-md";

export default function GuidesIndexPage() {
  return (
    <ArticleShell
      eyebrow="the bloomstory library"
      title="Flower and bouquet guides"
      intro="Flowers carry meaning, and a few practical habits decide whether a bouquet lasts three days or a week. These guides explain the language of flowers, real cut-flower care, and how to choose and write a gift for the moment you are marking."
      crumbs={[{ href: "/guides", label: "Guides" }]}
      related={[
        {
          href: "/faq",
          title: "BloomStory FAQ",
          body: "How bouquet links work, what happens to a private note, and how ads and consent are handled.",
        },
        {
          href: "/gallery",
          title: "Bouquet gallery",
          body: "See example bouquets for romance, birthdays, friendship, and apologies before you build your own.",
        },
      ]}
    >
      <section aria-labelledby="guide-list">
        <h2 id="guide-list" className={SECTION_HEADING}>
          In this library
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-4">
          {GUIDES.map((g) => (
            <Link key={g.href} href={g.href} className={CARD_LINK}>
              <p className="text-xs uppercase tracking-[0.16em] text-dusty-rose-deep">{g.label}</p>
              <h3 className="mt-1.5 font-display text-xl text-charcoal">{g.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{g.body}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-burgundy group-hover:underline">
                Read the guide <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="how-to-use">
        <h2 id="how-to-use" className={SECTION_HEADING}>
          How to use these guides
        </h2>
        <p>
          Start with the meaning guide if you already know who the bouquet is for and want the flowers
          to say something specific. Start with the gifting guide if you know the occasion but not the
          words. The care guide is for real flowers delivered to your door or cut from a garden — and
          its lessons about water, trimming, and light are a useful reminder of why a link travels
          better across a long distance.
        </p>
        <p>
          BloomStory is a free digital bouquet studio. You arrange the same painterly blooms you see
          in these guides, add a note in a sealed envelope, and share one link. The recipient opens
          it to a short reveal and a bouquet that never wilts. There is no account to create, and the
          full link always works on its own.
        </p>
        <p>
          Ready to send one? <Link href="/create" className="font-medium text-burgundy underline-offset-2 hover:underline">Create a bouquet</Link>, or
          browse the <Link href="/quotes" className="font-medium text-burgundy underline-offset-2 hover:underline">card message library</Link> if
          the words are the hard part.
        </p>
      </section>
    </ArticleShell>
  );
}
