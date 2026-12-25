import { describe, expect, it } from "vitest";
import { formatDate } from "./asi-time";

describe("asitime dates", () => {
  it("formats dates as day, month name, year", () => {
    expect(formatDate("2026-12-15")).toBe("15 December 2026");
    expect(formatDate("2027-01-05")).toBe("5 January 2027");
  });

  it("rejects malformed dates", () => {
    expect(() => formatDate("15/12/2026")).toThrow();
    expect(() => formatDate("2026-13-01")).toThrow();
  });
});
