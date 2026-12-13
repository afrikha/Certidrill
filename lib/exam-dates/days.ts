/**
 * Calendar days ("YYYY-MM-DD") for exam dates. An exam date is a day, not an
 * instant: "today" is the day in Paris (the site's time zone, i18n/request.ts),
 * and arithmetic on days is done in UTC so that no daylight saving change
 * moves a day.
 */
export const TIME_ZONE = "Europe/Paris";
const DAY_MS = 86_400_000;
const DAY_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** The day of an instant in Paris. */
export function parisDay(at: Date): string {
  // en-CA writes dates as YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit" }).format(at);
}

/** Whether a string is a real calendar day (2026-02-30 is not). */
export function isDay(value: string): boolean {
  const m = DAY_RE.exec(value);
  if (!m) return false;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  return d.toISOString().slice(0, 10) === value;
}

/** The day as a Date at 00:00 UTC (what a @db.Date column stores and returns). */
export function dayToDate(day: string): Date {
  return new Date(`${day}T00:00:00Z`);
}

/** A @db.Date value back to its day. */
export function dateToDay(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function addDays(day: string, days: number): string {
  return dateToDay(new Date(dayToDate(day).getTime() + days * DAY_MS));
}

/** Same day `months` later, or the last day of that month (31 January + 1 month = 28 or 29 February). */
export function addMonths(day: string, months: number): string {
  const d = dayToDate(day);
  const target = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + months, 1));
  const last = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0)).getUTCDate();
  target.setUTCDate(Math.min(d.getUTCDate(), last));
  return dateToDay(target);
}

/** Days from `from` to `to` (negative when `to` is earlier). */
export function daysBetween(from: string, to: string): number {
  return Math.round((dayToDate(to).getTime() - dayToDate(from).getTime()) / DAY_MS);
}

/** Minutes to add to UTC to get the time in Paris at that instant (60 or 120). */
function parisOffsetMinutes(at: Date): number {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: TIME_ZONE, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric" }).formatToParts(at);
  const n = (type: string) => Number(parts.find((p) => p.type === type)!.value);
  return (Date.UTC(n("year"), n("month") - 1, n("day"), n("hour"), n("minute")) - Math.floor(at.getTime() / 60_000) * 60_000) / 60_000;
}

/** The instant of `hour`:00 in Paris on that day. */
export function parisTime(day: string, hour: number): Date {
  const guess = new Date(dayToDate(day).getTime() + hour * 3_600_000);
  // The offset at the guess, then at the result: right on both sides of a daylight saving change.
  const first = new Date(guess.getTime() - parisOffsetMinutes(guess) * 60_000);
  return new Date(guess.getTime() - parisOffsetMinutes(first) * 60_000);
}
