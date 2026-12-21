import { NextResponse } from "next/server";
import { createShortLink, hitRateLimit } from "@/lib/links/store";
import { decodeBouquet } from "@/lib/bouquet/encoder";
import { LIMITS } from "@/lib/bouquet/types";

const MAX_BODY_BYTES = 8 * 1024;
const RATE_LIMIT = 10;
const RATE_WINDOW_SECONDS = 60;

/** Vercel sets x-forwarded-for; the first hop is the client. */
function clientIp(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

/**
 * Creates a short code for an already-encoded bouquet token. The long-form
 * `/b/[data]` link is still the source of truth and always works on its
 * own — this endpoint only stores that same token under a short lookup key
 * so a link is nicer to read, type, or fit in a QR code. Nothing here
 * accepts or stores a raw bouquet: only a token that already round-trips
 * through the same validation `/b/[data]` uses, so this can't become a
 * side channel for storing arbitrary data.
 */
export async function POST(request: Request) {
  // Reject oversized bodies before parsing them: App Router route handlers
  // have no built-in body size limit.
  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "payload_too_large" }, { status: 413 });
  }

  const hits = await hitRateLimit(`links:create:${clientIp(request)}`, RATE_WINDOW_SECONDS);
  if (hits !== null && hits > RATE_LIMIT) {
    return NextResponse.json(
      { error: "rate_limited" },
      { status: 429, headers: { "Retry-After": String(RATE_WINDOW_SECONDS) } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const token = (body as { token?: unknown } | null)?.token;
  if (typeof token !== "string" || token.length === 0 || token.length > LIMITS.MAX_URL_LENGTH) {
    return NextResponse.json({ error: "invalid_token" }, { status: 400 });
  }

  // Reject anything that isn't actually a decodable bouquet, so the store
  // can't be used to stash arbitrary opaque strings.
  const result = decodeBouquet(token);
  if (!result.ok) {
    return NextResponse.json({ error: "invalid_token" }, { status: 400 });
  }

  const created = await createShortLink(token);
  if (!created) {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }

  return NextResponse.json({
    code: created.code,
    expiresAt: new Date(Date.now() + created.expiresInSeconds * 1000).toISOString(),
  });
}
