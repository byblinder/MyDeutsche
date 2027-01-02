import { describe, expect, it } from "vitest";
import {
  BLOCK_PLAN,
  PLACEMENT_BANK,
  PLACEMENT_LEVELS,
  SPEAKING_TASKS,
  WRITING_TASKS,
} from "@/data/placement";
import { LEVEL_ORDER } from "@/lib/data/path";
import type { PlacementLevel, PlacementSkill } from "@/data/placement";
import {
  blockPassed,
  levelsFrom,
  normalizeProductionEval,
  pathOrder,
  pickBlock,
  placementStep,
  skillTotals,
  weakestSkill,
  type BlockResult,
} from "./placement";

/** A block with `correct` right answers out of 8, plus `unscored` audio skips. */
function block(level: PlacementLevel, correct: number, unscored = 0): BlockResult {
  const answers = Array.from({ length: 8 }, (_, i) => ({
    id: `${level}-${i}`,
    skill: "grammar" as PlacementSkill,
    correct: i < unscored ? null : i - unscored < correct,
  }));
  return { level, answers };
}

describe("placementStep", () => {
  it("starts at the chosen level", () => {
    expect(placementStep([], "A2")).toEqual({ done: false, nextLevel: "A2" });
  });

  it("goes up after a pass and stops at the first fail above a pass", () => {
    expect(placementStep([block("A1", 6)], "A1")).toEqual({ done: false, nextLevel: "A2" });
    expect(placementStep([block("A1", 7), block("A2", 4)], "A1")).toEqual({
      done: true,
      level: "A2",
      mastered: false,
    });
  });

  it("goes down after a fail until a level is passed", () => {
    expect(placementStep([block("B1", 3)], "B1")).toEqual({ done: false, nextLevel: "A2" });
    expect(placementStep([block("B1", 3), block("A2", 7)], "B1")).toEqual({
      done: true,
      level: "B1",
      mastered: false,
    });
    expect(placementStep([block("B1", 3), block("A2", 2), block("A1", 2)], "B1")).toEqual({
      done: true,
      level: "A1",
      mastered: false,
    });
  });

  it("flags mastery when the top block is passed", () => {
    expect(placementStep([block("B1", 8), block("B2", 6)], "B1")).toEqual({
      done: true,
      level: "B2",
      mastered: true,
    });
  });

  it("ignores unscored answers when grading a block", () => {
    // 5 of 6 scored is a pass even though only 5 of 8 were right.
    expect(blockPassed(block("A1", 5, 2))).toBe(true);
    expect(blockPassed(block("A1", 0, 8))).toBe(false);
  });
});

describe("pickBlock", () => {
  it("follows the plan and skips questions already asked", () => {
    for (const level of Object.keys(PLACEMENT_BANK) as PlacementLevel[]) {
      const first = pickBlock(level);
      const plan = Object.values(BLOCK_PLAN).reduce((a, b) => a + b, 0);
      expect(first).toHaveLength(plan);
      for (const [skill, n] of Object.entries(BLOCK_PLAN)) {
        expect(first.filter((q) => q.skill === skill)).toHaveLength(n);
      }
      const again = pickBlock(level, Math.random, new Set(first.map((q) => q.id)));
      expect(again.some((q) => first.includes(q))).toBe(false);
    }
  });
});

describe("skill totals", () => {
  it("adds up per skill and finds the weakest", () => {
    const blocks: BlockResult[] = [
      {
        level: "A1",
        answers: [
          { id: "1", skill: "grammar", correct: true },
          { id: "2", skill: "grammar", correct: true },
          { id: "3", skill: "listening", correct: false },
          { id: "4", skill: "listening", correct: false },
          { id: "5", skill: "listening", correct: null },
        ],
      },
    ];
    const totals = skillTotals(blocks);
    expect(totals.grammar).toEqual({ correct: 2, total: 2 });
    expect(totals.listening).toEqual({ correct: 0, total: 2 });
    expect(totals.reading).toEqual({ correct: 0, total: 0 });
    expect(weakestSkill(totals)).toBe("listening");
  });
});

describe("normalizeProductionEval", () => {
  it("caps the level one above the task and cleans fields", () => {
    const out = normalizeProductionEval(
      {
        level: "C1",
        scores: { task: 9, grammar: -1, vocabulary: 3.4, coherence: "x" },
        strengths: ["ok", "", 3],
        corrections: [
          { original: "ich bin gegeht", corrected: "ich bin gegangen", explanation: "Partizip" },
          { original: "same", corrected: "same", explanation: "" },
        ],
      },
      "A2"
    );
    expect(out?.level).toBe("B1");
    expect(out?.scores).toEqual({ task: 5, grammar: 0, vocabulary: 3, coherence: 0 });
    expect(out?.strengths).toEqual(["ok"]);
    expect(out?.corrections).toHaveLength(1);
  });

  it("drops casing-only fixes for speech transcripts", () => {
    const raw = {
      level: "B1",
      corrections: [
        { original: "nach japan gehen", corrected: "nach Japan gehen", explanation: "" },
        { original: "ich habe gegeht", corrected: "ich bin gegangen", explanation: "" },
      ],
    };
    expect(normalizeProductionEval(raw, "B1", "speaking")?.corrections).toHaveLength(1);
    expect(normalizeProductionEval(raw, "B1", "writing")?.corrections).toHaveLength(2);
  });

  it("rejects an answer without a valid level", () => {
    expect(normalizeProductionEval({ level: "Z9" }, "A1")).toBeNull();
    expect(normalizeProductionEval(null, "A1")).toBeNull();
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

describe("pathOrder", () => {
  const level = (name: string, completedCount: number, percent: number) => ({ level: name, completedCount, percent });

  it("follows the placement when nothing is under way", () => {
    const levels = [level("A1", 0, 0), level("A2", 0, 0), level("B1", 0, 0), level("B2", 0, 0)];
    expect(pathOrder(levels, "B1").map((l) => l.level)).toEqual(["B1", "B2", "A1", "A2"]);
  });

  it("keeps a level under way first after a new placement", () => {
    const levels = [level("A1", 4, 40), level("A2", 0, 0), level("B1", 0, 0), level("B2", 0, 0)];
    expect(pathOrder(levels, "B1").map((l) => l.level)).toEqual(["A1", "B1", "B2", "A2"]);
  });

  it("does not hold on to finished levels", () => {
    const levels = [level("A1", 10, 100), level("A2", 0, 0), level("B1", 0, 0), level("B2", 0, 0)];
    expect(pathOrder(levels, "B1").map((l) => l.level)).toEqual(["B1", "B2", "A1", "A2"]);
  });
});

describe("question bank", () => {
  it("has unique ids, distinct choices and enough questions per skill", () => {
    const ids = Object.values(PLACEMENT_BANK).flat().map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const qs of Object.values(PLACEMENT_BANK)) {
      for (const q of qs) {
        expect(new Set(q.choices).size).toBe(q.choices.length);
        expect(q.choices.length).toBeGreaterThanOrEqual(3);
        if (q.skill === "listening") expect(q.audio).toBeTruthy();
        if (q.skill === "reading") expect(q.passage).toBeTruthy();
      }
      for (const [skill, n] of Object.entries(BLOCK_PLAN)) {
        // Room for a retake to ask at least some new questions.
        expect(qs.filter((q) => q.skill === skill).length).toBeGreaterThan(n);
      }
    }
  });

  it("uses the same levels as the learning path", () => {
    expect([...PLACEMENT_LEVELS]).toEqual([...LEVEL_ORDER]);
  });

  it("has a writing and speaking task per level", () => {
    for (const level of Object.keys(PLACEMENT_BANK)) {
      expect(WRITING_TASKS[level as PlacementLevel].points.length).toBeGreaterThan(0);
      expect(SPEAKING_TASKS[level as PlacementLevel].points.length).toBeGreaterThan(0);
    }
  });
});
