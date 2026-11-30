import { notFound, redirect } from "next/navigation";
import { HeartPulse, Pill } from "lucide-react";
import { prisma } from "../../../lib/prisma";
import { getSession } from "../../../lib/session";
import PrintButton from "../../receipt/[id]/PrintButton";

const SKIP = new Set(["id", "appointmentId", "doctorId", "patientId", "updatedAt"]);

function label(k: string) {
  const s = k.replace(/([A-Z])/g, " $1").trim();
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export default async function PrescriptionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await getSession();
  if (!session) redirect("/login");

  const appt = await prisma.appointment.findUnique({
    where: { id },
    include: {
      prescription: true,
      patient: { include: { user: true } },
      doctor: { include: { user: true, hospital: true } },
    },
  });
  if (!appt || !appt.prescription) notFound();

  const allowed =
    session.role === "ADMIN" ||
    appt.patient.user.id === session.userId ||
    appt.doctor.user.id === session.userId;
  if (!allowed) notFound();

  const fields = Object.entries(appt.prescription as Record<string, unknown>)
    .filter(([k, v]) => !SKIP.has(k) && v !== null && v !== undefined && v !== "")
    .map(([k, v]): [string, string] => [
      label(k),
      v instanceof Date
        ? v.toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "Asia/Kolkata",
          })
        : typeof v === "object"
          ? JSON.stringify(v, null, 2)
          : String(v),
    ]);

  const when = new Date(appt.startsAt).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
  const h = appt.doctor.hospital;

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 print:bg-white print:p-0">
      <style>{`@media print{*{-webkit-print-color-adjust:exact;print-color-adjust:exact}header,nav,footer{display:none!important}}`}</style>
      <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-slate-200 print:rounded-none print:shadow-none print:ring-0">
        <div className="bg-gradient-to-r from-[#0fa596] to-[#0a6a9a] px-8 py-7 text-white">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20">
                <HeartPulse className="h-7 w-7" />
              </span>
              <div>
                <p className="text-2xl font-extrabold leading-none">ArogyaCare</p>
                <p className="mt-1 text-xs font-semibold tracking-wide text-white/80">
                  CARE THAT CONNECTS
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold tracking-widest text-white/80">
                PRESCRIPTION
              </p>
              <p className="text-xl font-extrabold">
                AC-{appt.id.slice(-8).toUpperCase()}
              </p>
              <p className="text-xs text-white/80">{when}</p>
            </div>
          </div>
        </div>

        <div className="px-8 py-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl p-5 ring-1 ring-slate-200">
              <p className="text-xs font-bold uppercase tracking-wide text-[#0d8f82]">Patient</p>
              <p className="mt-2 text-lg font-extrabold text-[#0a1f44]">{appt.patient.user.name}</p>
              <p className="break-all text-sm text-slate-500">{appt.patient.user.email}</p>
            </div>
            <div className="rounded-2xl p-5 ring-1 ring-slate-200">
              <p className="text-xs font-bold uppercase tracking-wide text-[#0d8f82]">Doctor</p>
              <p className="mt-2 text-lg font-extrabold text-[#0a1f44]">{appt.doctor.user.name}</p>
              <p className="text-sm text-slate-500">
                {appt.doctor.specialty} - {h.name}
                {h.city ? `, ${h.city}` : ""}
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl bg-[#eaf7f5] p-5">
            <p className="flex items-center gap-2 text-sm font-bold text-[#0d8f82]">
              <Pill className="h-4 w-4" /> Prescription details
            </p>
            <dl className="mt-3 divide-y divide-white">
              {fields.map(([k, v]) => (
                <div key={k} className="py-3">
                  <dt className="text-xs font-semibold uppercase text-slate-500">{k}</dt>
                  <dd className="mt-1 whitespace-pre-wrap font-semibold text-[#0a1f44]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
            <p className="text-xs text-slate-400">
              Computer-generated. Follow your doctor&apos;s advice and do not change doses on your own.
            </p>
            <PrintButton />
          </div>
        </div>
        <div className="bg-[#0a1f44] px-8 py-3 text-center text-xs font-semibold tracking-wide text-white/80">
          ArogyaCare - Care That Connects
        </div>
      </div>
    </main>
  );
}
