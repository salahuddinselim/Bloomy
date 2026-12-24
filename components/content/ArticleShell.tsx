import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { Footer } from "@/components/landing/Footer";
import { AdSlot } from "@/components/ads/AdSlot";

export interface Crumb {
  href: string;
  label: string;
}

export interface RelatedLink {
  href: string;
  title: string;
  body: string;
}

/**
 * Shared layout for server-rendered editorial pages (guides, FAQ, contact).
 * Uses the pressed-flower keepsake design system: warm ivory field, hairline
 * borders, oxblood accents, Playfair display headings and Cormorant script
 * eyebrows. The ad slot only renders because the route is in the content
 * allow-list; non-content pages get nothing.
 */
export function ArticleShell({
  eyebrow,
  title,
  intro,
  crumbs,
  related,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  crumbs: Crumb[];
  related: RelatedLink[];
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen flex-col bg-ivory">
      <SiteHeader />
      <div className="mx-auto w-full max-w-3xl px-6 py-12 md:py-16">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-charcoal-muted">
          <Link href="/" className="hover:text-burgundy">
            Home
          </Link>
          {crumbs.map((c) => (
            <span key={c.href} className="flex items-center gap-1.5">
              <span aria-hidden="true">/</span>
              <Link href={c.href} className="hover:text-burgundy">
                {c.label}
              </Link>
            </span>
          ))}
        </nav>

        <header className="mt-6">
          <p className="font-script text-lg italic text-dusty-rose-deep">{eyebrow}</p>
          <h1 className="mt-2 text-balance font-display text-4xl leading-tight text-charcoal sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-charcoal-soft sm:text-lg">{intro}</p>
        </header>

        <div className="mt-10 space-y-12 text-[15px] leading-relaxed text-charcoal-soft">{children}</div>

        <AdSlot position="article-bottom" className="mt-14" />

        {related.length > 0 && (
          <aside className="mt-14 border-t border-charcoal/10 pt-8" aria-label="Related pages">
            <h2 className="font-display text-2xl text-charcoal">Keep reading</h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.href}
                  href={r.href}
                  className="group rounded-2xl border border-charcoal/10 bg-paper p-5 transition hover:border-burgundy/25 hover:shadow-md"
                >
                  <h3 className="font-display text-lg text-charcoal">{r.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-charcoal-soft">{r.body}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-burgundy group-hover:underline">
                    Read more <ArrowRight size={12} />
                  </span>
                </Link>
              ))}
            </div>
          </aside>
        )}

        <div className="mt-14 rounded-2xl border border-charcoal/10 bg-ivory-deep/40 p-8 text-center">
          <h2 className="font-display text-2xl text-charcoal">Turn what you learned into a bouquet</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-charcoal-soft">
            Pick the flowers, add a note in a sealed envelope, and send it as one link. Free, no
            account required.
          </p>
          <Link
            href="/create"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-burgundy px-6 py-3 text-sm font-medium text-ivory transition hover:bg-burgundy-dark"
          >
            Create a Bouquet <ArrowRight size={16} />
          </Link>
        </div>
      </div>
      <Footer />
    </main>
  );
}
