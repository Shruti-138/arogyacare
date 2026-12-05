"use client";

import { useActionState } from "react";
import { updateProfile, type ProfileState } from "./actions";

type Props = {
  labels: Record<string, string>;
  errors: Record<string, string>;
  defaults: {
    name: string;
    email: string;
    phone: string;
    gender: string;
    dob: string;
  };
  maxDob: string;
  genders: { value: string; label: string }[];
};

export default function ProfileForm({
  labels,
  errors,
  defaults,
  maxDob,
  genders,
}: Props) {
  const [state, formAction, pending] = useActionState<ProfileState, FormData>(
    updateProfile,
    null
  );

  const input =
    "mt-2 w-full rounded-2xl border border-slate-200 bg-[#f3fbf9] px-4 py-3.5 text-base text-[#0a1f44] outline-none transition focus:border-[#0fa596] focus:ring-4 focus:ring-[#0fa596]/15";
  const label = "text-sm font-semibold text-[#0a1f44]";

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label htmlFor="name" className={label}>
          {labels.name}
        </label>
        <input
          id="name"
          name="name"
          required
          minLength={2}
          maxLength={80}
          defaultValue={defaults.name}
          className={input}
        />
      </div>

      <div>
        <label htmlFor="email" className={label}>
          {labels.email}
        </label>
        <input
          id="email"
          value={defaults.email}
          readOnly
          className={`${input} cursor-not-allowed bg-slate-100 text-slate-500`}
        />
        <p className="mt-1 text-xs text-slate-500">{labels.emailNote}</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className={label}>
            {labels.phone}
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            defaultValue={defaults.phone}
            placeholder={labels.phonePh}
            className={input}
          />
        </div>
        <div>
          <label htmlFor="gender" className={label}>
            {labels.gender}
          </label>
          <select
            id="gender"
            name="gender"
            defaultValue={defaults.gender}
            className={input}
          >
            {genders.map((g) => (
              <option key={g.value} value={g.value}>
                {g.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="sm:max-w-xs">
        <label htmlFor="dob" className={label}>
          {labels.dob}
        </label>
        <input
          id="dob"
          name="dob"
          type="date"
          max={maxDob}
          defaultValue={defaults.dob}
          className={input}
        />
      </div>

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
