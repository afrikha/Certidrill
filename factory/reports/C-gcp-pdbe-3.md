# C-gcp-pdbe-3 — course report (2026-11-30)

## Result
- `content/gcp-pdbe/course/chapters/25-automation.en.md` (≈2,170 prose words): 2.5.1–2.5.4.
- `content/gcp-pdbe/course/chapters/31-migration-replication.en.md` (≈1,980): 3.1.1–3.1.4.
- `content/gcp-pdbe/course/chapters/41-ha-deployment.en.md` (≈2,080): 4.1.1–4.1.6.
- `npx tsx factory/check-cert.ts gcp-pdbe 25-automation 31-migration-replication 41-ha-deployment` → 0 problems (all chapters: 0); `content:validate --course` → 46/46 objectives, 0 problems.

## Sources verified (WebFetch on docs.cloud.google.com / cloud.google.com, plus local `gcloud` 570.0.0 `--help` for command syntax)
Cloud SQL replication, HA, configure HA, advanced DR (intro + use), maintenance, in-place major version upgrade (MySQL and PostgreSQL), editions intro, import/export, read pools, replication lag, external replica, logical replication, extensions, flags, SQL Server features, SLA; Cloud SQL and MySQL release notes; AlloyDB overview, cross-region replication (about + work with), maintenance, extensions, release notes, SLA; Spanner instance configurations, CPU utilization, backups, export, managed autoscaler, migration overview/tools, MySQL fallback (Spanner_to_SourceDb); Bigtable replication, failovers, HBase replication, SLA; Memorystore for Valkey HA; Firestore backups, MongoDB-compatibility migration; DMS overview, supported databases, pricing, MySQL connectivity, SQL Server guide, PostgreSQL FAQ, source configuration, promotion; Datastream overview; Oracle Database@Google Cloud overview; Cloud Scheduler auth; Cloud Monitoring SLO concepts and Cloud SQL metric list; Infrastructure Manager overview; Database Center overview.

## Doubts and choices
- **Advanced DR engines**: gcloud help says `--failover-dr-replica-name` is "only available for MySQL and PostgreSQL", but the Sep 2026 release notes describe SQL Server write endpoints with switchover/replica failover. The chapter states no engine list for advanced DR.
- **Write endpoint requirements**: the DR intro says it is generated for Enterprise Plus instances "with private IP"; release notes say DNS automation is GA on PSC instances; the replica must be on the new network architecture. Chapter says "Cloud DNS API enabled, Enterprise Plus with private IP (or Private Service Connect)".
- **Major version upgrade precheck**: MySQL page and Jun 2026 release note call the MySQL precheck Preview (beta command on that page); the PostgreSQL page and gcloud 570 show a GA `gcloud sql instances pre-check-major-version-upgrade`. The chapter example uses a PostgreSQL target only; question writers should not make the MySQL precheck a correct answer.
- **AlloyDB switchover** (`gcloud alloydb clusters switchover`): no launch stage found on the pages read (command is in the GA track). Cross-region failover (`alpha ... promote --failover`) and write endpoints are Preview (2026-07-27) and are labelled so.
- **Read pool autoscaling**: GA for Cloud SQL MySQL (2025-11-14) and SQL Server (2026-11-04); PostgreSQL not checked. AlloyDB read pool autoscaling Preview (2025-11-20) — labelled Preview.
- **Maintenance timing mapping**: the docs name Week 1 / Week 2 / Week 5; gcloud uses `preview` / `production` / `week5`. The one-to-one mapping is not stated explicitly; the chapter lists both without asserting it.
- **Cloud Scheduler direct call to the Cloud SQL Admin API** (pattern 1): composed from the Scheduler OAuth rule and the Admin API `export` method; Cloud SQL docs describe the Scheduler + Pub/Sub + Cloud Run function pattern. The exact role for the scheduler service account is given as "a role that contains `cloudsql.instances.export`" (not verified which predefined roles other than Cloud SQL Admin hold it).
- **DMS PostgreSQL**: standard continuous jobs use pglogical; a `pgnative` method exists for quick-start migrations (`--use-postgres-native` in gcloud) — not covered in the chapter beyond pglogical.
- **DMS "demote-destination"** gcloud command exists, but no docs found explaining it; the chapter avoids saying promotion can never be undone.
- **Oracle fallback**: no Google service replicates back into Oracle (Datastream destinations are BigQuery/Cloud Storage, DMS has no reverse). The chapter names Oracle GoldenGate as an example third-party option (GoldenGate is listed among Oracle Database@Google Cloud products).
- **Terraform snippet** (text fence): argument names from memory of the google provider (`settings.edition`, `availability_type`, `backup_configuration`, `ip_configuration`, `maintenance_window`, `deletion_protection`); the registry page did not return verifiable content.
- **SLO monitoring page** claims "the highest value you can set is 99.9 %" for an SLO goal — looks wrong/garbled; not used.
- Spanner SLA Stockholm and Bigtable Stockholm exceptions omitted from the course tables.
