import { notFound, redirect } from "next/navigation";
import { FlaskConical, HeartPulse } from "lucide-react";
import { prisma } from "../../../lib/prisma";
import { getSession } from "../../../lib/session";
import PrintButton from "../../receipt/[id]/PrintButton";

const SKIP = new Set(["id", "patientId", "doctorId", "appointmentId", "userId", "hospitalId", "updatedAt"]);

function label(k: string) {
  const s = k.replace(/([A-Z])/g, " $1").trim();
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export default async function LabReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await getSession();
  if (!session) redirect("/login");

  const report = await prisma.labReport.findUnique({ where: { id } });
  if (!report) notFound();
  const rec = report as unknown as Record<string, unknown>;

  const patientId = typeof rec.patientId === "string" ? rec.patientId : null;
  const doctorId = typeof rec.doctorId === "string" ? rec.doctorId : null;

  const patient = patientId
    ? await prisma.patient.findUnique({ where: { id: patientId }, include: { user: true } })
    : null;
  const doctor = doctorId
    ? await prisma.doctor.findUnique({ where: { id: doctorId }, include: { user: true, hospital: true } })
    : null;

  const allowed =
    session.role === "ADMIN" ||
    (patient && patient.user.id === session.userId) ||
    (doctor && doctor.user.id === session.userId);
  if (!allowed) notFound();

  const fields = Object.entries(rec)
    .filter(([k, v]) => !SKIP.has(k) && v !== null && v !== undefined && v !== "")
    .map(([k, v]): [string, string] => [
      label(k),
      v instanceof Date
        ? v.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" })
        : typeof v === "object"
          ? JSON.stringify(v, null, 2)
          : String(v),
    ]);

  const created = rec.createdAt instanceof Date ? rec.createdAt : new Date();
  const dateText = created.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });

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
                <p className="mt-1 text-xs font-semibold tracking-wide text-white/80">CARE THAT CONNECTS</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold tracking-widest text-white/80">LAB REPORT</p>
              <p className="text-xl font-extrabold">LR-{report.id.slice(-8).toUpperCase()}</p>
              <p className="text-xs text-white/80">{dateText}</p>
            </div>
          </div>
        </div>

        <div className="px-8 py-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl p-5 ring-1 ring-slate-200">
              <p className="text-xs font-bold uppercase tracking-wide text-[#0d8f82]">Patient</p>
              <p className="mt-2 text-lg font-extrabold text-[#0a1f44]">{patient?.user.name ?? "-"}</p>
              <p className="break-all text-sm text-slate-500">{patient?.user.email ?? ""}</p>
            </div>
            <div className="rounded-2xl p-5 ring-1 ring-slate-200">
              <p className="text-xs font-bold uppercase tracking-wide text-[#0d8f82]">Doctor / Hospital</p>
              <p className="mt-2 text-lg font-extrabold text-[#0a1f44]">{doctor?.user.name ?? "-"}</p>
              <p className="text-sm text-slate-500">
                {doctor ? `${doctor.specialty} - ${doctor.hospital.name}${doctor.hospital.city ? ", " + doctor.hospital.city : ""}` : ""}
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl bg-[#eaf7f5] p-5">
            <p className="flex items-center gap-2 text-sm font-bold text-[#0d8f82]">
              <FlaskConical className="h-4 w-4" /> Report details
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
              Computer-generated. Please discuss these results with your doctor.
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
