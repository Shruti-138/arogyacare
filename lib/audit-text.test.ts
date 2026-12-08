import { describe, expect, it } from "vitest";
import { MAX_DETAILS, cleanDetails } from "./audit-text";

describe("cleanDetails", () => {
  it("gives null for empty values", () => {
    expect(cleanDetails(undefined)).toBeNull();
    expect(cleanDetails(null)).toBeNull();
    expect(cleanDetails("")).toBeNull();
    expect(cleanDetails("   \n  ")).toBeNull();
  });

  it("keeps normal text", () => {
    expect(cleanDetails("Dr. Neha Sharma")).toBe("Dr. Neha Sharma");
  });

  it("collapses new lines and extra spaces into single spaces", () => {
    expect(cleanDetails("  Dr.\n\n Neha   Sharma \t")).toBe("Dr. Neha Sharma");
  });

  it("keeps Hindi and Punjabi text", () => {
    expect(cleanDetails("डॉ. आशा")).toBe("डॉ. आशा");
    expect(cleanDetails("ਡਾ. ਆਸ਼ਾ")).toBe("ਡਾ. ਆਸ਼ਾ");
  });

  it("cuts very long text to the maximum length", () => {
    const out = cleanDetails("a".repeat(500)) as string;
    expect(out.length).toBe(MAX_DETAILS);
    expect(out.endsWith("\u2026")).toBe(true);
  });
});
