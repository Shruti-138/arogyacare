import { prisma } from "./prisma";
import { cleanDetails } from "./audit-text";

export type AuditAction =
  | "DOCTOR_ADDED"
  | "DOCTOR_ACTIVATED"
  | "DOCTOR_DEACTIVATED";

export async function logAudit(input: {
  actorId: string;
  hospitalId: string;
  action: AuditAction;
  details?: string;
}): Promise<void> {
  try {
    await prisma.auditLog.create({
      data: {
        actorId: input.actorId,
        hospitalId: input.hospitalId,
        action: input.action,
        details: cleanDetails(input.details),
      },
    });
  } catch (error) {
    console.error("Audit log failed:", error);
  }
}
