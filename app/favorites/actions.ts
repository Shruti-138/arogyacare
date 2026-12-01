"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "../../lib/prisma";
import { getSession } from "../../lib/session";

export async function toggleFavorite(formData: FormData) {
  const session = await getSession();
  if (!session) redirect("/login");

  const doctorId = String(formData.get("doctorId") ?? "");
  if (!doctorId) return;

  const doctor = await prisma.doctor.findUnique({
    where: { id: doctorId },
    select: { id: true },
  });
  if (!doctor) return;

  const existing = await prisma.favorite.findUnique({
    where: { userId_doctorId: { userId: session.userId, doctorId } },
    select: { id: true },
  });

  if (existing) {
    await prisma.favorite.delete({ where: { id: existing.id } });
  } else {
    await prisma.favorite.create({ data: { userId: session.userId, doctorId } });
  }

  revalidatePath("/doctors");
  revalidatePath("/favorites");
}
