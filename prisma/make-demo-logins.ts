import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const url = process.env.DATABASE_URL ?? "";
if (!/@(localhost|127\.0\.0\.1)[:/]/.test(url)) {
  console.error("Refusing to run: DATABASE_URL is not a local database.");
  process.exit(1);
}

const adapter = new PrismaPg({ connectionString: url });
const prisma = new PrismaClient({ adapter });

const DOCTOR = {
  name: "Dr. Demo Doctor",
  email: "demo.doctor@arogyacare.test",
  password: "Doctor@Demo2026",
};
const PATIENT = {
  name: "Demo Patient",
  email: "demo.patient@arogyacare.test",
  password: "Patient@Demo2026",
};

async function main() {
  const hospital = await prisma.hospital.findFirst({
    orderBy: { createdAt: "asc" },
  });
  if (!hospital) throw new Error("No hospital found. Run the main seed first.");

  const doctorHash = await bcrypt.hash(DOCTOR.password, 10);
  const patientHash = await bcrypt.hash(PATIENT.password, 10);

  const doctorUser = await prisma.user.upsert({
    where: { email: DOCTOR.email },
    update: { passwordHash: doctorHash },
    create: {
      name: DOCTOR.name,
      email: DOCTOR.email,
      passwordHash: doctorHash,
      role: "DOCTOR",
      hospitalId: hospital.id,
      doctor: {
        create: {
          specialty: "General Medicine",
          experienceYears: 5,
          hospitalId: hospital.id,
        },
      },
    },
  });

  const doctor = await prisma.doctor.findUnique({
    where: { userId: doctorUser.id },
  });
  if (doctor) {
    const existing = await prisma.availability.count({
      where: { doctorId: doctor.id },
    });
    if (existing === 0) {
      await prisma.availability.createMany({
        data: [1, 2, 3, 4, 5].map((day) => ({
          doctorId: doctor.id,
          dayOfWeek: day,
          startTime: "10:00",
          endTime: "17:00",
          slotMinutes: 30,
        })),
      });
    }
  }

  await prisma.user.upsert({
    where: { email: PATIENT.email },
    update: { passwordHash: patientHash },
    create: {
      name: PATIENT.name,
      email: PATIENT.email,
      passwordHash: patientHash,
      role: "PATIENT",
      patient: { create: { phone: "9999999999" } },
    },
  });

  console.log("Demo logins ready.");
}

main()
  .catch((e) => {
    console.error(e.message);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
