-- Prices in US dollars outside the euro area (lib/billing/zone.ts).
ALTER TABLE "plan" ADD COLUMN "usdAmountCents" INTEGER,
ADD COLUMN "usdStripePriceId" TEXT;

CREATE UNIQUE INDEX "plan_usdStripePriceId_key" ON "plan"("usdStripePriceId");

-- A certification's own price is per currency.
UPDATE "plan_price" SET "currency" = lower("currency");
DROP INDEX "plan_price_planId_certificationId_key";
CREATE UNIQUE INDEX "plan_price_planId_certificationId_currency_key" ON "plan_price"("planId", "certificationId", "currency");

-- The monthly subscription: 19 € in the euro area, 21 $ elsewhere.
UPDATE "plan" SET "usdAmountCents" = 2100 WHERE "code" = 'cert_monthly';
