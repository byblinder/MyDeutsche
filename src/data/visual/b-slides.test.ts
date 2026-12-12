import { describe, expect, it } from "vitest";
import steps from "@/data/seed/path-steps.json";
import { B1_SLIDES } from "./b1";
import { B2_SLIDES } from "./b2";

const ALL = { ...B1_SLIDES, ...B2_SLIDES };
const lessons = (steps as { slug: string; level: string; step_type: string }[]).filter(
  (s) => (s.level === "B1" || s.level === "B2") && s.step_type === "lesson",
);

describe("B1/B2 slide decks", () => {
  it("cover every base lesson", () => {
    for (const l of lessons) expect(ALL[l.slug], l.slug).toBeDefined();
  });
  it("only use known lesson slugs", () => {
    const slugs = new Set(lessons.map((l) => l.slug));
    for (const k of Object.keys(ALL)) expect(slugs.has(k), k).toBe(true);
  });
  it("have 9+ slides and valid quick answers", () => {
    for (const [k, deck] of Object.entries(ALL)) {
      expect(deck.length, k).toBeGreaterThanOrEqual(9);
      for (const s of deck) {
        if (s.t === "quick") {
          expect(s.choices, k).toContain(s.a);
          expect(new Set(s.choices).size, k).toBe(s.choices.length);
        }
      }
    }
  });
});
