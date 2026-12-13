-- "Not booked yet" (spec « date d'examen » B6, D): when the last stretch of "not booked yet"
-- began (the e-mails N1 and N2 count from it), and when a date was given after it.
-- AlterTable
ALTER TABLE "exam_dates" ADD COLUMN     "bookedAt" TIMESTAMP(3),
ADD COLUMN     "notBookedAt" TIMESTAMP(3);
