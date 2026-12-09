import { describe, expect, it } from "vitest";
import { isStepUnlocked, summarizeLevels } from "@/lib/data/path";
import type { PathStep } from "@/lib/types/database";

function step(id: string, level: string): PathStep {
  return { id, level, slug: id, title: id } as PathStep;
}

const A1 = [step("a1-1", "A1"), step("a1-2", "A1"), step("a1-3", "A1")];

describe("isStepUnlocked", () => {
  it("always unlocks the first step", () => {
    expect(isStepUnlocked(A1, 0, new Set())).toBe(true);
  });

  it("unlocks a step once the previous one is completed", () => {
    expect(isStepUnlocked(A1, 1, new Set(["a1-1"]))).toBe(true);
    expect(isStepUnlocked(A1, 1, new Set())).toBe(false);
  });

  it("keeps later steps locked until the chain is completed", () => {
    expect(isStepUnlocked(A1, 2, new Set(["a1-1"]))).toBe(false);
  });

  it("keeps an already completed step unlocked", () => {
    expect(isStepUnlocked(A1, 2, new Set(["a1-3"]))).toBe(true);
  });
});

describe("summarizeLevels", () => {
  const steps = [...A1, step("a2-1", "A2")];
  const summary = summarizeLevels(steps, new Set(["a1-1", "a1-2"]));

  it("returns one entry per CEFR level in order", () => {
    expect(summary.map((s) => s.level)).toEqual(["A1", "A2", "B1", "B2", "C1"]);
  });

  it("computes completion percentage per level", () => {
    expect(summary[0]).toMatchObject({ completedCount: 2, percent: 67, available: true });
    expect(summary[1]).toMatchObject({ completedCount: 0, percent: 0, available: true });
  });

  it("marks levels without steps as unavailable", () => {
    expect(summary[2]).toMatchObject({ percent: 0, available: false });
  });
});
