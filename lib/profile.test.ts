import { describe, expect, it } from "vitest";
import { validateProfile } from "./profile";

const NOW = new Date("2026-12-01T00:00:00.000Z");
const ok = { name: "Asha Verma", phone: "", gender: "", dob: "" };

describe("validateProfile", () => {
  it("accepts a name only and gives null for the optional fields", () => {
    const r = validateProfile(ok, NOW);
    expect(r).toEqual({
      ok: true,
      data: { name: "Asha Verma", phone: null, gender: null, dateOfBirth: null },
    });
  });

  it("collapses extra spaces in the name", () => {
    const r = validateProfile({ ...ok, name: "  Asha    Verma " }, NOW);
    expect(r.ok && r.data.name).toBe("Asha Verma");
  });

  it("rejects a name that is too short", () => {
    expect(validateProfile({ ...ok, name: "A" }, NOW)).toEqual({ ok: false, error: "name" });
  });

  it("cleans spaces and dashes out of a phone number", () => {
    const r = validateProfile({ ...ok, phone: "98765 43210" }, NOW);
    expect(r.ok && r.data.phone).toBe("9876543210");
    const r2 = validateProfile({ ...ok, phone: "+91 98765-43210" }, NOW);
    expect(r2.ok && r2.data.phone).toBe("+919876543210");
  });

  it("rejects a phone number that is too short or has letters", () => {
    expect(validateProfile({ ...ok, phone: "12345" }, NOW)).toEqual({ ok: false, error: "phone" });
    expect(validateProfile({ ...ok, phone: "98765abcde" }, NOW)).toEqual({ ok: false, error: "phone" });
  });

  it("accepts the known genders and rejects others", () => {
    expect(validateProfile({ ...ok, gender: "Female" }, NOW).ok).toBe(true);
    expect(validateProfile({ ...ok, gender: "Robot" }, NOW)).toEqual({ ok: false, error: "gender" });
  });

  it("accepts a real date of birth", () => {
    const r = validateProfile({ ...ok, dob: "1995-04-12" }, NOW);
    expect(r.ok && r.data.dateOfBirth?.toISOString().slice(0, 10)).toBe("1995-04-12");
  });

  it("rejects a date in the future and an impossible date", () => {
    expect(validateProfile({ ...ok, dob: "2027-01-01" }, NOW)).toEqual({ ok: false, error: "dob" });
    expect(validateProfile({ ...ok, dob: "2024-02-30" }, NOW)).toEqual({ ok: false, error: "dob" });
    expect(validateProfile({ ...ok, dob: "1850-01-01" }, NOW)).toEqual({ ok: false, error: "dob" });
  });
});
