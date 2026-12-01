# FIX-gcp-adp-bank — correction pass, question bank

Scope: 630 questions in `content/gcp-adp/questions/**`. There are no `content/gcp-adp/case-studies/` and no `K-gcp-adp-*` reports. Ids, objectives, types, difficulty and `status: draft` are unchanged. Facts were checked on docs.cloud.google.com and release notes on 2026-12-01.

Checks: `npm run -s content:validate -- --cert gcp-adp` → 630 files, 0 problem(s), 0 warning(s). `CERT=gcp-adp npx tsx factory/validate.ts --prefix gcpadp-` → 0 problem(s). `npx tsx factory/check-quiz.ts gcp-adp` → 0 problem(s), 0 warning(s).

## Launch stages settled (no question change needed: all GA, used as correct answers)

- BigQuery data clean rooms: GA 2024-04-04 (BigQuery release notes archive; GA blog). `gcpadp-4a-share-clean-room` kept. https://docs.cloud.google.com/bigquery/docs/release-notes-archive
- Cloud KMS Autokey: GA 2024-09-24 (KMS release notes). `gcpadp-4c-kms-autokey-many-projects` kept. https://docs.cloud.google.com/kms/docs/release-notes
- MACsec for Cloud Interconnect: GA 2023-10-10 (Interconnect release notes). `gcpadp-4c-interconnect-macsec` kept. https://docs.cloud.google.com/network-connectivity/docs/interconnect/release-notes
- BigQuery DTS MySQL connector: GA 2025-12-19; only incremental ingestion is Preview (2026-04-07; Preview label on the page). `gcpadp-1b-ext-dts-mysql-no-binlog` uses a full transfer: kept. https://docs.cloud.google.com/bigquery/docs/release-notes, https://docs.cloud.google.com/bigquery/docs/mysql-transfer
- Cross-region dataset replication and managed disaster recovery: GA 2024-12-11 (managed DR was Preview from 2024-05-06). `gcpadp-1c-loc-bq-move-dataset`, `gcpadp-4b-rep-bq-managed-dr`, `gcpadp-4b-rep-bq-replica-second-region`, `gcpadp-4b-loc-bq-secondary-replica` kept. https://docs.cloud.google.com/bigquery/docs/release-notes-archive
- `ground_with_google_search` (`gcpadp-2c-llm-grounding`): no Preview label on the AI.GENERATE_TEXT reference; kept. Not confirmed as an explicit GA statement.

## Profile traps / outdated facts checked

- Dataplex Universal Catalog → Knowledge Catalog: all 13 data quality/profiling questions already use "Knowledge Catalog (formerly Dataplex Universal Catalog)" and Knowledge Catalog reference titles; nothing to change. The profile's names bullet doesn't list this rename (profile not in this task's scope).
- ML.EVALUATE without input data: the reference says the deprecation applies to ARIMA_PLUS and ARIMA_PLUS_XREG models only (use ML.ARIMA_EVALUATE); for other models it returns the training-time evaluation metrics, and THRESHOLD requires TABLE or QUERY_STATEMENT. No question calls ML.EVALUATE without input on a time-series model; `gcpadp-2c-bqml-evaluate-holdout` and `gcpadp-2c-bqml-evaluate-threshold` are correct as written. The Q-gcp-adp-2c report overstated the deprecation (course chapter 22 belongs to the course agent). https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-evaluate
- Configurable dual-region `us-east1`+`us-west1` (`gcpadp-4b-loc-gcs-dual-vs-two-buckets`): both regions share the US location code and no footnote restricts the pair; kept. https://docs.cloud.google.com/storage/docs/locations

## Near-duplicates rewritten (same decision and same answer across batches; the other question is unchanged)

- `gcpadp-3a-pipe-event-type-finalized` (same as 3c-evt-storage-finalized-type): now a Pub/Sub topic schema that rejects nonconforming messages at publish time. https://docs.cloud.google.com/pubsub/docs/schemas
- `gcpadp-3a-pipe-bq-sub-dead-letter` (same as 3c-psbq-dead-letter-topic): now fan-out, one BigQuery subscription plus one Cloud Storage subscription on the same topic. https://docs.cloud.google.com/pubsub/docs/pubsub-basics, https://docs.cloud.google.com/pubsub/docs/cloudstorage
- `gcpadp-3a-pipe-bq-sub-use-table-schema` (same as 3c-psbq-use-table-schema-json): now a nightly Beam pipeline run as a Dataflow batch job rather than a streaming job. https://docs.cloud.google.com/dataflow/docs/overview
- `gcpadp-1b-ext-dts-google-ads` (same as 1a-bqdts-google-ads): now extraction from BigQuery to Parquet files with `EXPORT DATA`. https://docs.cloud.google.com/bigquery/docs/exporting-data
- `gcpadp-1b-ext-dms-mysql-cloudsql` (same as 1a-dms-mysql-min-downtime and 1b-ext-dms-sqlserver): now the Dataflow template Spanner change streams to BigQuery. https://docs.cloud.google.com/dataflow/docs/guides/templates/provided/cloud-spanner-change-streams-to-bigquery
- `gcpadp-1b-ext-datafusion-visual` (same as 1a-etl-visual-no-code): now a Spanner federated query through a connection with Data Boost. https://docs.cloud.google.com/bigquery/docs/spanner-federated-queries
- `gcpadp-1b-clean-max-bad-records` (same as 1a-bq-load-max-bad-records): now removing exact duplicate rows with `CREATE OR REPLACE TABLE ... AS SELECT DISTINCT *`. https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/query-syntax
- `gcpadp-1b-clean-exactly-once-dataflow` (same as 3c-psbq-duplicates-exactly-once): now forward-filling NULLs with `LAST_VALUE(... IGNORE NULLS)`. https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/navigation_functions
- `gcpadp-2c-infer-online-endpoint` (same as 2d-online-endpoint): now a remote model over a custom model on an Agent Platform endpoint, scored with `ML.PREDICT`. https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-create-remote-model-https

## Reference titles (full page title fetched)

- `gcpadp-3c-orch-spark-cluster-selector`, `-spark-template-parameters`, `-spark-ephemeral-cluster`: "Overview of Managed Service for Apache Spark Workflow Templates | Google Cloud Documentation".
- `gcpadp-3c-evt-workflows-invoker-role`, `-storage-agent-publisher`: "Roles and permissions for Workflows targets | Eventarc Standard | Google Cloud Documentation".
- `gcpadp-3c-evt-dataflow-done-dataform`, `-storage-finalized-type`: "Google event types supported by Eventarc | Google Cloud Documentation".
- `gcpadp-3c-evt-airflow-dag-on-file`: "Trigger Managed Service for Apache Airflow DAGs with Cloud Run functions and Airflow REST API | Google Cloud Documentation".
- `gcpadp-3a-pipe-pubsub-benefits-multi`, `-streaming-components-multi`: "What is Pub/Sub? | Google Cloud Documentation" (the page has no product segment).
- Checked and correct as written: Dataflow job metrics, Managed Airflow overview, Spark serverless overview, MACsec overview, Load MySQL data into BigQuery, Autokey overview, Cross-region dataset replication, data clean rooms.

## Not confirmed

- "Cloud Storage pricing" (4 files): the fetch shows only the H1, not the head title; left unchanged.
- Pricing pages titled "… | Google Cloud" (BigQuery, Data Fusion, Storage Transfer Service) and the "What is ETL/ELT? | Google Cloud" pages: not refetched, left unchanged.
- Whether Pub/Sub filters apply to BigQuery subscriptions (the filter page names pull and push only): not used in any question.
