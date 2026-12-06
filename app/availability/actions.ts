"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "../../lib/prisma";
import { getSession } from "../../lib/session";
import { validateAvailability, type DayInput } from "../../lib/availability";

export type AvailabilityState = {
  error?: "forbidden" | "slot" | "days" | "time" | "order" | "short" | "failed";
  ok?: boolean;
} | null;

const DAYS = [1, 2, 3, 4, 5, 6, 0];

export async function saveAvailability(
  _prev: AvailabilityState,
  formData: FormData
): Promise<AvailabilityState> {
  const session = await getSession();
  if (!session || session.role !== "DOCTOR") return { error: "forbidden" };

  const doctor = await prisma.doctor.findUnique({
    where: { userId: session.userId },
    select: { id: true },
  });
  if (!doctor) return { error: "forbidden" };

  const days: DayInput[] = DAYS.map((day) => ({
    day,
    enabled: formData.get(`on_${day}`) === "on",
    start: String(formData.get(`start_${day}`) ?? ""),
    end: String(formData.get(`end_${day}`) ?? ""),
  }));
  const slot = Number(formData.get("slot") ?? 0);

  const result = validateAvailability(days, slot);
  if (!result.ok) return { error: result.error };

  try {
    await prisma.$transaction([
      prisma.availability.deleteMany({ where: { doctorId: doctor.id } }),
      prisma.availability.createMany({
        data: result.rows.map((r) => ({ ...r, doctorId: doctor.id })),
      }),
    ]);
  } catch {
    return { error: "failed" };
  }

  revalidatePath("/availability");
  revalidatePath("/doctors", "layout");
  return { ok: true };
}
