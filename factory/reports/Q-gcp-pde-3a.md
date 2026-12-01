# Q-gcp-pde-3a — GCP-PDE questions, domain storage (3.1.1–3.1.4, 3.2.1–3.2.3)

57 files in `content/gcp-pde/questions/storage/gcppde-3a-*.yaml`, English only, `status: draft`.
- Per objective: 3.1.1 9, 3.1.2 8, 3.1.3 8, 3.1.4 8, 3.2.1 8, 3.2.2 8, 3.2.3 8.
- Types: single 46, multi 11 ("Choose two.", 5 options, no scoring NOTE because multi is all or nothing).
- Difficulty: 11 easy / 29 medium / 17 hard (19 / 51 / 30 %).
- Single-answer positions: a 12, b 11, c 12, d 11.
- Checks: `CERT=gcp-pde npx tsx factory/validate.ts --prefix gcppde-3a-` → 57 files, 0 problem(s); `npm run content:validate -- --cert gcp-pde --prefix gcppde-3a-` → 0 problem(s), 0 warning(s).

## Overlap check
- Compared with the design stems (1a, 1b): no retest of event-based holds, locked retention + delete, 90-day partition expiration, GDPR erasure, time travel restore, fail-safe, managed DR, Bigtable for IoT, Spanner ledger, Cloud SQL HA or Bigtable app profiles.
- Batch 3b appeared in `storage/` while this batch was being written. Four of my first drafts tested the same decision as 3b (BigQuery → Bigtable serving, sharded → partitioned, Autoclass for unpredictable access, BigLake delegation with a `diagnosis` column). I replaced them with Spanner read-only replicas for distant stale reads, ingestion-time partitioning, Bigtable HDD → SSD through backup/restore, and Firestore with MongoDB compatibility. Remaining neighbours with different answers: 3b `lk-lifecycle-known-pattern` (reads in the first week only) vs 3a `lc-gcs-tier-and-delete` (quarterly reads → Coldline); 3b `ap-require-partition-filter` and `ap-small-partitions-monthly` vs 3a `dm-ingestion-time-partitioning`.

## Sources fetched (2026-12-01)
Cloud Storage storage classes, Autoclass, Object Lifecycle Management (twice, for `sizeAboveBytes`), soft delete; BigQuery storage overview, pricing, storage best practices, nested/repeated columns, nested-fields best practices, primary/foreign keys, table snapshots, CDC ingestion, partitioned tables, BigLake tables; Bigtable schema design, garbage collection, SSD vs HDD, overview; Spanner TTL, schema design, instance configurations; AlloyDB columnar engine; Memorystore for Valkey overview; Firestore overview and TTL; Cloud SQL replication; Pub/Sub BigQuery subscriptions.

## Doubts
- **Product name.** The profile says BigLake → Lakehouse, but the fetched BigQuery page is still titled "Introduction to BigLake tables". After the replacement described above, no question in this batch names BigLake or Lakehouse. Settle the name for batch 3b and the course chapter.
- **Facts from the course or general knowledge, not found on a fetched page:** Memorystore sub-millisecond latency (the Valkey overview doesn't state it; `svc-session-cache`); Firestore offline sync and real-time listeners (only sidebar links on the overview; `svc-firestore-mobile-app`); time travel window minimum of 2 days / 48 hours and fail-safe not configurable (the storage overview says only that fail-safe can't be adjusted; `req-time-travel-48h`, `req-retention-and-recovery`); `gcloud storage objects update --storage-class` (`lc-warmer-class-change`); BigQuery row size and type 2 SCD design (`dm-high-cardinality-events`, `dm-scd2-segment-history`); Datastream not joining tables (`norm-raw-replica-curated`); search indexes and `SEARCH` (distractor in `norm-pk-join-elimination`).
- **Spanner custom configuration with read-only replica** (`ap-spanner-distant-reads`): the page says read-only replicas are added to custom regional configurations and that multi-region needs Enterprise Plus; it doesn't say which edition a custom regional configuration with a read-only replica needs. The answer doesn't depend on it, but check it.
- **`sizeAboveBytes`** (`cost-lifecycle-small-objects`): quoted on the lifecycle page, but no launch stage is shown. If it is Preview, replace the correct option.
- **Weak references.** Several 3.2.1/3.2.2 modeling questions (grain, SCD type 2, snowflake flattening, volatile attributes, shared category names, raw/curated layers) cite "Use nested and repeated fields", the closest fetched page; it covers denormalization and star schemas but not each specific point. `svc-cloudsql-mysql-move` cites the Cloud SQL replication page.
- **Reference titles** are as WebFetch returned them. The pricing page returned "BigQuery | Google Cloud" and is on `cloud.google.com/bigquery/pricing` (validator accepted it); the Valkey, Bigtable overview and BigQuery storage overview pages returned no product segment.
- **Autoclass** isn't tested as a correct answer here (3b covers it); `cost-soft-delete-staging` relies on soft delete being on by default with 7 days, as the fetched page states.
