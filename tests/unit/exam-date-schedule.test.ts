import { describe, expect, it } from "vitest";
import { planEmails, planNotBookedEmails } from "@/lib/exam-dates/schedule";
import { addDays, addMonths, daysBetween, isDay, parisDay, parisTime } from "@/lib/exam-dates/days";

const TODAY = "2027-03-01";
const plan = (days: number, sent?: Parameters<typeof planEmails>[0]["sent"], today = TODAY) =>
  planEmails({ today, examDate: addDays(today, days), sent }).map((e) => ({ n: e.number, in: daysBetween(today, e.day), ...(e.condensed && { condensed: true }) }));

describe("planEmails (B2)", () => {
  it.each([
    [30, [{ n: 1, in: 0 }, { n: 2, in: 7 }, { n: 3, in: 25 }]],
    [14, [{ n: 1, in: 0 }, { n: 2, in: 7 }, { n: 3, in: 9 }]],
    [13, [{ n: 1, in: 0 }, { n: 2, in: 4 }, { n: 3, in: 8 }]],
    [8, [{ n: 1, in: 0 }, { n: 2, in: 2 }, { n: 3, in: 3 }]],
    [7, [{ n: 1, in: 0 }, { n: 3, in: 4 }]],
    [5, [{ n: 1, in: 0 }, { n: 3, in: 2 }]],
    [4, [{ n: 1, in: 0, condensed: true }]],
    [1, [{ n: 1, in: 0, condensed: true }]],
  ])("D = %i", (days, expected) => {
    expect(plan(days)).toEqual(expected);
  });

  it("plans nothing for today or a past day", () => {
    expect(plan(0)).toEqual([]);
    expect(plan(-3)).toEqual([]);
  });

  it("sends e-mail 1 at once and the others at a later day, never two the same day", () => {
    for (let days = 1; days <= 400; days += 1) {
      const emails = planEmails({ today: TODAY, examDate: addDays(TODAY, days) });
      expect(emails[0]).toMatchObject({ number: 1, now: true, day: TODAY });
      const all = emails.map((e) => e.day);
      expect(new Set(all).size).toBe(all.length);
      for (const e of emails.slice(1)) {
        expect(e.now).toBe(false);
        expect(e.day > TODAY && e.day < addDays(TODAY, days)).toBe(true);
      }
    }
  });

  // The date changes three days after e-mail 1 went: it is not sent again.
  describe("after a change of date, e-mail 1 sent three days ago", () => {
    const sent = { 1: addDays(TODAY, -3) };
    it.each([
      [30, [{ n: 2, in: 4 }, { n: 3, in: 25 }]],
      [14, [{ n: 2, in: 4 }, { n: 3, in: 9 }]],
      [13, [{ n: 2, in: 4 }, { n: 3, in: 8 }]],
      [8, [{ n: 2, in: 1 }, { n: 3, in: 3 }]],
      [7, [{ n: 3, in: 4 }]],
      [5, [{ n: 3, in: 2 }]],
      [4, []],
      [1, []],
    ])("new D = %i", (days, expected) => {
      expect(plan(days, sent)).toEqual(expected);
    });
  });

  describe("after a change of date the same day as e-mail 1", () => {
    const sent = { 1: TODAY };
    it.each([
      [30, [{ n: 2, in: 7 }, { n: 3, in: 25 }]],
      [13, [{ n: 2, in: 4 }, { n: 3, in: 8 }]],
      [8, [{ n: 2, in: 2 }, { n: 3, in: 3 }]],
      [7, [{ n: 3, in: 4 }]],
      [5, [{ n: 3, in: 2 }]],
      [4, []],
    ])("new D = %i", (days, expected) => {
      expect(plan(days, sent)).toEqual(expected);
    });
  });

  it("never sends again an e-mail already sent, nor on its day", () => {
    // E-mails 1 and 2 went; the exam moves so that e-mail 3 would fall on the day of e-mail 2.
    const sent = { 1: addDays(TODAY, -7), 2: TODAY };
    expect(plan(5, sent)).toEqual([{ n: 3, in: 2 }]);
    expect(plan(30, sent)).toEqual([{ n: 3, in: 25 }]);
    // E-mail 3 went too: nothing left.
    expect(plan(30, { ...sent, 3: TODAY })).toEqual([]);
  });

  it("moves an e-mail that would fall on the day of the last one sent, and drops it on the exam day", () => {
    expect(plan(6, { 1: addDays(TODAY, -1), 2: addDays(TODAY, 3) })).toEqual([{ n: 3, in: 4 }]);
    expect(plan(4, { 1: addDays(TODAY, -2), 2: addDays(TODAY, 3) })).toEqual([]);
  });
});

describe("planNotBookedEmails (B6)", () => {
  const nb = (start: string, sent?: Parameters<typeof planNotBookedEmails>[0]["sent"], today = TODAY) =>
    planNotBookedEmails({ today, start, sent }).map((e) => ({ n: e.number, in: daysBetween(today, e.day) }));

  it("plans N1 two days after the choice and N2 fourteen days after N1 (J+2, J+16)", () => {
    expect(nb(TODAY)).toEqual([{ n: 1, in: 2 }, { n: 2, in: 16 }]);
  });

  it("never sends again an e-mail already sent; N2 counts from the day N1 really went", () => {
    expect(nb(addDays(TODAY, -3), { 1: addDays(TODAY, -1) })).toEqual([{ n: 2, in: 13 }]);
    expect(nb(addDays(TODAY, -20), { 1: addDays(TODAY, -18), 2: addDays(TODAY, -4) })).toEqual([]);
  });

  it("never plans a day already past: a late N1 goes tomorrow, N2 fourteen days after it, a late N2 tomorrow", () => {
    expect(nb(addDays(TODAY, -5))).toEqual([{ n: 1, in: 1 }, { n: 2, in: 15 }]);
    expect(nb(addDays(TODAY, -30), { 1: addDays(TODAY, -28) })).toEqual([{ n: 2, in: 1 }]);
  });
});

describe("days", () => {
  it("checks real days", () => {
    expect(isDay("2027-02-28")).toBe(true);
    expect(isDay("2027-02-29")).toBe(false);
    expect(isDay("2027-2-1")).toBe(false);
    expect(isDay("")).toBe(false);
  });

  it("adds months, keeping the end of the month", () => {
    expect(addMonths("2027-01-31", 1)).toBe("2027-02-28");
    expect(addMonths("2026-12-13", 12)).toBe("2027-12-13");
  });

  it("reads the day in Paris", () => {
    expect(parisDay(new Date("2026-12-13T23:30:00Z"))).toBe("2026-12-14");
    expect(parisDay(new Date("2026-07-01T21:59:00Z"))).toBe("2026-07-01");
    expect(parisDay(new Date("2026-07-01T22:00:00Z"))).toBe("2026-07-02");
  });

  it("gives 9:00 in Paris in winter, in summer and on the days of the change", () => {
    expect(parisTime("2027-01-15", 9).toISOString()).toBe("2027-01-15T08:00:00.000Z");
    expect(parisTime("2027-07-15", 9).toISOString()).toBe("2027-07-15T07:00:00.000Z");
    expect(parisTime("2027-03-28", 9).toISOString()).toBe("2027-03-28T07:00:00.000Z");
    expect(parisTime("2027-10-31", 9).toISOString()).toBe("2027-10-31T08:00:00.000Z");
  });
});
