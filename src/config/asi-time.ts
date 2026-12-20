export type AsiTimeMilestone = { time: string; label: string; name: string };

export const ASI_TIME = {
  updatedDate: "2026-12-20",
  currentTime: "8:10",
  milestones: [
    { time: "4:00", label: "AI", name: "Artificial Intelligence" },
    { time: "8:00", label: "AGI", name: "Artificial General Intelligence" },
    { time: "12:00", label: "ASI", name: "Artificial Superintelligence" },
  ],
} as const satisfies {
  updatedDate: string;
  currentTime: string;
  milestones: readonly AsiTimeMilestone[];
};

export const DIAL_MINUTES = 12 * 60;

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

// Parses YYYY-MM-DD by hand so the printed day never shifts with the
// visitor's time zone (Date parsing treats ISO dates as UTC).
export function formatClockDate(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) throw new Error(`Invalid clock date: ${iso}`);
  const [, year, month, day] = match;
  const monthName = MONTHS[Number(month) - 1];
  const dayNumber = Number(day);
  if (!monthName || dayNumber < 1 || dayNumber > 31) {
    throw new Error(`Invalid clock date: ${iso}`);
  }
  return `${dayNumber} ${monthName} ${year}`;
}

// The dial runs from 0:00 (top) to 12:00, the final point (ASI), one full
// turn later. Hours may be written with one or two digits.
export function parseClockTime(time: string): number {
  const match = /^(\d{1,2}):(\d{2})$/.exec(time);
  if (!match) throw new Error(`Invalid clock time: ${time}`);
  const minutes = Number(match[1]) * 60 + Number(match[2]);
  if (Number(match[2]) > 59 || minutes > DIAL_MINUTES) {
    throw new Error(`Invalid clock time: ${time}`);
  }
  return minutes;
}

export function hourHandAngle(minutes: number): number {
  return (minutes * 360) / DIAL_MINUTES;
}

// Not wrapped to 0–360: the sweep animation turns the minute hand through
// every hour from 0:00, so 8:05 is eight full turns plus 30°.
export function minuteHandAngle(minutes: number): number {
  return minutes * 6;
}

export function formatRemaining(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  const parts: string[] = [];
  if (hours > 0) parts.push(hours === 1 ? "1 hour" : `${hours} hours`);
  if (rest > 0) parts.push(rest === 1 ? "1 minute" : `${rest} minutes`);
  return parts.length > 0 ? parts.join(" ") : "0 minutes";
}
