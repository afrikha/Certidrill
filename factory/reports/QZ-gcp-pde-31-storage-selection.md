# QZ-gcp-pde-31-storage-selection — report

File: `content/gcp-pde/quizzes/31-storage-selection.yaml` (10 questions, 8 single + 2 multi, English only). Check: `npx tsx factory/check-quiz.ts gcp-pde 31-storage-selection` → 0 problem(s), 0 warning(s).

Coverage: 3.1.1 (q3, q8), 3.1.2 (q6, q7), 3.1.3 (q1, q4, q10), 3.1.4 (q2, q5, q9). Mock-exam questions of these objectives were read; the quiz tests other decisions (Coldline minimum, Bucket Lock, row-key-only index, Autoclass, Bigtable union GC, BigLake access delegation, app profile routing for single-row transactions, Spanner + Memorystore for two access patterns, locked retention + temporary vs event-based hold, early-deletion cost computation).

## Facts verified (pages fetched 2026-12-01)
- Storage classes (minimums 30/90/365 days, all classes millisecond access) and Cloud Storage pricing (early deletion billed as if stored for the minimum; us-central1 prices $0.020/0.010/0.004/0.0012 per GiB-month — q10 states the prices in the stem anyway).
- Autoclass: no retrieval/early deletion fees, management fee + enablement charge, objects < 128 KiB stay Standard, incompatible with `SetStorageClass` lifecycle rules.
- Bucket Lock: locked policy can't be removed or reduced, only increased; lifecycle deletes only after retention is met.
- Object holds: releasing an event-based hold resets the retention period in a bucket with a retention policy; a temporary hold doesn't.
- Bigtable: row key is the only index (schema design); union vs intersection GC, no default TTL, `cbt`/`gcloud` keep unlimited versions; single-row transactions only with single-cluster routing, which has manual failover (Routing options).

## Doubts / unverified
- q8: the Spanner configurations page (truncated fetch) states 99.999 % for dual-region but its visible part gives no figure for multi-region; the question avoids the number and relies on quorum replicas in several regions with automatic leader failover (stated). Memorystore "sub-millisecond" comes from the product page (cloud.google.com/memorystore), not from the Valkey overview, which gives no latency figure and no launch stage.
- BigLake page title is still "Introduction to BigLake tables"; the profile says BigLake was renamed Lakehouse (2026-04-20). q6 uses "BigLake tables", as the page does.

## Chapter issues (not edited)
- Chapter 31, "Memorystore: Memcached is deprecated": the Memorystore product page (fetched) lists Memcached as a current engine with no deprecation notice. The profile also says deprecated; worth checking on the Memcached docs/release notes.
- Chapter 31 table "99.999 % availability in multi-region configurations" for Spanner: not confirmed on the visible part of the fetched page (dual-region 99.999 % is).
- Chapter 31 says "Lakehouse (BigLake tables, Apache Iceberg tables)"; consistent with the profile, but the BigQuery page still titles them "BigLake tables".
