import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { addXp, getXp } from "@/lib/dailyGoal";

function fakeStorage() {
  const data = new Map<string, string>();
  return {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
  };
}

describe("daily XP", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 5, 1, 12));
    vi.stubGlobal("localStorage", fakeStorage());
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("starts at zero for a new user", () => {
    expect(getXp("u1")).toEqual({ date: "2026-06-01", xp: 0, total: 0 });
  });

  it("accumulates XP and total during the same day", () => {
    addXp("u1", 10);
    expect(addXp("u1", 5)).toEqual({ date: "2026-06-01", xp: 15, total: 15 });
  });

  it("keeps XP separate per user", () => {
    addXp("u1", 10);
    expect(getXp("u2").xp).toBe(0);
  });

  it("resets the daily XP on a new day but keeps the lifetime total", () => {
    addXp("u1", 20);
    vi.setSystemTime(new Date(2026, 5, 2, 9));
    expect(getXp("u1")).toEqual({ date: "2026-06-02", xp: 0, total: 20 });
  });

  it("recovers from corrupted storage", () => {
    localStorage.setItem("xp:u1", "{not json");
    expect(getXp("u1").xp).toBe(0);
  });
});
