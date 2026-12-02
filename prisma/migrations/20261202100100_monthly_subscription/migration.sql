-- AlterTable
ALTER TABLE "payment" ADD COLUMN     "stripeSubscriptionId" TEXT;

-- CreateTable
CREATE TABLE "subscription" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "billingCustomerId" TEXT NOT NULL,
    "planId" TEXT NOT NULL,
    "certificationId" TEXT NOT NULL,
    "stripeSubscriptionId" TEXT NOT NULL,
    "checkoutId" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "currentPeriodEnd" TIMESTAMP(3),
    "cancelAtPeriodEnd" BOOLEAN NOT NULL DEFAULT false,
    "endedAt" TIMESTAMP(3),
    "stripeUpdatedAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "subscription_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "subscription_stripeSubscriptionId_key" ON "subscription"("stripeSubscriptionId");

-- CreateIndex
CREATE INDEX "subscription_userId_certificationId_idx" ON "subscription"("userId", "certificationId");

-- CreateIndex
CREATE INDEX "subscription_checkoutId_idx" ON "subscription"("checkoutId");

-- CreateIndex
CREATE INDEX "payment_stripeInvoiceId_idx" ON "payment"("stripeInvoiceId");

-- CreateIndex
CREATE INDEX "payment_stripeSubscriptionId_idx" ON "payment"("stripeSubscriptionId");

-- AddForeignKey
ALTER TABLE "subscription" ADD CONSTRAINT "subscription_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "subscription" ADD CONSTRAINT "subscription_billingCustomerId_fkey" FOREIGN KEY ("billingCustomerId") REFERENCES "billing_customer"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "subscription" ADD CONSTRAINT "subscription_planId_fkey" FOREIGN KEY ("planId") REFERENCES "plan"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "subscription" ADD CONSTRAINT "subscription_certificationId_fkey" FOREIGN KEY ("certificationId") REFERENCES "certification"("id") ON DELETE RESTRICT ON UPDATE CASCADE;


-- The offer on sale becomes a monthly subscription per certification, renewed
-- automatically until cancelled. It starts at the price of the Pass, plan and
-- certification prices alike (data: changed later in Administration → Droits,
-- then npm run stripe:sync-prices). The 90-day Pass is no longer sold: the
-- Passes already bought or granted stay valid until their end.
INSERT INTO "plan" ("id", "code", "kind", "amountCents", "currency", "taxBehavior", "interval", "durationDays", "minSeats", "examQuota", "active")
SELECT 'plan_cert_monthly', 'cert_monthly', 'monthly', "amountCents", "currency", "taxBehavior", 'month', NULL, NULL, NULL, true
FROM "plan" WHERE "code" = 'pass_90'
ON CONFLICT ("code") DO NOTHING;

-- Fallback for a database whose pass_90 was removed: the plan exists but is
-- not on sale (inactive) until its price is checked in Administration and it is
-- activated, so that no default price is ever sold by mistake.
INSERT INTO "plan" ("id", "code", "kind", "amountCents", "currency", "taxBehavior", "interval", "durationDays", "minSeats", "examQuota", "active")
VALUES ('plan_cert_monthly', 'cert_monthly', 'monthly', 1900, 'eur', 'inclusive', 'month', NULL, NULL, NULL, false)
ON CONFLICT ("code") DO NOTHING;

INSERT INTO "plan_price" ("id", "planId", "certificationId", "amountCents", "currency", "updatedAt")
SELECT 'pp_monthly_' || pp."certificationId", 'plan_cert_monthly', pp."certificationId", pp."amountCents", pp."currency", CURRENT_TIMESTAMP
FROM "plan_price" pp JOIN "plan" p ON p."id" = pp."planId"
WHERE p."code" = 'pass_90'
ON CONFLICT ("planId", "certificationId") DO NOTHING;

UPDATE "plan" SET "active" = false WHERE "code" = 'pass_90';
