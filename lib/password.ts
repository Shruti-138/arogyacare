export type PasswordError = "mismatch" | "short" | "long" | "weak" | "same";

export type PasswordResult = { ok: true } | { ok: false; error: PasswordError };

export function validateNewPassword(
  current: string,
  next: string,
  confirm: string
): PasswordResult {
  if (next !== confirm) return { ok: false, error: "mismatch" };
  if (next.length < 8) return { ok: false, error: "short" };
  if (new TextEncoder().encode(next).length > 72) {
    return { ok: false, error: "long" };
  }
  if (!/\p{L}/u.test(next) || !/\d/.test(next)) {
    return { ok: false, error: "weak" };
  }
  if (next === current) return { ok: false, error: "same" };
  return { ok: true };
}
