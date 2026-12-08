export const MAX_DETAILS = 200;

export function cleanDetails(input?: string | null): string | null {
  if (!input) return null;
  const s = input.replace(/\s+/g, " ").trim();
  if (!s) return null;
  return s.length > MAX_DETAILS ? s.slice(0, MAX_DETAILS - 1) + "\u2026" : s;
}
