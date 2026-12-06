import { describe, expect, it } from "vitest";
import { buildCsv, escapeCell } from "./csv";

describe("escapeCell", () => {
  it("leaves plain text alone", () => {
    expect(escapeCell("Asha Verma")).toBe("Asha Verma");
  });

  it("turns empty values into empty cells", () => {
    expect(escapeCell(null)).toBe("");
    expect(escapeCell(undefined)).toBe("");
  });

  it("quotes commas, quotes and new lines", () => {
    expect(escapeCell("a,b")).toBe('"a,b"');
    expect(escapeCell('say "hi"')).toBe('"say ""hi"""');
    expect(escapeCell("line1\nline2")).toBe('"line1\nline2"');
  });

  it("blocks spreadsheet formulas", () => {
    expect(escapeCell("=1+1")).toBe("'=1+1");
    expect(escapeCell("@SUM(A1)")).toBe("'@SUM(A1)");
    expect(escapeCell("-2+3")).toBe("'-2+3");
    expect(escapeCell("=SUM(A1,A2)")).toBe(`"'=SUM(A1,A2)"`);
  });

  it("keeps a normal international phone number readable", () => {
    expect(escapeCell("+919876543210")).toBe("+919876543210");
    expect(escapeCell("+cmd|' /C calc'!A0")).toBe(`'+cmd|' /C calc'!A0`);
  });

  it("keeps Hindi and Punjabi text", () => {
    expect(escapeCell("आशा")).toBe("आशा");
    expect(escapeCell("ਆਸ਼ਾ")).toBe("ਆਸ਼ਾ");
  });
});

describe("buildCsv", () => {
  it("joins rows with Windows line breaks and ends with one", () => {
    const csv = buildCsv(["A", "B"], [["1", "x,y"], [2, null]]);
    expect(csv).toBe('A,B\r\n1,"x,y"\r\n2,\r\n');
  });
});
