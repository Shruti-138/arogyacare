import { describe, expect, it } from "vitest";
import { validateAvailability, type DayInput } from "./availability";

const day = (d: number, enabled = true, start = "10:00", end = "17:00"): DayInput => ({
  day: d,
  enabled,
  start,
  end,
});

describe("validateAvailability", () => {
  it("accepts working days and returns one row per day", () => {
    const r = validateAvailability([day(1), day(2), day(3, false)], 30);
    expect(r).toEqual({
      ok: true,
      rows: [
        { dayOfWeek: 1, startTime: "10:00", endTime: "17:00", slotMinutes: 30 },
        { dayOfWeek: 2, startTime: "10:00", endTime: "17:00", slotMinutes: 30 },
      ],
    });
  });

  it("rejects an invalid appointment length", () => {
    expect(validateAvailability([day(1)], 25)).toEqual({ ok: false, error: "slot" });
  });

  it("needs at least one working day", () => {
    expect(validateAvailability([day(1, false)], 30)).toEqual({ ok: false, error: "days" });
  });

  it("rejects times that are not valid", () => {
    expect(validateAvailability([day(1, true, "25:00", "17:00")], 30)).toEqual({ ok: false, error: "time" });
    expect(validateAvailability([day(1, true, "10:00", "")], 30)).toEqual({ ok: false, error: "time" });
  });

  it("rejects an end time that is not after the start time", () => {
    expect(validateAvailability([day(1, true, "17:00", "10:00")], 30)).toEqual({ ok: false, error: "order" });
    expect(validateAvailability([day(1, true, "10:00", "10:00")], 30)).toEqual({ ok: false, error: "order" });
  });

  it("rejects a period shorter than one appointment", () => {
    expect(validateAvailability([day(1, true, "10:00", "10:20")], 30)).toEqual({ ok: false, error: "short" });
  });

  it("ignores the times of days that are off", () => {
    const r = validateAvailability([day(1), day(2, false, "bad", "worse")], 30);
    expect(r.ok).toBe(true);
  });
});
