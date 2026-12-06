import { prisma } from "../../../lib/prisma";
import { getSession } from "../../../lib/session";
import { TZ, formatTime, timeOf, toDate } from "../../../lib/slots";
import { buildCsv } from "../../../lib/csv";

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const DAY = 24 * 60 * 60 * 1000;

function dateOf(d: Date) {
  return d.toLocaleDateString("en-CA", { timeZone: TZ });
}

function bad(message: string) {
  return new Response(message, { status: 400 });
}

export async function GET(request: Request) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return new Response("Forbidden", { status: 403 });
  }

  const admin = await prisma.user.findUnique({
    where: { id: session.userId },
    select: { hospitalId: true },
  });
  if (!admin?.hospitalId) return bad("Your account is not linked to a hospital.");

  const url = new URL(request.url);
  const from = url.searchParams.get("from") ?? "";
  const to = url.searchParams.get("to") ?? "";
  if ((from && !DATE.test(from)) || (to && !DATE.test(to))) {
    return bad("Invalid date.");
  }

  const range: { gte?: Date; lt?: Date } = {};
  if (from) range.gte = toDate(from, "00:00");
  if (to) range.lt = new Date(toDate(to, "00:00").getTime() + DAY);
  if (
    (range.gte && Number.isNaN(range.gte.getTime())) ||
    (range.lt && Number.isNaN(range.lt.getTime())) ||
    (range.gte && range.lt && range.gte >= range.lt)
  ) {
    return bad("Invalid date range.");
  }

  const appointments = await prisma.appointment.findMany({
    where: {
      doctor: { hospitalId: admin.hospitalId },
      ...(range.gte || range.lt ? { startsAt: range } : {}),
    },
    select: {
      id: true,
      startsAt: true,
      status: true,
      mode: true,
      createdAt: true,
      patient: {
        select: { phone: true, user: { select: { name: true, email: true } } },
      },
      doctor: {
        select: {
          specialty: true,
          user: { select: { name: true } },
          hospital: { select: { name: true } },
        },
      },
    },
    orderBy: { startsAt: "desc" },
    take: 5000,
  });

  const csv = buildCsv(
    [
      "Appointment ID",
      "Date",
      "Time (IST)",
      "Patient",
      "Patient email",
      "Patient phone",
      "Doctor",
      "Specialty",
      "Hospital",
      "Type",
      "Status",
      "Booked on",
    ],
    appointments.map((a) => [
      a.id,
      dateOf(a.startsAt),
      formatTime(timeOf(a.startsAt)),
      a.patient.user.name,
      a.patient.user.email,
      a.patient.phone,
      a.doctor.user.name,
      a.doctor.specialty,
      a.doctor.hospital.name,
      a.mode === "ONLINE" ? "Video" : "In-person",
      a.status,
      dateOf(a.createdAt),
    ])
  );

  const today = dateOf(new Date());
  return new Response("\uFEFF" + csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="arogyacare-appointments-${today}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
