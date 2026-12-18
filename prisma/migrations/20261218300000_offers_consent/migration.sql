-- Advice and offers e-mails, option B (decision of 2026-12-18): explicit consent for R1 to R4.
-- AlterTable
ALTER TABLE "signup_request" ADD COLUMN     "offersConsent" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "offersConsentText" TEXT;

-- AlterTable
ALTER TABLE "user" ADD COLUMN     "offersConsentAt" TIMESTAMP(3),
ADD COLUMN     "offersConsentText" TEXT,
ADD COLUMN     "offersConsentVia" TEXT;

