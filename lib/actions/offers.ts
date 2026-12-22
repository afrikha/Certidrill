"use server";

import { revalidatePath } from "next/cache";
import { getLocale } from "next-intl/server";
import { requireUser } from "@/lib/auth/guards";
import { prisma } from "@/lib/db";
import { formString } from "@/lib/form-data";
import { readToken } from "@/lib/security/signed-token";
import { acceptOffers, objectToOffers, OFFERS_UNSUBSCRIBE_PURPOSE } from "@/lib/conversion";
import { accountNoticeText } from "@/lib/conversion/notice";

export type OffersLinkState = { ok?: true; error?: "invalid_link" } | undefined;

/** The unsubscribe page of the advice and offers e-mails (signed link, no sign-in). */
export async function offersUnsubscribeAction(_prev: OffersLinkState, formData: FormData): Promise<OffersLinkState> {
  const userId = readToken(OFFERS_UNSUBSCRIBE_PURPOSE, formString(formData, "t"));
  if (!userId || !(await prisma.user.findUnique({ where: { id: userId }, select: { id: true } }))) return { error: "invalid_link" };
  await objectToOffers(prisma, { userId, via: "email" });
  return { ok: true };
}

export type OffersSettingState = { ok?: "on" | "off" } | undefined;

/** The box of the account page: ticked, the e-mails may go; unticked, the objection. */
export async function offersSettingAction(_prev: OffersSettingState, formData: FormData): Promise<OffersSettingState> {
  const user = await requireUser();
  const on = formString(formData, "offers") === "on";
  if (on) {
    const locale = await getLocale();
    await acceptOffers(prisma, { userId: user.id, locale, text: accountNoticeText(locale) });
  } else {
    await objectToOffers(prisma, { userId: user.id, via: "account" });
  }
  revalidatePath("/account");
  return { ok: on ? "on" : "off" };
}
