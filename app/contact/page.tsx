import Link from "next/link";
import { ArticleShell } from "@/components/content/ArticleShell";

const title = "Contact & Support";
const description =
  "How to reach the BloomStory maintainer, what to include in a bug report, and how to request removal of a short link or report abuse.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title, description },
  twitter: { card: "summary_large_image", title, description },
};

const ISSUES_URL = "https://github.com/salahuddinselim/Bloomy/issues";

const SUB_HEADING = "font-display text-lg text-charcoal";

export default function ContactPage() {
  return (
    <ArticleShell
      eyebrow="contact"
      title="Contact and support"
      intro="BloomStory has no accounts and no support inbox, but it is an open project and problems get fixed. This page explains the fastest way to reach the maintainer and what to include so a report can be acted on."
      crumbs={[{ href: "/contact", label: "Contact" }]}
      related={[
        {
          href: "/faq",
          title: "Frequently asked questions",
          body: "Answers about bouquet links, privacy, QR codes, audio, exports, and ads.",
        },
        {
          href: "/about",
          title: "About BloomStory",
          body: "Why BloomStory exists, how the link-based bouquet works, and when to send one.",
        },
      ]}
    >
      <section aria-labelledby="how-to-reach">
        <h2 id="how-to-reach" className="font-display text-2xl text-charcoal sm:text-3xl">
          How to reach the maintainer
        </h2>
        <p>
          The project is open source on GitHub. The fastest way to ask a question, report a bug, or
          request a change is to open an issue in the repository:
        </p>
        <p>
          <a
            href={ISSUES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-burgundy px-5 py-2.5 text-sm font-medium text-ivory transition hover:bg-burgundy-dark"
          >
            Open an issue on GitHub
          </a>
        </p>
        <p>
          Please do not include a private bouquet message in a public issue. If a report needs the
          bouquet data, describe the problem without pasting the message itself.
        </p>
      </section>

      <section aria-labelledby="what-to-include">
        <h2 id="what-to-include" className="font-display text-2xl text-charcoal sm:text-3xl">
          What to include in a report
        </h2>
        <div className="mt-5 space-y-3">
          <div className="rounded-2xl border border-charcoal/10 bg-paper p-5">
            <h3 className={SUB_HEADING}>For a broken link</h3>
            <p className="mt-1 text-sm leading-relaxed text-charcoal-soft">
              Say whether it is a long <code className="rounded bg-charcoal/5 px-1 py-0.5 text-xs">/b/</code> link
              or a short <code className="rounded bg-charcoal/5 px-1 py-0.5 text-xs">/x/</code> link, when it
              was created, and what you see instead of the bouquet. A short code alone is fine for an
              expiry question, because short codes are designed to be shared.
            </p>
          </div>
          <div className="rounded-2xl border border-charcoal/10 bg-paper p-5">
            <h3 className={SUB_HEADING}>For a display or editor problem</h3>
            <p className="mt-1 text-sm leading-relaxed text-charcoal-soft">
              Include the device, browser, approximate screen size, and the steps that led to the
              problem. A screenshot helps, as long as it does not show a private note you would
              rather not share.
            </p>
          </div>
          <div className="rounded-2xl border border-charcoal/10 bg-paper p-5">
            <h3 className={SUB_HEADING}>For an ad or consent question</h3>
            <p className="mt-1 text-sm leading-relaxed text-charcoal-soft">
              Mention which page you were on and whether you had accepted or declined ads in the
              consent banner. Reader-facing pages never show ads, and ad scripts only load after
              you accept.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="abuse-and-removal">
        <h2 id="abuse-and-removal" className="font-display text-2xl text-charcoal sm:text-3xl">
          Abuse reports and short-link removal
        </h2>
        <p>
          Bouquet content is encoded in the link, so BloomStory cannot review or remove a long
          link. A short link points to a small stored entry that can be removed when a code is used
          for abuse or harassment. Open an issue with the short code and a brief explanation. Removing
          a short link does not change the long link, which is independent of it.
        </p>
        <p>
          See the <Link href="/terms" className="font-medium text-burgundy underline-offset-2 hover:underline">terms of use</Link> and{" "}
          <Link href="/privacy" className="font-medium text-burgundy underline-offset-2 hover:underline">privacy policy</Link> for
          the full rules and data practices.
        </p>
      </section>
    </ArticleShell>
  );
}
