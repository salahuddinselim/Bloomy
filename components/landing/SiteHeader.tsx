import Link from "next/link";

/** Same header used on the landing/quotes pages, for content pages that had none. */
export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
      <Link href="/" className="font-script text-2xl italic text-charcoal">
        BloomStory
      </Link>
      <nav className="flex items-center gap-4 text-sm text-charcoal-soft sm:gap-6">
        <Link href="/guides" className="hidden transition hover:text-burgundy sm:inline">
          Guides
        </Link>
        <Link href="/faq" className="hidden transition hover:text-burgundy sm:inline">
          FAQ
        </Link>
        <Link href="/about" className="hidden transition hover:text-burgundy sm:inline">
          About
        </Link>
        <Link
          href="/create"
          className="rounded-full bg-burgundy px-4 py-2 text-sm font-medium text-ivory transition hover:bg-burgundy-dark"
        >
          Create a Bouquet
        </Link>
      </nav>
    </header>
  );
}
