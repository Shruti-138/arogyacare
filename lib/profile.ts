export const GENDERS = ["Female", "Male", "Other"] as const;

export type ProfileInput = {
  name: string;
  phone: string;
  gender: string;
  dob: string;
};

export type ProfileError = "name" | "phone" | "gender" | "dob";

export type ProfileClean = {
  name: string;
  phone: string | null;
  gender: string | null;
  dateOfBirth: Date | null;
};

export type ProfileResult =
  | { ok: true; data: ProfileClean }
  | { ok: false; error: ProfileError };

export function validateProfile(
  input: ProfileInput,
  now: Date = new Date()
): ProfileResult {
  const name = input.name.trim().replace(/\s+/g, " ");
  if (name.length < 2 || name.length > 80) return { ok: false, error: "name" };

  let phone: string | null = null;
  const rawPhone = input.phone.trim();
  if (rawPhone) {
    const cleaned = rawPhone.replace(/[\s-]/g, "");
    if (!/^\+?\d{10,13}$/.test(cleaned)) return { ok: false, error: "phone" };
    phone = cleaned;
  }

  let gender: string | null = null;
  if (input.gender) {
    if (!(GENDERS as readonly string[]).includes(input.gender)) {
      return { ok: false, error: "gender" };
    }
    gender = input.gender;
  }

  let dateOfBirth: Date | null = null;
  if (input.dob) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(input.dob)) return { ok: false, error: "dob" };
    const d = new Date(`${input.dob}T00:00:00.000Z`);
    if (
      Number.isNaN(d.getTime()) ||
      d.toISOString().slice(0, 10) !== input.dob ||
      d.getTime() > now.getTime() ||
      d.getUTCFullYear() < 1900
    ) {
      return { ok: false, error: "dob" };
    }
    dateOfBirth = d;
  }

  return { ok: true, data: { name, phone, gender, dateOfBirth } };
}
