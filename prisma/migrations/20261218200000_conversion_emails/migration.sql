-- Advice and offers e-mails (lib/conversion): the notice shown at sign-up, the
-- objection, the certification of the sign-up, and the clicks counted by day.
-- AlterTable
ALTER TABLE "signup_request" ADD COLUMN     "certificationCode" TEXT,
ADD COLUMN     "offersNoticeText" TEXT,
ADD COLUMN     "offersOptOut" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "user" ADD COLUMN     "offersNoticeAt" TIMESTAMP(3),
ADD COLUMN     "offersNoticeLocale" TEXT,
ADD COLUMN     "offersNoticeText" TEXT,
ADD COLUMN     "offersOptOutAt" TIMESTAMP(3),
ADD COLUMN     "offersOptOutVia" TEXT,
ADD COLUMN     "targetCertificationId" TEXT;

-- CreateTable
CREATE TABLE "email_click_count" (
    "kind" TEXT NOT NULL,
    "day" DATE NOT NULL,
    "clicks" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "email_click_count_pkey" PRIMARY KEY ("kind","day")
);

-- AddForeignKey
ALTER TABLE "user" ADD CONSTRAINT "user_targetCertificationId_fkey" FOREIGN KEY ("targetCertificationId") REFERENCES "certification"("id") ON DELETE SET NULL ON UPDATE CASCADE;

