import { describe, expect, it } from "vitest";
import { normalizeToken } from "./encoder";

describe("normalizeToken", () => {
  it("decodes %2B back to +", () => {
    expect(normalizeToken("a%2Bb")).toBe("a+b");
  });

  it("restores spaces that were originally +", () => {
    expect(normalizeToken("a b c")).toBe("a+b+c");
  });

  it("leaves an already-clean token untouched", () => {
    expect(normalizeToken("a+b-c$d")).toBe("a+b-c$d");
  });
});
