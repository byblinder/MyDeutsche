import { describe, expect, it } from "vitest";
import { normalizeForComparison, similarityScore } from "@/lib/speech";

describe("normalizeForComparison", () => {
  it("lowercases, strips punctuation and collapses spaces", () => {
    expect(normalizeForComparison("  Guten   Tag! ")).toBe("guten tag");
  });

  it("folds German umlauts and eszett so speech recognition output matches", () => {
    expect(normalizeForComparison("Straße schön über Bär")).toBe("strasse schon uber bar");
  });
});

describe("similarityScore", () => {
  it("returns 1 for identical phrases ignoring case and punctuation", () => {
    expect(similarityScore("Ich heiße Anna.", "ich heisse anna")).toBe(1);
  });

  it("returns 1 when both texts are empty", () => {
    expect(similarityScore("", "")).toBe(1);
  });

  it("returns 0 when nothing matches", () => {
    expect(similarityScore("abc", "xyz")).toBe(0);
  });

  it("gives a partial score for a near miss", () => {
    const score = similarityScore("Ich habe Hunger", "Ich habe Hunde");
    expect(score).toBeGreaterThan(0.75);
    expect(score).toBeLessThan(1);
  });
});
