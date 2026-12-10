/**
 * The quote form of /business (client side: fields in error, "all
 * certifications", the sent state) and the sample questions of a
 * certification page (correction in the HTML, English notice, call to action).
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { serverLocale } from "./server-intl";
import { question, singleBody } from "./fixtures";
import { renderIntl } from "./render";

const quoteRequestAction = vi.hoisted(() => vi.fn());
vi.mock("@/lib/actions/business", () => ({ quoteRequestAction }));
vi.mock("next-intl/server", async () => {
  const m = await import("./server-intl");
  return { getTranslations: m.getTranslationsMock, getLocale: async () => m.serverLocale.current };
});

import { QuoteForm } from "@/components/business/quote-form";
import { PublicSamples } from "@/components/certifications/public-samples";
import type { PublicSample } from "@/lib/public-samples-view";

const groups = [
  { vendor: "Microsoft", certifications: [{ code: "az-104", title: "Azure Administrator" }, { code: "az-305", title: "Azure Solutions Architect" }] },
  { vendor: "AWS", certifications: [{ code: "saa-c03", title: "Solutions Architect – Associate" }] },
];
const props = { locale: "en", countries: [{ code: "FR", name: "France" }], groups, preselected: "az-305", privacyHref: "/en/privacy", messageMax: 2000 };

beforeEach(() => {
  quoteRequestAction.mockReset();
  serverLocale.current = "en";
});

describe("QuoteForm", () => {
  it("ticks the certification it was opened from; « all » disables the others", async () => {
    renderIntl(<QuoteForm {...props} />);
    expect(screen.getByRole("checkbox", { name: /AZ-305/ })).toBeChecked();
    expect(screen.getByRole("checkbox", { name: /AZ-104/ })).not.toBeChecked();
    expect(screen.getByText("AWS")).toBeInTheDocument();
    const all = screen.getAllByRole("checkbox").find((c) => (c as HTMLInputElement).value === "all")!;
    await userEvent.click(all);
    expect(screen.getByRole("checkbox", { name: /AZ-104/ })).toBeDisabled();
    expect(screen.getByRole("checkbox", { name: /SAA-C03/ })).toBeDisabled();
    // The privacy policy opens from the consent.
    expect(screen.getByRole("link", { name: /privacy/i })).toHaveAttribute("href", "/en/privacy");
  });

  it("marks and names the fields in error, then shows the request sent", async () => {
    quoteRequestAction.mockResolvedValueOnce({ error: "invalid", fields: ["email", "employees"] }).mockResolvedValueOnce({ ok: true });
    const { container } = renderIntl(<QuoteForm {...props} />);
    const form = container.querySelector("form")!;
    form.noValidate = true;
    await userEvent.click(screen.getByRole("button"));
    const email = await screen.findByLabelText(/e-mail/i, { selector: "input" });
    expect(email).toHaveAttribute("aria-invalid", "true");
    expect(email).toHaveAttribute("aria-describedby", "quote-email-error");
    expect(container.querySelector("#quote-employees-error")).not.toBeNull();
    expect(container.querySelector("#quote-name-error")).toBeNull();
    expect(quoteRequestAction.mock.calls[0]![1]).toBeInstanceOf(FormData);
    expect((quoteRequestAction.mock.calls[0]![1] as FormData).getAll("certifications")).toEqual(["az-305"]);

    await userEvent.click(screen.getByRole("button"));
    expect(await screen.findByTestId("quote-sent")).toBeInTheDocument();
    expect(screen.queryByTestId("quote-form")).toBeNull();
  });

  it("says when the limit of requests is reached, in French", async () => {
    quoteRequestAction.mockResolvedValueOnce({ error: "rate_limited" });
    const { container } = renderIntl(<QuoteForm {...props} locale="fr" />, "fr");
    container.querySelector("form")!.noValidate = true;
    await userEvent.click(screen.getByRole("button"));
    expect(await screen.findByRole("alert")).toBeInTheDocument();
    expect(container.querySelector<HTMLInputElement>('input[name="locale"]')!.value).toBe("fr");
  });
});

const sample = (n: number, over: Partial<PublicSample> = {}): PublicSample => ({
  id: `q${n}`,
  order: n,
  domainCode: "1",
  domain: "Manage identities",
  locale: "en",
  question: question(`q${n}`, singleBody()),
  correction: {
    correctAnswer: [{ label: "A", html: "Alpha" }, { html: "Plain" }],
    explanationHtml: `<p>Because ${n}.</p>`,
    optionExplanations: [{ label: "B", html: "Beta is wrong." }],
    references: [{ title: "RBAC", url: "https://learn.microsoft.com/en-us/azure/role-based-access-control/overview" }],
  },
  ...over,
});

describe("PublicSamples", () => {
  it("puts each correction in the page, closed, with its references and the call to action", async () => {
    renderIntl(await PublicSamples({ code: "az-104", vendor: "microsoft", samples: [sample(1), sample(2, { correction: { ...sample(2).correction, optionExplanations: [], references: [] } })], total: 598, pageLocale: "en", cta: { href: "/login", label: "Try it" } }));
    expect(screen.getAllByTestId("public-sample")).toHaveLength(2);
    const corrections = screen.getAllByTestId("public-sample-correction");
    expect(corrections[0]).toHaveTextContent("Because 1.");
    expect(corrections[0]).toHaveTextContent("Beta is wrong.");
    expect(corrections[0]!.closest("details")).not.toHaveAttribute("open");
    expect(screen.getByRole("link", { name: /RBAC/ })).toHaveAttribute("href", expect.stringContaining("learn.microsoft.com"));
    expect(corrections[1]).not.toHaveTextContent("Beta is wrong.");
    expect(screen.getAllByText("Manage identities")).toHaveLength(2);
    expect(screen.getByRole("link", { name: /Try it/ })).toHaveAttribute("href", "/login");
    expect(screen.getByTestId("public-samples")).toHaveTextContent("598");
  });

  it("says when a question is in English on a French page", async () => {
    serverLocale.current = "fr";
    renderIntl(await PublicSamples({ code: "cka", vendor: "cncf", samples: [sample(1)], total: 100, pageLocale: "fr", cta: { href: "/fr/login", label: "Essayer" } }), "fr");
    expect(screen.getByText(/Question en anglais/)).toBeInTheDocument();
    expect(screen.getByTestId("public-sample").querySelector('[lang="en"]')).not.toBeNull();
  });
});
