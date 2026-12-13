/**
 * The exam date block (spec « date d'examen » A): a native date field from
 * tomorrow to twelve months, the two other answers, the preparation e-mails
 * box unticked by default with the privacy link; Enter in the date field saves
 * the date (not "Not booked yet"). At the end of a mock exam: absent after
 * "I'd rather not say", and only "Exam on {date} · Change" when a date is set.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NextIntlClientProvider } from "next-intl";
import en from "@/messages/en.json";
import { renderIntl } from "./render";

type State = { ok?: string; date?: string | null; emails?: boolean; error?: string } | undefined;
const saveExamDateAction = vi.hoisted(() => vi.fn<(prev: State, data: FormData) => Promise<State>>(async () => ({ ok: "scheduled", date: "2027-03-21", emails: true })));
vi.mock("@/lib/actions/exam-date", () => ({ saveExamDateAction }));
vi.mock("next-intl/server", async () => {
  const m = await import("./server-intl");
  const { createFormatter } = await import("next-intl");
  return { getTranslations: m.getTranslationsMock, getFormatter: async () => createFormatter({ locale: "en", timeZone: "Europe/Paris" }) };
});

import { ExamDateForm } from "@/components/exam-date/exam-date-form";
import { ExamDateCard, UpcomingExamDates } from "@/components/exam-date/exam-date-card";

const bounds = { today: "2027-03-01", min: "2027-03-02", max: "2028-03-01" };
const sent = () => saveExamDateAction.mock.calls.at(-1)![1];

beforeEach(() => saveExamDateAction.mockClear());
afterEach(cleanup);

describe("ExamDateForm", () => {
  it("offers a date from tomorrow to twelve months, the two other answers and an unticked box with the privacy link", () => {
    renderIntl(<ExamDateForm certification="az-104" source="free_mock_end" min={bounds.min} max={bounds.max} />);
    const date = screen.getByLabelText("Exam date");
    expect(date).toHaveAttribute("type", "date");
    expect(date).toHaveAttribute("min", "2027-03-02");
    expect(date).toHaveAttribute("max", "2028-03-01");
    expect(screen.getByRole("button", { name: "Not booked yet" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "I'd rather not say" })).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: "Send me these preparation emails" })).not.toBeChecked();
    expect(screen.getByRole("link", { name: "Privacy policy" })).toHaveAttribute("href", "/privacy");
  });

  it("saves the date with the box ticked, and confirms", async () => {
    renderIntl(<ExamDateForm certification="az-104" source="free_mock_end" min={bounds.min} max={bounds.max} />);
    await userEvent.type(screen.getByLabelText("Exam date"), "2027-03-21");
    await userEvent.click(screen.getByRole("checkbox"));
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(saveExamDateAction).toHaveBeenCalledTimes(1));
    expect(Object.fromEntries(sent().entries())).toEqual({ certification: "az-104", source: "free_mock_end", date: "2027-03-21", optIn: "on", choice: "scheduled" });
    expect(await screen.findByText("Saved: exam on March 21, 2027. The first email is on its way.")).toBeInTheDocument();
  });

  it("answers « Not booked yet » without a date", async () => {
    saveExamDateAction.mockResolvedValueOnce({ ok: "not_booked", date: null, emails: false });
    renderIntl(<ExamDateForm certification="az-104" source="mock_end" min={bounds.min} max={bounds.max} />);
    await userEvent.click(screen.getByRole("button", { name: "Not booked yet" }));
    await waitFor(() => expect(saveExamDateAction).toHaveBeenCalledTimes(1));
    expect(Object.fromEntries(sent().entries())).toEqual({ certification: "az-104", source: "mock_end", date: "", choice: "not_booked" });
    expect(await screen.findByText("Noted. Add your date here once your exam is booked.")).toBeInTheDocument();
  });

  it("answers « Not booked yet » with the box ticked: the two e-mails are announced (B6)", async () => {
    saveExamDateAction.mockResolvedValueOnce({ ok: "not_booked", date: null, emails: true });
    renderIntl(<ExamDateForm certification="az-104" source="free_mock_end" min={bounds.min} max={bounds.max} />);
    await userEvent.click(screen.getByLabelText("Send me these preparation emails"));
    await userEvent.click(screen.getByRole("button", { name: "Not booked yet" }));
    await waitFor(() => expect(saveExamDateAction).toHaveBeenCalledTimes(1));
    expect(Object.fromEntries(sent().entries())).toEqual({ certification: "az-104", source: "free_mock_end", date: "", optIn: "on", choice: "not_booked" });
    expect(await screen.findByText("Noted. Add your date here once your exam is booked. Your breakdown will arrive by email in two days.")).toBeInTheDocument();
  });

  it("saves the date, not another answer, when Enter is pressed in the date field", async () => {
    renderIntl(<ExamDateForm certification="az-104" source="dashboard" min={bounds.min} max={bounds.max} />);
    await userEvent.type(screen.getByLabelText("Exam date"), "2027-03-21{Enter}");
    await waitFor(() => expect(saveExamDateAction).toHaveBeenCalledTimes(1));
    expect(sent().get("choice")).toBe("scheduled");
  });

  it("shows the action's error", async () => {
    saveExamDateAction.mockResolvedValueOnce({ error: "date_out_of_range" });
    renderIntl(<ExamDateForm certification="az-104" source="dashboard" min={bounds.min} max={bounds.max} />);
    await userEvent.type(screen.getByLabelText("Exam date"), "2027-03-21");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(await screen.findByText("Choose a date between tomorrow and 12 months from now.")).toBeInTheDocument();
  });

  it("starts from the current answer when changing it", () => {
    renderIntl(<ExamDateForm certification="az-104" source="dashboard" min={bounds.min} max={bounds.max} initialDate="2027-03-21" initialOptIn />);
    expect(screen.getByLabelText("Exam date")).toHaveValue("2027-03-21");
    expect(screen.getByRole("checkbox")).toBeChecked();
  });
});

async function card(props: Parameters<typeof ExamDateCard>[0]) {
  const ui = await ExamDateCard(props);
  return render(<NextIntlClientProvider locale="en" messages={en} timeZone="Europe/Paris">{ui}</NextIntlClientProvider>);
}

describe("ExamDateCard", () => {
  it("asks the question at the end of a mock exam without an answer yet", async () => {
    await card({ certification: "az-104", source: "free_mock_end", answer: undefined, bounds, place: "exam_end" });
    expect(screen.getByRole("heading", { name: "When is your AZ-104 exam?" })).toBeInTheDocument();
    expect(screen.getByText(/three short emails timed to your exam date/)).toBeInTheDocument();
  });

  it("shows only « Exam on {date} · Change » at the end of a mock exam when a date is set", async () => {
    await card({ certification: "az-104", source: "mock_end", answer: { certification: "az-104", status: "scheduled", examDate: "2027-03-21", emails: true }, bounds, place: "exam_end" });
    expect(screen.getByTestId("exam-date-scheduled")).toHaveTextContent(/^Exam on March 21, 2027$/);
    expect(screen.queryByRole("heading", { name: /When is your/ })).not.toBeInTheDocument();
    expect(screen.getByText("Change").closest("details")).not.toHaveAttribute("open");
  });

  it("is absent at the end of a mock exam after « I'd rather not say » or a pass, but stays on the dashboard", async () => {
    expect(await ExamDateCard({ certification: "az-104", source: "mock_end", answer: { certification: "az-104", status: "declined", examDate: null, emails: false }, bounds, place: "exam_end" })).toBeNull();
    expect(await ExamDateCard({ certification: "az-104", source: "mock_end", answer: { certification: "az-104", status: "passed", examDate: "2027-02-01", emails: false }, bounds, place: "exam_end" })).toBeNull();
    await card({ certification: "az-104", source: "dashboard", answer: { certification: "az-104", status: "declined", examDate: null, emails: false }, bounds, place: "dashboard" });
    expect(screen.getByText("You preferred not to say.")).toBeInTheDocument();
    expect(screen.getByLabelText("Exam date")).toBeInTheDocument();
  });

  it("keeps the confirmation when saving refreshes the page into « Exam on {date} »", async () => {
    const wrap = (ui: React.ReactNode) => <NextIntlClientProvider locale="en" messages={en} timeZone="Europe/Paris">{ui}</NextIntlClientProvider>;
    const props = { certification: "az-104", source: "free_mock_end", bounds, place: "exam_end" } as const;
    const { rerender } = render(wrap(await ExamDateCard({ ...props, answer: undefined })));
    await userEvent.type(screen.getByLabelText("Exam date"), "2027-03-21");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    await screen.findByText(/The first email is on its way/);
    // The server action refreshes the page: the card now has the date.
    rerender(wrap(await ExamDateCard({ ...props, answer: { certification: "az-104", status: "scheduled", examDate: "2027-03-21", emails: true } })));
    expect(screen.getByTestId("exam-date-scheduled")).toHaveTextContent("Exam on March 21, 2027");
    expect(screen.getByText("Saved: exam on March 21, 2027. The first email is on its way.")).toBeInTheDocument();
  });

  it("shows the days left and the e-mails setting on the dashboard", async () => {
    await card({ certification: "az-104", source: "dashboard", answer: { certification: "az-104", status: "scheduled", examDate: "2027-03-21", emails: false }, bounds, place: "dashboard" });
    expect(screen.getByTestId("exam-date-scheduled")).toHaveTextContent("Exam on March 21, 2027 · Exam in 20 days");
    expect(screen.getByText("Preparation emails: off")).toBeInTheDocument();
  });
});

describe("UpcomingExamDates", () => {
  it("lists the dates to come, nearest first, with a link to change each one", async () => {
    const ui = await UpcomingExamDates({
      today: "2027-03-01",
      dates: [
        { certification: "az-104", status: "scheduled", examDate: "2027-04-01", emails: true },
        { certification: "ai-900", status: "scheduled", examDate: "2027-03-02", emails: false },
        { certification: "sc-900", status: "scheduled", examDate: "2027-02-01", emails: false },
        { certification: "dp-900", status: "not_booked", examDate: null, emails: false },
      ],
    });
    render(<NextIntlClientProvider locale="en" messages={en} timeZone="Europe/Paris">{ui}</NextIntlClientProvider>);
    const items = screen.getAllByRole("listitem");
    expect(items.map((li) => li.textContent)).toEqual(["ai-900 · Exam in 1 day · Change", "az-104 · Exam in 31 days · Change"]);
    expect(screen.getAllByRole("link", { name: "Change" })[0]).toHaveAttribute("href", "/dashboard?certification=ai-900#exam-date");
  });

  it("renders nothing without a date to come", async () => {
    expect(await UpcomingExamDates({ today: "2027-03-01", dates: [] })).toBeNull();
  });
});
