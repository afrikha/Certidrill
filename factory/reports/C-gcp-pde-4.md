# C-gcp-pde-4 — COURSE gcp-pde, chapters 43, 51, 52, 53 (2026-12-01)

Files: `content/gcp-pde/course/chapters/{43-data-sharing,51-cost-capacity,52-automation-dags,53-monitoring-troubleshooting}.en.md` (English only). Words: 2,356 / 2,108 / 1,760 / 1,955 (43 is slightly above 2,200).
Check: `check-cert.ts` 0 problems; `content:validate --course` 70/70 objectives, 0 problems.

## Verified on docs.cloud.google.com (WebFetch, 2026-11-30/12-01)
- Workload management: assignment job types, 50-slot commitment increments, annual/3-year commitments on baseline only, on-demand soft cap 2,000 slots, idle sharing only within one admin project / region / edition, project caps minimum 100.
- Editions: Standard max reservation 1,600 slots, no commitments, no BI Engine, cannot create materialized views, no managed DR; SLO 99.9 / 99.99 / 99.99; 1-minute minimum, fluid scaling.
- Query priority: `--batch`, `configuration.query.priority=BATCH`, batch not counted toward concurrent rate limit; `--job_creation_mode=JOB_CREATION_OPTIONAL`. Query queues: 1,000 interactive / 20,000 batch, timeouts 6 h / 24 h, max concurrency target not on on-demand nor Standard.
- BigQuery sharing: exchanges/listings, datasets and Pub/Sub topics, egress controls list, billing split, roles, limits 1,000 linked datasets / 10,000 subscriptions. Analysis rules page (aggregation threshold, differential privacy, list overlap, join restriction; DP enforcement in clean rooms GA, parameter-driven privacy budgeting Preview: not presented as an answer).
- Managed Airflow "write DAGs" page (best practices, operators). Data Studio data credentials (owner's / viewer's / service account).
- BigQuery error reasons table (`docs/bigquery/docs/errors`). BigQuery Monitoring page (Operational health vs Resource utilization, 30 days, roles, on-demand not in Operational health).
- Managed Service for Apache Spark scheduled deletion: flags are now `--delete-max-idle` (5 min–14 d), `--delete-max-age`, `--delete-expiration-time` (10 min–14 d). Older `--max-idle`/`--max-age` names not used.

## Doubts / not verified (stated from knowledge, kept generic)
- `gcloud composer environments storage dags import` and `gcloud composer environments run ... dags trigger`: CLI group assumed unchanged after the Managed Airflow rename (not fetched). Backfill CLI deliberately not shown (differs Airflow 2 vs 3).
- DDL `CREATE RESERVATION ... OPTIONS(edition, slot_capacity, autoscale_max_slots)` and `CREATE ASSIGNMENT ... OPTIONS(assignee, job_type)`: option names from knowledge; docs also mention a newer `max_slots` / reservation predictability model.
- FlexRS, Spot secondary workers, long-term storage after 90 days, physical storage billing, Data Studio scheduled email delivery and embedding, `ALTER PROJECT SET OPTIONS` region-qualified option name, `BQ.JOBS.CANCEL` syntax: not re-fetched.
- The 24-hour "batch becomes interactive" rule is not on the current page: not mentioned (only queue timeout 24 h).
- Exact on-demand price per TiB deliberately omitted.
