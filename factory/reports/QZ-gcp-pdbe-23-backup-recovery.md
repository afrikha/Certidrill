# QZ-gcp-pdbe-23-backup-recovery — report

File: `content/gcp-pdbe/quizzes/23-backup-recovery.yaml` (10 questions, 8 single + 2 multi, English only). Check: `npx tsx factory/check-quiz.ts gcp-pdbe 23-backup-recovery` → 0 problem(s), 0 warning(s).

Objectives: 2.3.1 (q1, q5, q9), 2.3.2 (q3, q7), 2.3.3 (q2, q8, q10), 2.3.4 (q4, q6). Topics chosen to avoid the bank: Cloud SQL default retained backups, Firestore PITR window, PostgreSQL import roles, Bigtable edition backup retention, Spanner backup copies, Bigtable intersection GC (the bank tests union), Spanner export at a past timestamp, AlloyDB cross-region on-demand backups, Spanner drop protection + backup schedule on an old database, Spanner dual-region + version retention.

## Chapter issues (against the current docs, fetched 2026-12-01)

- **Cloud SQL on-demand backups**: chapter says "kept until you delete them". *Cloud SQL backups overview* says standard on-demand backups are kept until deleted manually **or until the instance or project is deleted** (unless retained backups / final backup apply). Worth the nuance next to the existing exam trap.
- **Cloud SQL backups overview** now frames backups as "backup options" (standard vs enhanced): enhanced backups give retention up to 10 years, cross-region vaults, final backups 1–10 years. The chapter's "final backup 1–365 days" is the standard-backup range only.
- **Bigtable row**: *Editions overview* says Enterprise Plus can extend **automated** backup retention to 365 days (Enterprise: 90); the chapter mentions 365 only for on-demand backups. Restores can also target another region or project (destination instance must exist).
- **Spanner backup schedules**: the default schedule (daily full, 7 days) applies only to databases created after it was enabled and takes 24 hours to become active; the chapter's "new databases get a default daily full backup" is right but the "existing databases get none" trap is worth an Exam trap.
- **Spanner PITR**: the PITR page states it doesn't protect against deleting the whole database and recommends deletion protection (`--enable-drop-protection`, gcloud/API only, not the console). The chapter doesn't mention database deletion protection.
- **Import/export page inconsistency** (*Best practices for importing and exporting data*, PostgreSQL): it says serverless exports let other operations run, and also that a serverless export blocks other operations from starting. Avoided in the quiz; the chapter doesn't take a position.

## Doubts / unverified

- AlloyDB cross-region location for on-demand backups: documented on *Data backup and recovery overview* without a Preview label (only cross-region failover backups are Preview); treated as GA in q8.
- Spanner multi-region RPO 0 is not stated explicitly on the configurations page (dual-region is); q10 therefore uses a dual-region configuration.
- Spanner `version_retention_period = '12h'` (q7) relies on the documented hour/day units; the export-at-timestamp limit is inferred from `earliest_version_time` on the PITR page.
