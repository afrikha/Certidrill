import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { prisma } from "@/lib/db";
import { OFFERS_UNSUBSCRIBE_PURPOSE } from "@/lib/conversion";
import { readToken } from "@/lib/security/signed-token";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { Card } from "@/components/ui/card";
import { NO_INDEX } from "@/lib/seo";
import { OffersUnsubscribeForm } from "./offers-form";

// The token is in the address of this page: never sent to other sites.
export const metadata: Metadata = { title: "Advice and offers", referrer: "no-referrer", ...NO_INDEX };
export const dynamic = "force-dynamic";

/**
 * The unsubscribe link of the advice and offers e-mails (signed, no sign-in).
 * Opening it changes nothing (a mail scanner may open it first): one click
 * objects. Mail clients that offer one-click unsubscribe POST to
 * /api/offers/unsubscribe instead.
 */
export default async function OffersUnsubscribePage({ searchParams }: Readonly<{ searchParams: Promise<{ t?: string | string[] }> }>) {
  const { t: raw } = await searchParams;
  const token = typeof raw === "string" ? raw : "";
  const userId = readToken(OFFERS_UNSUBSCRIBE_PURPOSE, token);
  const user = userId ? await prisma.user.findUnique({ where: { id: userId }, select: { id: true } }) : null;
  const t = await getTranslations("offersLinks");
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-md px-4 py-14">
        <h1 className="mb-2 text-2xl font-bold">{t("title")}</h1>
        <Card>{user ? <OffersUnsubscribeForm token={token} /> : <p className="text-sm" data-testid="invalid-link">{t("invalidLink")}</p>}</Card>
      </main>
      <SiteFooter />
    </>
  );
}
