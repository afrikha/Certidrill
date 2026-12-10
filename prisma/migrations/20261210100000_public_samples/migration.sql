-- Sample questions shown with their correction on the public page of a certification (never drawn in an exam).
ALTER TABLE "question" ADD COLUMN "publicSample" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "question" ADD COLUMN "publicSampleOrder" INTEGER;
CREATE INDEX "question_certificationId_publicSample_idx" ON "question"("certificationId", "publicSample");
