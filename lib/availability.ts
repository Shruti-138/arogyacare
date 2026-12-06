export const SLOT_OPTIONS = [15, 20, 30, 45, 60] as const;

export type DayInput = {
  day: number;
  enabled: boolean;
  start: string;
  end: string;
};

export type AvailabilityRow = {
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  slotMinutes: number;
};

export type AvailabilityError = "slot" | "days" | "time" | "order" | "short";

export type AvailabilityResult =
  | { ok: true; rows: AvailabilityRow[] }
  | { ok: false; error: AvailabilityError };

function toMinutes(t: string): number | null {
  const m = /^(\d{2}):(\d{2})$/.exec(t);
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h > 23 || min > 59) return null;
  return h * 60 + min;
}

export function validateAvailability(
  days: DayInput[],
  slotMinutes: number
): AvailabilityResult {
  if (!(SLOT_OPTIONS as readonly number[]).includes(slotMinutes)) {
    return { ok: false, error: "slot" };
  }

  const working = days.filter((d) => d.enabled);
  if (working.length === 0) return { ok: false, error: "days" };

  const rows: AvailabilityRow[] = [];
  for (const d of working) {
    const s = toMinutes(d.start);
    const e = toMinutes(d.end);
    if (s === null || e === null) return { ok: false, error: "time" };
    if (e <= s) return { ok: false, error: "order" };
    if (e - s < slotMinutes) return { ok: false, error: "short" };
    rows.push({
      dayOfWeek: d.day,
      startTime: d.start,
      endTime: d.end,
      slotMinutes,
    });
  }
  return { ok: true, rows };
}
