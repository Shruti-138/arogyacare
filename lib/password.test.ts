import { describe, expect, it } from "vitest";
import { validateNewPassword } from "./password";

describe("validateNewPassword", () => {
  it("accepts a good new password", () => {
    expect(validateNewPassword("Old@12345", "NewPass2027", "NewPass2027")).toEqual({ ok: true });
  });

  it("rejects when the two new passwords differ", () => {
    expect(validateNewPassword("Old@12345", "NewPass2027", "NewPass2028")).toEqual({ ok: false, error: "mismatch" });
  });

  it("rejects a password shorter than 8 characters", () => {
    expect(validateNewPassword("Old@12345", "Ab1", "Ab1")).toEqual({ ok: false, error: "short" });
  });

  it("rejects a password longer than 72 bytes", () => {
    const long = "a1" + "b".repeat(80);
    expect(validateNewPassword("Old@12345", long, long)).toEqual({ ok: false, error: "long" });
  });

  it("needs both a letter and a number", () => {
    expect(validateNewPassword("Old@12345", "onlyletters", "onlyletters")).toEqual({ ok: false, error: "weak" });
    expect(validateNewPassword("Old@12345", "123456789", "123456789")).toEqual({ ok: false, error: "weak" });
  });

  it("counts Hindi and Punjabi letters as letters", () => {
    expect(validateNewPassword("Old@12345", "पासवर्ड123", "पासवर्ड123")).toEqual({ ok: true });
    expect(validateNewPassword("Old@12345", "ਪਾਸਵਰਡ123", "ਪਾਸਵਰਡ123")).toEqual({ ok: true });
  });

  it("rejects the same password as the current one", () => {
    expect(validateNewPassword("Same@12345", "Same@12345", "Same@12345")).toEqual({ ok: false, error: "same" });
  });
});
