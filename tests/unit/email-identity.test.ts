import { describe, expect, it } from "vitest";
import { isDisposableEmail, mailboxKey } from "@/lib/security/email-identity";
import disposable from "@/lib/security/disposable-domains.json";

describe("isDisposableEmail", () => {
  it("knows the disposable domains and their subdomains, whatever the case", () => {
    expect(isDisposableEmail("a@mailinator.com")).toBe(true);
    expect(isDisposableEmail("a@x.y.MAILINATOR.com")).toBe(true);
    expect(isDisposableEmail("a@yopmail.com")).toBe(true);
  });

  it("lets the usual providers through", () => {
    for (const domain of ["gmail.com", "yahoo.fr", "outlook.com", "hotmail.com", "orange.fr", "free.fr", "laposte.net", "proton.me", "icloud.com"]) {
      expect(isDisposableEmail(`a@${domain}`), domain).toBe(false);
    }
    // A domain is not matched by its end alone.
    expect(isDisposableEmail("a@inator.com")).toBe(false);
  });

  it("reads a sorted list of plain domains", () => {
    expect(disposable.length).toBeGreaterThan(1000);
    expect(disposable.every((d) => /^[a-z0-9.-]+\.[a-z]{2,}$/.test(d))).toBe(true);
    expect([...disposable].sort()).toEqual(disposable);
  });
});

describe("mailboxKey", () => {
  it("drops the sub-address at the services that have them, and the dots of a Gmail name under one domain", () => {
    expect(mailboxKey("Jean.Dupont+quiz@GoogleMail.com")).toBe("jeandupont@gmail.com");
    expect(mailboxKey("jean.dupont@gmail.com")).toBe("jeandupont@gmail.com");
    expect(mailboxKey("jean.dupont+a+b@outlook.fr")).toBe("jean.dupont@outlook.fr");
    expect(mailboxKey("jean@icloud.com")).toBe("jean@icloud.com");
  });

  it("looks for no variant elsewhere (a company's domain: a+b and a may be two people), nor of a name that is only a sub-address", () => {
    expect(mailboxKey("jean+rh@example.com")).toBeNull();
    expect(mailboxKey("jean@example.com")).toBeNull();
    expect(mailboxKey("+tag@gmail.com")).toBeNull();
  });
});
