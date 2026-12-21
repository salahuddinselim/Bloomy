import { NextResponse } from "next/server";
import { extendShortLink, hitRateLimit } from "@/lib/links/store";

const RATE_LIMIT = 30;
const RATE_WINDOW_SECONDS = 60;
// Codes are 8 chars from a 54-char alphabet; anything outside this shape can't
// be a real code, so reject it before touching Redis.
const CODE_PATTERN = /^[A-Za-z0-9]{4,16}$/;

/** Vercel sets x-forwarded-for; the first hop is the client. */
function clientIp(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

/**
 * Extends a short code's life by 30 days (see EXTENSION_SECONDS in
 * lib/links/store.ts). Gated client-side by a short ad-view timer on the
 * share page — there's no way to cryptographically prove an ad was actually
 * watched from a static AdSense placement, so this is an honor-system gate,
 * not a rewarded-ads integration. Anyone holding the code can call this;
 * the worst case is a sender extending their own link early, which is
 * harmless.
 */
export async function POST(request: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  if (typeof code !== "string" || !CODE_PATTERN.test(code)) {
    return NextResponse.json({ error: "invalid_code" }, { status: 400 });
  }

  const hits = await hitRateLimit(`links:extend:${clientIp(request)}`, RATE_WINDOW_SECONDS);
  if (hits !== null && hits > RATE_LIMIT) {
    return NextResponse.json(
      { error: "rate_limited" },
      { status: 429, headers: { "Retry-After": String(RATE_WINDOW_SECONDS) } },
    );
  }

  const result = await extendShortLink(code);
  if (!result) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }

  return NextResponse.json({
    expiresAt: new Date(Date.now() + result.expiresInSeconds * 1000).toISOString(),
    cappedAtMax: result.cappedAtMax,
  });
}
