"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "../../lib/prisma";
import { getSession } from "../../lib/session";

export async function replyEnquiry(formData: FormData) {
  const session = await getSession();
  if (!session || session.role === "PATIENT") return;

  const id = String(formData.get("id") ?? "");
  const reply = String(formData.get("reply") ?? "").trim().slice(0, 2000);
  if (!id || reply.length < 2) return;

  const enq = await prisma.enquiry.findUnique({
    where: { id },
    select: { doctorId: true },
  });
  if (!enq) return;

  if (session.role === "DOCTOR") {
    const doc = await prisma.doctor.findUnique({
      where: { userId: session.userId },
      select: { id: true },
    });
    if (!doc || doc.id !== enq.doctorId) return;
  }

  await prisma.enquiry.update({
    where: { id },
    data: { reply, status: "ANSWERED", repliedAt: new Date() },
  });
  revalidatePath("/enquiries");
}
