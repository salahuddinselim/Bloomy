import { describe, expect, it } from "vitest";
import {
  buildShareUrl,
  canEncodeQr,
  looksTruncated,
  qrErrorCorrectionFor,
  QR_CAPACITY_BYTES,
} from "./url";

describe("buildShareUrl", () => {
  it("builds the long-form link from an explicit origin", () => {
    expect(buildShareUrl("abc", "https://example.com")).toBe("https://example.com/b/abc");
  });
});

describe("QR capacity", () => {
  it("allows a short link and picks the strongest correction", () => {
    const url = "https://example.com/b/short";
    expect(canEncodeQr(url)).toBe(true);
    expect(qrErrorCorrectionFor(url)).toBe("H");
  });

  it("downgrades correction as the payload grows", () => {
    const url = "x".repeat(QR_CAPACITY_BYTES.M);
    expect(qrErrorCorrectionFor(url)).toBe("M");
  });

  it("refuses a payload larger than the largest symbol", () => {
    const url = "x".repeat(QR_CAPACITY_BYTES.L + 1);
    expect(canEncodeQr(url)).toBe(false);
    expect(qrErrorCorrectionFor(url)).toBeNull();
  });
});

describe("looksTruncated", () => {
  it("ignores short garbage", () => {
    expect(looksTruncated("nope")).toBe(false);
  });

  it("flags a long, alphabet-valid token that failed to decode", () => {
    expect(looksTruncated("A".repeat(900))).toBe(true);
  });

  it("does not flag a long token with characters outside the alphabet", () => {
    expect(looksTruncated(`${"A".repeat(899)}!`)).toBe(false);
  });
});
