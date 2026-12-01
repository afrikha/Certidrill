# Report — Q-gcp-pde-5b (GCP-PDE, maintenance, prefix `gcppde-5b-`)

## Output

42 standalone questions in `content/gcp-pde/questions/maintenance/`, English only, `status: draft`.

| Objective | Count | Multi | Difficulty (1/2/3) |
| --- | --- | --- | --- |
| 5.4.2 | 6 | 1 | 1/3/2 |
| 5.4.3 | 6 | 1 | 1/3/2 |
| 5.4.4 | 6 | 1 | 1/3/2 |
| 5.5.1 | 6 | 1 | 1/3/2 |
| 5.5.2 | 6 | 1 | 2/3/1 |
| 5.5.3 | 6 | 1 | 1/3/2 |
| 5.5.4 | 6 | 2 | 1/3/2 |
| **Total** | **42** | **8** | **8/21/13** (19 % / 50 % / 31 %) |

Types: single 34, multi 8. Correct-answer positions in singles: a 9, b 8, c 8, d 9.
No scoring NOTE on multi (the blueprint scores multi `all_or_nothing`).

Checks: `CERT=gcp-pde npx tsx factory/validate.ts --prefix gcppde-5b-` → 0 problem(s);
`npm run content:validate -- --cert gcp-pde --prefix gcppde-5b-` → 0 problem(s), 0 warning(s).

## Overlap avoided

The existing bank already tests: Pub/Sub seek prerequisites and snapshots before a release, turbo replication, time travel restore after a DELETE, snapshots plus Object Versioning for 30-day protection, fail-safe, BigQuery managed DR as the answer, the Dataflow dead-letter output for a stalled streaming job, the BigQuery subscription dead-letter topic, Dataflow update/drain decisions, Cloud SQL HA for a zone failure, Bigtable routing and reservation isolation. This batch tests other decisions: soft vs hard failover, scheduled queries after failover, dead-letter IAM, retry backoff, snapshot TTL, Spark restartable jobs and HA mode, Airflow DR snapshots, clones, GCS soft delete, Spanner retention, Cloud SQL PITR, advanced DR (write endpoint, switchover), Memorystore tiers and Redis Cluster switchover, AlloyDB secondary clusters, error reasons, budgets, custom quotas, billing export backfill, quota alerts, assignments (`none`, PIPELINE), idle slot sharing.

## Facts verified (WebFetch, 2026-12-01)

Every reference was fetched; titles are the page titles returned. Key facts: BigQuery error reasons and fixes (`/bigquery/docs/errors`); custom quotas (per-user quota, on-demand only, reset at midnight PT); budgets (forecasted rules, Pub/Sub notifications, no capping); billing export (detailed = resource level, backfill only to EU/US multi-region datasets); quota usage alerts; JOBS_TIMELINE columns, 180-day history; job cancellation (`bq cancel`, `BQ.JOBS.CANCEL`, `bq rm -j` only for completed jobs); slots (autoscaled slots not shareable, billed for scaled slots); assignments (`none`, job types, project > folder > org); Dataflow drain (streaming only), force cancel (30 min), retries (batch 4, streaming indefinite), regional placement, snapshot TTL (7 d default, 30 d max, same region); Pub/Sub retry policy (10–600 s), dead-letter (5–100 attempts, service-account roles); Spark restartable jobs (max 10/h, 240 total) and HA mode (creation only, single zone); Airflow DR snapshots (bucket outside the primary region); managed DR (soft/hard failover, scheduled queries must be recreated); time travel 2–7 days; table clones; GCS soft delete (7 d default, 3–90 d); Spanner PITR (1 h default, 7 d max); Cloud SQL PITR (always a new instance), HA, replicas, advanced DR (write endpoint, switchover, replica failover); Memorystore Standard tier failover; Redis Cluster cross-region switchover and detach; AlloyDB cross-region secondary and switchover; Dataform assertions.

## Doubts (not fully verified on a fetched page)

1. `gcppde-5b-wl-pipeline-assignment`: that load jobs without a PIPELINE assignment run on the shared slot pool comes from general BigQuery knowledge; the assignments page only listed the job types. The BACKGROUND explanation ("search index management") is also from memory.
2. `gcppde-5b-wl-idle-slot-sharing`, option a: "a project has a single assignment per job type" was not read on a fetched page.
3. `gcppde-5b-rep-memorystore-standard`: the HA page did not state the zone placement of Standard tier replicas, so the stem does not mention zones. "Basic tier = single node, no replica" comes from the course chapter, not a fetched page.
4. `gcppde-5b-rep-alloydb-secondary`, option a: that read pool instances stay in the primary cluster's region was not confirmed on the fetched page.
5. `gcppde-5b-mr-airflow-dr-snapshots`: the fetched snapshot page lists support for "Gen 2 version 2.0.9 and later, Gen 1 1.18.5 and later" and does not mention Gen 3, although the URL is under `composer-3`. The DR page itself is under `composer-3`, so the question assumes Gen 3 supports it.
6. `gcppde-5b-cor-replay-after-bug`: assumes that topic message retention lets an existing subscription seek to a time before messages were acknowledged. The seek page says to configure topic retention *or* subscription retention to replay acknowledged messages.
7. The Cloud SQL DR concept page used as a reference is the MySQL version, so the two advanced-DR questions use Cloud SQL for MySQL.
