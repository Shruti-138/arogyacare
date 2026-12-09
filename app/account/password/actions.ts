"use server";

import bcrypt from "bcryptjs";
import { prisma } from "../../../lib/prisma";
import { getSession } from "../../../lib/session";
import { validateNewPassword } from "../../../lib/password";
import {
  clearFailures,
  isBlocked,
  recordFailure,
} from "../../../lib/rate-limit";

export type PasswordState = {
  error?:
    | "forbidden"
    | "limited"
    | "current"
    | "mismatch"
    | "short"
    | "long"
    | "weak"
    | "same"
    | "failed";
  ok?: boolean;
} | null;

export async function changePassword(
  _prev: PasswordState,
  formData: FormData
): Promise<PasswordState> {
  const session = await getSession();
  if (!session) return { error: "forbidden" };

  const current = String(formData.get("current") ?? "");
  const next = String(formData.get("next") ?? "");
  const confirm = String(formData.get("confirm") ?? "");

  const key = `pw:${session.userId}`;
  if (isBlocked(key)) return { error: "limited" };

  const check = validateNewPassword(current, next, confirm);
  if (!check.ok) return { error: check.error };

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: { passwordHash: true },
  });
  if (!user) return { error: "forbidden" };

  const correct = await bcrypt.compare(current, user.passwordHash);
  if (!correct) {
    recordFailure(key);
    return { error: "current" };
  }

  try {
    const passwordHash = await bcrypt.hash(next, 10);
    await prisma.user.update({
      where: { id: session.userId },
      data: { passwordHash },
    });
  } catch {
    return { error: "failed" };
  }

  clearFailures(key);
  return { ok: true };
}
