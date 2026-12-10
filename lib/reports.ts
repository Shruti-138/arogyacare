const DAY = 24 * 60 * 60 * 1000;

export function istDate(d: Date): string {
  return d.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
}

export function daysAround(
  before: number,
  after: number,
  now: Date = new Date()
): string[] {
  const n = before + after + 1;
  return Array.from({ length: n }, (_, i) =>
    istDate(new Date(now.getTime() + (i - before) * DAY))
  );
}

export function countByDay(dates: Date[], days: string[]): number[] {
  const index = new Map(days.map((d, i) => [d, i] as const));
  const out = days.map(() => 0);
  for (const d of dates) {
    const i = index.get(istDate(d));
    if (i !== undefined) out[i] += 1;
  }
  return out;
}

export function percent(part: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((part / total) * 100);
}

export function addTo(
  counts: Record<string, number>,
  key: string,
  by: number = 1
): void {
  counts[key] = (counts[key] ?? 0) + by;
}

export function topN(
  counts: Record<string, number>,
  n: number
): [string, number][] {
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, n);
}
