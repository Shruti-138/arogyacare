import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Users,
  Video,
} from "lucide-react";
import { prisma } from "../../../lib/prisma";
import { getSession } from "../../../lib/session";
import { getLocale } from "../../../lib/i18n";
import { toDate } from "../../../lib/slots";
import { dayLabel } from "../../../lib/dates";
import {
  addTo,
  countByDay,
  daysAround,
  percent,
  topN,
} from "../../../lib/reports";
import { rep } from "../../../lib/messages/reports";
import { pages4 } from "../../../lib/messages/pages4";
import { pages7 } from "../../../lib/messages/pages7";
import { specialtyNames } from "../../../lib/messages/home";
import PageHeader from "../../components/PageHeader";
import { BarList, DayBars } from "../../components/Charts";

const DAY = 24 * 60 * 60 * 1000;
const BEFORE = 7;
const AFTER = 7;

const STATUS_ROWS = [
  { key: "CONFIRMED", label: "st_confirmed", color: "bg-blue-500" },
  { key: "PENDING", label: "st_pending", color: "bg-yellow-400" },
  { key: "COMPLETED", label: "st_completed", color: "bg-emerald-500" },
  { key: "CANCELLED", label: "st_cancelled", color: "bg-slate-400" },
] as const;

function Stat({
  Icon,
  label,
  value,
  sub,
}: {
  Icon: LucideIcon;
  label: string;
  value: number;
  sub?: string;
}) {
  return (
    <div className="rounded-3xl bg-white p-5 shadow-lg shadow-slate-200/60 ring-1 ring-slate-100">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#d5f1ec] text-[#0d8f82]">
        <Icon className="h-6 w-6" />
      </span>
      <p className="mt-4 text-3xl font-extrabold text-[#0a1f44]">{value}</p>
      <p className="mt-1 text-sm font-medium text-slate-500">{label}</p>
      {sub && <p className="mt-0.5 text-xs font-semibold text-[#0d8f82]">{sub}</p>}
    </div>
  );
}

function Panel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-lg shadow-slate-200/60 ring-1 ring-slate-100">
      <h2 className="mb-5 text-lg font-extrabold text-[#0a1f44]">{title}</h2>
      {children}
    </div>
  );
}

async function Content() {
  const locale = await getLocale();
  const tr = (k: keyof typeof rep) => rep[k][locale];

  const session = await getSession();
  if (!session) redirect("/login");

  const note = (text: string) => (
    <p className="rounded-2xl bg-white p-6 text-slate-500 shadow-sm ring-1 ring-slate-100">
      {text}
    </p>
  );

  if (session.role !== "ADMIN") {
    return (
      <>
        <PageHeader title={tr("rep_title")} />
        <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          {note(tr("rep_only"))}
        </section>
      </>
    );
  }

  const admin = await prisma.user.findUnique({
    where: { id: session.userId },
    select: { hospitalId: true },
  });
  if (!admin?.hospitalId) {
    return (
      <>
        <PageHeader title={tr("rep_title")} />
        <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          {note(tr("rep_no_hospital"))}
        </section>
      </>
    );
  }

  const hospitalId = admin.hospitalId;
  const where = { doctor: { hospitalId } };

  const days = daysAround(BEFORE, AFTER);
  const rangeStart = toDate(days[0], "00:00");
  const rangeEnd = new Date(toDate(days[days.length - 1], "00:00").getTime() + DAY);

  const [byStatus, byMode, byDoctor, patientRows, doctors, inRange] =
    await Promise.all([
      prisma.appointment.groupBy({
        by: ["status"],
        where,
        _count: { _all: true },
      }),
      prisma.appointment.groupBy({
        by: ["mode"],
        where,
        _count: { _all: true },
      }),
      prisma.appointment.groupBy({
        by: ["doctorId"],
        where,
        _count: { _all: true },
      }),
      prisma.appointment.findMany({
        where,
        distinct: ["patientId"],
        select: { patientId: true },
      }),
      prisma.doctor.findMany({
        where: { hospitalId },
        select: {
          id: true,
          specialty: true,
          user: { select: { name: true } },
        },
      }),
      prisma.appointment.findMany({
        where: { ...where, startsAt: { gte: rangeStart, lt: rangeEnd } },
        select: { startsAt: true },
      }),
    ]);

  const statusCounts: Record<string, number> = {};
  for (const r of byStatus) addTo(statusCounts, r.status, r._count._all);
  const total = Object.values(statusCounts).reduce((a, b) => a + b, 0);
  const completed = statusCounts.COMPLETED ?? 0;

  const modeCounts: Record<string, number> = {};
  for (const r of byMode) addTo(modeCounts, r.mode, r._count._all);
  const video = modeCounts.ONLINE ?? 0;
  const inPerson = modeCounts.IN_PERSON ?? 0;

  const doctorById = new Map(doctors.map((d) => [d.id, d] as const));
  const specialtyCounts: Record<string, number> = {};
  const doctorCounts: Record<string, number> = {};
  for (const r of byDoctor) {
    const d = doctorById.get(r.doctorId);
    if (!d) continue;
    addTo(specialtyCounts, d.specialty, r._count._all);
    addTo(doctorCounts, d.id, r._count._all);
  }

  const values = countByDay(
    inRange.map((a) => a.startsAt),
    days
  );
  const titles = days.map((d) => dayLabel(d, locale));

  return (
    <>
      <PageHeader title={tr("rep_title")} sub={tr("rep_sub")} />
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <Link
          href="/admin"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0d8f82] hover:text-[#0a3a7a]"
        >
          <ArrowLeft className="h-4 w-4" />
          {tr("rep_back")}
        </Link>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Stat Icon={CalendarDays} label={tr("rep_s_total")} value={total} />
          <Stat
            Icon={CheckCircle2}
            label={tr("rep_s_completed")}
            value={completed}
            sub={tr("rep_of_total").replace("{p}", String(percent(completed, total)))}
          />
          <Stat
            Icon={Video}
            label={tr("rep_s_video")}
            value={video}
            sub={tr("rep_of_total").replace("{p}", String(percent(video, total)))}
          />
          <Stat
            Icon={Users}
            label={tr("rep_s_patients")}
            value={patientRows.length}
          />
        </div>

        <div className="mt-8">
          <Panel title={tr("rep_daily")}>
            <DayBars
              days={days}
              values={values}
              titles={titles}
              highlight={BEFORE}
            />
            <p className="mt-3 text-xs font-semibold text-[#0a3a7a]">
              {tr("rep_today")}: {titles[BEFORE]}
            </p>
          </Panel>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Panel title={tr("rep_status")}>
            <BarList
              empty={tr("rep_none")}
              rows={STATUS_ROWS.map((s) => ({
                label: pages4[s.label][locale],
                value: statusCounts[s.key] ?? 0,
                color: s.color,
              }))}
            />
          </Panel>

          <Panel title={tr("rep_type")}>
            <BarList
              empty={tr("rep_none")}
              rows={[
                {
                  label: pages7.in_person[locale],
                  value: inPerson,
                  color: "bg-teal-500",
                },
                {
                  label: pages7.video_call[locale],
                  value: video,
                  color: "bg-sky-500",
                },
              ]}
            />
          </Panel>

          <Panel title={tr("rep_specialty")}>
            <BarList
              empty={tr("rep_none")}
              rows={topN(specialtyCounts, 6).map(([name, value]) => ({
                label: specialtyNames[name]?.[locale] ?? name,
                value,
              }))}
            />
          </Panel>

          <Panel title={tr("rep_doctors")}>
            <BarList
              empty={tr("rep_none")}
              rows={topN(doctorCounts, 6).map(([id, value]) => ({
                label: doctorById.get(id)?.user.name ?? id,
                value,
              }))}
            />
          </Panel>
        </div>
      </section>
    </>
  );
}

export default function ReportsPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Suspense fallback={<p className="px-6 py-10 text-slate-500">Loading...</p>}>
        <Content />
      </Suspense>
    </main>
  );
}
