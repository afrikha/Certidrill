import { describe, expect, it } from "vitest";
import { COUNTRY_CODES, quoteSchema } from "@/lib/business/quotes";
import { grantState, grantWindow, lastDay, parseGrantCsv } from "@/lib/business/grants";
import { quoteNotifyAddress } from "@/lib/email/quote";

const valid = {
  name: "Ada",
  email: " Ada@Example.COM ",
  company: "Engines",
  country: "FR",
  employees: "5",
  certifications: ["AZ-104"],
  duration: "12",
  message: "",
  consent: true,
  locale: "fr",
};

describe("quoteSchema", () => {
  it("normalizes a valid request", () => {
    expect(quoteSchema.parse(valid)).toMatchObject({ email: "ada@example.com", employees: 5, certifications: ["az-104"], message: null });
  });

  it.each([
    ["employees", { employees: "1" }],
    ["employees", { employees: "2.5" }],
    ["consent", { consent: false }],
    ["country", { country: "XX" }],
    ["duration", { duration: "9" }],
    ["certifications", { certifications: [] }],
    ["message", { message: "x".repeat(2001) }],
    ["locale", { locale: "de" }],
  ])("refuses a wrong %s", (field, over) => {
    const result = quoteSchema.safeParse({ ...valid, ...over });
    expect(result.success).toBe(false);
    expect(result.error!.issues.map((i) => i.path[0])).toContain(field);
  });

  it("lists every ISO country once", () => {
    expect(new Set(COUNTRY_CODES).size).toBe(COUNTRY_CODES.length);
    expect(COUNTRY_CODES).toEqual(expect.arrayContaining(["FR", "US", "MA", "CA", "BE"]));
  });
});

describe("quoteNotifyAddress", () => {
  it("prefers QUOTE_NOTIFY_EMAIL, then ADMIN_NOTIFY_EMAIL", () => {
    expect(quoteNotifyAddress({ QUOTE_NOTIFY_EMAIL: "q@x.test", ADMIN_NOTIFY_EMAIL: "a@x.test" } as unknown as NodeJS.ProcessEnv)).toBe("q@x.test");
    expect(quoteNotifyAddress({ QUOTE_NOTIFY_EMAIL: " ", ADMIN_NOTIFY_EMAIL: "a@x.test" } as unknown as NodeJS.ProcessEnv)).toBe("a@x.test");
    expect(quoteNotifyAddress({} as unknown as NodeJS.ProcessEnv)).toBeNull();
  });
});

describe("grant dates", () => {
  it("runs from the first day at midnight UTC to the end of the last day", () => {
    const { startsAt, endsAt } = grantWindow(new Date("2027-01-01T00:00:00Z"), new Date("2027-06-30T00:00:00Z"));
    expect(startsAt.toISOString()).toBe("2027-01-01T00:00:00.000Z");
    expect(endsAt.toISOString()).toBe("2027-07-01T00:00:00.000Z");
    expect(lastDay(endsAt)).toBe("2027-06-30");
  });

  it("names the state of a grant", () => {
    const base = { startsAt: new Date("2027-01-01T00:00:00Z"), endsAt: new Date("2027-02-01T00:00:00Z"), revokedAt: null, entitlementId: "e" };
    expect(grantState(base, new Date("2027-01-15T00:00:00Z"))).toBe("active");
    expect(grantState(base, new Date("2026-12-15T00:00:00Z"))).toBe("upcoming");
    expect(grantState(base, new Date("2027-02-01T00:00:00Z"))).toBe("ended");
    expect(grantState({ ...base, entitlementId: null }, new Date("2027-01-15T00:00:00Z"))).toBe("pending");
    expect(grantState({ ...base, revokedAt: new Date() }, new Date("2027-01-15T00:00:00Z"))).toBe("revoked");
  });
});

describe("parseGrantCsv", () => {
  it("reads the lines, skips the header, blank lines and comments", () => {
    const csv = "﻿email,certifications,start,end\r\nalice@acme.test,az-104;AZ-305,2027-01-01,2027-06-30\n\n# note\n\"bob@acme.test\",toutes,2027-01-01,2027-12-31\ncarol@acme.test,az-104 | az-305,2027-01-01,2027-01-01\n";
    expect(parseGrantCsv(csv)).toEqual({
      rows: [
        { email: "alice@acme.test", certifications: ["az-104", "az-305"], start: "2027-01-01", end: "2027-06-30" },
        { email: "bob@acme.test", certifications: ["all"], start: "2027-01-01", end: "2027-12-31" },
        { email: "carol@acme.test", certifications: ["az-104", "az-305"], start: "2027-01-01", end: "2027-01-01" },
      ],
      errors: [],
    });
  });

  it("reports every wrong line with its number", () => {
    const { rows, errors } = parseGrantCsv("not-an-email,az-104,2027-01-01,2027-02-01\nok@acme.test,az-104,2027-02-01,2027-01-01\nok@acme.test,az-104\nok@acme.test,az-104,2027-13-45,2027-02-01\nok@acme.test,az-104,2027-01-01,2027-02-01");
    expect(rows).toHaveLength(1);
    expect(errors.map((e) => e.line)).toEqual([1, 2, 3, 4]);
    expect(errors[0]!.message).toContain("email");
    expect(errors[1]!.message).toContain("end");
    expect(errors[2]!.message).toContain("4 columns");
  });
});
