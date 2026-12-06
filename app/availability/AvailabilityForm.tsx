"use client";

import { useActionState } from "react";
import { saveAvailability, type AvailabilityState } from "./actions";

type Day = {
  day: number;
  label: string;
  enabled: boolean;
  start: string;
  end: string;
};

export default function AvailabilityForm({
  days,
  slot,
  slotOptions,
  labels,
  errors,
}: {
  days: Day[];
  slot: string;
  slotOptions: { value: string; label: string }[];
  labels: Record<string, string>;
  errors: Record<string, string>;
}) {
  const [state, formAction, pending] = useActionState<
    AvailabilityState,
    FormData
  >(saveAvailability, null);

  const time =
    "rounded-xl border border-slate-200 bg-[#f3fbf9] px-3 py-2 text-sm text-[#0a1f44] outline-none focus:border-[#0fa596] focus:ring-4 focus:ring-[#0fa596]/15";

  return (
    <form action={formAction} className="space-y-6">
      <div className="divide-y divide-slate-100 rounded-2xl ring-1 ring-slate-100">
        {days.map((d) => (
          <div
            key={d.day}
            className="flex flex-wrap items-center gap-x-6 gap-y-3 px-4 py-4"
          >
            <label className="flex w-40 cursor-pointer items-center gap-3 font-bold text-[#0a1f44]">
              <input
                type="checkbox"
                name={`on_${d.day}`}
                defaultChecked={d.enabled}
                className="h-5 w-5 accent-[#0d8f82]"
              />
              {d.label}
            </label>
            <label className="flex items-center gap-2 text-sm font-semibold text-slate-600">
              {labels.start}
              <input
                type="time"
                name={`start_${d.day}`}
                defaultValue={d.start}
                className={time}
              />
            </label>
            <label className="flex items-center gap-2 text-sm font-semibold text-slate-600">
              {labels.end}
              <input
                type="time"
                name={`end_${d.day}`}
                defaultValue={d.end}
                className={time}
              />
            </label>
          </div>
        ))}
      </div>

      <div className="sm:max-w-xs">
        <label htmlFor="slot" className="text-sm font-semibold text-[#0a1f44]">
          {labels.slot}
        </label>
        <select
          id="slot"
          name="slot"
          defaultValue={slot}
          className={`mt-2 w-full ${time} py-3 text-base`}
        >
          {slotOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      <p className="text-sm text-slate-500">{labels.note}</p>

      {state?.error && (
        <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {errors[state.error]}
        </p>
      )}
      {state?.ok && (
        <p className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          {labels.saved}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-gradient-to-r from-[#0fa596] to-[#0a6a9a] px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-teal-600/25 hover:opacity-95 disabled:opacity-60"
      >
        {pending ? labels.saving : labels.save}
      </button>
    </form>
  );
}
