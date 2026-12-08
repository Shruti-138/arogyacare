import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { prisma } from "../../../lib/prisma";
import { getSession } from "../../../lib/session";
import { getLocale } from "../../../lib/i18n";
import { TZ, formatTime, timeOf } from "../../../lib/slots";
import { dayLabel } from "../../../lib/dates";
import { activity } from "../../../lib/messages/activity";
import PageHeader from "../../components/PageHeader";

const ACTIONS = {
  DOCTOR_ADDED: {
    key: "act_doctor_added",
    style: "bg-sky-100 text-sky-800",
  },
  DOCTOR_ACTIVATED: {
    key: "act_doctor_activated",
    style: "bg-emerald-100 text-emerald-800",
  },
  DOCTOR_DEACTIVATED: {
    key: "act_doctor_deactivated",
    style: "bg-slate-200 text-slate-700",
  },
} as const;

function dateOf(d: Date) {
  return d.toLocaleDateString("en-CA", { timeZone: TZ });
}

async function Content() {
  const locale = await getLocale();
  const tr = (k: keyof typeof activity) => activity[k][locale];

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
        <PageHeader title={tr("act_title")} />
        <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          {note(tr("act_only"))}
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
        <PageHeader title={tr("act_title")} />
        <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          {note(tr("act_no_hospital"))}
        </section>
      </>
    );
  }

  const logs = await prisma.auditLog.findMany({
    where: { hospitalId: admin.hospitalId },
    select: {
      id: true,
      createdAt: true,
      action: true,
      details: true,
      actor: { select: { name: true } },
    },
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  const th =
    "px-5 py-4 text-xs font-bold uppercase tracking-[0.12em] text-slate-500";

  return (
    <>
      <PageHeader title={tr("act_title")} sub={tr("act_sub")} />
      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <Link
          href="/admin"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0d8f82] hover:text-[#0a3a7a]"
        >
          <ArrowLeft className="h-4 w-4" />
          {tr("act_back")}
        </Link>

        {logs.length === 0 ? (
          note(tr("act_none"))
        ) : (
          <div className="overflow-x-auto rounded-3xl bg-white shadow-lg shadow-slate-200/60 ring-1 ring-slate-100">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-100 bg-[#f3fbf9]">
                <tr>
                  <th className={th}>{tr("act_col_when")}</th>
                  <th className={th}>{tr("act_col_who")}</th>
                  <th className={th}>{tr("act_col_what")}</th>
                  <th className={th}>{tr("act_col_details")}</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((l) => {
                  const a = ACTIONS[l.action as keyof typeof ACTIONS];
                  return (
                    <tr key={l.id} className="border-b border-slate-50 last:border-0">
                      <td className="whitespace-nowrap px-5 py-4 text-[#0a1f44]">
                        {dayLabel(dateOf(l.createdAt), locale)},{" "}
                        {formatTime(timeOf(l.createdAt))}
                      </td>
                      <td className="px-5 py-4 text-[#0a1f44]">
                        {l.actor?.name ?? "-"}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            a ? a.style : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {a ? tr(a.key) : l.action}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {l.details ?? ""}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}

export default function ActivityPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Suspense fallback={<p className="px-6 py-10 text-slate-500">Loading...</p>}>
        <Content />
      </Suspense>
    </main>
  );
}
