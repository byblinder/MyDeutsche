import { describe, expect, it } from "vitest";
import { createInitialSrsState, reviewCard } from "@/lib/srs";

const NOW = new Date("2026-01-01T10:00:00Z");
const DAY = 24 * 60 * 60 * 1000;

describe("reviewCard (SM-2)", () => {
  it("starts new cards with ease 2.5 and no repetitions", () => {
    expect(createInitialSrsState()).toEqual({ easeFactor: 2.5, intervalDays: 0, repetitions: 0 });
  });

  it("schedules the first successful review for tomorrow", () => {
    const r = reviewCard(createInitialSrsState(), 4, NOW);
    expect(r.repetitions).toBe(1);
    expect(r.intervalDays).toBe(1);
    expect(r.dueAt.getTime()).toBe(NOW.getTime() + DAY);
  });

  it("uses a 6-day interval on the second repetition", () => {
    const first = reviewCard(createInitialSrsState(), 4, NOW);
    const second = reviewCard(first, 4, NOW);
    expect(second.repetitions).toBe(2);
    expect(second.intervalDays).toBe(6);
  });

  it("multiplies the interval by the ease factor from the third repetition", () => {
    const r = reviewCard({ easeFactor: 2.5, intervalDays: 6, repetitions: 2 }, 4, NOW);
    expect(r.repetitions).toBe(3);
    expect(r.intervalDays).toBe(15);
  });

  it("resets progress and retries in 10 minutes on a failed answer", () => {
    const r = reviewCard({ easeFactor: 2.2, intervalDays: 15, repetitions: 3 }, 0, NOW);
    expect(r.repetitions).toBe(0);
    expect(r.intervalDays).toBe(0);
    expect(r.easeFactor).toBe(2.2);
    expect(r.dueAt.getTime()).toBe(NOW.getTime() + 10 * 60 * 1000);
  });

  it("raises ease on easy answers and lowers it on hard ones", () => {
    const base = { easeFactor: 2.5, intervalDays: 6, repetitions: 2 };
    expect(reviewCard(base, 5, NOW).easeFactor).toBeGreaterThan(2.5);
    expect(reviewCard(base, 3, NOW).easeFactor).toBeLessThan(2.5);
  });

  it("never lets the ease factor drop below 1.3", () => {
    let state = { easeFactor: 1.35, intervalDays: 6, repetitions: 2 };
    for (let i = 0; i < 5; i++) state = reviewCard(state, 3, NOW);
    expect(state.easeFactor).toBeGreaterThanOrEqual(1.3);
  });
});
