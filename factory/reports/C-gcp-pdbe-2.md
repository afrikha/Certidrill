# C-gcp-pdbe-2 — course report (2026-11-30)

## Result
- 4 chapters, English only: `21-access-management` (6 sections + key points), `22-monitoring-troubleshooting` (5 + key points), `23-backup-recovery` (4 + key points), `24-cost-performance` (5 + key points). About 2,000–2,100 words each (code and tables included).
- `npm run content:validate -- --cert gcp-pdbe --course --chapters …` → 0 problem(s) for each chapter.
- `npx tsx factory/check-cert.ts gcp-pdbe 21-… 22-… 23-… 24-…` → referential OK, course problems 0 (46/46 objectives covered across all chapters).

## Facts verified on docs.cloud.google.com (2026-11-30)
Cloud SQL IAM roles and IAM database authentication (flags, user name format, 200 groups, 12,000 logins/min, `generate-login-token`, `--auto-iam-authn`), password policies, org policy constraints; AlloyDB IAM authn and Auth Proxy roles; Spanner IAM roles and fine-grained access control (gcloud condition syntax); Bigtable, Firestore and Memorystore for Valkey roles; Query Insights Enterprise vs Enterprise Plus table, index advisor, pgAudit, MySQL audit plugin, Cloud SQL recommenders (Recommender page), Cloud SQL metric names, Spanner CPU maximums (65/45/90 %), lock statistics tables and retention, cancel_query; Cloud SQL quotas, quota adjuster, quota alerts; Cloud SQL backups, final/retained backups, PITR retention per edition (Enterprise 1–7 d, Enterprise Plus 1–35 d default 14), export/import commands and serverless export; AlloyDB continuous backup; Spanner backups, schedules, PITR (1 h default, 7 d max), import/export; Bigtable backups (standard/hot, retention, automated daily 7 d), GC policies, editions (launched 2026-04-22), app profiles, replication, autoscaling and gcloud flags; Firestore backups, PITR, TTL; Cloud SQL editions table, read pools (GA 2025-09-08) and read pool autoscaling (GA 2025-11-14); AlloyDB read pool scaling and columnar engine; Spanner editions, managed autoscaler and gcloud flags, compute capacity, Data Boost; CUDs Cloud SQL 25/52 %, Spanner 20/40 %, Bigtable 20/40 %; log-based alerts; `gcloud monitoring policies create --policy-from-file`.

## Doubts
- **AlloyDB read pool autoscaling**: Preview in the release notes (2025-11-20), no GA entry found; the chapter says Preview, not a valid answer. Recheck before writing questions.
- **Cloud SQL automated backup retention range**: the docs say 1–365 in the API section but also that gcloud can't go below the default of 7; the chapter says "7 by default, configurable (up to 365)" without a minimum.
- **Cloud SQL backup docs** also mention backup options with hourly/weekly/monthly schedules and 1–10-year retention (apparently enhanced backups / Backup and DR); not detailed in the chapter.
- **Database Center**: overall launch stage not stated on its overview page; mentioned only descriptively.
- Not fetched (site errors), written from general knowledge and kept generic: Bigtable Dataflow export formats (SequenceFile, Avro, Parquet), Spanner `FORCE_INDEX`/`STORING` syntax, `ALTER DATABASE … SET OPTIONS (version_retention_period = '7d')`, Cloud SQL storage cannot be decreased (also stated in the profile), stopped Cloud SQL instance still billed for storage and IPs, HA doubling compute cost.
- Bigtable "Node quota of the project": exact quota scope (per zone) not verified, so left generic.
- Cloud SQL cross-region replication/advanced DR details belong mostly to chapters 11 and 41; chapter 24 only summarizes them.
