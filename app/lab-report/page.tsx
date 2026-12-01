import Link from "next/link";
import { redirect } from "next/navigation";
import { FileText, FlaskConical } from "lucide-react";
import { prisma } from "../../lib/prisma";
import { getSession } from "../../lib/session";

export default async function LabReportListPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  const all = await prisma.labReport.findMany({ take: 300 });
  const patient = await prisma.patient.findFirst({ where: { user: { id: session.userId } }, select: { id: true } });
  const doctor = await prisma.doctor.findFirst({ where: { user: { id: session.userId } }, select: { id: true } });

  const mine = all.filter((r) => {
    if (session.role === "ADMIN") return true;
    const rec = r as unknown as Record<string, unknown>;
    return (patient && rec.patientId === patient.id) || (doctor && rec.doctorId === doctor.id);
  });

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="flex items-center gap-3 text-3xl font-extrabold text-[#0a1f44]">
          <FlaskConical className="h-8 w-8 text-[#0d8f82]" />
          Lab report PDFs
        </h1>
        {mine.length === 0 ? (
          <p className="mt-6 rounded-2xl bg-white p-6 text-slate-500 shadow-sm ring-1 ring-slate-100">
            No lab reports yet.
          </p>
        ) : (
          <ul className="mt-6 space-y-3">
            {mine.map((r) => {
              const rec = r as unknown as Record<string, unknown>;
              const d = rec.createdAt instanceof Date ? rec.createdAt : null;
              return (
                <li key={r.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
                  <div>
                    <p className="font-bold text-[#0a1f44]">LR-{r.id.slice(-8).toUpperCase()}</p>
                    <p className="text-sm text-slate-500">
                      {d ? d.toLocaleDateString("en-IN", { dateStyle: "medium", timeZone: "Asia/Kolkata" }) : ""}
                    </p>
                  </div>
                  <Link
                    href={`/lab-report/${r.id}`}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0fa596] to-[#0a6a9a] px-5 py-2.5 text-sm font-semibold text-white shadow-md"
                  >
                    <FileText className="h-4 w-4" />
                    Open PDF
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </main>
  );
}