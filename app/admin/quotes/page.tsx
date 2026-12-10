import Link from "next/link";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import type { QuoteStatus } from "@prisma/client";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/guards";
import { listQuotes, quoteCounts } from "@/lib/business/quotes";
import { QUOTE_STATUSES } from "@/lib/business/statuses";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { QuoteEditForm } from "../business/forms";

export const metadata = { title: "Quotes" };

/** Quote requests from the business page, newest first, filtered by status (?status=). */
export default async function AdminQuotesPage({ searchParams }: Readonly<{ searchParams: Promise<{ status?: string }> }>) {
  // Checked here too: layouts are not re-run on every navigation (Next.js guidance).
  await requireAdmin();
  const t = await getTranslations("businessAdmin");
  const format = await getFormatter();
  const locale = await getLocale();
  const { status: raw } = await searchParams;
  const status = (QUOTE_STATUSES as readonly string[]).includes(raw ?? "") ? (raw as QuoteStatus) : undefined;
  const [quotes, counts] = await Promise.all([listQuotes(prisma, status), quoteCounts(prisma)]);
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const countries = new Intl.DisplayNames([locale], { type: "region" });
  const chip = "rounded-full px-3 py-1 text-sm ring-1 ring-inset ring-border";
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{t("quotesTitle")}</h1>
        <p className="mt-1 max-w-3xl text-sm text-muted-foreground">{t("quotesIntro")}</p>
      </div>
      <nav className="flex flex-wrap gap-2" aria-label={t("status")} data-testid="quote-filter">
        <Link href="/admin/quotes" aria-current={status ? undefined : "page"} className={cn(chip, !status && "bg-primary text-primary-foreground ring-primary")}>
          {t("filterAll", { n: total })}
        </Link>
        {QUOTE_STATUSES.map((s) => (
          <Link key={s} href={`/admin/quotes?status=${s}`} aria-current={status === s ? "page" : undefined} className={cn(chip, status === s && "bg-primary text-primary-foreground ring-primary")}>
            {t("filter", { status: t(`status_${s}`), n: counts[s] })}
          </Link>
        ))}
      </nav>
      {quotes.length === 0 && <p className="text-sm text-muted-foreground">{t("noQuotes")}</p>}
      <ul className="space-y-4">
        {quotes.map((q) => (
          <li key={q.id} id={`quote-${q.id}`} data-testid="quote-row">
            <Card className="grid gap-6 md:grid-cols-[1fr_20rem]">
              <div className="space-y-2 text-sm">
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <h2 className="text-lg font-semibold">{q.company}</h2>
                  <span className="rounded bg-muted px-1.5 text-xs">{t(`status_${q.status}`)}</span>
                  <span className="text-xs text-muted-foreground">{t("receivedOn", { date: format.dateTime(q.createdAt, { dateStyle: "medium", timeStyle: "short" }) })} · {q.locale.toUpperCase()}</span>
                </div>
                <p>{q.name} · <a href={`mailto:${q.email}`} className="text-primary underline">{q.email}</a> · {countries.of(q.country) ?? q.country}</p>
                <p>
                  {t("people", { n: q.employees })} ·{" "}
                  {q.durationMonths ? t("months", { n: q.durationMonths }) : t("otherDuration")} ·{" "}
                  {q.allCertifications ? t("allCertifications") : q.certifications.map((c) => c.toUpperCase()).join(", ")}
                </p>
                {q.message && <p className="whitespace-pre-line rounded-lg bg-muted p-3">{q.message}</p>}
              </div>
              <QuoteEditForm id={q.id} status={q.status} notes={q.notes} />
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}
