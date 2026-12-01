# QZ-gcp-adp-31-data-pipelines — report

File: `content/gcp-adp/quizzes/31-data-pipelines.yaml` (10 questions, 8 single + 2 multi; check: 0 problem(s), 0 warning(s)).

## Verified (docs.cloud.google.com, 2026-12-01)
- Managed Service for Apache Spark serverless overview: the name replaces "Dataproc on Compute Engine" and "Google Cloud Serverless for Apache Spark"; PySpark supported; billed only while workloads run.
- Cloud Data Fusion overview: visual pipelines, plugins for on-premises and cloud sources, runs on ephemeral Managed Service for Apache Spark clusters, editions Developer/Basic/Enterprise, **batch and real-time pipelines**.
- Database Migration Service overview: destinations Cloud SQL and AlloyDB for PostgreSQL; continuous migration with minimal downtime; Teradata not mentioned.
- BigQuery DTS introduction: Cloud Storage, Amazon S3, Teradata, Redshift, Salesforce, Google Ads listed as sources.
- Storage Transfer Service overview: on-premises to Cloud Storage via self-hosted agents.
- Managed Airflow overview, Dataflow overview, Dataform overview, Scheduling queries (5-minute minimum).

## Doubts / not verified
- Pub/Sub Single Message Transforms: the SMT overview page does not state a launch stage (GA vs Preview) for UDF or AI Inference SMTs. Not used as a correct answer in the quiz. The chapter (section pubsub-to-bigquery of ch. 32 and the "Product boundaries" list of ch. 31) presents SMTs without a stage: to check.
- The fetched Data Fusion overview says Data Fusion builds "both batch and real-time pipelines". The chapter table says "Mainly batch" and "Data Fusion is a design tool, not a streaming engine of choice": acceptable as exam guidance but could be nuanced (real-time pipelines exist).
- Teradata migration through BigQuery DTS: one-time vs incremental modes not checked (the quiz does not rely on them).
- Storage Transfer Service page says it is "optimized for transfers involving more than 1 TiB"; q8 uses 80 GB nightly (total recurring volume well above 1 TiB over time). Not decisive for the answer, but noted.

## Chapter issues
- None found wrong against the fetched pages, apart from the Data Fusion "mainly batch" nuance above.
