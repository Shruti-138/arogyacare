"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "../../lib/prisma";
import { getSession } from "../../lib/session";
import { validateProfile } from "../../lib/profile";

export type ProfileState = {
  error?: "forbidden" | "name" | "phone" | "gender" | "dob" | "failed";
  ok?: boolean;
} | null;

export async function updateProfile(
  _prev: ProfileState,
  formData: FormData
): Promise<ProfileState> {
  const session = await getSession();
  if (!session || session.role !== "PATIENT") return { error: "forbidden" };

  const result = validateProfile({
    name: String(formData.get("name") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    gender: String(formData.get("gender") ?? ""),
    dob: String(formData.get("dob") ?? ""),
  });
  if (!result.ok) return { error: result.error };

  const { name, phone, gender, dateOfBirth } = result.data;

  try {
    await prisma.$transaction([
      prisma.user.update({
        where: { id: session.userId },
        data: { name },
      }),
      prisma.patient.upsert({
        where: { userId: session.userId },
        update: { phone, gender, dateOfBirth },
        create: { userId: session.userId, phone, gender, dateOfBirth },
      }),
    ]);
  } catch {
    return { error: "failed" };
  }

  revalidatePath("/", "layout");
  return { ok: true };
}
