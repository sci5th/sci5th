import { describe, expect, it } from "vitest";
import {
  DIAL_MINUTES,
  ASI_TIME,
  formatClockDate,
  formatRemaining,
  hourHandAngle,
  minuteHandAngle,
  parseClockTime,
} from "./asi-time";

describe("asitime config", () => {
  it("formats dates as day, month name, year", () => {
    expect(formatClockDate("2026-12-15")).toBe("15 December 2026");
    expect(formatClockDate("2027-01-05")).toBe("5 January 2027");
  });

  it("rejects malformed dates", () => {
    expect(() => formatClockDate("15/12/2026")).toThrow();
    expect(() => formatClockDate("2026-13-01")).toThrow();
  });

  it("parses clock times up to the 12:00 end point", () => {
    expect(parseClockTime("8:05")).toBe(485);
    expect(parseClockTime("04:00")).toBe(240);
    expect(parseClockTime("12:00")).toBe(DIAL_MINUTES);
    expect(() => parseClockTime("12:01")).toThrow();
    expect(() => parseClockTime("8:60")).toThrow();
  });

  it("maps twelve hours onto one turn of the hour hand", () => {
    expect(hourHandAngle(parseClockTime("4:00"))).toBe(120);
    expect(hourHandAngle(parseClockTime("8:00"))).toBe(240);
    expect(hourHandAngle(parseClockTime("8:05"))).toBe(242.5);
  });

  it("turns the minute hand once per hour, unwrapped", () => {
    expect(minuteHandAngle(parseClockTime("8:05"))).toBe(2910);
    expect(minuteHandAngle(parseClockTime("8:05")) % 360).toBe(30);
  });

  it("describes the time left", () => {
    expect(formatRemaining(DIAL_MINUTES - 485)).toBe("3 hours 55 minutes");
    expect(formatRemaining(60)).toBe("1 hour");
    expect(formatRemaining(1)).toBe("1 minute");
  });

  it("keeps the current setting valid and in order", () => {
    const times = ASI_TIME.milestones.map((m) => parseClockTime(m.time));
    expect([...times].sort((a, b) => a - b)).toEqual(times);
    expect(times.at(-1)).toBe(DIAL_MINUTES);
    const now = parseClockTime(ASI_TIME.currentTime);
    expect(now).toBeGreaterThan(0);
    expect(now).toBeLessThan(DIAL_MINUTES);
    expect(() => formatClockDate(ASI_TIME.updatedDate)).not.toThrow();
  });
});
