import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { prisma } from "@/lib/db";
import { UNSUBSCRIBE_PURPOSE } from "@/lib/exam-dates";
import { readToken } from "@/lib/security/signed-token";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { Card } from "@/components/ui/card";
import { NO_INDEX } from "@/lib/seo";
import { UnsubscribeForm } from "./unsubscribe-form";

// The token is in the address of this page: never sent to other sites.
export const metadata: Metadata = { title: "Preparation emails", referrer: "no-referrer", ...NO_INDEX };
export const dynamic = "force-dynamic";

/**
 * The unsubscribe link of the preparation e-mails (signed, no sign-in).
 * Opening it changes nothing (a mail scanner may open it first): one click
 * stops this certification's e-mails, or all of them. Mail clients that
 * offer one-click unsubscribe POST to /api/exam-dates/unsubscribe instead.
 */
export default async function UnsubscribePage({ searchParams }: Readonly<{ searchParams: Promise<{ t?: string | string[] }> }>) {
  const { t: raw } = await searchParams;
  const token = typeof raw === "string" ? raw : "";
  const value = readToken(UNSUBSCRIBE_PURPOSE, token);
  const examDate = value ? await prisma.examDate.findUnique({ where: { id: value.split(":")[0] }, select: { certification: { select: { code: true } } } }) : null;
  const t = await getTranslations("examDateLinks");
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-md px-4 py-14">
        <h1 className="mb-2 text-2xl font-bold">{t("unsubscribeTitle")}</h1>
        <Card>
          {examDate ? (
            <UnsubscribeForm token={token} code={examDate.certification.code} />
          ) : (
            <p className="text-sm" data-testid="invalid-link">{t("invalidLink")}</p>
          )}
        </Card>
      </main>
      <SiteFooter />
    </>
  );
}
