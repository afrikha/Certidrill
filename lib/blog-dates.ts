/**
 * The publication date of a blog post in the back-office form: a
 * `datetime-local` field, read and shown in Paris time (the site's time zone,
 * i18n/request.ts), whatever the server's own.
 */
const ZONE = "Europe/Paris";
const LOCAL = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/;

/** The offset of Paris from UTC at an instant, in minutes (60 in winter, 120 in summer). */
function parisOffset(at: Date): number {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", { timeZone: ZONE, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" })
      .formatToParts(at)
      .map((p) => [p.type, p.value]),
  );
  const asUtc = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day), Number(parts.hour), Number(parts.minute));
  return Math.round((asUtc - Math.floor(at.getTime() / 60_000) * 60_000) / 60_000);
}

/** "2026-12-01T09:00" in Paris → the instant; null when not a valid date and time. */
export function parisDateTime(value: string): Date | null {
  const m = LOCAL.exec(value);
  if (!m) return null;
  const [y, mo, d, h, mi] = m.slice(1).map(Number) as [number, number, number, number, number];
  const naive = Date.UTC(y, mo - 1, d, h, mi);
  const check = new Date(naive);
  if (check.getUTCFullYear() !== y || check.getUTCMonth() !== mo - 1 || check.getUTCDate() !== d || h > 23 || mi > 59) return null;
  // The offset at the guessed instant, then at the corrected one (a change of time between them).
  let at = naive - parisOffset(new Date(naive)) * 60_000;
  at = naive - parisOffset(new Date(at)) * 60_000;
  return new Date(at);
}

/** An instant → "2026-12-01T09:00" in Paris, for the field's value. */
export function parisInput(at: Date): string {
  const local = new Date(at.getTime() + parisOffset(at) * 60_000);
  return local.toISOString().slice(0, 16);
}
