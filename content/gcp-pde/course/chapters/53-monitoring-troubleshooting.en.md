A pipeline in production needs eyes on it: is it running, is it late, is it about to hit a quota, why did it fail, and why is the bill higher this month. This chapter covers observability of data processes with Cloud Monitoring, Cloud Logging and the BigQuery **Monitoring** page (the guide's "BigQuery admin panel"), monitoring planned usage, troubleshooting error messages, billing issues and quotas, and managing jobs, queries and reservations. Log Analytics is now **Observability Analytics**.

<!-- section: observability | objectives: 5.4.1 -->
## Observability of data processes

| Signal | Where | Examples |
| --- | --- | --- |
| **Metrics** | Cloud Monitoring (dashboards, alerting policies, notification channels) | Dataflow system lag and data freshness, Pub/Sub undelivered messages and oldest unacked message age, BigQuery slot usage, Airflow task failures and environment health, Bigtable CPU |
| **Logs** | Cloud Logging (Logs Explorer, log-based metrics, sinks, Observability Analytics for SQL on logs) | Dataflow worker errors, Spark driver output, Airflow task logs, Cloud Audit Logs for BigQuery jobs |
| **Job metadata** | BigQuery `INFORMATION_SCHEMA` views | Every job's bytes billed, slot-milliseconds, duration, errors, reservation used |
| **Product UIs** | Dataflow job page, Airflow UI, Spark history server, BigQuery Monitoring page | Step bottlenecks, task states, stages, slot charts |

The BigQuery **Monitoring** page (console, BigQuery > Monitoring) has two tabs:

| Tab | Shows | Notes |
| --- | --- | --- |
| **Operational health** | Organization-wide view by location, reservation and project: slot usage, shuffle usage, job concurrency, errors by type, job duration, bytes processed, total storage | Needs reservations in an administration project; does not monitor on-demand workloads |
| **Resource utilization** | Historical charts: reservation slot usage, idle slots, baseline and autoscaled slots, job slot usage, bytes processed, concurrency, duration, shuffle | On-demand and capacity workloads; up to 30 days |

Viewing it at organization level needs BigQuery Resource Viewer and BigQuery Metadata Viewer on the organization; a project view needs `bigquery.jobs.listAll` on the project. Charts are built on `INFORMATION_SCHEMA.JOBS`, `JOBS_TIMELINE`, `RESERVATIONS` and `RESERVATION_CHANGES`.

```sql
-- Most expensive queries of the last 7 days in the US multi-region
SELECT user_email, job_id, total_bytes_billed / POW(1024, 4) AS tib_billed,
       total_slot_ms / 1000 / 3600 AS slot_hours, reservation_id
FROM `region-us`.INFORMATION_SCHEMA.JOBS_BY_PROJECT
WHERE creation_time > TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 7 DAY)
  AND job_type = 'QUERY' AND state = 'DONE'
ORDER BY total_bytes_billed DESC
LIMIT 20;
```

Alerting patterns:

| Need | Configuration |
| --- | --- |
| Streaming Dataflow job falls behind | Alert on system lag or data freshness above a threshold |
| Pub/Sub subscribers cannot keep up | Alert on oldest unacked message age |
| A pipeline logs an error | Log-based alert, or log-based metric with an alerting policy |
| A daily job did not run | Absence condition on its success metric, or Airflow SLA/failure callbacks |
| Who ran or changed what | Cloud Audit Logs: Admin Activity always on; Data Access logs for BigQuery are on by default |
| Analyze logs with SQL or keep them long term | Sink to BigQuery, or an Observability Analytics-enabled log bucket with a linked dataset |

> **Exam trap.** A streaming job in **Running** state can still be failing its purpose. Status says the job exists; lag, freshness and backlog say whether it keeps up.

<!-- section: planned-usage | objectives: 5.4.2 -->
## Monitoring planned usage

Planned usage is what you expect to consume (slots, bytes, quota, budget); monitoring it means comparing actual against plan and acting before a limit is reached.

| What to watch | Tool | Action |
| --- | --- | --- |
| Spend against budget | **Cloud Billing budgets** with threshold alerts on actual and forecasted spend; Pub/Sub notifications for automation | Investigate, or automate a reaction from the Pub/Sub message |
| Cost per team, project, label, SKU | **Cloud Billing export to BigQuery** (detailed usage cost), reports, labels on jobs and resources | Chargeback, find the driver of growth |
| Slot usage against reservation baseline and maximum | Resource utilization tab, `INFORMATION_SCHEMA.JOBS_TIMELINE`, slot estimator | Resize baseline, adjust autoscaling maximum, buy commitments |
| BigQuery bytes per user or project against custom quotas | Custom quotas plus `INFORMATION_SCHEMA.JOBS` | Raise the quota or optimize queries |
| Service quotas (CPUs for Dataflow, API rates) | **Cloud Quotas** page and quota usage metrics, quota alerts | Request an increase before the planned peak |
| Storage growth | `INFORMATION_SCHEMA.TABLE_STORAGE`, Cloud Storage metrics | Expiration, lifecycle rules, storage billing model |
| Optimization opportunities | Recommender (partitioning and clustering, slot and commitment recommendations, idle resources) | Apply recommendations |

Labels make usage attributable: job labels (`bq query --label=team:finance`) appear in the billing data of the job, and dataset labels in storage billing data only; table and view labels are not in billing data, and under capacity pricing job labels can't attribute job costs in Cloud Billing Reports (use `INFORMATION_SCHEMA.JOBS` instead).

```sql
-- Hourly slot usage of a reservation, to compare with its baseline
SELECT TIMESTAMP_TRUNC(period_start, HOUR) AS hour,
       SUM(period_slot_ms) / (1000 * 3600) AS avg_slots
FROM `region-us`.INFORMATION_SCHEMA.JOBS_TIMELINE_BY_PROJECT
WHERE reservation_id = 'contoso-admin:US.etl-prod'
  AND period_start > TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 14 DAY)
GROUP BY hour
ORDER BY hour;
```

> **Exam tip.** "Be warned before the monthly data budget is exceeded" is a budget alert (with forecasted thresholds). "Make sure no user can scan more than X per day" is a custom quota. "Understand which team drives BigQuery cost" is labels plus billing export or `INFORMATION_SCHEMA.JOBS`.

<!-- section: troubleshooting-errors | objectives: 5.4.3 -->
## Troubleshooting error messages, billing issues and quotas

BigQuery returns an error **reason** with an HTTP code. Know what each means and whether to retry:

| Reason | HTTP | Cause | Fix |
| --- | --- | --- | --- |
| `accessDenied` | 403 | Missing IAM permission, restricted view or row/column policy, missing CMEK or external source permission | Find the permission in audit logs or Policy Analyzer; grant a least-privilege role |
| `billingNotEnabled` | 403 | Project without active billing (sandbox limits) | Enable billing or upgrade from the sandbox |
| `quotaExceeded` | 403 | A BigQuery quota, a custom daily query quota, or the free tier without billing | Read the quota name in the message; reduce scans, adjust custom quotas |
| `rateLimitExceeded` | 403 | Short-term API or job rate limits, queue or concurrency limits (in `jobs.query` and `jobs.getQueryResults`, the same causes are reported as `jobRateLimitExceeded`, HTTP 400) | Slow down, retry with truncated exponential backoff; batch priority for non-urgent queries |
| `resourcesExceeded` | 400 | Query exceeds execution resource limits | Simplify, reduce columns and partitions, more slots |
| `billingTierLimitExceeded` | 400 | On-demand query uses too much CPU per byte scanned (Cartesian joins, heavy UDFs) | Fix the SQL or move to capacity pricing |
| `responseTooLarge` | 403 | Result too large for a response | Write to a destination table, add `LIMIT`, use the Storage Read API or `EXPORT DATA` |
| `notFound` | 404 | Object missing, expired, or **location mismatch** | Check names (case-sensitive) and the job location; restore within time travel |
| `duplicate` | 409 | Resource exists, or `WRITE_EMPTY` on a non-empty table | `IF NOT EXISTS`, `CREATE OR REPLACE`, another write disposition |
| `timeout` | 400 | Query exceeded the 6-hour execution limit | Filter on partition or cluster columns, split the query |
| `stopped` | 499 | Job canceled or past its execution or queue timeout | Raise timeouts, check audit logs for cancellations |
| `backendError` / `internalError` | 503 / 500 | Transient service problem | Retry with truncated exponential backoff and a **new job ID** |

Billing issues:

| Symptom | Likely cause | Check |
| --- | --- | --- |
| BigQuery bill jumps on on-demand | Unpartitioned scans, `SELECT *`, a dashboard refreshing often with owner's credentials | `INFORMATION_SCHEMA.JOBS` sorted by `total_bytes_billed` |
| Capacity bill higher than baseline | Autoscaling slots used often | Resource utilization chart; consider a larger committed baseline |
| Storage cost grows | No expiration, time travel and fail-safe in physical billing, data never reaching long-term | `TABLE_STORAGE` view |
| Dataflow job costs more than expected | Max workers too high, unused streaming job left running | Job metrics (autoscaling), billing export by label |
| A Spark cluster bills all weekend | Persistent cluster without scheduled deletion | Clusters list, `--delete-max-idle` |
| Unexpected network charges | Cross-region reads or egress | Billing export by SKU; colocate compute and data |

Quotas versus limits: a **quota** can be viewed and often raised in Cloud Quotas (CPUs per region, API requests); a **limit** is fixed by design (BigQuery queue sizes, 6-hour query execution). The exam expects you to redesign around a limit and request an increase only for a quota.

> **Exam trap.** A `notFound` error on a dataset that clearly exists usually means the job ran in another **location**: BigQuery jobs run where the data is, and a query cannot join datasets in different regions.

<!-- section: workload-management | objectives: 5.4.4 -->
## Managing jobs, queries and compute capacity

Jobs (queries, loads, extracts, copies) can be listed, inspected and canceled. Canceling stops slot usage, but bytes already processed by an on-demand query may still be billed.

```bash
bq ls -j -a -n 50 contoso-prod                   # recent jobs of all users
bq show -j --location=US bquxjob_1234abcd          # details and errors of one job
bq cancel --location=US bquxjob_1234abcd           # request cancellation
```

```sql
CALL BQ.JOBS.CANCEL('bquxjob_1234abcd');

-- Queries running for more than 30 minutes right now
SELECT job_id, user_email, TIMESTAMP_DIFF(CURRENT_TIMESTAMP(), start_time, MINUTE) AS minutes
FROM `region-us`.INFORMATION_SCHEMA.JOBS_BY_PROJECT
WHERE state = 'RUNNING'
  AND start_time < TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 30 MINUTE);
```

Managing capacity (reservations) without disrupting production:

| Situation | Action |
| --- | --- |
| Reservation saturated, queries queue | Raise the autoscaling maximum or baseline; move batch work to batch priority or another reservation |
| One project dominates a shared reservation | Fair scheduling, project caps, or its own reservation |
| Month-end peak only | Temporarily raise the autoscaling maximum instead of buying baseline |
| Idle reservation capacity in another team | Enable idle slot sharing (same administration project) |
| Move a project to another reservation | Create a new assignment (moves the project); running jobs finish on the old one |
| Test a project on on-demand | Assign it to `none` |
| Roles | BigQuery Resource Admin (`roles/bigquery.resourceAdmin`) manages reservations, commitments and assignments; Resource Editor and Resource Viewer for narrower duties |

Managing other workloads:

- **Dataflow**: update a streaming job in place (compatible changes), **drain** to stop after processing buffered data, **cancel** to stop immediately (in-flight data lost); adjust worker range with autoscaling options.
- **Managed Service for Apache Spark**: resize or autoscale clusters, use job-based clusters, cancel jobs with `gcloud dataproc jobs kill`.
- **Managed Airflow**: pause DAGs, clear and rerun tasks, scale workers (min and max) and the scheduler for the environment's load.

> **Exam tip.** "Long-running ad hoc queries slow down the critical ETL" is solved with capacity isolation (separate reservations or assignments), not by canceling queries by hand.

<!-- section: key-points -->
## Key points

- Observability: Cloud Monitoring metrics and alerts, Cloud Logging (log-based metrics, sinks, Observability Analytics), `INFORMATION_SCHEMA.JOBS` and `JOBS_TIMELINE`, product UIs.
- BigQuery Monitoring page: Operational health (reservations only, organization view) and Resource utilization (on-demand and capacity, 30 days).
- Planned usage: budgets with forecasted alerts, billing export to BigQuery, labels, custom quotas, Cloud Quotas alerts, slot usage against baseline, recommender.
- Error reasons: `accessDenied`, `quotaExceeded`, `rateLimitExceeded` (backoff), `resourcesExceeded`, `billingTierLimitExceeded`, `responseTooLarge`, `notFound` (location), `backendError` (retry with a new job ID).
- Quotas can be raised; limits require redesign.
- Manage jobs with `bq ls -j`, `bq show -j`, `bq cancel`, `BQ.JOBS.CANCEL`; manage capacity with reservations, autoscaling maximum, assignments, `none`, idle sharing; Dataflow drain vs cancel.
