Operating a managed database means finding the slow query, the lock or the hot key before users notice, and proving who did what. Google Cloud gives each database its own diagnostic tools (Query Insights, index advisor, Spanner statistics tables, Key Visualizer) on top of shared ones (Cloud Monitoring metrics and alerting, Cloud Logging and audit logs, Cloud Quotas, recommenders). This chapter maps each symptom in an exam stem to the tool and the fix.

<!-- section: slow-queries | objectives: 2.2.1 -->
## Slow queries and missing indexes

**Query Insights** (Cloud SQL and AlloyDB) shows database load per normalized query, per tag, per user and per client address, with latency percentiles, sampled query plans and end-to-end traces. Tags written by sqlcommenter (for example from an ORM) tie a query to the application route that issued it. Query Insights has no additional charge.

Cloud SQL for PostgreSQL, by edition:

| Capability | Enterprise | Enterprise Plus |
| --- | --- | --- |
| Metrics retention | 7 days | 30 days |
| Maximum query length stored | 4,500 bytes | 100 KB |
| Query plan samples | Up to 20 per minute | Up to 200 per minute |
| Wait event analysis | No | Yes |
| Index advisor | No | Yes |
| Terminate sessions and long-running transactions from the console | No | Yes |
| Query cardinality | Top 100 queries per day | Top 4,000 queries per minute |

```bash
gcloud sql instances patch orders-db \
  --insights-config-query-insights-enabled \
  --insights-config-record-application-tags \
  --insights-config-record-client-address \
  --insights-config-query-plans-per-minute=20
```

The **index advisor** (Cloud SQL Enterprise Plus with Query Insights enabled; AlloyDB) analyzes the frequent queries and recommends `CREATE INDEX` statements with the estimated impact (high, medium, low), extra storage and number of queries improved. Recommendations appear in Query Insights and in database views; on Cloud SQL for PostgreSQL you can also run the analysis on demand:

```text
SELECT * FROM google_db_advisor_recommend_indexes();
```

Engine tools still matter: `EXPLAIN` and `EXPLAIN ANALYZE` show sequential scans where an index seek was expected, and `pg_stat_statements` ranks statements by total time.

**Spanner**: Query Insights and the query statistics tables find the expensive queries; the query plan shows table scans and back joins. Fix with a secondary index, a `STORING` clause to avoid the back join, or a `FORCE_INDEX` hint. `SPANNER_SYS.OLDEST_ACTIVE_QUERIES` lists running queries, and `CALL cancel_query('<query_id>')` cancels one (best effort).

**Firestore**: a query that needs a composite index fails with an error that links to the index to create; single-field indexes are automatic.

> **Exam trap.** A missing index on a query that runs a full table scan is not fixed by a bigger machine: scaling up hides the symptom and raises the bill. When the stem shows one query dominating load with a sequential scan, the answer is to add the index (index advisor), not to add vCPUs or read replicas.

<!-- section: vitals-audit | objectives: 2.2.2 -->
## Database vitals and audit logging

Cloud Monitoring collects instance metrics without an agent. The Cloud SQL **System Insights** dashboard and the AlloyDB equivalent show them with the history.

| Vital | Cloud SQL metric (`cloudsql.googleapis.com/` prefix) | What a problem looks like |
| --- | --- | --- |
| CPU | `database/cpu/utilization` | Sustained high CPU: inefficient queries, then size |
| Memory | `database/memory/utilization`; `database/memory/components` (usage, cache, free) | Close to the limit: out-of-memory restarts, cache misses. On PostgreSQL, cache plus free under 10 % means a high OOM risk; the usual cause is a high `work_mem` with many active connections |
| Storage | `database/disk/utilization`, `database/disk/bytes_used` | Growth toward the limit; enable automatic storage increase |
| I/O | `database/disk/read_ops_count`, `database/disk/write_ops_count` | Hitting the disk IOPS limit of the machine and disk size |
| Connections | `database/postgresql/num_backends`, `database/mysql/connections_count` | Connection storms: use pooling |
| Locks | `database/postgresql/deadlock_count` | Application transaction design |
| Replication | `database/mysql/replication/seconds_behind_master`, `database/postgresql/replication/replica_byte_lag` | Replicas falling behind the primary |

Spanner: watch `instance/cpu/utilization_by_priority` (high priority) and `instance/cpu/smoothed_utilization`; the recommended maximums are 65 % high-priority CPU for regional instances, 45 % per region for multi-region instances, and 90 % for the 24-hour smoothed CPU. Bigtable: CPU of the cluster and of the **hottest node**, storage utilization per node; a hottest node far above the average means a hotspot.

**Audit logging**

| Log | Default | Content |
| --- | --- | --- |
| Admin Activity audit logs | Always on, can't be disabled | Instance creation, patch and deletion, failover, replica promotion, on-demand backups, IAM changes |
| Data Access audit logs | Off (enable per service; extra cost) | API reads and writes of data and metadata: Cloud SQL export (`DATA_READ`), import, user and database creation or deletion, IAM database logins (`DATA_WRITE`) |
| Cloud SQL for PostgreSQL pgAudit | Off | SQL statements by class (`read`, `write`, `ddl`, `role`...) per instance, database or role |
| Cloud SQL for MySQL audit plugin (`cloudsql_mysql_audit`) | Off | Statements matching audit rules (user, database, object, operation) |

pgAudit is enabled with the flag `cloudsql.enable_pgaudit=on` (the change restarts the instance), then `CREATE EXTENSION pgaudit;` and the `pgaudit.log` setting. Both pgAudit and the MySQL plugin write to Cloud Logging **as Data Access audit logs**, so Data Access logs must be enabled for the project, or nothing appears.

```text
ALTER DATABASE finance SET pgaudit.log = 'read,write';
```

> **Exam trap.** "Record every SELECT on the payroll tables" is not met by Admin Activity logs, which only record configuration changes. It needs database auditing (pgAudit or the MySQL audit plugin) and Data Access audit logs enabled.

<!-- section: quotas | objectives: 2.2.3 -->
## Monitoring and updating quotas

Quotas cap what a project can consume. **Allocation quotas** limit how much of a resource you hold (instances, Spanner nodes); **rate quotas** limit API calls per period; exceeding a rate quota returns HTTP 429.

| Product | Quota or limit to know |
| --- | --- |
| Cloud SQL | Up to 1,000 instances per project on the new network architecture (100 on the old one); **read replicas count as instances**; Admin API per-minute quotas per user and region (for example 180 mutate requests); 64 TB storage per dedicated-core instance; 12,000 IAM logins per minute per instance |
| Spanner | Node (processing unit) quota per project and instance configuration, which varies by project; 100 databases per instance of 1 node or more; 10 TiB of storage per node |
| Bigtable | Node quota of the project; storage per node limits (SSD 5 TB, HDD 16 TB): exceeding the hard limit on one cluster makes writes fail on all clusters of the instance |

Manage quotas in **IAM & Admin > Quotas & System Limits** (or the Cloud Quotas API and `gcloud quotas`):

1. **View** current usage against the value, filtered by service (for example Cloud SQL Admin API).
2. **Alert**: "Create usage alert" builds a Cloud Monitoring alerting policy on the quota usage metrics, with a notification channel. It works only for project-level quotas of services that publish quota metrics: Cloud SQL doesn't, so its quotas get no usage alert this way.
3. **Request an adjustment**: Edit quotas, enter the new value and a justification. Most requests are evaluated automatically; request a few days before the expected growth. You need `serviceusage.quotas.update`.
4. **Quota adjuster**: enabled per project, it watches supported quotas and requests an increase when peak usage approaches the value; it never lowers a quota and needs usage history.

> **Exam tip.** Planned growth (a migration that adds 40 Cloud SQL replicas, a Spanner instance that will triple its nodes for a launch) calls for a quota increase request **before** the event, plus a usage alert where the service publishes quota metrics. Autoscaling can't exceed the quota.

<!-- section: contention | objectives: 2.2.4 -->
## Resource contention

Contention means sessions or requests waiting on a shared resource rather than working.

| Symptom | Where to look | Typical fix |
| --- | --- | --- |
| Queries wait on locks (Cloud SQL, AlloyDB) | Query Insights load graph: "Lock wait" and wait events (Enterprise Plus); `pg_stat_activity` and `pg_locks`; MySQL `information_schema.innodb_trx` | Shorter transactions, consistent lock order, index the filter columns of `UPDATE`/`DELETE`, end idle-in-transaction sessions |
| High CPU and IO wait together | Load graph split into CPU, IO wait, lock wait | Indexes, then a larger machine or the data cache (Enterprise Plus) |
| Too many connections | Connection metrics, errors at connect | Managed Connection Pooling (Cloud SQL Enterprise Plus, AlloyDB) or a client-side pool |
| Spanner lock conflicts and aborted transactions | **Lock insights** and **transaction insights** dashboards; `SPANNER_SYS.LOCK_STATS_TOP_MINUTE` (also `_10MINUTE`, `_HOUR`) with the row key ranges and lock wait seconds | Read-only transactions for reads, small read-write transactions, commit soon after reading, Partitioned DML for bulk updates, no full scans inside read-write transactions |
| Spanner or Bigtable hotspot | **Key Visualizer** heatmap (Spanner, Bigtable, Firestore); Bigtable hot tablets and the hottest-node CPU | Change the key design: no monotonically increasing leading key (timestamps, sequences); use UUIDv4, a hash prefix or field promotion |
| Analytics slowing transactions | Spanner CPU by priority, Bigtable CPU per app profile | Run analytics on Data Boost (Spanner, Bigtable) or on a read replica or read pool (Cloud SQL, AlloyDB) |
| PostgreSQL transaction ID wraparound risk | Cloud SQL high transaction ID utilization recommender (Enterprise Plus only); transaction ID metrics | Vacuum (the recommender suggests `SELECT * FROM google_vacuum_mgmt.pg_fix_wraparound();`), end long-running transactions |

Lock statistics are kept about 6 hours at one-minute granularity, 4 days at 10 minutes and 30 days at one hour.

```text
SELECT CAST(row_range_start_key AS STRING) AS row_range_start_key, lock_wait_seconds, sample_lock_requests
FROM SPANNER_SYS.LOCK_STATS_TOP_10MINUTE
ORDER BY interval_end DESC, lock_wait_seconds DESC;
```

**Recommenders** turn telemetry into actions: Cloud SQL has idle, overprovisioned, underprovisioned, out-of-disk, reliability (no high availability), performance (MySQL open tables and table count, PostgreSQL transaction ID utilization) and security recommenders. **Database Center** shows the fleet across Cloud SQL, AlloyDB, Spanner, Bigtable, Firestore and Memorystore, with health issues such as missing backups or weak availability settings.

> **Exam trap.** Adding Spanner nodes or Bigtable nodes doesn't fix a hotspot: all the traffic still lands on the same split or tablet. When Key Visualizer shows a bright diagonal or a single hot band from a timestamp-first key, the answer is a new key design.

<!-- section: alerting | objectives: 2.2.5 -->
## Alerts on errors and performance metrics

Cloud Monitoring **alerting policies** watch a condition and notify **notification channels** (email, SMS, mobile app, Slack, PagerDuty, webhooks, Pub/Sub).

| Condition type | Use it for | Example |
| --- | --- | --- |
| Metric threshold | A performance metric crosses a value for a duration | Cloud SQL CPU above 80 % for 10 minutes; disk utilization above 85 %; Spanner high-priority CPU above 65 % |
| Metric absence | A metric stops arriving | Replica stops reporting |
| Log-based alert (log match) | A specific log entry appears | `FATAL` errors, failed backup, deleted database in Admin Activity logs |
| Log-based metric + threshold | A count of log entries over time | More than 50 authentication failures in 5 minutes |
| SLO burn rate | The error budget is spent too fast | Availability SLO of an API in front of the database |

A log-based alerting policy has one log match condition, sets a minimum time between notifications and closes incidents automatically after 7 days by default; it can't count entries, so use a **log-based metric** when the alert depends on a rate. Alerting policies can be managed as code:

```bash
gcloud monitoring policies create --policy-from-file=cloudsql-high-cpu.json
```

```json
{
  "displayName": "orders-db CPU above 80 percent",
  "combiner": "OR",
  "conditions": [{
    "displayName": "CPU utilization",
    "conditionThreshold": {
      "filter": "metric.type=\"cloudsql.googleapis.com/database/cpu/utilization\" AND resource.type=\"cloudsql_database\"",
      "comparison": "COMPARISON_GT",
      "thresholdValue": 0.8,
      "duration": "600s",
      "aggregations": [{ "alignmentPeriod": "60s", "perSeriesAligner": "ALIGN_MEAN" }]
    }
  }]
}
```

> **Exam tip.** Alert on what threatens users or data first: storage approaching the limit, replication lag beyond the RPO, failed backups, CPU above the product's recommended maximum. A duration window (for example 10 minutes) avoids pages for short spikes.

<!-- section: key-points -->
## Key points

- Slow queries: Query Insights (Enterprise Plus adds 30-day retention, wait events, more plans and the index advisor), `EXPLAIN`, Spanner query statistics and plans; fix with indexes before scaling.
- Vitals: CPU, memory, disk, IOPS, connections and replication lag metrics in Cloud Monitoring; Spanner high-priority CPU maximums 65 % regional and 45 % multi-region.
- Admin Activity logs are always on; Data Access logs are off by default and are required for pgAudit, the MySQL audit plugin and IAM login auditing.
- Quotas: view, alert (project-level quotas with quota metrics, not Cloud SQL), request increases before planned growth, optionally enable the quota adjuster; Cloud SQL replicas count against the instance quota.
- Contention: lock waits in Query Insights, Spanner lock and transaction insights, Key Visualizer for hotspots, Data Boost or replicas to isolate analytics.
- Alerts: metric threshold, metric absence, log match and log-based metrics, sent to notification channels; manage policies as code.
