"use server";

import bcrypt from "bcryptjs";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "../../lib/prisma";
import { createSession } from "../../lib/session";
import {
  clearFailures,
  isBlocked,
  recordFailure,
} from "../../lib/rate-limit";

export type LoginState = {
  error?: "missing" | "invalid" | "limited";
} | null;

export async function loginUser(
  _prev: LoginState,
  formData: FormData
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "missing" };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  const key = `login:${ip}:${email}`;

  if (isBlocked(key)) {
    return { error: "limited" };
  }

  const user = await prisma.user.findUnique({ where: { email } });
  const passwordOk = user
    ? await bcrypt.compare(password, user.passwordHash)
    : false;

  if (!user || !passwordOk) {
    recordFailure(key);
    return { error: "invalid" };
  }

  clearFailures(key);
  await createSession({ userId: user.id, role: user.role });
  redirect("/doctors");
}
