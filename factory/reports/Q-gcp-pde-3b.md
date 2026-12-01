# Q-gcp-pde-3b — QUESTIONS gcp-pde, domain storage (2026-12-01)

48 questions in `content/gcp-pde/questions/storage/gcppde-3b-*.yaml`, English only, all `status: draft`.
Per objective: 3.2.4, 3.3.1, 3.3.2, 3.3.3, 3.4.1, 3.4.2 = 8 each. Types: single 39, multi 9 (8 "Choose two", 1 "Choose three"), no scoring NOTE (multi scored all-or-nothing in the blueprint). Difficulty: 9 easy / 25 medium / 14 hard (19 / 52 / 29 %). Correct position of single questions: a 8, b 10, c 10, d 11.
Check: `CERT=gcp-pde npx tsx factory/validate.ts --prefix gcppde-3b-` → 48 files, 0 problem(s); `npm run content:validate -- --cert gcp-pde --prefix gcppde-3b-` → 0 problem(s), 0 warning(s).

## Pages fetched (docs.cloud.google.com), used as references
bigquery: partitioned-tables, managing-partitioned-tables, search-index, biglake-intro, materialized-views-intro, object-table-introduction, iceberg-tables (not cited), analytics-hub-introduction (BigQuery sharing), custom-quotas, reservations-workload-management, reference/storage (Storage Read API), information-schema-jobs (title only, body truncated), authorized-views. Knowledge Catalog: dataplex/docs/introduction, knowledge-catalog/docs/cloud-storage-discovery, data-products-overview, auto-data-quality-overview, about-data-lineage, manage-glossaries, enrich-entries-metadata. Cloud Storage: insights/datasets, autoclass, lifecycle, requester-pays, bucket-lock. Others: bigtable/docs/overview, dataproc-serverless/docs/overview, dataproc Cloud Storage connector, pubsub/docs/cloudstorage, dataform/docs/overview, architecture/data-mesh.

## Overlap avoided with the existing bank (design/ 1a, 1b)
Not re-tested: SDP discovery of PII, data profiling to write rules, quality-scan choice and thresholds, Cloud Storage Data Access logs, Storage Read API roles, central policy-tag taxonomy, dataset zones in BigQuery, VPC-SC perimeter. Where a related product appears (lineage, DQ scans, data mesh), the question tests a different decision (incremental scans, email reports vs log alerts, OpenLineage custom sources, enabling the API, responsibilities split, access groups, aspect types, glossary synonyms).

## Doubts / not fully verified
- **Launch stages** not stated on the fetched pages for data products, Storage Insights datasets, discovery scans, glossaries, aspects, lineage integrations; treated as GA (none labelled Preview). Data product access groups and email notification reports of DQ scans are used as correct answers (`fg-access-groups`, `mo-dq-email-notification`).
- **Iceberg naming/stage** (`pf-iceberg-shared-tables`): the fetched page is titled "Apache Iceberg managed tables" (BigQuery DML supported) while the profile marks BigQuery writes to Lakehouse Iceberg tables as Preview; the question keeps Spark as the only writer and BigQuery read-only, with "Lakehouse runtime catalog" taken from the profile (not re-fetched).
- **Pub/Sub Cloud Storage subscription file formats** (text/Avro) not visible on the fetched excerpt, so not used; `pr-dataflow-windowed-lake` relies on the page's statement that windowing/aggregation needs Dataflow rather than SMTs. "Each subscription receives every message" (`pf-pubsub-dual-subscriptions`) is from memory (core Pub/Sub behaviour).
- **Hive partitioning of BigLake tables** (`pr-hive-partition-layout`) and **small-file overhead** (`lk-small-files-compaction`): from memory; the cited BigLake page doesn't state them explicitly.
- **Storage Read API enforcing row/column policies for managed tables** (`pr-spark-bq-connector`): the fetched excerpt showed it for BigLake connector reads; the managed-table case is from memory (also in the course).
- **INFORMATION_SCHEMA.JOBS / TABLE_STORAGE** columns (user_email, query, total_bytes_billed): page body truncated in the fetch; stable, well-known facts.
- **Object tables + `ML.PROCESS_DOCUMENT` with a Document AI remote model** (`pr-object-table-documents`): function listed on the object table page; remote-model setup details not fetched.
- **Bigtable latency**: the overview gives no millisecond figure, so the question says "very low latency" only.
- Three singles keep a correct option ~1.35–1.4× the average distractor length (`pf-iceberg-shared-tables`, `pr-hdfs-to-gcs-ephemeral`, `pr-spark-bq-connector`); others were rebalanced.
