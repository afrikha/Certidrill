/**
 * Public sign-up (offers lot A3, decision of 2026-11-13): e-mail and password,
 * then a verification link. Open only while the switch signup.open is on.
 *
 * The account is created when the link is followed, not before: the request
 * (address, password hash, language) waits in signup_request. Following the
 * link asks for the password chosen at sign-up again: the account needs both
 * the mailbox (the link) and the password. So someone who signs up with
 * another person's address cannot get the account even if that person clicks
 * the unsolicited link, and opening the link alone (a mail scanner) changes
 * nothing.
 *
 * The answer is the same whether the address is new or already registered
 * ("check your inbox"), so the form does not reveal who has an account: the
 * owner of an existing address receives a notice with a sign-in link instead.
 */
import { createHash, randomBytes } from "node:crypto";
import type { PrismaClient } from "@prisma/client";
import { z } from "zod";
import { hashPassword, MIN_PASSWORD_LENGTH, verifyPassword } from "@/lib/auth/password";
import { EMAIL_VERIFY_HOURS, sendAccountExistsEmail, sendVerificationEmail } from "@/lib/auth/email";
import { locales } from "@/lib/i18n/config";
import { readSwitches } from "@/lib/settings";
import type { RateLimiter } from "@/lib/security/rate-limit";
import { enqueueSignupNotice } from "@/lib/email/outbox";
import { applyPendingGrants } from "@/lib/business/grants";
import { hasVariantAccount, isDisposableEmail, lockMailbox } from "@/lib/security/email-identity";

export const signupSchema = z.object({
  email: z.string().trim().toLowerCase().max(254).pipe(z.email()),
  password: z.string().min(MIN_PASSWORD_LENGTH).max(256),
  locale: z.enum(locales),
  /** The advice and offers notice (lib/conversion): its box "I do not want these e-mails", and its text as shown. */
  offersOptOut: z.boolean().default(false),
  offersNoticeText: z.string().max(1000).optional(),
  offersConsent: z.boolean().default(false),
  offersConsentText: z.string().max(1000).optional(),
  /** The certification of the page the sign-up came from (its code; checked when the account is made). */
  certification: z
    .string()
    .regex(/^[a-z0-9-]{2,40}$/)
    .optional()
    .catch(undefined),
});

export type SignupResult = "sent" | "closed" | "invalid" | "disposable" | "rate_limited";

export interface Mailer {
  verification: typeof sendVerificationEmail;
  exists: typeof sendAccountExistsEmail;
}

const defaultMailer: Mailer = { verification: sendVerificationEmail, exists: sendAccountExistsEmail };

/** A variant of the address has an account (lib/security/email-identity.ts). */
class VariantAccountError extends Error {}

const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

/** A link on the public address of the site (AUTH_URL), never on the Host header of a request. */
function siteUrl(path: string, base: string | undefined, params: Record<string, string> = {}): string {
  if (!base) throw new Error("AUTH_URL is not configured");
  const url = new URL(path, base);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  return url.toString();
}

export async function signUp(
  db: PrismaClient,
  limiter: RateLimiter,
  raw: {
    email: string;
    password: string;
    locale: string;
    offersOptOut?: boolean;
    offersNoticeText?: string;
    offersConsent?: boolean;
    offersConsentText?: string;
    certification?: string;
  },
  {
    ip,
    daily,
    mailer = defaultMailer,
    base = process.env.AUTH_URL,
    now = new Date(),
  }: { ip: string; /** A second limit per IP over a day (signupDailyLimiter). */ daily?: RateLimiter; mailer?: Mailer; base?: string; now?: Date },
): Promise<SignupResult> {
  if (!(await readSwitches(db)).signupOpen) return "closed";
  const parsed = signupSchema.safeParse(raw);
  if (!parsed.success) return "invalid";
  const { email, password, locale, offersOptOut, offersNoticeText, offersConsent, offersConsentText, certification } = parsed.data;
  // Per IP (scripted sign-ups, several accounts) and per address (mail bombing of one inbox).
  if (!limiter.hit(`signup-ip:${ip}`) || !limiter.hit(`signup:${email}`)) return "rate_limited";
  // An address that lasts an hour would give a new account, and a new free exam, at will.
  if (isDisposableEmail(email)) return "disposable";
  // The daily limit counts only sign-ups that send an e-mail, so that refused
  // tries behind a shared IP (school, office) do not use it up. Without a
  // known IP (no X-Real-IP), it would be one bucket for every visitor: it is
  // not applied, the hourly limits still are.
  if (daily && ip !== "unknown" && !daily.hit(`signup-day:${ip}`)) return "rate_limited";

  // Hashed whether or not the address has an account: the hash takes tens
  // of milliseconds and would otherwise tell the two apart. Both answers
  // also send an e-mail; what remains (one insert) is small next to SMTP.
  const passwordHash = await hashPassword(password);
  // Expired requests are of no use: removed as they are met, no job needed.
  await db.signupRequest.deleteMany({ where: { expiresAt: { lte: now } } });
  const existing = await db.user.findUnique({ where: { email }, select: { locale: true } });
  if (existing) {
    await mailer.exists({ to: email, url: siteUrl("/login", base), locale: existing.locale });
    return "sent";
  }
  // A variant of an address that has an account reaches the same mailbox: the
  // notice goes there, in the language of the form (the account's would tell
  // which account it is), and the page answers as for any address.
  if (await hasVariantAccount(db, email)) {
    await mailer.exists({ to: email, url: siteUrl("/login", base), locale, variant: true });
    return "sent";
  }
  const token = randomBytes(32).toString("base64url");
  await db.signupRequest.create({
    data: {
      email,
      passwordHash,
      locale,
      tokenHash: hashToken(token),
      expiresAt: new Date(now.getTime() + EMAIL_VERIFY_HOURS * 3_600_000),
      offersOptOut,
      offersNoticeText: offersNoticeText ?? null,
      // Both boxes ticked: the objection wins (nothing is sent).
      offersConsent: offersConsent && !offersOptOut && !!offersConsentText,
      offersConsentText: offersConsent && !offersOptOut ? (offersConsentText ?? null) : null,
      certificationCode: certification ?? null,
    },
  });
  await mailer.verification({ to: email, url: siteUrl("/verify-email", base, { token }), locale });
  return "sent";
}

/** What a verification link leads to, without using it (the page that asks for the password). */
export async function peekSignup(db: PrismaClient, token: string, now = new Date()): Promise<{ status: "valid"; email: string } | { status: "invalid" | "expired" }> {
  if (!token) return { status: "invalid" };
  const request = await db.signupRequest.findUnique({ where: { tokenHash: hashToken(token) }, select: { email: true, expiresAt: true } });
  if (!request) return { status: "invalid" };
  if (request.expiresAt <= now) return { status: "expired" };
  return { status: "valid", email: request.email };
}

export type ConfirmResult =
  | { status: "verified" | "exists"; email: string }
  | { status: "invalid" | "expired" | "wrong_password" | "rate_limited" };

/**
 * Creates the account of a verification link, its address verified, once
 * the password chosen at sign-up is given again. A wrong password keeps the
 * link (5 tries per link per 15 minutes, the right one included). The request is deleted in the transaction
 * that creates the account: two submissions at once create it once, and a
 * failure keeps the link.
 */
export async function confirmSignup(
  db: PrismaClient,
  limiter: RateLimiter,
  { token, password }: { token: string; password: string },
  now = new Date(),
): Promise<ConfirmResult> {
  if (!token) return { status: "invalid" };
  const tokenHash = hashToken(token);
  const request = await db.signupRequest.findUnique({ where: { tokenHash } });
  if (!request) return { status: "invalid" };
  if (request.expiresAt <= now) {
    await db.signupRequest.deleteMany({ where: { id: request.id } });
    return { status: "expired" };
  }
  // Counted before the check, so that tries sent at once cannot all pass
  // before the first failure is recorded. The right password ends the link.
  if (!limiter.hit(`confirm:${tokenHash}`)) return { status: "rate_limited" };
  if (!(await verifyPassword(request.passwordHash, password))) return { status: "wrong_password" };
  const { email } = request;
  try {
    // One transaction: if the account cannot be created, the link is kept.
    const created = await db.$transaction(async (tx) => {
      // Deleted first: a concurrent submission waits on this row, then finds it gone.
      const { count } = await tx.signupRequest.deleteMany({ where: { id: request.id } });
      if (count === 0) return false;
      // A variant of this address got an account since the link was sent (two sign-ups at once):
      // rolled back like an account of the address itself (P2002 below). The lock makes two
      // variants confirmed at the same moment wait for each other, so the second one sees the first.
      await lockMailbox(tx, email);
      if (await hasVariantAccount(tx, email)) throw new VariantAccountError();
      const target = request.certificationCode ? await tx.certification.findFirst({ where: { code: request.certificationCode, active: true }, select: { id: true } }) : null;
      const user = await tx.user.create({
        data: {
          email,
          passwordHash: request.passwordHash,
          locale: request.locale,
          emailVerified: now,
          // The advice and offers notice was shown with the form; the box ticked is the objection (lib/conversion).
          ...(request.offersNoticeText && {
            offersNoticeAt: now,
            offersNoticeLocale: request.locale,
            offersNoticeText: request.offersNoticeText,
            ...(request.offersOptOut && { offersOptOutAt: now, offersOptOutVia: "signup" }),
          }),
          // The box "I want the advice and offers", ticked: the consent to R1 to R4, as shown.
          ...(request.offersConsent && request.offersConsentText && { offersConsentAt: now, offersConsentText: request.offersConsentText, offersConsentVia: "signup" }),
          targetCertificationId: target?.id ?? null,
        },
        select: { id: true },
      });
      // Access an organization gave this address before it had an account (formule Entreprise).
      await applyPendingGrants(tx, { userId: user.id, email, now });
      // The owner's notice (ADMIN_NOTIFY_EMAIL) goes with the account: no account, no notice.
      await enqueueSignupNotice(tx, { userId: user.id, now });
      // The other pending sign-ups of this address are void once it has an account.
      await tx.signupRequest.deleteMany({ where: { email } });
      return true;
    });
    if (!created) return { status: "invalid" }; // used meanwhile by a concurrent submission
  } catch (err) {
    // Another link of the same address (or of a variant), or an administrator, was first.
    if (err instanceof VariantAccountError || (err as { code?: string }).code === "P2002") return { status: "exists", email };
    throw err;
  }
  return { status: "verified", email };
}
