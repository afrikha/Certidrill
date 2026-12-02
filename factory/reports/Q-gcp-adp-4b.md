# Q-gcp-adp-4b — report

60 questions `gcpadp-4b-*` in `content/gcp-adp/questions/management/`: 4.2.2, 4.2.3, 4.3.1, 4.3.2, 4.3.3 × 12 each. single 48 / multi 12; difficulty 18 easy / 30 medium / 12 hard. `CERT=gcp-adp npx tsx factory/validate.ts --prefix gcpadp-4b-` → 0 problem(s). `content:validate` → 0 problem(s), 0 warning(s).

Facts checked by WebFetch on docs.cloud.google.com on 2026-11-30 (lifecycle, soft delete, versioning, Bucket Lock, holds, Object Retention Lock, storage classes, Autoclass, locations, availability and durability, cross-bucket replication; BigQuery partition, table and dataset expiration, time travel and fail-safe, snapshots, restoring deleted tables and datasets, cross-region replication, managed DR, pricing, export; Cloud SQL backups, PITR, PITR configuration, restore, HA, replication, DR, SQL export).

## Overlap avoided
- 1.2.4 (`gcpadp-1c-loc-*`) already covers Cloud SQL HA for zone failure, cross-region replicas for region DR, turbo replication, Germany or London–Frankfurt dual-regions, and the EU multi-region for content. The 4.3.x questions test other decisions: HA zones, a dual-region outage with no path change, the custom Cloud SQL backup location, ASIA1, EU-only pairs, NAM4 as a restricted pair, restoring a backup in another region, and the BigQuery secondary replica.
- 4a (`gcpadp-4a-class-*`, written in parallel) covers Archive latency, compliance Archive, early deletion and temporary files in Standard. I dropped my duplicates of these.

## Doubts (not fully verified, kept out of the correct answers or worded carefully)
- `loc-sql-restore-other-region`: the docs say Cloud SQL backups go to a multi-region by default and that a backup can be restored in another region. No page says outright that a default backup can be restored while its instance's region is down. This is inferred from the multi-region storage.
- `loc-gcs-dual-vs-two-buckets`: the docs don't list `us-east1` + `us-west1` as a configurable pair. Only the restricted pairs (`us-central1`+`us-east1` → NAM4, `europe-north1`+`europe-west4` → EUR4) are documented, and this pair isn't one of them.
- `rep-bq-replica-second-region`: says queries run in `europe-west1` can read the secondary replica together with local datasets, and that views must be in the same location as the tables they reference. The docs imply this (queries in the secondary region need slots or on-demand) but don't spell it out.
- `del-bq-staging-default-exp`: the dataset default partition expiration is described as applying to tables created in the dataset. It's used only as a distractor ("only partitioned tables").
- Rapid / zonal buckets weren't used as a correct answer: their launch stage wasn't checked.
- Single-answer letters: b 16, c 12, a 10, d 10. A slight skew toward b.
