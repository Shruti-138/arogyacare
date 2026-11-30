import { redirect } from "next/navigation";
import { CheckCircle2, Inbox, Mail, Phone } from "lucide-react";
import { prisma } from "../../lib/prisma";
import { getSession } from "../../lib/session";
import { replyEnquiry } from "./actions";

export default async function EnquiriesPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  if (session.role === "PATIENT") redirect("/");

  let where = {};
  if (session.role === "DOCTOR") {
    const doc = await prisma.doctor.findUnique({
      where: { userId: session.userId },
      select: { id: true },
    });
    where = { doctorId: doc?.id ?? "none" };
  }

  const items = await prisma.enquiry.findMany({
    where,
    include: {
      doctor: { include: { user: true } },
      hospital: true,
    },
    orderBy: [{ status: "asc" }, { createdAt: "desc" }],
    take: 100,
  });

  const fmt = (d: Date) =>
    new Date(d).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    });
  const newCount = items.filter((i) => i.status === "NEW").length;

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="flex items-center gap-3 text-3xl font-extrabold text-[#0a1f44]">
          <Inbox className="h-8 w-8 text-[#0d8f82]" />
          Enquiries
        </h1>
        <p className="mt-1 text-slate-500">
          {newCount} new, {items.length} total
        </p>

        {items.length === 0 ? (
          <p className="mt-6 rounded-2xl bg-white p-6 text-slate-500 shadow-sm ring-1 ring-slate-100">
            No enquiries yet.
          </p>
        ) : (
          <ul className="mt-6 space-y-4">
            {items.map((e) => (
              <li
                key={e.id}
                className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-bold text-[#0a1f44]">{e.name}</p>
                  <span
                    className={
                      e.status === "NEW"
                        ? "rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700 ring-1 ring-amber-200"
                        : "rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200"
                    }
                  >
                    {e.status === "NEW" ? "New" : "Answered"}
                  </span>
                </div>
                <p className="mt-1 flex flex-wrap items-center gap-x-4 text-sm text-slate-500">
                  <span className="flex items-center gap-1">
                    <Mail className="h-4 w-4" />
                    {e.email}
                  </span>
                  {e.phone && (
                    <span className="flex items-center gap-1">
                      <Phone className="h-4 w-4" />
                      {e.phone}
                    </span>
                  )}
                  <span>{fmt(e.createdAt)}</span>
                </p>
                <p className="mt-1 text-xs font-semibold text-[#0d8f82]">
                  {e.doctor
                    ? `For ${e.doctor.user.name}${e.hospital ? ", " + e.hospital.name : ""}`
                    : "General question"}
                </p>
                <p className="mt-3 whitespace-pre-wrap text-[#0a1f44]">
                  {e.message}
                </p>

                {e.reply ? (
                  <div className="mt-4 rounded-xl bg-[#eaf7f5] p-4">
                    <p className="flex items-center gap-2 text-xs font-bold text-[#0d8f82]">
                      <CheckCircle2 className="h-4 w-4" />
                      Reply{e.repliedAt ? ` - ${fmt(e.repliedAt)}` : ""}
                    </p>
                    <p className="mt-1 whitespace-pre-wrap text-sm text-[#0a1f44]">
                      {e.reply}
                    </p>
                  </div>
                ) : (
                  <form action={replyEnquiry} className="mt-4 space-y-2">
                    <input type="hidden" name="id" value={e.id} />
                    <textarea
                      name="reply"
                      required
                      minLength={2}
                      maxLength={2000}
                      rows={3}
                      placeholder="Write your reply..."
                      className="w-full rounded-xl bg-[#eaf7f5] px-4 py-3 text-sm outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-full bg-gradient-to-r from-[#0fa596] to-[#0a6a9a] px-5 py-2.5 text-sm font-semibold text-white shadow-md"
                    >
                      Send reply
                    </button>
                  </form>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
