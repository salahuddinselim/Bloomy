import Link from "next/link";
import { ArticleShell } from "@/components/content/ArticleShell";

const title = "Frequently Asked Questions";
const description =
  "Answers about how BloomStory works, privacy of bouquet links, QR codes and short links, the audio toggle, ads and consent, and exporting your bouquet.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/faq" },
  openGraph: { title, description },
  twitter: { card: "summary_large_image", title, description },
};

const FAQ_GROUPS = [
  {
    heading: "How BloomStory works",
    items: [
      {
        q: "What is BloomStory?",
        a: "BloomStory is a free digital bouquet studio. You arrange illustrated flowers, foliage, wrapping, and ribbon into a bouquet, add a note and a reveal style, and share the result as a single link. There is no account to create and no app to install.",
      },
      {
        q: "Is it really free?",
        a: "Yes. Creating, sending, and opening a bouquet costs nothing. The site is supported by ads on public content pages; the recipient reveal page never shows ads.",
      },
      {
        q: "Do I need an account?",
        a: "No. BloomStory has no sign-up, login, or user profile. Everything needed to show the bouquet is stored inside the link itself.",
      },
      {
        q: "Can I send a bouquet back?",
        a: "Yes. The recipient can open the editor and build a reply bouquet of their own. Nothing is stored on the recipient's side, so a reply is just a new link.",
      },
    ],
  },
  {
    heading: "Links and privacy",
    items: [
      {
        q: "How is my bouquet stored?",
        a: "The bouquet — flowers, wrapping, ribbon, recipient name, sender name, and message — is compressed and encoded into the URL you share. The long link always works entirely on its own and never expires. If short-link storage is available, BloomStory also keeps a temporary pointer to that same encoded data under a short code.",
      },
      {
        q: "Who can see my bouquet or note?",
        a: "Anyone who has the link can open it. Treat the link like the gift itself and share it only with the person you intended. Messages on /b/ pages are excluded from search engines, and BloomStory does not build profiles from them.",
      },
      {
        q: "Can you recover a bouquet I lost?",
        a: "No. There is no account and no server-side copy of the long link's bouquet. If you saved a short link, its code may still resolve until it expires, but BloomStory cannot look up a bouquet from a recipient's name or message.",
      },
      {
        q: "Can a short link expire?",
        a: "Yes. Short links start with a limited lifespan (currently seven days) and are deleted when they run out. The sender can extend a short link from the share page, up to a one-year maximum, by keeping the extend dialog open for a short wait. The full long link never expires.",
      },
      {
        q: "Why do some links look very long?",
        a: "Because the whole bouquet lives inside the link. A detailed arrangement with a long note makes a longer URL. The short-link button gives you a compact alternative when storage is available.",
      },
    ],
  },
  {
    heading: "QR codes, sharing, and exports",
    items: [
      {
        q: "How does the QR code work?",
        a: "On the share screen, the QR button draws a code for your bouquet link. Scan it with a phone camera to open the bouquet on another device. If the bouquet is very large, the QR button may point to the short link or hide itself, so the code stays scannable.",
      },
      {
        q: "Can I save the bouquet as an image?",
        a: "Yes. The share screen can export a keepsake PNG and an animated looping GIF of the bouquet and note. Both are generated in your browser from the same artwork you see on screen.",
      },
      {
        q: "Which apps show a preview of my link?",
        a: "BloomStory generates a 1200×630 preview image and title for each bouquet link, so messaging apps such as WhatsApp, iMessage, and Telegram can show a card for the bouquet itself.",
      },
      {
        q: "Why does the reveal show a page not found?",
        a: "A bouquet link is only valid if the encoded data is complete. If the link was cut off or changed by an app, the reveal shows a friendly error. Ask the sender to share the full link again, or use the short link if they made one.",
      },
    ],
  },
  {
    heading: "Audio, reveal styles, and editing",
    items: [
      {
        q: "How do I turn the audio on or off?",
        a: "The reveal page has a music toggle. Tap it to play or mute the soft background audio. The choice is remembered on that device, and audio never plays without your interaction.",
      },
      {
        q: "What are reveal styles?",
        a: "A reveal style is the short animation that opens the bouquet when the recipient follows the link: a gift box, an envelope, a curtain, or a minimal fade. You choose one in the editor before you create the link.",
      },
      {
        q: "Will my draft be saved if I close the tab?",
        a: "The editor tries to save an in-progress bouquet to your browser's local storage on your own device. It is optional and never needed for a shared link to work. You can reset the draft from the editor.",
      },
      {
        q: "Can I edit a bouquet after sending it?",
        a: "No. Because the bouquet is encoded into the link, changing the flowers or note creates a new link. Send the new link to the recipient.",
      },
    ],
  },
  {
    heading: "Ads and consent",
    items: [
      {
        q: "Why do I see ads?",
        a: "Ads on public content pages help keep BloomStory free. Ads are served by Google AdSense and only load on pages with substantial publisher content.",
      },
      {
        q: "Do you load ad scripts before I agree?",
        a: "No. Google AdSense scripts and ad slots load only after you accept ads in the consent banner. If you decline, no ad script runs. You can change or withdraw your choice anytime from the footer or the privacy page.",
      },
      {
        q: "Are there ads on the recipient's reveal page?",
        a: "No. The /b/ reveal page, the /x/ short-link redirect, the /s/ share screen, and the bouquet editor never show ads and never load AdSense scripts.",
      },
      {
        q: "What cookies does BloomStory use?",
        a: "BloomStory does not use cookies for core functionality. Local storage remembers your ad consent choice and an in-progress editor draft. After you accept ads, Google AdSense may set advertising cookies or identifiers under its own policies. See the privacy policy for details.",
      },
    ],
  },
];

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_GROUPS.flatMap((g) =>
    g.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    }))
  ),
};

const SECTION_HEADING = "font-display text-2xl text-charcoal sm:text-3xl";
const SUB_HEADING = "font-display text-lg text-charcoal";

export default function FaqPage() {
  return (
    <ArticleShell
      eyebrow="help & answers"
      title="Frequently asked questions"
      intro="Everything you might want to know about sending a BloomStory bouquet: how the link works, what stays private, how QR codes and audio behave, and how ads and consent are handled."
      crumbs={[{ href: "/faq", label: "FAQ" }]}
      related={[
        {
          href: "/guides",
          title: "Flower and bouquet guides",
          body: "Flower meanings, cut-flower care, and how to choose flowers and write a note for any occasion.",
        },
        {
          href: "/contact",
          title: "Contact and support",
          body: "Where to report a problem, request removal of a short link, or ask a question.",
        },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />
      {FAQ_GROUPS.map((group) => (
        <section key={group.heading} aria-labelledby={`faq-${group.heading.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`}>
          <h2
            id={`faq-${group.heading.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`}
            className={SECTION_HEADING}
          >
            {group.heading}
          </h2>
          <div className="mt-5 space-y-3">
            {group.items.map((item) => (
              <div key={item.q} className="rounded-2xl border border-charcoal/10 bg-paper p-5">
                <h3 className={SUB_HEADING}>{item.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      ))}

      <section aria-labelledby="still-asking">
        <h2 id="still-asking" className={SECTION_HEADING}>
          Still have a question?
        </h2>
        <p>
          Read the <Link href="/guides" className="font-medium text-burgundy underline-offset-2 hover:underline">guides</Link> for
          flower meanings, care, and gifting ideas. For a problem with a link or the site, see the{" "}
          <Link href="/contact" className="font-medium text-burgundy underline-offset-2 hover:underline">contact page</Link>.
        </p>
      </section>
    </ArticleShell>
  );
}
