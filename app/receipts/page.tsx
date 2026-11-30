import Link from "next/link";
import { redirect } from "next/navigation";
import { BellRing, CalendarPlus, FileText } from "lucide-react";
import { prisma } from "../../lib/prisma";
import { getSession } from "../../lib/session";

function calUrl(a: {
  startsAt: Date;
  doctor: { user: { name: string }; hospital: { name: string; city: string | null; address: string | null } };
}) {
  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const start = new Date(a.startsAt);
  const end = new Date(start.getTime() + 30 * 60 * 1000);
  const h = a.doctor.hospital;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `Appointment with ${a.doctor.user.name}`,
    dates: `${fmt(start)}/${fmt(end)}`,
    details: "Booked on ArogyaCare. Arrive 10 minutes early and carry your receipt.",
    location: [h.name, h.address, h.city].filter(Boolean).join(", "),
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export default async function ReceiptsPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  const where =
    session.role === "ADMIN"
      ? {}
      : session.role === "DOCTOR"
        ? { doctor: { user: { id: session.userId } } }
        : { patient: { user: { id: session.userId } } };

  const appts = await prisma.appointment.findMany({
    where,
    include: {
      prescription: true,
      patient: { include: { user: true } },
      doctor: { include: { user: true, hospital: true } },
    },
    orderBy: { startsAt: "desc" },
    take: 50,
  });

  const now = Date.now();
  const soon = appts
    .filter((a) => {
      const t = new Date(a.startsAt).getTime();
      return t >= now && t <= now + 48 * 60 * 60 * 1000;
    })
    .sort((x, y) => +new Date(x.startsAt) - +new Date(y.startsAt));

  const when = (d: Date) =>
    new Date(d).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    });

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-extrabold text-[#0a1f44]">My receipts</h1>
        <p className="mt-1 text-slate-500">
          Open any appointment receipt and save it as a PDF.
        </p>

        {soon.length > 0 && (
          <div className="mt-6 rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-200">
            <p className="flex items-center gap-2 font-bold text-amber-800">
              <BellRing className="h-5 w-5" />
              Upcoming in the next 48 hours
            </p>
            <ul className="mt-2 space-y-1 text-sm text-amber-900">
              {soon.map((a) => (
                <li key={a.id}>
                  {when(a.startsAt)} - {a.doctor.user.name},{" "}
                  {a.doctor.hospital.name}
                </li>
              ))}
            </ul>
          </div>
        )}

        {appts.length === 0 ? (
          <p className="mt-6 rounded-2xl bg-white p-6 text-slate-500 shadow-sm ring-1 ring-slate-100">
            No appointments yet.
          </p>
        ) : (
          <ul className="mt-6 space-y-3">
            {appts.map((a) => {
              const upcoming = new Date(a.startsAt).getTime() >= now;
              return (
                <li
                  key={a.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100"
                >
                  <div>
                    <p className="font-bold text-[#0a1f44]">
                      {a.doctor.user.name} - {a.doctor.hospital.name}
                    </p>
                    <p className="text-sm text-slate-500">
                      {session.role !== "PATIENT"
                        ? `Patient: ${a.patient.user.name} | `
                        : ""}
                      {when(a.startsAt)}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {a.prescription && (<Link href={`/prescription/${a.id}`} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-[#0a6a9a] ring-1 ring-slate-200 hover:bg-slate-50">Prescription</Link>)}
                    {upcoming && (
                      <a
                        href={calUrl(a)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-[#0a6a9a] ring-1 ring-slate-200 hover:bg-slate-50"
                      >
                        <CalendarPlus className="h-4 w-4" />
                        Add to calendar
                      </a>
                    )}
                    <Link
                      href={`/receipt/${a.id}`}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0fa596] to-[#0a6a9a] px-5 py-2.5 text-sm font-semibold text-white shadow-md"
                    >
                      <FileText className="h-4 w-4" />
                      Download receipt
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </main>
  );
}
