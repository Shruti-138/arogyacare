import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { prisma } from "../../../lib/prisma";
import { getSession } from "../../../lib/session";
import { getLocale } from "../../../lib/i18n";
import { docadm } from "../../../lib/messages/docadm";
import { specialtyNames } from "../../../lib/messages/home";
import PageHeader from "../../components/PageHeader";
import { setDoctorActive } from "./actions";

async function Content() {
  const locale = await getLocale();
  const tr = (k: keyof typeof docadm) => docadm[k][locale];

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
        <PageHeader title={tr("da_title")} />
        <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
          {note(tr("da_only"))}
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
        <PageHeader title={tr("da_title")} />
        <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
          {note(tr("da_no_hospital"))}
        </section>
      </>
    );
  }

  const now = new Date();
  const doctors = await prisma.doctor.findMany({
    where: { hospitalId: admin.hospitalId },
    select: {
      id: true,
      active: true,
      specialty: true,
      user: { select: { name: true } },
      _count: {
        select: {
          appointments: {
            where: {
              startsAt: { gt: now },
              status: { in: ["PENDING", "CONFIRMED"] },
            },
          },
        },
      },
    },
    orderBy: { user: { name: "asc" } },
  });

  return (
    <>
      <PageHeader title={tr("da_title")} sub={tr("da_sub")} />
      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <Link
          href="/admin"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0d8f82] hover:text-[#0a3a7a]"
        >
          <ArrowLeft className="h-4 w-4" />
          {tr("da_back")}
        </Link>

        {doctors.length === 0 ? (
          note(tr("da_none"))
        ) : (
          <ul className="space-y-4">
            {doctors.map((d) => (
              <li
                key={d.id}
                className={`flex flex-wrap items-center justify-between gap-4 rounded-3xl p-6 shadow-lg shadow-slate-200/60 ring-1 ${
                  d.active
                    ? "bg-white ring-slate-100"
                    : "bg-slate-100 ring-slate-200"
                }`}
              >
                <div>
                  <p className="text-xl font-extrabold text-[#0a1f44]">
                    {d.user.name}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#d5f1ec] px-3 py-1 text-xs font-bold text-[#0d8f82]">
                      {specialtyNames[d.specialty]?.[locale] ?? d.specialty}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        d.active
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-slate-300 text-slate-700"
                      }`}
                    >
                      {d.active ? tr("da_active") : tr("da_inactive")}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-500">
                    {tr("da_upcoming").replace(
                      "{n}",
                      String(d._count.appointments)
                    )}
                  </p>
                </div>

                <form action={setDoctorActive}>
                  <input type="hidden" name="doctorId" value={d.id} />
                  <input
                    type="hidden"
                    name="active"
                    value={d.active ? "false" : "true"}
                  />
                  <button
                    type="submit"
                    className={
                      d.active
                        ? "rounded-full border border-red-300 px-5 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-50"
                        : "rounded-full bg-gradient-to-r from-[#0fa596] to-[#0a6a9a] px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:opacity-95"
                    }
                  >
                    {d.active ? tr("da_deactivate") : tr("da_activate")}
                  </button>
                </form>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

export default function ManageDoctorsPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Suspense fallback={<p className="px-6 py-10 text-slate-500">Loading...</p>}>
        <Content />
      </Suspense>
    </main>
  );
}
