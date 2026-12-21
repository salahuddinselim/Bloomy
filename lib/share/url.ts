import { LIMITS } from "@/lib/bouquet/types";

/** Builds the canonical long-form bouquet link. */
export function buildShareUrl(token: string, origin?: string) {
  const base = origin ?? (typeof window !== "undefined" ? window.location.origin : "");
  return `${base}/b/${token}`;
}

/**
 * Byte-mode capacity of a QR symbol at version 40 (the largest) per
 * error-correction level. The bouquet token is mixed-case URL-safe text, so it
 * always lands in byte mode. These are the hard spec limits; callers should
 * treat anything close to them as too dense to scan reliably.
 */
export const QR_CAPACITY_BYTES = { L: 2953, M: 2331, Q: 1663, H: 1273 } as const;
export type QrErrorCorrection = keyof typeof QR_CAPACITY_BYTES;

export function byteLength(value: string): number {
  return new TextEncoder().encode(value).length;
}

/**
 * The strongest error correction the URL still fits in, or null when even
 * level L cannot hold it. `LIMITS.MAX_URL_LENGTH` (6000) is deliberately larger
 * than every QR capacity, so a maxed-out bouquet must never be offered as a QR.
 */
export function qrErrorCorrectionFor(url: string): QrErrorCorrection | null {
  const bytes = byteLength(url);
  for (const level of ["H", "Q", "M", "L"] as const) {
    if (bytes <= QR_CAPACITY_BYTES[level]) return level;
  }
  return null;
}

export function canEncodeQr(url: string): boolean {
  return qrErrorCorrectionFor(url) !== null;
}

/**
 * A token that fails to decode is usually a truncated paste, not a forgery.
 * Short garbage links are simply invalid, but a long, alphabet-valid token
 * that still fails is very likely cut off by a messaging app's URL limit, so
 * the error page can say so instead of blaming the reader.
 */
export function looksTruncated(token: string): boolean {
  if (token.length < 800 || token.length > LIMITS.MAX_URL_LENGTH) return false;
  return /^[A-Za-z0-9+\-$]+$/.test(token);
}
