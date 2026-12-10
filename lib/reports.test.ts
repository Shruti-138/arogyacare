import { describe, expect, it } from "vitest";
import { addTo, countByDay, daysAround, istDate, percent, topN } from "./reports";

describe("istDate", () => {
  it("uses Indian time, so late evening UTC is already the next day", () => {
    expect(istDate(new Date("2026-12-01T19:00:00Z"))).toBe("2026-12-02");
    expect(istDate(new Date("2026-12-01T10:00:00Z"))).toBe("2026-12-01");
  });
});

describe("daysAround", () => {
  it("lists days before, today and days after", () => {
    const now = new Date("2026-12-10T06:00:00Z");
    expect(daysAround(1, 1, now)).toEqual(["2026-12-09", "2026-12-10", "2026-12-11"]);
  });

  it("gives before + after + 1 days", () => {
    expect(daysAround(7, 7, new Date("2026-12-10T06:00:00Z"))).toHaveLength(15);
  });
});

describe("countByDay", () => {
  it("counts appointments per day and ignores days outside the range", () => {
    const days = ["2026-12-08", "2026-12-09", "2026-12-10"];
    const dates = [
      new Date("2026-12-08T10:00:00Z"),
      new Date("2026-12-08T11:00:00Z"),
      new Date("2026-12-10T10:00:00Z"),
      new Date("2026-12-01T10:00:00Z"),
    ];
    expect(countByDay(dates, days)).toEqual([2, 0, 1]);
  });

  it("puts an evening UTC time on the next Indian day", () => {
    const days = ["2026-12-01", "2026-12-02"];
    expect(countByDay([new Date("2026-12-01T19:00:00Z")], days)).toEqual([0, 1]);
  });
});

describe("percent", () => {
  it("rounds to a whole number", () => {
    expect(percent(1, 3)).toBe(33);
    expect(percent(2, 3)).toBe(67);
  });

  it("gives 0 when there is nothing to divide by", () => {
    expect(percent(0, 0)).toBe(0);
    expect(percent(5, 0)).toBe(0);
  });
});

describe("addTo and topN", () => {
  it("adds up counts per key", () => {
    const c: Record<string, number> = {};
    addTo(c, "a");
    addTo(c, "a");
    addTo(c, "b", 5);
    expect(c).toEqual({ a: 2, b: 5 });
  });

  it("sorts by count, then name, and keeps only n", () => {
    const top = topN({ b: 2, a: 2, c: 9, d: 1 }, 3);
    expect(top).toEqual([
      ["c", 9],
      ["a", 2],
      ["b", 2],
    ]);
  });
});
