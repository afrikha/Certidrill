/**
 * The back-office page of the advice and offers e-mails (lib/conversion):
 * totals only, never a user, counted by the database. By e-mail: queued,
 * sent, skipped (no longer relevant, objection), clicks (counted by day,
 * without who clicked), and the sent e-mails followed by a purchase of the
 * same certification within 7 days (any certification for R0 without one).
 * Then the notices shown at sign-up and the objections, by where they were made.
 */
import type { PrismaClient } from "@prisma/client";
import { CONSENT_VIA, CONSENTED, CONVERSION_KINDS, OPT_OUT_VIA, type ConsentVia, type ConversionKind, type OptOutVia } from "./index";

/** Days after an e-mail in which a purchase is counted for it. */
export const PURCHASE_DAYS = 7;

export interface KindTotals {
  kind: ConversionKind;
  pending: number;
  sent: number;
  skipped: number;
  clicks: number;
  purchases: number;
}

export interface ConversionStats {
  kinds: KindTotals[];
  /** Accounts shown the notice, and those that object, by where. */
  notices: number;
  objections: Record<OptOutVia, number>;
  /** Consents to R1 to R4 still standing (no objection since), by where they were given. */
  consents: Record<ConsentVia, number>;
}

export async function conversionStats(db: PrismaClient): Promise<ConversionStats> {
  const kinds = [...CONVERSION_KINDS];
  const rows = await db.$queryRaw<{ kind: string; pending: bigint; sent: bigint; skipped: bigint; purchases: bigint }[]>`
    SELECT o."kind",
      count(*) FILTER (WHERE o."status" = 'pending') AS "pending",
      count(*) FILTER (WHERE o."status" = 'sent') AS "sent",
      count(*) FILTER (WHERE o."status" = 'skipped') AS "skipped",
      count(*) FILTER (WHERE o."status" = 'sent' AND EXISTS (
        SELECT 1 FROM "payment" p JOIN "billing_customer" b ON b."id" = p."billingCustomerId"
        WHERE b."userId" = o."userId" AND p."status" = 'paid'
          AND p."paidAt" >= o."sentAt" AND p."paidAt" < o."sentAt" + make_interval(days => ${PURCHASE_DAYS}::int)
          AND (o."payload"->>'certificationId' IS NULL OR p."certificationId" = o."payload"->>'certificationId')
      )) AS "purchases"
    FROM "email_outbox" o
    WHERE o."kind" IN (${kinds[0]}, ${kinds[1]}, ${kinds[2]}, ${kinds[3]}, ${kinds[4]}, ${kinds[5]})
    GROUP BY o."kind"`;
  const clicks = await db.emailClickCount.groupBy({ by: ["kind"], _sum: { clicks: true } });
  const [notices, objections, consents] = await Promise.all([
    db.user.count({ where: { offersNoticeAt: { not: null } } }),
    db.user.groupBy({ by: ["offersOptOutVia"], where: { offersOptOutAt: { not: null } }, _count: { _all: true } }),
    db.user.groupBy({ by: ["offersConsentVia"], where: CONSENTED, _count: { _all: true } }),
  ]);
  return {
    kinds: kinds.map((kind) => {
      const r = rows.find((x) => x.kind === kind);
      return {
        kind,
        pending: Number(r?.pending ?? 0),
        sent: Number(r?.sent ?? 0),
        skipped: Number(r?.skipped ?? 0),
        clicks: clicks.find((c) => c.kind === kind)?._sum.clicks ?? 0,
        purchases: Number(r?.purchases ?? 0),
      };
    }),
    notices,
    objections: Object.fromEntries(OPT_OUT_VIA.map((via) => [via, objections.find((o) => o.offersOptOutVia === via)?._count._all ?? 0])) as Record<OptOutVia, number>,
    consents: Object.fromEntries(CONSENT_VIA.map((via) => [via, consents.find((c) => c.offersConsentVia === via)?._count._all ?? 0])) as Record<ConsentVia, number>,
  };
}
