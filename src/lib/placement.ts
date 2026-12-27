import { LEVEL_ORDER } from "@/lib/data/path";
import type { PlacementLevel } from "@/data/placement";

/** Correct answers needed in a level's block to move on to the next one. */
export const PLACEMENT_PASS = 4;

export type BlockScore = { level: PlacementLevel; correct: number; total: number };

export type PlacementOutcome =
  | { done: false; nextLevel: PlacementLevel }
  | { done: true; level: PlacementLevel; mastered: boolean };

/**
 * Adaptive test: blocks go up from A1 and stop at the first block that is
 * not passed. That level is where the learner should start. Passing every
 * block places them in the top level, flagged as mastered.
 */
export function placementStep(blocks: BlockScore[]): PlacementOutcome {
  const last = blocks[blocks.length - 1];
  if (!last) return { done: false, nextLevel: LEVEL_ORDER[0] };
  if (last.correct < PLACEMENT_PASS) return { done: true, level: last.level, mastered: false };
  const next = LEVEL_ORDER[LEVEL_ORDER.indexOf(last.level) + 1];
  if (!next) return { done: true, level: last.level, mastered: true };
  return { done: false, nextLevel: next };
}

export function isPlacementLevel(value: unknown): value is PlacementLevel {
  return typeof value === "string" && (LEVEL_ORDER as readonly string[]).includes(value);
}

/** Levels starting at `start` and wrapping around to the lower ones. */
export function levelsFrom<T extends { level: string }>(levels: T[], start: string | null): T[] {
  const i = start ? levels.findIndex((l) => l.level === start) : -1;
  return i <= 0 ? levels : [...levels.slice(i), ...levels.slice(0, i)];
}
