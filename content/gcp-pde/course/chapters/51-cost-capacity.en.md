Resource questions on the Professional Data Engineer exam trade cost against guaranteed capacity: pay per byte or per slot, keep a Spark cluster running or create one per job, let a critical pipeline compete with ad hoc queries or isolate it. This chapter covers cost minimization per business need, guaranteeing resources for business-critical processes, persistent versus job-based clusters on **Managed Service for Apache Spark** (formerly Dataproc), **BigQuery editions and reservations**, and **interactive versus batch** query jobs.

<!-- section: minimizing-costs | objectives: 5.1.1 -->
## Minimizing costs per business need

Start from the requirement: how fresh must the data be, how fast must queries answer, how often does the job run. Then remove what the requirement does not need.

BigQuery has two compute models:

| Model | Billing | Best for |
| --- | --- | --- |
| **On-demand** | Bytes processed per query (TiB), with a monthly free tier; soft cap of 2,000 slots per project | Spiky, low or unpredictable usage; no capacity planning |
| **Capacity (editions)** | Slot-hours of reservations (baseline + autoscaling), 1-minute minimum by default (fluid scaling removes it); optional 1-year or 3-year commitments on baseline slots | Steady heavy usage, predictable spend, workload isolation |

Levers on BigQuery cost:

| Lever | Effect |
| --- | --- |
| Partition (by date or ingestion time) and cluster tables; require a partition filter | On-demand queries scan fewer bytes |
| Select only needed columns, never `SELECT *` for exploration (use table preview, free) | Columnar storage bills per column read |
| `--dry_run` and `maximum_bytes_billed` | Estimate cost before running; fail queries that would bill more than a limit |
| Custom quotas: query usage per day per project and per user | Hard cap on on-demand bytes processed |
| Materialized views, BI Engine, cached results | Avoid recomputing repeated aggregations |
| Table and partition expiration; long-term storage | Data not modified for 90 consecutive days is billed at the long-term (lower) rate automatically |
| Physical (compressed) vs logical storage billing model, per dataset | Physical billing is cheaper for well-compressed data; time travel and fail-safe bytes are billed |
| Batch loads instead of streaming inserts when latency allows | Batch loading with the shared slot pool is free; the Storage Write API is billed |

```bash
# Estimate, then cap a query
bq query --use_legacy_sql=false --dry_run \
  'SELECT order_id, amount FROM `contoso-prod.sales.orders` WHERE order_date = "2026-11-29"'
bq query --use_legacy_sql=false --maximum_bytes_billed=10000000000 \
  'SELECT order_id, amount FROM `contoso-prod.sales.orders` WHERE order_date = "2026-11-29"'
```

Other services:

| Service | Cost levers |
| --- | --- |
| Dataflow | Autoscaling with a sensible maximum of workers; **FlexRS** for batch jobs that can wait (delayed scheduling, mix of preemptible and regular VMs, lower price); Streaming Engine for streaming; right-size machine types |
| Managed Service for Apache Spark | Ephemeral job clusters, scheduled deletion, autoscaling, Spot secondary workers, serverless batches for occasional jobs |
| Cloud Storage | Storage class by access frequency (Standard, Nearline, Coldline, Archive), Autoclass, lifecycle rules |
| Pub/Sub | Message retention only as long as needed; BigQuery subscription instead of a Dataflow job for plain landing |
| Bigtable | Autoscaling nodes; HDD only for large, rarely-read data |

> **Exam trap.** A budget alert does not stop spending: it notifies. To cap BigQuery on-demand spend, use custom quotas (daily bytes per project or per user) or `maximum_bytes_billed`; to make spend predictable, use reservations.

<!-- section: critical-resources | objectives: 5.1.2 -->
## Ensuring resources for business-critical processes

A critical process must not wait behind ad hoc work or fail because a quota or a shared pool is exhausted.

| Risk | Mitigation |
| --- | --- |
| Critical ETL competes with analysts for on-demand slots in the same project | Separate projects; give the ETL project a **reservation** with **baseline slots** |
| Reservation runs out at month-end peaks | **Autoscaling** up to a maximum; baseline covers the steady load |
| Idle capacity of one team wasted while another waits | Idle slots are shared between reservations of the same administration project (unless `ignore_idle_slots` is set) |
| A noisy project consumes a whole reservation | Fair scheduling between projects; project caps (scheduling policies) limit slots and concurrency per project |
| Load and extract jobs delayed in the free shared pool | Assign `PIPELINE` jobs to a reservation (the loads then lose access to the free pool and use paid slots) |
| Dataflow job cannot scale up | Raise the maximum number of workers; check Compute Engine quotas (CPUs, IP addresses) in the region |
| Spark cluster too small at peak | Autoscaling policy on the cluster; or one cluster per job sized for it |
| Regional quota hit during a backfill | Request quota increases ahead of time; spread the backfill |

```sql
-- Administration project: an Enterprise reservation for production ETL
CREATE RESERVATION `contoso-admin.region-us.etl-prod`
OPTIONS (edition = 'ENTERPRISE', slot_capacity = 500, autoscale_max_slots = 1000);

CREATE ASSIGNMENT `contoso-admin.region-us.etl-prod.etl-assignment`
OPTIONS (assignee = 'projects/contoso-etl', job_type = 'QUERY');
```

> **Exam tip.** "Guaranteed capacity for the nightly pipeline regardless of analyst activity" is a dedicated reservation with baseline slots assigned to the pipeline's project, not a larger on-demand quota.

<!-- section: persistent-vs-ephemeral | objectives: 5.1.3 -->
## Persistent or job-based clusters on Managed Service for Apache Spark

**Managed Service for Apache Spark** is the new name of Dataproc on Compute Engine (clusters) and of Serverless for Apache Spark (serverless batches). The `gcloud dataproc` commands, the Dataproc Jobs API and IAM names keep the old name.

| Option | Use when |
| --- | --- |
| **Ephemeral (job-based) cluster**: created for a job or workflow, deleted at the end | Scheduled batch jobs; each job gets a cluster sized and configured for it; no cost between runs |
| **Workflow template with a managed cluster** | A DAG of Spark/Hadoop jobs on a cluster that exists only during the run |
| **Serverless batches** | Spark jobs with no cluster to manage at all; pay for the job's resources |
| **Persistent cluster** with autoscaling | Interactive notebooks, many short jobs all day, low startup latency needed, long-running services |

Principles for job-based clusters:

- Keep data in **Cloud Storage** (the Cloud Storage connector) and metadata in a managed metastore, not in HDFS on the cluster, so clusters are stateless and disposable.
- Use **scheduled deletion** so forgotten clusters do not run up costs.
- Use **autoscaling policies**, scaling mainly **secondary workers** (which can be Spot VMs); primary workers store HDFS data, so keep them stable.

```bash
gcloud dataproc clusters create nightly-etl \
  --region=europe-west1 \
  --num-workers=2 --num-secondary-workers=8 --secondary-worker-type=spot \
  --delete-max-idle=30m \
  --delete-max-age=6h

gcloud dataproc batches submit pyspark gs://contoso-code/jobs/aggregate.py \
  --region=europe-west1 \
  --deps-bucket=gs://contoso-staging
```

| Scheduled deletion flag | Meaning | Range |
| --- | --- | --- |
| `--delete-max-idle` | Delete after this long without running jobs | 5 minutes to 14 days |
| `--delete-max-age` | Delete this long after creation | 10 minutes to 14 days |
| `--delete-expiration-time` | Delete at a timestamp (ISO 8601) | 10 minutes to 14 days from now |

`--delete-max-idle` can be combined with one of the other two; the first condition met deletes the cluster.

> **Exam trap.** Running every team's jobs on one large persistent cluster is the lift-and-shift habit the exam wants you to drop. When jobs run on a schedule and data is in Cloud Storage, the cost-effective answer is a job-based cluster (or serverless batch) per job, deleted at the end.

<!-- section: editions-reservations | objectives: 5.3.1 -->
## Capacity management with BigQuery editions and reservations

A **slot** is a unit of BigQuery compute. Capacity is bought per **edition** in an **administration project**, split into **reservations**, and given to projects, folders or the organization by **assignments**.

| Feature | Standard | Enterprise | Enterprise Plus |
| --- | --- | --- | --- |
| Compute model | Autoscaling only | Baseline + autoscaling | Baseline + autoscaling |
| Maximum reservation size | 1,600 slots | Quota-based | Quota-based |
| Commitments (1-year, 3-year) | No | Yes | Yes |
| Idle slot sharing, max concurrency target | No | Yes | Yes |
| BI Engine | No | Yes | Yes |
| Create materialized views | No (query existing ones only) | Yes | Yes |
| Managed disaster recovery, Assured Workloads compliance controls | No | No | Yes |
| Monthly SLO | 99.9 % | 99.99 % | 99.99 % |

Key mechanics:

- **Baseline slots** are always allocated and billed; **autoscaling slots** are added up to the maximum when needed and billed only while used. Commitments (50-slot increments) discount baseline slots only.
- **Assignments** are by job type: `QUERY`, `PIPELINE` (load and extract), `CONTINUOUS`, `ML_EXTERNAL`, `BACKGROUND` and its variants, `AUTOMATIC_MATERIALIZED_VIEW_REFRESH`. A project inherits the assignment of its folder or organization unless it has its own. Assigning a project to the special reservation `none` sends its queries back to on-demand.
- Idle slots are shared only inside one administration project, one region and one edition; commitments of one edition cannot fund reservations of another.
- Reservations are regional: a reservation in `region-us` serves only jobs in the US multi-region.

| Requirement | Answer |
| --- | --- |
| Predictable monthly bill, steady 24/7 load | Enterprise reservation with baseline covered by a commitment |
| Unpredictable bursts, no commitment | Autoscaling reservation (baseline 0), or on-demand |
| Production must never be slowed by development | Separate reservations, dev with low max slots; or dev on on-demand |
| BI dashboards need BI Engine or cross-user cache | Enterprise or Enterprise Plus |
| One project in the org must stay on on-demand | Assign it to `none` |
| Cost of a few huge monthly reports with on-demand | Estimate with dry run; compare slot-hours with an autoscaling reservation |

> **Exam trap.** Standard edition is the cheapest but cannot use commitments, baseline slots, idle slot sharing or BI Engine. A stem that needs any of those points to Enterprise (or Enterprise Plus for managed disaster recovery and compliance controls).

<!-- section: interactive-batch | objectives: 5.3.2 -->
## Interactive or batch query jobs

| Priority | Behavior | Use for |
| --- | --- | --- |
| **Interactive** (default) | Starts as soon as possible; queued only when concurrency is reached | Analysts, dashboards, anything a person waits for |
| **Batch** | Lower priority; stays queued while the project or reservation is busy, then runs like an interactive query; does not count toward the concurrent rate limit | Reports and transformations that can wait for idle capacity |

Both priorities cost the same: batch does not change the price, it lets urgent work go first.

Queues and concurrency:

- BigQuery computes concurrency dynamically per on-demand project or reservation. On reservations of Enterprise editions you can set a **maximum concurrency target**; not on on-demand projects or Standard reservations.
- Per project and region, up to **1,000 interactive** and **20,000 batch** queries can be queued; beyond that, queries return a quota error (no increase possible).
- Queued queries time out after **6 hours** (interactive) or **24 hours** (batch) by default; change with `default_interactive_query_queue_timeout_ms` / `default_batch_query_queue_timeout_ms` (`ALTER PROJECT SET OPTIONS`).
- **Optional job creation mode** (`--job_creation_mode=JOB_CREATION_OPTIONAL`) lowers the latency of short `SELECT` queries.

```bash
bq query --batch --use_legacy_sql=false \
  'CALL `contoso-prod.reporting.refresh_monthly_kpis`()'
# API: configuration.query.priority = "BATCH"
```

```sql
ALTER PROJECT `contoso-prod`
SET OPTIONS (`region-us.default_batch_query_queue_timeout_ms` = 43200000);
```

> **Exam tip.** "Non-urgent queries fail with rate-limit errors during the day" or "nightly reports must not slow down analysts" points to **batch** priority (and possibly a separate reservation). "Results needed as fast as possible" is interactive.

<!-- section: key-points -->
## Key points

- On-demand bills bytes (2,000-slot soft cap); editions bill slot-hours (baseline + autoscaling, commitments on baseline). Partitioning, clustering, column pruning, dry runs, `maximum_bytes_billed`, custom quotas.
- Budgets notify, quotas cap. Long-term storage after 90 days unmodified; physical storage billing for compressible data.
- Critical processes: dedicated reservation with baseline, autoscaling for peaks, `PIPELINE` assignments, project caps, quota requests ahead of time.
- Managed Service for Apache Spark: job-based clusters or serverless batches for scheduled jobs, persistent autoscaling clusters for interactive use; data in Cloud Storage; `--delete-max-idle`, `--delete-max-age`, `--delete-expiration-time`.
- Editions: Standard (autoscaling only, 1,600 slots, no commitments, no BI Engine), Enterprise, Enterprise Plus (managed DR, compliance). Assignments by job type; `none` for on-demand; idle sharing within one admin project.
- Batch priority = same price, queued, 24-hour default queue timeout; interactive = default, 6-hour queue timeout; queue limits 1,000 / 20,000.
