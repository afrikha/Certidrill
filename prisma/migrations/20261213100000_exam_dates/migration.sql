-- Exam dates (spec « date d'examen ») : the planned date of the real exam per user and
-- certification, and the preparation e-mails it plans (email_outbox.examDateId).
-- CreateEnum
CREATE TYPE "ExamDateStatus" AS ENUM ('scheduled', 'not_booked', 'declined', 'passed', 'failed', 'unknown_result');

-- CreateEnum
CREATE TYPE "ExamDateSource" AS ENUM ('free_mock_end', 'mock_end', 'dashboard');

-- AlterTable
ALTER TABLE "email_outbox" ADD COLUMN     "examDateId" TEXT;

-- CreateTable
CREATE TABLE "exam_dates" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "certificationId" TEXT NOT NULL,
    "status" "ExamDateStatus" NOT NULL,
    "examDate" DATE,
    "emailsOptIn" BOOLEAN NOT NULL DEFAULT false,
    "optInAt" TIMESTAMP(3),
    "optInLocale" TEXT,
    "optInText" TEXT,
    "optOutAt" TIMESTAMP(3),
    "optOutVia" TEXT,
    "currency" TEXT NOT NULL DEFAULT 'eur',
    "source" "ExamDateSource" NOT NULL,
    "followUpAnswer" TEXT,
    "followUpAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "exam_dates_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "exam_dates_certificationId_status_idx" ON "exam_dates"("certificationId", "status");

-- CreateIndex
CREATE UNIQUE INDEX "exam_dates_userId_certificationId_key" ON "exam_dates"("userId", "certificationId");

-- CreateIndex
CREATE INDEX "email_outbox_examDateId_idx" ON "email_outbox"("examDateId");

-- AddForeignKey
ALTER TABLE "exam_dates" ADD CONSTRAINT "exam_dates_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "exam_dates" ADD CONSTRAINT "exam_dates_certificationId_fkey" FOREIGN KEY ("certificationId") REFERENCES "certification"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "email_outbox" ADD CONSTRAINT "email_outbox_examDateId_fkey" FOREIGN KEY ("examDateId") REFERENCES "exam_dates"("id") ON DELETE CASCADE ON UPDATE CASCADE;

