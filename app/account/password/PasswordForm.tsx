"use client";

import { useActionState, useEffect, useRef } from "react";
import { changePassword, type PasswordState } from "./actions";

export default function PasswordForm({
  labels,
  errors,
}: {
  labels: Record<string, string>;
  errors: Record<string, string>;
}) {
  const [state, formAction, pending] = useActionState<PasswordState, FormData>(
    changePassword,
    null
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.ok) formRef.current?.reset();
  }, [state]);

  const input =
    "mt-2 w-full rounded-2xl border border-slate-200 bg-[#f3fbf9] px-4 py-3.5 text-base text-[#0a1f44] outline-none transition focus:border-[#0fa596] focus:ring-4 focus:ring-[#0fa596]/15";
  const label = "text-sm font-semibold text-[#0a1f44]";

  return (
    <form ref={formRef} action={formAction} className="space-y-5">
      <div>
        <label htmlFor="current" className={label}>
          {labels.current}
        </label>
        <input
          id="current"
          name="current"
          type="password"
          required
          autoComplete="current-password"
          className={input}
        />
      </div>

      <div>
        <label htmlFor="next" className={label}>
          {labels.next}
        </label>
        <input
          id="next"
          name="next"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          className={input}
        />
        <p className="mt-1 text-xs text-slate-500">{labels.rules}</p>
      </div>

      <div>
        <label htmlFor="confirm" className={label}>
          {labels.confirm}
        </label>
        <input
          id="confirm"
          name="confirm"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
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
