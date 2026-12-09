import { describe, expect, it } from "vitest";
import { daysBetween, todayStr } from "@/lib/date";

describe("todayStr", () => {
  it("formats the local date as YYYY-MM-DD with zero padding", () => {
    expect(todayStr(new Date(2026, 0, 5, 12))).toBe("2026-01-05");
  });

  it("keeps the local day shortly after midnight", () => {
    expect(todayStr(new Date(2026, 11, 31, 0, 30))).toBe("2026-12-31");
  });
});

describe("daysBetween", () => {
  it("counts whole days between two dates", () => {
    expect(daysBetween("2026-01-01", "2026-01-02")).toBe(1);
    expect(daysBetween("2026-01-01", "2026-01-01")).toBe(0);
  });

  it("is negative when the second date is earlier", () => {
    expect(daysBetween("2026-01-10", "2026-01-08")).toBe(-2);
  });

  it("handles month and year boundaries", () => {
    expect(daysBetween("2025-12-31", "2026-01-01")).toBe(1);
    expect(daysBetween("2026-02-28", "2026-03-01")).toBe(1);
  });
});
