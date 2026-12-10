-- Formule Entreprise: quote requests (/business), organizations and business grants,
-- and e-mails about a quote request (no account: email_outbox.userId becomes optional).
-- CreateEnum
CREATE TYPE "QuoteStatus" AS ENUM ('new', 'contacted', 'won', 'lost');

-- AlterEnum
ALTER TYPE "EntitlementSource" ADD VALUE 'business';

-- AlterTable
ALTER TABLE "email_outbox" ADD COLUMN     "quoteRequestId" TEXT,
ALTER COLUMN "userId" DROP NOT NULL;

-- CreateTable
CREATE TABLE "quote_requests" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "company" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "employees" INTEGER NOT NULL,
    "certifications" TEXT[],
    "allCertifications" BOOLEAN NOT NULL DEFAULT false,
    "durationMonths" INTEGER,
    "message" TEXT,
    "locale" TEXT NOT NULL,
    "status" "QuoteStatus" NOT NULL DEFAULT 'new',
    "notes" TEXT,
    "consentAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "quote_requests_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "organizations" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "contact" TEXT,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "organizations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "business_grant" (
    "id" TEXT NOT NULL,
    "organizationId" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "certificationId" TEXT NOT NULL,
    "startsAt" TIMESTAMP(3) NOT NULL,
    "endsAt" TIMESTAMP(3) NOT NULL,
    "revokedAt" TIMESTAMP(3),
    "entitlementId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "business_grant_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "quote_requests_status_createdAt_idx" ON "quote_requests"("status", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "organizations_name_key" ON "organizations"("name");

-- CreateIndex
CREATE UNIQUE INDEX "business_grant_entitlementId_key" ON "business_grant"("entitlementId");

-- CreateIndex
CREATE INDEX "business_grant_email_idx" ON "business_grant"("email");

-- CreateIndex
CREATE UNIQUE INDEX "business_grant_organizationId_email_certificationId_key" ON "business_grant"("organizationId", "email", "certificationId");

-- AddForeignKey
ALTER TABLE "email_outbox" ADD CONSTRAINT "email_outbox_quoteRequestId_fkey" FOREIGN KEY ("quoteRequestId") REFERENCES "quote_requests"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "business_grant" ADD CONSTRAINT "business_grant_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "organizations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "business_grant" ADD CONSTRAINT "business_grant_certificationId_fkey" FOREIGN KEY ("certificationId") REFERENCES "certification"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "business_grant" ADD CONSTRAINT "business_grant_entitlementId_fkey" FOREIGN KEY ("entitlementId") REFERENCES "entitlement"("id") ON DELETE SET NULL ON UPDATE CASCADE;

