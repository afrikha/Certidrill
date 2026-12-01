# Q-gcp-adp-1c — QUESTIONS gcp-adp, ingestion 1.2.3 / 1.2.4 / 1.2.5 (2026-12-01)

## Result
- 57 files in `content/gcp-adp/questions/ingestion/`, prefix `gcpadp-1c-` (`store-*` = 1.2.3, `loc-*` = 1.2.4, `struct-*` = 1.2.5), 19 per objective.
- Types: single 46, multi 11 (4 / 3 / 4). Difficulty: 18 easy, 27 medium, 12 hard (6 / 9 / 4 per objective). Single answers spread a 9, b 15, c 13, d 9 (two fixed-order questions: `loc-gcs-default-rpo`, `struct-classify-three`).
- `CERT=gcp-adp npx tsx factory/validate.ts --prefix gcpadp-1c-`: 0 problem(s). `npm run content:validate -- --cert gcp-adp --prefix gcpadp-1c-`: 0 problem(s), 0 warning(s).
- Deduplication: the existing 1a/1b stems were grepped. 1.2.5 avoids the "JSON column for keys that change" decision (already in `1a-elt-json-schema-on-read` and `1b-fmt-json-type-column`) and tests STRUCT vs JSON, PARSE_JSON, JSON clustering limits, object tables and UNNEST instead. `loc-bq-move-dataset` tests replication + promotion (same name), not the DTS dataset copy of `1b-ext-dts-dataset-copy`.

## Sources (fetched with WebFetch, docs.cloud.google.com)
Cloud Storage: bucket locations, availability and durability, storage classes, Rapid Bucket, `gcloud storage buckets create` reference, create a bucket. BigQuery: locations, introduction to datasets, cross-region dataset replication, JSON data, nested and repeated columns, arrays, object tables, ML.PROCESS_DOCUMENT. Cloud SQL: overview, high availability, replication. Spanner: documentation home, instance configurations (dual-region list). Firestore: overview, locations, offline data, quotas, MongoDB compatibility overview. Bigtable: overview, replication overview.

## Doubts
- **Cross-region dataset replication stage** (`loc-bq-move-dataset`, correct answer): the datasets page lists "replicate, then promote the secondary replica" as a way to move a dataset; the replication page states no launch stage in the fetched part. Also, the BigQuery locations page says BigQuery will stop using the term "multi-region" later this year (US and EU listed as regions); questions still use "`US`/`EU` multi-region".
- **BigQuery multi-region redundancy**: the locations page now says multi-regions don't provide regional redundancy (data stored in one region within it). Used as a false statement in `loc-bq-facts`; the course chapter 12 doesn't say otherwise but could mention it.
- **Bucket location change**: the bucket locations page says a bucket can be relocated (with Storage Intelligence), while the gcloud reference says the location can't be changed. No question relies on either.
- **Not used as correct answers (stage not stated)**: Rapid Bucket / zonal buckets (only a distractor), Firestore with MongoDB compatibility (dropped), Bigtable in-memory tier (Preview).
- `loc-gcs-germany-dual`: the `DE` location code for `europe-west3`+`europe-west10` comes from the bucket locations page; the exact `--placement` casing (lowercase) wasn't checked on a page example (gcloud examples use uppercase).
- `struct-flatten-lines` option d: the nested-repeated page says RECORD types can't be used with `SELECT DISTINCT`; extended to an ARRAY of STRUCT in the explanation.
- `store-small-key-value`: "Bigtable targets much larger workloads" relies on the overview's emphasis on very large datasets; no size threshold is documented.
