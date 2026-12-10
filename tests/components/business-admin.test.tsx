/**
 * The CSV import of an organization's page: a file or a text over 1 MB gets
 * the import's own message before sending (Next would refuse the body on its
 * own, with a generic error); a smaller one goes to the action.
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderIntl } from "./render";

const importGrantsAction = vi.hoisted(() => vi.fn(async () => ({ ok: true as const, message: "1/0/1" })));
vi.mock("@/lib/actions/business", () => ({
  importGrantsAction,
  extendOrganizationAction: vi.fn(),
  grantAction: vi.fn(),
  revokeGrantsAction: vi.fn(),
  saveOrganizationAction: vi.fn(),
  updateQuoteAction: vi.fn(),
}));

import { ImportForm } from "@/app/admin/business/forms";
import { CSV_MAX_BYTES } from "@/lib/business/limits";

beforeEach(() => importGrantsAction.mockClear());

describe("ImportForm", () => {
  it("refuses a file over 1 MB without sending it", async () => {
    renderIntl(<ImportForm organizationId="org1" />);
    const file = new File(["x".repeat(CSV_MAX_BYTES + 1)], "big.csv", { type: "text/csv" });
    await userEvent.upload(screen.getByLabelText(/file/i), file);
    await userEvent.click(screen.getByRole("button", { name: /import/i }));
    expect(await screen.findByTestId("csv-errors")).toHaveTextContent("file over 1 MB");
    expect(importGrantsAction).not.toHaveBeenCalled();
  });

  it("refuses a pasted text over 1 MB, then sends a smaller one", async () => {
    renderIntl(<ImportForm organizationId="org1" />);
    const area = screen.getByRole("textbox");
    // Two-byte characters: the limit is in bytes, as for Next's.
    area.focus();
    await userEvent.paste("é".repeat(CSV_MAX_BYTES / 2 + 1));
    await userEvent.click(screen.getByRole("button", { name: /import/i }));
    expect(await screen.findByTestId("csv-errors")).toHaveTextContent("text over 1 MB");
    expect(importGrantsAction).not.toHaveBeenCalled();

    await userEvent.clear(area);
    await userEvent.paste("alice@example.com,az-104,2027-01-01,2027-06-30");
    await userEvent.click(screen.getByRole("button", { name: /import/i }));
    await vi.waitFor(() => expect(importGrantsAction).toHaveBeenCalledTimes(1));
    expect(screen.queryByTestId("csv-errors")).toBeNull();
  });
});
