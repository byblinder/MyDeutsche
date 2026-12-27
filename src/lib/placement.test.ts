import { describe, expect, it } from "vitest";
import { PLACEMENT_QUESTIONS } from "@/data/placement";
import { levelsFrom, placementStep } from "./placement";

describe("placementStep", () => {
  it("starts at A1", () => {
    expect(placementStep([])).toEqual({ done: false, nextLevel: "A1" });
  });

  it("stops at the first failed block", () => {
    expect(placementStep([{ level: "A1", correct: 2, total: 6 }])).toEqual({
      done: true,
      level: "A1",
      mastered: false,
    });
    expect(
      placementStep([
        { level: "A1", correct: 6, total: 6 },
        { level: "A2", correct: 3, total: 6 },
      ])
    ).toEqual({ done: true, level: "A2", mastered: false });
  });

  it("moves up after a passed block", () => {
    expect(placementStep([{ level: "A1", correct: 4, total: 6 }])).toEqual({
      done: false,
      nextLevel: "A2",
    });
  });

  it("flags mastery when the top block is passed", () => {
    expect(placementStep([{ level: "B2", correct: 5, total: 6 }])).toEqual({
      done: true,
      level: "B2",
      mastered: true,
    });
  });
});

describe("levelsFrom", () => {
  const levels = ["A1", "A2", "B1", "B2"].map((level) => ({ level }));

  it("keeps the order without a start level", () => {
    expect(levelsFrom(levels, null).map((l) => l.level)).toEqual(["A1", "A2", "B1", "B2"]);
  });

  it("starts at the placed level and wraps around", () => {
    expect(levelsFrom(levels, "B1").map((l) => l.level)).toEqual(["B1", "B2", "A1", "A2"]);
  });
});

describe("PLACEMENT_QUESTIONS", () => {
  it("has one valid answer per question and equal blocks", () => {
    const sizes = Object.values(PLACEMENT_QUESTIONS).map((qs) => qs.length);
    expect(new Set(sizes).size).toBe(1);
    for (const qs of Object.values(PLACEMENT_QUESTIONS)) {
      for (const q of qs) {
        expect(q.choices).toContain(q.answer);
        expect(new Set(q.choices).size).toBe(q.choices.length);
      }
    }
  });
});
