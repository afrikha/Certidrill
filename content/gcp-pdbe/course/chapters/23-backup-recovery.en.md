Backup questions start from two numbers: the **recovery point objective** (RPO, how much data you may lose) and the **recovery time objective** (RTO, how long the service may be down). The answer combines the product's automatic backups, its point-in-time recovery (PITR), exports for portability, and replication for the cases backups are too slow for, and then keeps each copy exactly as long as the retention rules require.

<!-- section: backup-options | objectives: 2.3.1 -->
## Automatic and on-demand backups by product

| Product | Automatic backups | On-demand backups | Restore target |
| --- | --- | --- | --- |
| Cloud SQL | Daily, started in a 4-hour window you choose (UTC); 7 kept by default, configurable (up to 365); incremental after the first | Any time, kept until you delete them or the instance is deleted (unless retained) | Same or another instance (overwrites the target's data); PITR creates a new instance |
| AlloyDB | Continuous backup and recovery, on by default (14-day window, 1–35 days), plus automated backup policies (hourly, daily or weekly; default retention 14 days) | Full backups, before risky changes or cluster deletion | Always a new cluster, in the same region as the backup or source |
| Spanner | Backup schedules: full every 12 hours or more, incremental every 4 hours or more (Enterprise and Enterprise Plus); new databases get a default daily full backup kept 7 days, active after 24 hours; existing databases don't | Yes, with an expiration up to 1 year | A new database |
| Bigtable | Automated backup policy per table (daily, default retention 7 days, up to 90 days); standard or hot backups | Yes. Backup retention up to 90 days on Enterprise, up to 365 days on Enterprise Plus (where existing backups can be extended to 365 days) | A new table, in the same or another existing instance |
| Firestore | Scheduled backups: one daily and one weekly schedule per database, retention up to 14 weeks | No (use export or PITR) | A new database |

Cloud SQL details the exam likes:

- Backups are stored by default in a **multi-region** location near the instance; set a custom location (`--backup-location`) only when a regulation requires it.
- Backups are **incremental**: deleting the oldest makes the next one full; you pay for backup storage by size.
- Replicas are not backed up; a promoted replica can't use the primary's backups.
- **Enhanced backups** use Backup and DR Service: backups are managed from a central backup management project into a **backup vault** with enforced retention, granular schedules, and cross-region vaults.
- Deleting an instance: enable `--retain-backups-on-delete` and a **final backup** (`--final-backup`, default retention 30 days; 1–365 days for standard backups, 1 day to 10 years for enhanced backups), and use deletion protection.

```bash
gcloud sql instances patch orders-db \
  --backup-start-time=02:00 --retained-backups-count=30 \
  --enable-point-in-time-recovery --retained-transaction-log-days=7

gcloud sql backups create --instance=orders-db --description="before schema change"
```

Bigtable backup types: **standard** backups are optimized for long-term retention and are incremental; **hot** backups (SSD only) restore straight to production performance and are billed for the full table copy. Copies to another region or project are always standard and kept up to 30 days. Bigtable has no PITR: you can only restore an existing backup.

> **Exam trap.** A backup of a Cloud SQL instance, automated or on-demand, doesn't survive the deletion of the instance by default. If the stem worries about an operator deleting the instance, the answer combines deletion protection with retained backups or a final backup, or enhanced backups in a vault outside the instance's project.

<!-- section: export-import | objectives: 2.3.2 -->
## Export and import

Exports are **logical** copies in an open format. They are slower to restore than backups, but they can be moved to another project, another engine version or another system, and kept independently of the instance.

| Product | Export formats | Mechanism | Notes |
| --- | --- | --- | --- |
| Cloud SQL | SQL dump, CSV (one query); BAK for SQL Server | Cloud SQL writes to Cloud Storage with its own service account | One import or export at a time per instance; it blocks other operations, including automated backups |
| AlloyDB | SQL dump, CSV | To Cloud Storage | Standard PostgreSQL tools (`pg_dump`, `pg_restore`) also work |
| Spanner | Avro (whole database), CSV (one table, no schema) | Dataflow job, transactionally consistent, optionally as of a past timestamp | Import only into a new database; the export runs at medium priority |
| Bigtable | SequenceFile, Avro, Parquet | Dataflow templates | Keep the destination in the same region to avoid transfer cost |
| Firestore | Managed export to Cloud Storage | Whole database or chosen collection groups | Import with `gcloud firestore import`; can export at a PITR timestamp |

Cloud SQL export checklist:

1. Grant the **instance service account** (`serviceAccountEmailAddress` from `gcloud sql instances describe`) a Storage role on the bucket.
2. The person running it needs Cloud SQL Editor (export) or Cloud SQL Admin (import).
3. Name the file `.gz` to compress; imports decompress automatically.
4. To protect production performance, export from a **read replica** (frequent small exports) or use **serverless export** (`--offload`): a temporary instance runs the export at extra cost, and takes at least about 5 minutes.
5. Don't use a Requester Pays bucket. For PostgreSQL, create the users referenced by the dump before importing.

```bash
gcloud storage buckets add-iam-policy-binding gs://contoso-db-exports \
  --member=serviceAccount:p123456789-abcd@gcp-sa-cloud-sql.iam.gserviceaccount.com \
  --role=roles/storage.objectAdmin

gcloud sql export sql orders-db gs://contoso-db-exports/orders-2026-11-30.sql.gz \
  --database=orders --offload

gcloud sql import sql orders-restore gs://contoso-db-exports/orders-2026-11-30.sql.gz \
  --database=orders
```

> **Exam trap.** "Back up the database to Cloud Storage" is not what a Cloud SQL backup does: backups are managed by Cloud SQL and restored only into Cloud SQL. When the stem needs a file in a bucket (to load into another system, to hand to an auditor, to keep under a bucket retention policy), the answer is an export.

<!-- section: rto-rpo-pitr | objectives: 2.3.3 -->
## Designing for RTO, RPO and PITR

**PITR by product**

| Product | How PITR works | Window | Granularity and target |
| --- | --- | --- | --- |
| Cloud SQL | Automated backups plus transaction logs (MySQL binary logs, PostgreSQL write-ahead logs) | Enterprise: 1–7 days (default 7); Enterprise Plus: 1–35 days (default 14) | To a timestamp (or MySQL binlog position); always a **new instance** (clone) |
| AlloyDB | Continuous backup and recovery | 1–35 days (default 14) | Microsecond; new cluster in the same region |
| Spanner | `version_retention_period` keeps old versions | Default 1 hour, up to 7 days | Stale read at a past timestamp, export or backup with a past version time; doesn't protect against dropping the database |
| Firestore | PITR when enabled keeps one version per minute | 7 days (1 hour when disabled) | Whole-minute timestamps; stale reads, clone or export at a timestamp |
| Bigtable | None | — | Backups and replication only |

PITR requires automated backups on Cloud SQL. It is on by default for Enterprise Plus whatever the creation method, and for Enterprise only when the instance is created in the console. Logs can be kept on disk or in Cloud Storage; moving them to Cloud Storage frees disk space.

```bash
gcloud sql instances clone orders-db orders-db-pitr --point-in-time='2026-11-30T09:14:00Z'
```

```text
ALTER DATABASE orders SET OPTIONS (version_retention_period = '7d');
```

Against an accidental `DROP` of a whole Spanner database, enable **database deletion protection** (`gcloud spanner databases update orders --instance=orders-prod --enable-drop-protection`, CLI, client libraries or API, not the console); it also blocks deleting the instance until protection is removed, but not deleting the project.

**Matching the design to the objectives**

| Requirement | Design |
| --- | --- |
| RPO 24 hours, RTO hours, lowest cost | Daily automated backups; restore when needed |
| Recover from a bad `DELETE` five minutes ago | PITR to just before the statement into a new instance, then copy the rows back (Spanner and Firestore: stale read at the timestamp) |
| Zone failure: RPO 0, RTO about a minute | Cloud SQL high availability (synchronous standby in another zone); AlloyDB primary with standby; Spanner and Firestore regional by design |
| Region failure: RPO seconds to minutes, RTO minutes | Cloud SQL cross-region replica (Enterprise Plus advanced DR with a DR replica and switchover), AlloyDB secondary cluster, Bigtable replication to another region |
| Region failure: RPO 0 | Spanner dual-region or multi-region (Enterprise Plus), Firestore multi-region |
| Logical corruption replicated everywhere | Replicas don't help: PITR or backups |
| Backups must survive loss of the region | Cloud SQL default multi-region backup location or a cross-region backup vault; AlloyDB cross-region on-demand backups; Spanner or Bigtable backup copies to another region |

> **Exam trap.** Replication protects against infrastructure failure, not against mistakes: a dropped table is dropped on every replica within seconds. A design that lists only high availability and cross-region replicas fails an RPO requirement for human error; it also needs PITR or backups.

> **Exam tip.** PITR restores never overwrite the running database on Cloud SQL, AlloyDB or Spanner. Plan the RTO with the time to create the new instance or cluster, repoint the application (or copy back the affected rows), and validate.

<!-- section: retention | objectives: 2.3.4 -->
## Managing data retention

Retention has two sides: keeping copies **long enough** (regulation, audits, recovery window) and deleting data **on time** (privacy rules, cost).

| Need | Tool |
| --- | --- |
| Keep Cloud SQL automated backups N days | `--retained-backups-count` (one backup per day) |
| Backups nobody can delete early, even an administrator | Enhanced backups in a Backup and DR **backup vault** with enforced minimum retention |
| Keep Spanner backups for a fixed period | Backup expiration (up to 1 year) or a schedule with retention |
| Keep exports for 7 years, immutable | Cloud Storage bucket **retention policy**, locked with Bucket Lock; Object Lifecycle Management moves old files to Coldline or Archive |
| Delete expired documents automatically | Firestore **TTL policy** on one timestamp field per collection group; deletion typically within 24 hours, billed as deletes |
| Delete old cell versions or old data | Bigtable **garbage collection** per column family: max age, max versions, union or intersection |
| Delete old rows in Cloud SQL or AlloyDB | Scheduled job (`DELETE` in batches) or table partitioning with dropped partitions |
| Keep audit logs for the required period | Cloud Logging bucket retention (`_Default` 30 days, configurable); `_Required` 400 days; sink to a bucket with a retention policy |

Bigtable garbage collection is asynchronous: data can remain readable up to a week after it qualifies, so use read filters when stale cells must never be returned. Tables created with `cbt` or `gcloud` keep unlimited versions until you set a policy. Firestore backups don't include TTL policies or Security Rules.

Retention of backups must also follow the data: a restored copy, an export or a backup in another region is in scope for the same deletion obligations.

> **Exam trap.** Bucket Lock is irreversible: once the retention policy is locked, it can't be shortened or removed, and objects can't be deleted before they expire. Choose it only when the stem requires immutability (WORM) for compliance, not just "keep exports for a year".

<!-- section: key-points -->
## Key points

- Cloud SQL: daily automated backups in a 4-hour window, 7 kept by default; on-demand backups until deleted or until the instance is deleted; enhanced backups in Backup and DR vaults; final and retained backups protect against instance deletion.
- AlloyDB continuous backup (1–35 days, default 14) gives microsecond PITR; Spanner keeps backups up to 1 year with full and incremental schedules; Bigtable has standard and hot backups but no PITR; Firestore has daily or weekly schedules up to 14 weeks.
- Exports (SQL, CSV, Avro, managed export) are portable files in Cloud Storage; use a read replica or serverless export to protect performance.
- PITR always restores into a new instance, cluster or database; Cloud SQL log retention is up to 7 days on Enterprise and 35 days on Enterprise Plus; Spanner up to 7 days; Firestore 7 days at minute granularity.
- RPO 0 for zones = HA; for regions = Spanner multi-region or Firestore multi-region; human error needs PITR or backups.
- Retention: backup counts and expirations, vault enforced retention, bucket retention and Bucket Lock, Firestore TTL, Bigtable garbage collection.
