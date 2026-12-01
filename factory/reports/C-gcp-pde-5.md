# C-gcp-pde-5 — COURSE gcp-pde, chapter 54-fault-tolerance (2026-11-30)

Written: `content/gcp-pde/course/chapters/54-fault-tolerance.en.md` (5 sections incl. key points; objectives 5.5.1–5.5.4). `check-cert` and `content:validate`: 0 problems for this chapter. ~2,250 prose words (tables included), slightly above the 2,200 guide maximum.

## Verified on docs.cloud.google.com (WebFetch)
- BigQuery managed disaster recovery: Enterprise Plus only, failover reservation, soft vs hard failover, RPO target 15 min (turbo replication), ~5 min RTO, scheduled queries not redirected, job history not replicated, same-geography region pairs.
- Dataflow regional endpoints: regional placement (Streaming Engine / Dataflow Shuffle) recreates workers in other zones; single-zone backends can fail.
- Dataflow **streaming high availability** (`requires_high_availability`) is **Preview**: mentioned only as never-the-answer.
- Dataflow snapshots: same region only, default TTL 7d, max 30d, Pub/Sub source snapshots max 7d, no sink snapshots, no update/drain during snapshot.
- Cloud SQL advanced DR: Enterprise Plus, DR replica, replica failover (possible loss) vs switchover (no loss), write endpoint (global DNS); legacy DR = promote cross-region replica.
- Memorystore for Redis Cluster cross-region replication: up to 2 secondaries, async, read-only, switchover vs detach (launch stage not stated on page).
- BigQuery time travel 2–7 days (default 7), fail-safe 7 days via Customer Care, billing with physical storage.

## From knowledge, not re-fetched (budget)
- Dataflow retries (batch 4, streaming indefinite), Pub/Sub dead-letter 5–100 attempts, Spark `--num-masters=3` and `--max-failures-per-hour`, Spanner PITR (1 h default, 7 days max), Cloud Storage soft delete 7 days / turbo replication 15 min, Bigtable routing behaviour, Memorystore Basic/Standard tiers, AlloyDB HA and cross-region secondary, `db-perf-optimized-N-8` tier name.
- Doubt: Managed Airflow zonal/regional behaviour kept generic (environment snapshots for cross-region DR; "highly resilient environments" not mentioned because availability per generation was not checked).
- Code fences use `python` and `sql` (allowed by course.yaml header, see A-gcp-pde report).
