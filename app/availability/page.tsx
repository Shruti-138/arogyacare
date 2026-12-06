import { Suspense } from "react";
import { redirect } from "next/navigation";
import { prisma } from "../../lib/prisma";
import { getSession } from "../../lib/session";
import { getLocale } from "../../lib/i18n";
import { avail } from "../../lib/messages/avail";
import { pages6 } from "../../lib/messages/pages6";
import { SLOT_OPTIONS } from "../../lib/availability";
import PageHeader from "../components/PageHeader";
import AvailabilityForm from "./AvailabilityForm";

const DAYS: { day: number; key: keyof typeof pages6 }[] = [
  { day: 1, key: "d_mon" },
  { day: 2, key: "d_tue" },
  { day: 3, key: "d_wed" },
  { day: 4, key: "d_thu" },
  { day: 5, key: "d_fri" },
  { day: 6, key: "d_sat" },
  { day: 0, key: "d_sun" },
];

async function Content() {
  const locale = await getLocale();
  const tr = (k: keyof typeof avail) => avail[k][locale];

  const session = await getSession();
  if (!session) redirect("/login");

  const doctor =
    session.role === "DOCTOR"
      ? await prisma.doctor.findUnique({
          where: { userId: session.userId },
          select: { id: true },
        })
      : null;

  const rows = doctor
    ? await prisma.availability.findMany({
        where: { doctorId: doctor.id },
        select: {
          dayOfWeek: true,
          startTime: true,
          endTime: true,
          slotMinutes: true,
        },
      })
    : [];

  const byDay = new Map<number, { start: string; end: string }>();
  for (const r of rows) {
    const cur = byDay.get(r.dayOfWeek);
    if (!cur) {
      byDay.set(r.dayOfWeek, { start: r.startTime, end: r.endTime });
    } else {
      byDay.set(r.dayOfWeek, {
        start: r.startTime < cur.start ? r.startTime : cur.start,
        end: r.endTime > cur.end ? r.endTime : cur.end,
      });
    }
  }

  const firstSlot = rows[0]?.slotMinutes ?? 30;
  const slot = (SLOT_OPTIONS as readonly number[]).includes(firstSlot)
    ? firstSlot
    : 30;

  return (
    <>
      <PageHeader title={tr("av_title")} sub={tr("av_sub")} />
      <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        {!doctor ? (
          <p className="rounded-2xl bg-white p-6 text-slate-500 shadow-sm ring-1 ring-slate-100">
            {tr("av_only")}
          </p>
        ) : (
          <div className="rounded-3xl bg-white p-6 shadow-lg shadow-slate-200/60 ring-1 ring-slate-100 sm:p-8">
            <AvailabilityForm
              days={DAYS.map((d) => ({
                day: d.day,
                label: pages6[d.key][locale],
                enabled: byDay.has(d.day),
                start: byDay.get(d.day)?.start ?? "10:00",
                end: byDay.get(d.day)?.end ?? "17:00",
              }))}
              slot={String(slot)}
              slotOptions={SLOT_OPTIONS.map((n) => ({
                value: String(n),
                label: pages6.mins[locale].replace("{n}", String(n)),
              }))}
              labels={{
                start: tr("av_start"),
                end: tr("av_end"),
                slot: tr("av_slot"),
                note: tr("av_note"),
                save: tr("av_save"),
                saving: tr("av_saving"),
                saved: tr("av_saved"),
              }}
              errors={{
                forbidden: tr("av_e_forbidden"),
                slot: tr("av_e_slot"),
                days: tr("av_e_days"),
                time: tr("av_e_time"),
                order: tr("av_e_order"),
                short: tr("av_e_short"),
                failed: tr("av_e_failed"),
              }}
            />
          </div>
        )}
      </section>
    </>
  );
}

export default function AvailabilityPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Suspense fallback={<p className="px-6 py-10 text-slate-500">Loading...</p>}>
        <Content />
      </Suspense>
    </main>
  );
}
