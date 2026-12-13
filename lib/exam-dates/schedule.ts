/**
 * When the three preparation e-mails go (spec « date d'examen » B2), from the
 * days left before the exam. Pure: no database, no clock.
 *
 *   D ≥ 14       e-mail 1 now, e-mail 2 seven days after e-mail 1, e-mail 3 five days before.
 *   8 ≤ D < 14   e-mail 1 now, e-mail 2 halfway to five days before (at least two
 *                days after e-mail 1), e-mail 3 five days before.
 *   5 ≤ D < 8    e-mail 1 now, no e-mail 2, e-mail 3 three days before (at least
 *                two days after e-mail 1).
 *   D < 5        e-mail 1 only, which then also names the weakest domain.
 *
 * When the date changes, the e-mails already sent are not sent again: they are
 * given in `sent`, and the others are planned from the new date, never on the
 * day of an e-mail already sent nor two on the same day.
 */
import { addDays, daysBetween } from "./days";

export type PrepNumber = 1 | 2 | 3;

export interface PlannedEmail {
  number: PrepNumber;
  /** The day it goes: e-mail 1 at once, the others at 9:00 that day. */
  day: string;
  /** E-mail 1 sent at once (the others wait for 9:00). */
  now: boolean;
  /** E-mail 1 with the weakest domain too (D < 5, e-mail 2 not sent). */
  condensed: boolean;
}

const later = (a: string, b: string) => (a > b ? a : b);

/**
 * The e-mails still to send. `today` and `examDate` are days (YYYY-MM-DD);
 * `sent` gives the day each e-mail already sent went.
 */
export function planEmails({ today, examDate, sent = {} }: { today: string; examDate: string; sent?: Partial<Record<PrepNumber, string>> }): PlannedEmail[] {
  const days = daysBetween(today, examDate);
  if (days < 1) return [];
  const first = sent[1] ?? today;
  const wanted: Omit<PlannedEmail, "now">[] = [];
  if (!sent[1]) wanted.push({ number: 1, day: today, condensed: days < 5 && !sent[2] });
  const finalCheck = addDays(examDate, -5);
  if (days >= 14) {
    wanted.push({ number: 2, day: addDays(first, 7), condensed: false }, { number: 3, day: finalCheck, condensed: false });
  } else if (days >= 8) {
    const halfway = addDays(today, Math.floor((days - 5) / 2));
    wanted.push({ number: 2, day: later(halfway, addDays(first, 2)), condensed: false }, { number: 3, day: finalCheck, condensed: false });
  } else if (days >= 5) {
    wanted.push({ number: 3, day: later(addDays(examDate, -3), addDays(first, 2)), condensed: false });
  }

  // Never the day of an e-mail already sent, never two the same day, never on or after the exam day.
  let previous = Object.values(sent).sort((a, b) => a.localeCompare(b)).at(-1) ?? "";
  const planned: PlannedEmail[] = [];
  for (const e of wanted.filter((w) => !sent[w.number]).sort((a, b) => a.day.localeCompare(b.day) || a.number - b.number)) {
    const now = e.number === 1;
    // Later e-mails go at 9:00 on a later day than today's.
    let day = now ? e.day : later(e.day, addDays(today, 1));
    if (!now && day <= previous) day = addDays(previous, 1);
    if (day >= examDate) continue;
    planned.push({ ...e, day, now });
    previous = day;
  }
  return planned;
}
