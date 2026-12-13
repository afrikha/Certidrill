import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { prisma } from "@/lib/db";
import { FOLLOWUP_ANSWERS, RESULT_PURPOSE } from "@/lib/exam-dates";
import { readToken } from "@/lib/security/signed-token";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { Card } from "@/components/ui/card";
import { NO_INDEX } from "@/lib/seo";
import { ExamResultForm } from "./exam-result-form";

export const metadata: Metadata = { title: "Your exam", referrer: "no-referrer", ...NO_INDEX };
export const dynamic = "force-dynamic";

/**
 * The buttons of the e-mail sent the day after the exam (spec C; signed link,
 * no sign-in). Opening the page changes nothing (mail scanners open links):
 * the answer of the button clicked is offered first, and one click records it.
 */
export default async function ExamResultPage({ searchParams }: Readonly<{ searchParams: Promise<{ t?: string | string[]; r?: string | string[] }> }>) {
  const sp = await searchParams;
  const token = typeof sp.t === "string" ? sp.t : "";
  const chosen = FOLLOWUP_ANSWERS.find((a) => a === sp.r) ?? null;
  const id = readToken(RESULT_PURPOSE, token);
  const examDate = id ? await prisma.examDate.findUnique({ where: { id }, select: { certification: { select: { code: true } } } }) : null;
  const t = await getTranslations("examDateLinks");
  const code = examDate?.certification.code ?? "";
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-md px-4 py-14">
        <h1 className="mb-2 text-2xl font-bold">{t("resultTitle", { code: code.toUpperCase() })}</h1>
        <Card>
          {examDate ? <ExamResultForm token={token} code={code} chosen={chosen} /> : <p className="text-sm" data-testid="invalid-link">{t("invalidLink")}</p>}
        </Card>
      </main>
      <SiteFooter />
    </>
  );
}
