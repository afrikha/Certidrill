Managed databases remove the operating system and patching work, but four jobs stay with the database engineer: routine maintenance inside the database (statistics, bloat, indexes), recurring exports, version upgrades, and proof that the service meets its availability target. Exam questions describe a team that does these by hand or misses them, and ask for the automated, least-overhead and lowest-risk option: a scheduler in the database or in Google Cloud, a maintenance policy, a tested upgrade path, or an SLO with a burn-rate alert.

<!-- section: routine-maintenance | objectives: 2.5.1 -->
## Routine database maintenance

Google patches the OS and the engine; the **logical** health of your data is your job. What that means per product:

| Product | Maintenance you still own | Tools |
| --- | --- | --- |
| Cloud SQL for PostgreSQL, AlloyDB | Table and index bloat, planner statistics, long autovacuum backlogs | Autovacuum (on by default), `VACUUM`, `ANALYZE`, `REINDEX CONCURRENTLY`, `pg_repack`, `pg_squeeze`, jobs scheduled with `pg_cron` |
| Cloud SQL for MySQL | Fragmented InnoDB tables after mass deletes, stale statistics | `OPTIMIZE TABLE`, `ANALYZE TABLE`, events scheduled with the MySQL Event Scheduler |
| Cloud SQL for SQL Server | Index fragmentation, statistics, integrity checks | `ALTER INDEX ... REORGANIZE` or `REBUILD`, `UPDATE STATISTICS`, `DBCC CHECKDB`, jobs in SQL Server Agent |
| Spanner | Schema changes (adding an index backfills it as a long-running operation); no index rebuild | Schema updates, batch them to shorten the total time |
| Bigtable | Old cell versions and expired data | Garbage collection policies per column family; compactions are automatic |
| Firestore | Expired documents | TTL policies; indexes are managed by the service |

**Scheduling inside the database.** This keeps the job next to the data and needs no extra service:

- **pg_cron** (cron syntax for SQL commands) is supported on Cloud SQL for PostgreSQL (set the flag `cloudsql.enable_pg_cron` to `on`) and on AlloyDB (flag `alloydb.enable_pg_cron`), then `CREATE EXTENSION pg_cron`. Jobs run as background workers and, by default, in the `postgres` database (`cron.database_name` changes that).
- **MySQL Event Scheduler**: set the flag `event_scheduler` to `on` (no restart). Cloud SQL notes that the instance needs an activation policy of `ALWAYS`, otherwise a stopped instance runs no events.
- **SQL Server Agent** is enabled on Cloud SQL for SQL Server: index and statistics maintenance plans run as Agent jobs.

```bash
gcloud sql instances patch orders-pg --database-flags=cloudsql.enable_pg_cron=on
```

```text
-- In psql, connected to the postgres database
CREATE EXTENSION pg_cron;
SELECT cron.schedule('nightly-analyze', '30 2 * * *', 'ANALYZE');
SELECT cron.schedule('weekly-reindex', '0 3 * * 0', 'REINDEX INDEX CONCURRENTLY orders_created_idx');
```

**Rebuilding without blocking.** On PostgreSQL, plain `REINDEX` and `VACUUM FULL` take locks that block writes; `REINDEX ... CONCURRENTLY` rebuilds an index while writes continue, and `pg_repack` or `pg_squeeze` (both supported on Cloud SQL and AlloyDB; `pg_squeeze` needs `alloydb.enable_pg_squeeze` on AlloyDB) remove table bloat online. Run heavy maintenance in a low-traffic window and watch replica lag: on MySQL, a table rebuild is replicated and can delay read replicas.

**Scheduling outside the database.** When the job must call an API (export, restart, resize, clone) or touch several instances, use **Cloud Scheduler** calling the API directly, or calling a Cloud Run function or Workflows that holds the logic.

> **Exam trap.** "Data exports" in a maintenance plan do not replace backups. An export is a logical copy (SQL dump, CSV, Avro) for archiving, moving data or feeding another system; it has no point-in-time recovery and does not restore an instance in place.

<!-- section: scheduled-exports | objectives: 2.5.2 -->
## Scheduling database exports

Built-in scheduling differs by product, and the exam rewards the native option when it exists:

| Product | Native schedule | Otherwise |
| --- | --- | --- |
| Cloud SQL | Automated **backups** only; **no built-in export scheduling** | Cloud Scheduler calls the Cloud SQL Admin API `export` method, directly or through Pub/Sub and a Cloud Run function |
| Spanner | **Backup schedules** (full every 12 hours or more, incremental every 4 hours or more, up to four schedules per database, retention up to one year) | Export = Dataflow job (Spanner to Cloud Storage Avro template), started on a schedule |
| Firestore | **Backup schedules**: one daily and one weekly per database, retention up to 14 weeks, restore to a new database | Managed export to Cloud Storage (`gcloud firestore export`) triggered by a scheduler |
| AlloyDB | Automated backup policy and continuous backup | Logical dump with `pg_dump` from a job host |

**Cloud SQL export facts to know:**

- Only **one import or export** runs at a time per instance; a long export blocks other operations, including the daily automated backup. A second request returns HTTP 409.
- The **instance's service account** (not your user) writes the file: grant it `roles/storage.objectCreator` on the bucket (the SQL dump page names `roles/storage.objectAdmin` or a custom role with `storage.objects.create`); parallel exports also need `storage.objects.list` and `storage.objects.delete`. Requester Pays buckets are not supported.
- **Serverless export** (`--offload`, or `"offload": true` in the API) runs the export on a temporary instance, so the primary keeps its performance and other operations can run meanwhile. It takes longer (at least five minutes) and costs extra.
- Exporting **from a read replica** also keeps the load off the primary.
- A file name ending in `.gz` is compressed: cheaper storage, slower export.
- SQL dump covers whole databases; CSV exports the result of a query.

**Pattern 1: Cloud Scheduler calls the Admin API directly.** No code to maintain. Use an **OAuth** token: Cloud Scheduler accepts OAuth tokens only for `*.googleapis.com` targets (OIDC tokens are for Cloud Run and other services). The job's service account needs a role that contains `cloudsql.instances.export`, and you need `roles/iam.serviceAccountUser` on it to attach it.

```bash
gcloud scheduler jobs create http orders-nightly-export \
  --location=europe-west1 --schedule="0 1 * * *" --time-zone="Europe/Paris" \
  --uri="https://sqladmin.googleapis.com/v1/projects/example-prod/instances/orders-mysql/export" \
  --http-method=POST \
  --oauth-service-account-email=sql-export@example-prod.iam.gserviceaccount.com \
  --message-body='{"exportContext":{"fileType":"SQL","uri":"gs://example-sql-exports/orders.sql.gz","databases":["orders"],"offload":true}}'
```

The message body is static, so every run writes the same object name. Keep history with object versioning or a lifecycle rule on the bucket, or use pattern 2.

**Pattern 2: Cloud Scheduler, Pub/Sub, Cloud Run function.** The function builds a timestamped URI, calls the export, and can loop over several instances or databases. This is the pattern Cloud SQL documentation describes for scheduled exports. Add retries for HTTP 409 (another operation running).

**Spanner exports**: the Dataflow export uses one snapshot of the database, adds a light load, and slows down if CPU exceeds 65 %. **Data Boost** runs it on independent compute so production traffic is not affected; limit Dataflow workers if read latency rises.

```bash
gcloud spanner backup-schedules create nightly-full \
  --instance=orders-prod --database=orders \
  --cron="0 2 * * *" --retention-duration=30d --backup-type=full-backup

gcloud firestore backups schedules create --database='(default)' \
  --recurrence=weekly --day-of-week=SUN --retention=14w
```

> **Exam tip.** "Export every night to Cloud Storage for another team, without slowing the production Cloud SQL instance" → serverless export (or export from a read replica), scheduled with Cloud Scheduler. "Keep a recoverable copy every night" → automated backups, not exports.

<!-- section: managed-upgrades | objectives: 2.5.3 -->
## Upgrades of Google Cloud-managed databases

Three kinds of change, three controls:

| Change | Who triggers it | How you control it |
| --- | --- | --- |
| Maintenance (OS, engine patches, maintenance versions) | Google | Maintenance window, timing (Week 1, Week 2, Week 5), deny periods, self-service maintenance, notifications |
| Minor version (Cloud SQL MySQL 8.0.35 and later, AlloyDB PostgreSQL minor) | Google, during scheduled maintenance (for Cloud SQL MySQL, once automatic minor upgrades are enabled; never during self-service maintenance) | Same as maintenance; Cloud SQL MySQL automatic minor upgrades can't be disabled once enabled, MySQL 8.0 can't be downgraded, and 8.0.34 or earlier needs a manual minor upgrade (`--database-version`) |
| Major version (MySQL 8.0 to 8.4, PostgreSQL 15 to 17, SQL Server version) | You | In-place major version upgrade, or migration to a new instance |
| Edition (Cloud SQL Enterprise to Enterprise Plus) | You | In-place edition upgrade with near-zero downtime |

**Cloud SQL maintenance controls** (details of windows in the capacity and availability chapter):

- **Self-service maintenance** applies the latest maintenance version now, for example to get a security fix before the scheduled date: `gcloud sql instances patch INSTANCE --maintenance-version=VERSION`. It can update a primary and its read replicas together, and deny maintenance periods do not block it.
- **Reschedule** a planned event: `gcloud sql reschedule-maintenance INSTANCE --reschedule-type=IMMEDIATE | NEXT_AVAILABLE_WINDOW | SPECIFIC_TIME`, at least 24 hours before it; up to 28 days for Week 1 or Week 2 timing, 7 days for Week 5.
- **Deny maintenance periods** (1 to 90 days, can recur yearly) cover peak business periods; they cannot be set if the maintenance version is more than 12 months old.
- **Test before production**: give non-production instances Week 1 timing and production Week 5, so fixes reach production after a month of soak time (gcloud flag `--maintenance-release-channel`: `preview`, `production` or `week5`). Enterprise Plus can rehearse with `--simulate-maintenance-event`.
- Downtime: Enterprise a few minutes per instance (connectivity loss under 60 seconds on average); Enterprise Plus under 1 second.

**Cloud SQL in-place major version upgrade:**

```bash
gcloud sql instances describe orders-pg --format="value(upgradableDatabaseVersions)"
gcloud sql instances pre-check-major-version-upgrade orders-pg --target-database-version=POSTGRES_17
gcloud sql instances patch orders-pg --database-version=POSTGRES_17
```

- Keeps the instance name, IP address and settings: no connection string change.
- Cloud SQL takes a **pre-upgrade and a post-upgrade backup**. There is no in-place rollback: to go back, restore the pre-upgrade backup to a new instance on the old version.
- The instance is **unavailable during the upgrade** (minutes), even with HA: both VMs are upgraded and automatic failover is suspended. For minimal downtime, migrate to a new instance instead (for example with Database Migration Service).
- MySQL upgrades one major version at a time (no 5.6 to 8.0). PostgreSQL targets are those listed in `upgradableDatabaseVersions`.
- **Rehearse on a clone**: clone production, upgrade the clone, run the application tests, note disk usage.
- **Replicas**: by default upgrade read replicas before the primary; or upgrade the primary with `--include-replicas-for-major-version-upgrade` (gcloud and API only), which recreates the replicas from the post-upgrade backup.
- PostgreSQL: the upgrade **deletes logical replication slots** (pglogical, Datastream, other CDC consumers): record them and recreate them afterwards. Drop or upgrade unsupported extensions first.

**Edition upgrade** (Enterprise to Enterprise Plus) is done in place with near-zero downtime and keeps the configuration; it unlocks data cache, under-1-second maintenance, PITR logs up to 35 days, read pools, advanced DR and Managed Connection Pooling.

```bash
gcloud sql instances patch orders-pg --edition=enterprise-plus --tier=db-perf-optimized-N-8
```

**Other products:** AlloyDB supports in-place major version upgrade (GA since March 2025), maintenance with under 1 second of primary downtime and no read pool downtime, deny maintenance periods and self-service maintenance. Spanner, Bigtable and Firestore have no engine version for you to manage. Memorystore instances have maintenance windows and can reschedule maintenance.

> **Exam trap.** HA does not make a major version upgrade zero-downtime: the standby is upgraded too and failover is suspended. And "roll back the upgrade" is not an option: the answer is the pre-upgrade backup restored to a new instance, which is why you rehearse on a clone first.

<!-- section: sla-slo | objectives: 2.5.4 -->
## Monitoring database SLAs and SLOs

**SLA** = Google's contractual commitment, with financial credits if missed. **SLO** = your internal target. **SLI** = the measurement. Your SLO should be at or below what the architecture's SLA allows, and the SLA applies only to covered configurations:

| Service and configuration | Monthly uptime SLA |
| --- | --- |
| Cloud SQL Enterprise with HA | 99.95 % (scheduled maintenance downtime excluded) |
| Cloud SQL Enterprise Plus with HA, or read pool with at least 2 nodes | 99.99 % |
| AlloyDB primary with HA, or read pool with at least 2 nodes | 99.99 % |
| Spanner regional / dual-region and multi-region | 99.99 % / 99.999 % |
| Bigtable single cluster or single-cluster routing | 99.9 % |
| Bigtable multi-cluster routing, fewer than 3 regions / 3 or more regions | 99.99 % / 99.999 % |

Not covered: Cloud SQL shared-core and single-zone instances, and read pools with one node. Pre-GA features are excluded from every SLA. Downtime counts only in whole minutes during which all valid requests fail; you claim credits within 30 days.

**Cloud Monitoring SLO monitoring:**

- Define a **service** and attach SLOs to it: a custom service, or one created from a candidate that Monitoring detects (Cloud Service Mesh, Istio on GKE, App Engine, GKE namespaces, services and workloads, Cloud Run services). Candidates become services only when you choose them.
- **SLI types**: availability (good responses / all responses) and latency (calls under a threshold / all calls). **Request-based** SLIs count events; **windows-based** SLIs count good time intervals (for example, minutes where the instance-up metric is 1 or p99 latency is under the threshold); a latency percentile needs a windows-based SLO.
- **Compliance period**: rolling (1 to 30 days) or calendar.
- **Error budget** = (1 − goal) × eligible events. A 99.9 % monthly goal leaves about 43 minutes of bad time in 30 days.
- **Burn-rate alerting policies** fire when the budget is consumed faster than planned: a fast-burn alert (short lookback) pages, a slow-burn alert (long lookback) opens a ticket.

Good database SLIs come from the client side (application request success and latency) or from service metrics such as Cloud SQL `cloudsql.googleapis.com/database/up`, replica lag, and Spanner or Bigtable request latency. Database Center adds a fleet view of availability and data-protection issues (for example instances without HA or backups) across projects.

> **Exam tip.** "The business needs 99.99 % for a Cloud SQL database" → Enterprise Plus with HA (Enterprise HA is 99.95 %). "Alert before the monthly target is at risk" → an SLO with burn-rate alerting, not a static CPU threshold.

<!-- section: key-points -->
## Key points

- In-database scheduling: `pg_cron` (flags `cloudsql.enable_pg_cron`, `alloydb.enable_pg_cron`), MySQL `event_scheduler` with activation policy `ALWAYS`, SQL Server Agent jobs.
- Online rebuilds: `REINDEX CONCURRENTLY`, `pg_repack`, `pg_squeeze`; plain `REINDEX` and `VACUUM FULL` block writes.
- Cloud SQL has no built-in export schedule: Cloud Scheduler with an OAuth token to the Admin API, or Scheduler, Pub/Sub and a Cloud Run function. One import or export at a time; instance service account needs `roles/storage.objectCreator` (or a role with `storage.objects.create`).
- Serverless export (`--offload`) or export from a replica protects the primary. Spanner and Firestore have native backup schedules.
- Major version upgrade: in place, same IP, pre- and post-upgrade backups, downtime even with HA, no rollback except restore to a new instance, rehearse on a clone, PostgreSQL logical slots dropped.
- Maintenance: self-service maintenance, rescheduling, deny periods (up to 90 days), Week 1 for test and Week 5 for production.
- SLAs: Cloud SQL Enterprise HA 99.95 %, Enterprise Plus HA 99.99 %, AlloyDB HA 99.99 %, Spanner regional 99.99 % and multi-region 99.999 %, Bigtable multi-cluster up to 99.999 %. SLOs with error budgets and burn-rate alerts in Cloud Monitoring.
