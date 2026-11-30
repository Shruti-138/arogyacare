import Link from "next/link";
import { redirect } from "next/navigation";
import { CheckCircle2, MessageCircleQuestion } from "lucide-react";
import { prisma } from "../../lib/prisma";
import { getSession } from "../../lib/session";

export default async function MyEnquiriesPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  const items = await prisma.enquiry.findMany({
    where: { userId: session.userId },
    include: { doctor: { include: { user: true } }, hospital: true },
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  const fmt = (d: Date) =>
    new Date(d).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    });

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="flex items-center gap-3 text-3xl font-extrabold text-[#0a1f44]">
          <MessageCircleQuestion className="h-8 w-8 text-[#0d8f82]" />
          My enquiries
        </h1>
        <Link
          href="/enquiry"
          className="mt-3 inline-block rounded-full bg-gradient-to-r from-[#0fa596] to-[#0a6a9a] px-5 py-2.5 text-sm font-semibold text-white shadow-md"
        >
          Ask a new question
        </Link>

        {items.length === 0 ? (
          <p className="mt-6 rounded-2xl bg-white p-6 text-slate-500 shadow-sm ring-1 ring-slate-100">
            You have not sent any enquiries while signed in.
          </p>
        ) : (
          <ul className="mt-6 space-y-4">
            {items.map((e) => (
              <li key={e.id} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#0d8f82]">
                    {e.doctor
                      ? `${e.doctor.user.name}${e.hospital ? ", " + e.hospital.name : ""}`
                      : "General question"}
                  </p>
                  <span
                    className={
                      e.status === "NEW"
                        ? "rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700 ring-1 ring-amber-200"
                        : "rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200"
                    }
                  >
                    {e.status === "NEW" ? "Waiting for reply" : "Answered"}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-400">{fmt(e.createdAt)}</p>
                <p className="mt-3 whitespace-pre-wrap text-[#0a1f44]">{e.message}</p>
                {e.reply && (
                  <div className="mt-4 rounded-xl bg-[#eaf7f5] p-4">
                    <p className="flex items-center gap-2 text-xs font-bold text-[#0d8f82]">
                      <CheckCircle2 className="h-4 w-4" />
                      Reply{e.repliedAt ? ` - ${fmt(e.repliedAt)}` : ""}
                    </p>
                    <p className="mt-1 whitespace-pre-wrap text-sm text-[#0a1f44]">{e.reply}</p>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
