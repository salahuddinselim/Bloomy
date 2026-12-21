import { compressToEncodedURIComponent, decompressFromEncodedURIComponent } from "lz-string";
import type { Bouquet } from "./types";
import { validateBouquet } from "./validator";
import { LIMITS } from "./types";
import { round } from "@/lib/utils";

export interface EncodeResult {
  ok: boolean;
  data?: string;
  error?: string;
}

/**
 * Trims each element down to the fields the decoder actually reads.
 * `id` and `category` are both redundant on the wire: `validateBouquet`
 * regenerates a fresh id when one isn't supplied and always re-derives
 * `category` from the canonical asset definition for `type` rather than
 * trusting the stored value (see validator.ts) — so encoding them is pure
 * URL-length cost with no decode-side benefit. Numeric fields are rounded to
 * the precision that's actually visible. This is a pure encode-side
 * tightening: the decoder already tolerates the dropped/rounded fields, so
 * older and newer links both decode correctly under whatever code is live.
 */
function toWireBouquet(bouquet: Bouquet) {
  return {
    ...bouquet,
    elements: bouquet.elements.map((el) => ({
      type: el.type,
      x: round(el.x, 2),
      y: round(el.y, 2),
      scale: round(el.scale, 2),
      rotation: Math.round(el.rotation),
      z: el.z,
    })),
  };
}

/** Serializes a bouquet into a compact, URL-safe token. The URL is the storage. */
export function encodeBouquet(bouquet: Bouquet): EncodeResult {
  const json = JSON.stringify(toWireBouquet(bouquet));
  const data = compressToEncodedURIComponent(json);
  if (data.length > LIMITS.MAX_URL_LENGTH) {
    return { ok: false, error: "too_large" };
  }
  return { ok: true, data };
}

export interface DecodeResult {
  ok: boolean;
  bouquet?: Bouquet;
  error?: string;
}

/**
 * Repairs a token mangled in transit. Route params can arrive with '+' encoded
 * as '%2B', and some chat clients turn a literal '+' into a space; a space is
 * never part of lz-string's alphabet, so restoring it to '+' cannot corrupt a
 * valid token.
 */
export function normalizeToken(token: string): string {
  let normalized = token;
  try {
    normalized = decodeURIComponent(token);
  } catch {
    // token wasn't percent-encoded — use it as-is
  }
  return normalized.replace(/ /g, "+");
}

/** Decodes and validates a bouquet token. Never trusts the payload blindly. */
export function decodeBouquet(token: string): DecodeResult {
  if (!token || token.length > LIMITS.MAX_URL_LENGTH) {
    return { ok: false, error: "malformed" };
  }
  const safeToken = normalizeToken(token);

  let json: string | null;
  try {
    json = decompressFromEncodedURIComponent(safeToken);
  } catch {
    return { ok: false, error: "malformed" };
  }
  if (!json) return { ok: false, error: "malformed" };

  let parsed: unknown;
  try {
    parsed = JSON.parse(json);
  } catch {
    return { ok: false, error: "malformed" };
  }

  const result = validateBouquet(parsed);
  if (!result.valid || !result.bouquet) {
    return { ok: false, error: result.error ?? "invalid" };
  }
  return { ok: true, bouquet: result.bouquet };
}

export { buildShareUrl } from "@/lib/share/url";
