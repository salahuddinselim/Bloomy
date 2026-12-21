# Release sign-off

## Advertising consent (EEA/UK)

- AdSense loads only after a visitor chooses **Accept ads**. The choice is stored as
  `bloomstory:ad-consent` in `localStorage`.
- The recipient reveal (`/b/<token>`) shows **no ads in any consent state**.
- The current gate is **first-party and is not a Google-certified CMP**. Google's AdSense
  policy for the EEA/UK asks for a certified CMP, so integrate one before relying on ads
  there. The in-house gate is still useful everywhere else (and for the rest of the world).
- Change or withdraw consent from the footer ("Ad consent settings") or `/privacy`.

## Manual checks

### 1. Physical phone QR scan

1. Create a bouquet at `/create` and continue to `/s/<token>`.
2. If Redis is configured, extend/create the short link so `/x/<code>` exists.
3. On desktop tap **Show QR**, then scan it with a phone camera.
4. Repeat for the long URL when the QR button offers it.
5. Confirm both open the intended bouquet.
6. For an oversized bouquet: the QR should either encode `/x/<code>` (with the
   explanatory caption) or be hidden entirely.

### 2. Facebook / LinkedIn OG cards

1. Open <https://developers.facebook.com/tools/debug/> and paste `/b/<token>`, then the
   homepage.
2. Click **Scrape Again** and confirm a 1200x630 image, title, and description.
3. Open <https://www.linkedin.com/post-inspector/> with the same URLs and confirm the card.
4. If a card is stale, wait for the 24h revalidate window or re-scrape.

### 3. Optional `HERO_BOUQUET_PHOTO` swap

1. Produce a **transparent** 4:5 WebP/AVIF cutout (no baked background, no watermark).
2. Save it under `public/flora/` (e.g. `hero-bouquet.webp`).
3. In `components/landing/HeroBouquetMotion.tsx` set:

   ```ts
   const HERO_BOUQUET_PHOTO: HeroBouquetPhoto | null = {
     src: "/flora/hero-bouquet.webp",
     width: 1200,
     height: 1500,
   };
   ```

4. Check 390px and 1440px plus reduced motion: no rectangular seam on ivory, no layout
   shift, bouquet still centered.
5. Set it back to `null` to return to the live bouquet canvas.

### 4. Consent behaviour

1. In a fresh profile the banner appears on `/`, and **not** on `/b/<token>`.
2. Accept: `bloomstory:ad-consent=granted`, and the AdSense script appears only after.
3. Decline: no `adsbygoogle` script is loaded.
4. Footer **Ad consent settings** clears the choice and reopens the banner.
5. `/b/<token>` contains zero `adsbygoogle` scripts and zero `<ins>` slots in every state.
