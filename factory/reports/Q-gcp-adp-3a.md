# Q-gcp-adp-3a — report

39 questions in `content/gcp-adp/questions/orchestration/`, prefix `gcpadp-3a-` (3.1.1: 13, 3.1.2: 13, 3.1.3: 13; single 31, multi 8; difficulty 12/19/8). Both validators: 0 problem(s).

## Overlap with existing questions
- Domain 1 (`gcpadp-1a-*`, `gcpadp-1b-*`) already covers most classic ETL/ELT decisions (definitions, ETLT, PII masking, keep raw, Dataform for SQL chains, Data Fusion no-code, Pub/Sub BigQuery subscription without transformation, streaming window aggregates). This batch tests other decisions: Spark serverless vs clusters (Hive/Pig), interactive Spark sessions, Data Fusion RBAC edition and ephemeral cluster billing, Dataform JavaScript reuse, Flex Templates, ETL for Bigtable serving / proprietary formats / Python libraries, ELT with restricted raw dataset, dedupe in SQL after at-least-once subscription, Eventarc finalize triggers, Cloud Storage subscriptions (Avro + metadata, batching), BigQuery subscription dead-letter and use table schema, Data Fusion triggers, session windows, allowed lateness.
- `3.1.1` overlaps 3.2.4 (orchestration choice) only in `tool-airflow-delegates-processing`; batch 3c should avoid the same decision.

## Doubts / unverified points
- Reference titles were reconstructed from WebFetch output (direct HTML fetch blocked); suffix `| Google Cloud Documentation` pattern follows existing questions. Check exact titles of the Spark serverless pages, "What is Pub/Sub?" and "Managed Airflow overview".
- `tool-datafusion-spark-charges` option c: that Wrangler does not keep a Spark cluster running is inferred (docs say clusters are created per run and deleted), not stated explicitly.
- `elt-dedupe-in-sql` option b relies on BigQuery primary keys being unenforced (well-known, not refetched this session).
- `elt-binary-format-etl`: list of BigQuery load formats stated from general knowledge.
- Dataform pricing not on the overview page; questions avoid claiming Dataform is free.
- Continuous queries (Preview), BigQuery data preparation and BigQuery pipelines (stage not confirmed) were deliberately not used as answers.
