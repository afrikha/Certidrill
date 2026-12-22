-- The discovery exam of each certification (lib/exam/discovery.ts): drawn on
-- the first free exam, then given to every free user.
-- CreateTable
CREATE TABLE "discovery_exam" (
    "certificationId" TEXT NOT NULL,
    "blueprintId" TEXT NOT NULL,
    "sections" JSONB NOT NULL,
    "targetTotal" INTEGER NOT NULL,
    "shortfall" INTEGER NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "discovery_exam_pkey" PRIMARY KEY ("certificationId")
);

-- AddForeignKey
ALTER TABLE "discovery_exam" ADD CONSTRAINT "discovery_exam_certificationId_fkey" FOREIGN KEY ("certificationId") REFERENCES "certification"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "discovery_exam" ADD CONSTRAINT "discovery_exam_blueprintId_fkey" FOREIGN KEY ("blueprintId") REFERENCES "blueprint"("id") ON DELETE CASCADE ON UPDATE CASCADE;

