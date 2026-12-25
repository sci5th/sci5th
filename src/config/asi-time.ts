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
export function formatDate(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) throw new Error(`Invalid date: ${iso}`);
  const [, year, month, day] = match;
  const monthName = MONTHS[Number(month) - 1];
  const dayNumber = Number(day);
  if (!monthName || dayNumber < 1 || dayNumber > 31) {
    throw new Error(`Invalid date: ${iso}`);
  }
  return `${dayNumber} ${monthName} ${year}`;
}
