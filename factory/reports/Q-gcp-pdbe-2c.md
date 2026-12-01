# Q-gcp-pdbe-2c — report

46 standalone questions in `content/gcp-pdbe/questions/manage/`, prefix `gcppdbe-2c-`, English only.
Objectives: 2.4.4 = 8, 2.4.5 = 8, 2.5.1 = 8, 2.5.2 = 8, 2.5.3 = 7, 2.5.4 = 7. Types: single 37, multi 9.
Difficulty: 8 easy / 25 medium / 13 hard (17 / 54 / 28 %). Validator: `0 problem(s)`.

## Overlap with sibling batches (checked against files present on 2026-12-01)
Sibling agents wrote overlapping topics in parallel (1a, 1b, 1c, 2a, 2b). I dropped or replaced my drafts that
tested the same decision with the same answer: Bigtable HDD for batch (1a), index advisor and Query insights
Enterprise Plus features (2a), Spanner query stats / Data Boost federated queries (1a, 2a), Spanner multi-region
45 % CPU (2a), Database Center (2a), Cloud SQL maintenance timing / deny period / Enterprise Plus sub-second
maintenance (1b), serverless export, Firestore export to BigQuery, Spanner incremental backup schedule,
Spanner export with Data Boost, Firestore multi-region SLA (2b), extended support charges (1c).
Remaining near neighbours, different decision: `bigtable-gc-union` (union vs intersection) vs 2b max-age GC;
`firestore-ttl-sessions` vs 2b TTL on subcollections; `alloydb-read-pool-columnar` (where to enable the
engine) vs 1a/1c (choose AlloyDB); `spanner-cud-billing-account` (scope across regions/projects, exclusions)
vs 1a (buy a CUD).

## Doubts / points for review
- Profile trap "storage auto-increase cannot shrink" is outdated: Cloud SQL now documents storage shrink
  (`gcloud sql instances get-storage-shrink-config` / `perform-storage-shrink`, all editions, downtime,
  not with legacy HA or read pools; no Preview label on the page). `sql-storage-shrink` relies on it.
  Recommend updating the profile's "Classic traps" bullet.
- `sql-export-from-replica` (hourly 2 GB export from a 3 TB instance: export from the existing replica,
  cost-driven) vs `gcppdbe-2b-postgres-csv-offload` (daily CSV: --offload preferred over the existing
  replica for "least operational effort"). Both defensible under their stated requirement, but a reviewer
  should check that 2b's answer isn't contradicted by Google's pricing guidance (it recommends a read replica
  for frequent exports of data subsets).
- Instance service account bucket role differs between Cloud SQL pages (MySQL best practices:
  Storage Object Creator; PostgreSQL SQL-dump page: storage.objectAdmin or custom role with
  storage.objects.create). `sql-export-least-privilege` uses Storage Object Creator.
- `gcloud sql export sql` fails if the destination object exists (gcloud reference). Any scheduled-export
  question elsewhere that uses a static URI from a Scheduler HTTP job is broken; `scheduler-export-fixed-uri`
  tests exactly this.
- Cloud SQL SLA page excludes scheduled maintenance downtime only for Enterprise edition; I didn't write a
  question that depends on Enterprise Plus maintenance being counted.
- `pg-repack-bloat`: the brief-lock behaviour of pg_repack is the extension's documented behaviour, not stated
  on the Cloud SQL page (which only confirms support and shows the `-k` invocation).
- `alloydb-sla-ha-primary`: the AlloyDB SLA page says HA (multi-zone) is required but doesn't mention basic
  instances by name.
- Not used because Preview or unverifiable: Bigtable tiered storage (Preview), Firestore Query Explain (stage
  not stated), Cloud SQL SMT licensing effect, Bigtable export templates (page not fetchable).
