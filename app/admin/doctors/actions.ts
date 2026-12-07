"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "../../../lib/prisma";
import { getSession } from "../../../lib/session";

export async function setDoctorActive(formData: FormData): Promise<void> {
  const doctorId = String(formData.get("doctorId") ?? "");
  const active = formData.get("active") === "true";

  const session = await getSession();
  if (!session || session.role !== "ADMIN") return;

  const admin = await prisma.user.findUnique({
    where: { id: session.userId },
    select: { hospitalId: true },
  });
  if (!admin?.hospitalId) return;

  const doctor = await prisma.doctor.findFirst({
    where: { id: doctorId, hospitalId: admin.hospitalId },
    select: { id: true },
  });
  if (!doctor) return;

  await prisma.doctor.update({ where: { id: doctor.id }, data: { active } });

  revalidatePath("/admin/doctors");
  revalidatePath("/doctors", "layout");
  revalidatePath("/hospitals");
  revalidatePath("/favorites");
}
