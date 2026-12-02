import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const setRenewalAction = vi.hoisted(() => vi.fn());
vi.mock("@/lib/actions/subscriptions", () => ({ setRenewalAction }));

import { BuyPass } from "@/components/billing/buy-pass";
import { PurchaseStatus } from "@/components/billing/purchase-status";
import { SubscriptionRenewal } from "@/components/billing/subscription-renewal";
import { renderIntl } from "./render";

const CERTS = [
  { code: "az-104", title: "Microsoft Azure Administrator", amountCents: 1900, currency: "eur" },
  { code: "az-305", title: "Designing Microsoft Azure Infrastructure Solutions", amountCents: 2400, currency: "eur" },
  { code: "az-900", title: "Microsoft Azure Fundamentals", amountCents: 900, currency: "eur" },
];
const reply = (status: number, body: unknown) => Promise.resolve(new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } }));

let fetchMock: ReturnType<typeof vi.fn>;
let assign: ReturnType<typeof vi.fn>;
beforeEach(() => {
  fetchMock = vi.fn();
  vi.stubGlobal("fetch", fetchMock);
  assign = vi.fn();
  vi.stubGlobal("location", { ...window.location, assign });
  setRenewalAction.mockReset();
});
afterEach(() => vi.unstubAllGlobals());

describe("BuyPass, monthly subscription", () => {
  it("subscribes to one certification at a time, priced per month, the ones already subscribed greyed out", async () => {
    fetchMock.mockReturnValue(reply(200, { url: "https://checkout.stripe.test/cs_sub" }));
    renderIntl(<BuyPass planCode="cert_monthly" single subscribed={["az-104"]} certifications={CERTS} />);
    const radios = screen.getAllByRole("radio");
    expect(radios).toHaveLength(3);
    // Already subscribed: not offered again, and the next one is chosen.
    expect(radios[0]).toBeDisabled();
    expect(screen.getByText("(already subscribed)")).toBeInTheDocument();
    expect(radios[1]).toBeChecked();
    expect(screen.getByTestId("pass-price")).toHaveTextContent("Total: €24.00 per month");
    await userEvent.click(radios[2]!);
    expect(radios[1]).not.toBeChecked();
    expect(screen.getByTestId("pass-price")).toHaveTextContent("Total: €9.00 per month");
    // The waiver names the automatic renewal.
    await userEvent.click(screen.getByRole("checkbox", { name: /including the automatic monthly renewal/ }));
    await userEvent.click(screen.getByRole("button", { name: "Subscribe" }));
    expect(JSON.parse(fetchMock.mock.calls[0]![1].body as string)).toEqual({ planCode: "cert_monthly", certificationCodes: ["az-900"], waiver: true });
    expect(assign).toHaveBeenCalledWith("https://checkout.stripe.test/cs_sub");
  });

  it("says when every certification is already subscribed, and explains a refusal (FR)", async () => {
    const { unmount } = renderIntl(<BuyPass planCode="cert_monthly" single subscribed={["az-104"]} certifications={CERTS.slice(0, 1)} />, "fr");
    expect(screen.getByRole("button", { name: "S'abonner" })).toBeDisabled();
    expect(screen.getByText("Vous êtes déjà abonné à toutes les certifications proposées.")).toBeInTheDocument();
    unmount();
    fetchMock.mockReturnValue(reply(409, { error: "already_subscribed" }));
    renderIntl(<BuyPass planCode="cert_monthly" single certifications={CERTS.slice(0, 1)} />, "fr");
    await userEvent.click(screen.getByRole("checkbox", { name: /renouvellement automatique/ }));
    await userEvent.click(screen.getByRole("button", { name: "S'abonner" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Vous êtes déjà abonné à cette certification");
  });
});

describe("PurchaseStatus, monthly subscription", () => {
  it("shows the subscription active with its renewal date", () => {
    const initial = {
      status: "paid" as const,
      passes: [{ status: "paid" as const, certification: "az-104", startsAt: "2026-12-02T10:00:00Z", expiresAt: "2027-01-05T10:00:00Z", chained: false, renewsAt: "2027-01-02T10:00:00Z" }],
    };
    renderIntl(<PurchaseStatus sessionId="cs_sub" initial={initial} />);
    expect(screen.getByRole("status")).toHaveTextContent("Your AZ-104 subscription is active. It renews automatically on January 2, 2027");
  });
});

describe("SubscriptionRenewal", () => {
  it("cancels in one click and a confirmation, and can be kept instead", async () => {
    setRenewalAction.mockResolvedValue({ ok: true });
    renderIntl(<SubscriptionRenewal subscriptionId="sub_1" cancelled={false} certification="AZ-104" endsOn="January 2, 2027" />);
    await userEvent.click(screen.getByTestId("subscription-cancel"));
    expect(screen.getByRole("status")).toHaveTextContent("Cancel the AZ-104 subscription? It will not renew, and your full access runs until January 2, 2027.");
    await userEvent.click(screen.getByRole("button", { name: "Keep my subscription" }));
    expect(screen.queryByTestId("subscription-confirm")).toBeNull();
    expect(setRenewalAction).not.toHaveBeenCalled();
    await userEvent.click(screen.getByTestId("subscription-cancel"));
    await userEvent.click(screen.getByRole("button", { name: "Confirm cancellation" }));
    expect(setRenewalAction).toHaveBeenCalledTimes(1);
    const form = setRenewalAction.mock.calls[0]![1] as FormData;
    expect(Object.fromEntries(form)).toEqual({ subscriptionId: "sub_1", renew: "false" });
  });

  it("undoes a cancellation, and shows an error from the server (FR)", async () => {
    setRenewalAction.mockResolvedValue({ error: "unavailable" });
    renderIntl(<SubscriptionRenewal subscriptionId="sub_1" cancelled certification="AZ-104" endsOn="2 janvier 2027" />, "fr");
    await userEvent.click(screen.getByRole("button", { name: /Annuler la résiliation/ }));
    expect(Object.fromEntries(setRenewalAction.mock.calls[0]![1] as FormData)).toEqual({ subscriptionId: "sub_1", renew: "true" });
    expect(await screen.findByRole("alert")).toHaveTextContent("Le changement n'a pas pu être enregistré auprès de Stripe.");
  });
});
