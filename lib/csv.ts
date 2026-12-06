const SAFE_PHONE = /^\+\d[\d\s-]{6,}$/;

export type Cell = string | number | null | undefined;

export function escapeCell(value: Cell): string {
  let s = value === null || value === undefined ? "" : String(value);
  if (/^[=+\-@\t\r]/.test(s) && !SAFE_PHONE.test(s)) s = "'" + s;
  if (/[",\r\n]/.test(s)) s = '"' + s.replace(/"/g, '""') + '"';
  return s;
}

export function buildCsv(headers: string[], rows: Cell[][]): string {
  return (
    [headers, ...rows].map((r) => r.map(escapeCell).join(",")).join("\r\n") +
    "\r\n"
  );
}
