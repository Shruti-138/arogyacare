type Row = { label: string; value: number; color?: string };

export function BarList({ rows, empty }: { rows: Row[]; empty: string }) {
  const max = Math.max(0, ...rows.map((r) => r.value));
  if (rows.length === 0 || max === 0) {
    return <p className="text-sm text-slate-500">{empty}</p>;
  }

  return (
    <ul className="space-y-4">
      {rows.map((r, i) => (
        <li key={`${r.label}-${i}`}>
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="font-semibold text-[#0a1f44]">{r.label}</span>
            <span className="font-bold text-slate-600">{r.value}</span>
          </div>
          <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full ${
                r.color ?? "bg-gradient-to-r from-[#0fa596] to-[#0a6a9a]"
              }`}
              style={{
                width:
                  r.value === 0
                    ? "0%"
                    : `${Math.max(3, Math.round((r.value / max) * 100))}%`,
              }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function DayBars({
  days,
  values,
  titles,
  highlight,
}: {
  days: string[];
  values: number[];
  titles: string[];
  highlight: number;
}) {
  const max = Math.max(1, ...values);
  const MAX_PX = 120;

  return (
    <div>
      <div className="flex h-40 items-end gap-1 sm:gap-2">
        {values.map((v, i) => (
          <div
            key={days[i]}
            title={`${titles[i]}: ${v}`}
            className="flex h-full flex-1 flex-col items-center justify-end"
          >
            <span className="mb-1 text-[10px] font-bold text-slate-500 sm:text-xs">
              {v > 0 ? v : ""}
            </span>
            <div
              className={`w-full rounded-t-md ${
                i === highlight
                  ? "bg-gradient-to-t from-[#0a3a7a] to-[#0a6a9a]"
                  : "bg-gradient-to-t from-[#0a6a9a] to-[#0fa596]"
              }`}
              style={{
                height: `${
                  v === 0 ? 2 : Math.max(4, Math.round((v / max) * MAX_PX))
                }px`,
              }}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-1 sm:gap-2">
        {days.map((d, i) => (
          <span
            key={d}
            className={`flex-1 text-center text-[10px] sm:text-xs ${
              i === highlight ? "font-bold text-[#0a3a7a]" : "text-slate-500"
            }`}
          >
            {d.slice(8)}
          </span>
        ))}
      </div>
    </div>
  );
}
