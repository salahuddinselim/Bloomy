import { Footer } from "@/components/landing/Footer";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { ConsentSettingsButton } from "@/components/ads/ConsentSettingsButton";

const title = "Privacy Policy";
const description =
  "BloomStory's privacy policy: no accounts, no personal data collection. Every bouquet is encoded into the link itself; an optional short link stores only that same encoded data, keyed by a random code.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/privacy" },
  openGraph: { title, description },
  twitter: { card: "summary_large_image", title, description },
};

export default function PrivacyPage() {
  return (
    <main className="flex flex-col">
      <SiteHeader />
      <div className="mx-auto w-full max-w-2xl px-6 py-16">
        <h1 className="font-display text-3xl text-charcoal">Privacy Policy</h1>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-charcoal-soft">
          <p>
            BloomStory does not require an account and does not collect personal information to
            operate. Every bouquet you create — its flowers, wrapping, recipient name, sender
            name, and message — is encoded directly into the link itself. That long link always
            works entirely on its own, with nothing uploaded or stored anywhere.
          </p>
          <p>
            When you generate a share link, BloomStory also tries to create a shorter version of
            it. Doing that means briefly storing that same encoded bouquet data — nothing more,
            no separate copy of your name or message — under a random short code, so the short
            link can be looked up and expanded back to the original. That entry starts with a
            limited lifespan (currently 7 days) and is automatically deleted once it runs out; the
            sender can extend it from their share page, up to a maximum of one year total, by
            keeping the extend dialog open for about 20 seconds (a simple timed gate, not a
            rewarded-ads network). A short-code entry is never used for anything besides answering
            &quot;what bouquet does this code point to?&quot; The long-form link is never affected by any
            of this and never expires. If short-link storage isn&apos;t available for any reason, the
            long link is shared instead and nothing is stored at all.
          </p>
          <p>
            Whoever holds a bouquet link — long or short — can view its contents, so only share it
            with the person you intend. We cannot see, recover, or delete an individual bouquet
            on your behalf.
          </p>
          <p>
            Because the bouquet travels inside the URL, that URL can appear wherever any URL does:
            in our hosting provider&apos;s (Vercel&apos;s) request logs, and in the preview a messaging
            app fetches when it renders a link. We do not build profiles from those logs, and no
            bouquet record is stored server-side. Treat the link itself as the gift: anyone who
            has it can open it.
          </p>
          <p>
            BloomStory does not use cookies for core functionality. Some public content pages — the
            homepage, the guides, and the FAQ — can show advertising served by Google AdSense.
            After you accept ads in our consent banner, AdSense may set advertising cookies or
            identifiers under Google&apos;s own policies. Google AdSense scripts and ad slots load
            only after you accept; if you decline, no ad script is loaded. The recipient&apos;s reveal
            page, the short-link redirect, the sender&apos;s share page, and the bouquet editor never
            show ads and never load ad scripts, so a message sent to you is never displayed
            alongside third-party ads. If our practices change, this page will be updated.
          </p>
          <p>
            The creator interface may use your browser&apos;s local storage solely to remember an
            in-progress draft on your own device. This is optional and never required for a
            shared link to work.
          </p>
          <div className="rounded-xl border border-charcoal/10 bg-paper p-4">
            <p className="text-sm text-charcoal">
              You can change or withdraw your advertising consent at any time.
            </p>
            <ConsentSettingsButton className="mt-2 rounded-full border border-charcoal/15 px-4 py-2 text-xs font-medium text-charcoal-soft transition hover:border-burgundy/40 hover:text-burgundy" />
            <p className="mt-2 text-xs text-charcoal-muted">
              This consent control is first-party and is not yet a Google-certified CMP, which
              AdSense may require for ad serving in the EEA/UK.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
