# FIX-gcp-pde-bank — correction pass, question bank (2026-12-01)

Scope: `content/gcp-pde/questions/**` (no case-study folder exists for gcp-pde). Ids, objectives, types, difficulty and `status: draft` kept. Facts checked with WebFetch on docs.cloud.google.com (plus local `gcloud`/`bq` help for flags). Checks: `npm run -s content:validate -- --cert gcp-pde` → 525 files, 0 problem(s), 0 warning(s); `CERT=gcp-pde npx tsx factory/validate.ts --prefix gcppde-` → 0 problem(s).

## Changed files (one line each: file — change — source)

- `content/gcp-pde/questions/maintenance/gcppde-5a-cost-physical-storage-billing.yaml` — rewritten: same decision and answer as 3a-cost-bq-physical-billing; now on-demand column billing (select only needed columns) — https://docs.cloud.google.com/bigquery/docs/best-practices-costs
- `content/gcp-pde/questions/ingestion/gcppde-2c-src-omni-s3-in-place.yaml` — rewritten: same decision as 1c-port-omni-s3; now a Google Drive (Sheets) external table — https://docs.cloud.google.com/bigquery/docs/external-data-drive
- `content/gcp-pde/questions/storage/gcppde-3b-pf-omni-s3.yaml` — rewritten: same decision as 1c-port-omni-s3; now the JSON data type for schema-on-read events — https://docs.cloud.google.com/bigquery/docs/json-data
- `content/gcp-pde/questions/storage/gcppde-3b-pr-serverless-spark-batches.yaml` — rewritten: same decision as 5a-cluster-serverless-batches; now a custom container image for serverless batches (`--container-image` checked with local gcloud help) — https://docs.cloud.google.com/dataproc-serverless/docs/guides/custom-containers
- `content/gcp-pde/questions/ingestion/gcppde-2b-svc-serverless-spark-new.yaml` — rewritten: same decision as 5a-cluster-serverless-batches; now HBase to Bigtable (HBase client extension) — https://docs.cloud.google.com/bigtable/docs/overview
- `content/gcp-pde/questions/analysis/gcppde-4b-rules-mask-hash-joins.yaml` — rewritten: same decision and answer as 1a-pii-masking-sha256-join; now the Date year mask rule — https://docs.cloud.google.com/bigquery/docs/column-data-masking-intro
- `content/gcp-pde/questions/storage/gcppde-3b-ap-incremental-mv-dashboard.yaml` — rewritten: same decision as 4a-pre-mv-repeated-aggregation; now the order of clustering columns — https://docs.cloud.google.com/bigquery/docs/clustered-tables
- `content/gcp-pde/questions/maintenance/gcppde-5a-sched-service-account.yaml` — rewritten: same decision as 2a-tx-sq-service-account; now Cloud Scheduler triggering a workflow — https://docs.cloud.google.com/workflows/docs/schedule-workflow
- `content/gcp-pde/questions/maintenance/gcppde-5a-sched-run-date-param.yaml` — rewritten: same decision as 2a-tx-scheduled-run-date; now the Cloud Scheduler time zone (flag checked with local gcloud help) — https://docs.cloud.google.com/workflows/docs/schedule-workflow
- `content/gcp-pde/questions/ingestion/gcppde-2c-acq-appliance-limited-link.yaml` — rewritten: same decision as 1c-tool-transfer-appliance; now a small one-time copy with gcloud storage (STS optimized for more than 1 TiB) — https://docs.cloud.google.com/storage-transfer/docs/overview
- `content/gcp-pde/questions/storage/gcppde-3a-req-pubsub-bq-subscription.yaml` — rewritten: same decision as 2c-acq-pubsub-bq-subscription; now the GEOGRAPHY type for location requirements — https://docs.cloud.google.com/bigquery/docs/geospatial-intro
- `content/gcp-pde/questions/storage/gcppde-3b-mo-lineage-impact-analysis.yaml` — rewritten: same decision as 1c-cat-lineage-impact; now Data Access (DATA_WRITE) logs and an alert on object deletions — https://docs.cloud.google.com/storage/docs/audit-logging
- `content/gcp-pde/questions/ingestion/gcppde-2b-batch-flexrs.yaml` — rewritten: same decision as 5a-cost-dataflow-flexrs; now BigQueryIO DIRECT_READ instead of the default export — https://docs.cloud.google.com/dataflow/docs/guides/read-from-bigquery
- `content/gcp-pde/questions/analysis/gcppde-4b-pub-requester-pays-bucket.yaml` — rewritten: same decision as 3b-lk-requester-pays; now V4 signed URLs (7-day maximum) for a client without a Google account — https://docs.cloud.google.com/storage/docs/access-control/signed-urls
- `content/gcp-pde/questions/maintenance/gcppde-5b-plan-custom-quota-per-user.yaml` — rewritten: same decision as 5a-cost-quota-per-user; now dry runs to estimate the bytes of planned queries (`--dry_run` checked with local bq help) — https://docs.cloud.google.com/bigquery/docs/best-practices-costs
- `content/gcp-pde/questions/design/gcppde-1c-cat-business-glossary.yaml` — rewritten: same decision as 3b-fg-business-glossary; now the automatic cataloging of BigQuery resources — https://docs.cloud.google.com/dataplex/docs/introduction
- `content/gcp-pde/questions/design/gcppde-1c-cat-aspect-types.yaml` — rewritten: same decision as 3b-fg-central-aspect-types; now a sampled SDP inspection job for a one-time check of one table — https://docs.cloud.google.com/sensitive-data-protection/docs/inspecting-storage
- `content/gcp-pde/questions/ingestion/gcppde-2a-tx-scheduled-query.yaml` — rewritten: same decision as 2c-orch-scheduled-query-merge; now a BigQuery remote function that calls a Cloud Run service — https://docs.cloud.google.com/bigquery/docs/remote-functions
- `content/gcp-pde/questions/ingestion/gcppde-2b-stream-pubsub-id-label.yaml` — added reference Read from Pub/Sub to Dataflow (dedup by message ID; ID attribute) — https://docs.cloud.google.com/dataflow/docs/concepts/streaming-with-cloud-pubsub
- `content/gcp-pde/questions/ingestion/gcppde-2b-stream-storage-write-api.yaml` — reference replaced by Write from Dataflow to BigQuery (write methods, exactly-once vs at-least-once, best-effort dedup) — https://docs.cloud.google.com/dataflow/docs/guides/write-to-bigquery
- `content/gcp-pde/questions/storage/gcppde-3a-req-time-travel-48h.yaml` — rewritten (same decision and answer as 5b-err-time-travel-storage-cost): now logical vs physical billing when data compresses poorly and time travel bytes dominate — https://docs.cloud.google.com/bigquery/docs/storage_overview ; https://docs.cloud.google.com/bigquery/docs/time-travel
- `content/gcp-pde/questions/maintenance/gcppde-5a-cost-time-travel-overwrite.yaml` — added reference confirming the 2-7 day window and the fixed fail-safe period (facts were from memory) — https://docs.cloud.google.com/bigquery/docs/time-travel
- `content/gcp-pde/questions/maintenance/gcppde-5b-wl-pipeline-assignment.yaml` — rewritten (same decision and answer as 5a-crit-pipeline-assignment): now folder assignments unavailable to Standard edition reservations — https://docs.cloud.google.com/bigquery/docs/reservations-assignments
- `content/gcp-pde/questions/maintenance/gcppde-5b-wl-assign-none.yaml` — rewritten (same decision and answer as 5a-cap-assign-none): now project-level assignment overriding a folder assignment — https://docs.cloud.google.com/bigquery/docs/reservations-assignments
- `content/gcp-pde/questions/maintenance/gcppde-5b-wl-autoscale-month-end.yaml` — rewritten (same decision and answer as 5a-crit-raise-autoscale-max): now the 5-minute wait after creating an assignment to avoid on-demand billing — https://docs.cloud.google.com/bigquery/docs/reservations-assignments
- `content/gcp-pde/questions/maintenance/gcppde-5b-wl-idle-slot-sharing.yaml` — option a explanation restated on the documented rule (at most one reservation per project in a region); reference added — https://docs.cloud.google.com/bigquery/docs/reservations-assignments
- `content/gcp-pde/questions/design/gcppde-1b-val-ingestion-checks.yaml` — --max_bad_records confirmed (page + local bq load --help); reference added; option a wording fixed — https://docs.cloud.google.com/bigquery/docs/loading-data-cloud-storage-csv
- `content/gcp-pde/questions/design/gcppde-1a-enc-external-key-manager.yaml` — BigQuery support for Cloud EKM keys and Key Access Justifications confirmed; Assured Workloads reference replaced by the Cloud EKM page; explanation aligned on the page (reason code per request, allow/deny in the external key manager) — https://docs.cloud.google.com/kms/docs/ekm
- `content/gcp-pde/questions/analysis/gcppde-4a-ml-transform-clause.yaml` — explanation aligned on the docs (TRANSFORM statistics applied automatically at prediction; ML.EVALUATE claim dropped); reference added — https://docs.cloud.google.com/bigquery/docs/manual-preprocessing
- `content/gcp-pde/questions/ingestion/gcppde-2a-enc-gcs-existing-objects.yaml` — rewrite of existing objects confirmed (concept page: re-encrypt each object with a rewrite; local gcloud storage objects update --help: --encryption-key triggers a rewrite, CMEK form accepted); reference added — https://docs.cloud.google.com/storage/docs/encryption/customer-managed-keys
- `content/gcp-pde/questions/design/gcppde-1c-tool-validation-cutover.yaml` — weak reference replaced: Schema and data transfer overview (Data Validation Tool aggregations such as count, sum, average) — https://docs.cloud.google.com/bigquery/docs/migration/schema-data-overview
- `content/gcp-pde/questions/design/gcppde-1c-plan-pilot-waves.yaml` — weak reference replaced: Schema and data transfer overview (iterative migration by use case, business value early, source retired last) — https://docs.cloud.google.com/bigquery/docs/migration/schema-data-overview
- `content/gcp-pde/questions/design/gcppde-1c-plan-current-state.yaml` (also gcppde-1c-plan-batch-translation, gcppde-1c-plan-migration-assessment, gcppde-1c-plan-rehost-deadline) — reference title corrected to "Introduction to BigQuery migration | Google Cloud Documentation" — https://docs.cloud.google.com/bigquery/docs/migration-intro
- `content/gcp-pde/questions/design/gcppde-1a-loc-orgpolicy-existing-bucket.yaml` — explanation no longer claims that copying is the only way to move a bucket (bucket relocation exists, requires Storage Intelligence); reference added — https://docs.cloud.google.com/storage/docs/bucket-relocation/overview
- `content/gcp-pde/questions/design/gcppde-1a-reg-retention-then-delete.yaml` — confirmed that a lifecycle Delete waits for the retention period; reference added — https://docs.cloud.google.com/storage/docs/lifecycle
- `content/gcp-pde/questions/ingestion/gcppde-2c-orch-connector-lro-timeout.yaml` — 1,800 s maximum per HTTP request confirmed; reference added — https://docs.cloud.google.com/workflows/quotas
- `content/gcp-pde/questions/ingestion/gcppde-2c-orch-workflows-callback-approval.yaml` — one-year maximum execution duration confirmed; reference added — https://docs.cloud.google.com/workflows/quotas
- `content/gcp-pde/questions/ingestion/gcppde-2c-src-federated-to-datastream.yaml` — option explanation no longer depends on the unconfirmed claim that materialized views can't use federated queries (not stated on the fetched page) — https://docs.cloud.google.com/bigquery/docs/materialized-views-create
- `content/gcp-pde/questions/analysis/gcppde-4a-sec-taxonomy-enforcement.yaml` — distractor b (masking policy on the tag) replaced: whether a data policy turns on taxonomy enforcement could not be confirmed, so it could have been a second answer — https://docs.cloud.google.com/bigquery/docs/column-data-masking-intro
- `content/gcp-pde/questions/design/gcppde-1c-port-exit-strategy.yaml` (also gcppde-1c-req-serverless-growth, gcppde-1c-port-beam-runner (+ the updated gcppde-2b-svc-beam-portability)) — reference title completed to "Programming model for Apache Beam | Cloud Dataflow | Google Cloud Documentation" — https://docs.cloud.google.com/dataflow/docs/concepts/beam-programming-model
- `content/gcp-pde/questions/ingestion/gcppde-2c-cicd-snapshot-before-release.yaml` — reference title aligned on the fetched title "Use Dataflow snapshots | Google Cloud Documentation" — https://docs.cloud.google.com/dataflow/docs/guides/using-snapshots
- `content/gcp-pde/questions/design/gcppde-1b-composer-dag-presubmit.yaml` — reference title completed with the product and site suffix used by the other citation of the same page — https://docs.cloud.google.com/composer/docs/composer-3/dag-cicd-github
- `content/gcp-pde/questions/design/gcppde-1c-plan-rehost-deadline.yaml` — reference title corrected to "Cloud Storage connector | Managed Service for Apache Spark | Google Cloud Documentation" — https://docs.cloud.google.com/dataproc/docs/concepts/connectors/cloud-storage
- `content/gcp-pde/questions/design/gcppde-1c-plan-hadoop-ephemeral.yaml` — reference title corrected to "Cloud Storage connector | Managed Service for Apache Spark | Google Cloud Documentation" — https://docs.cloud.google.com/dataproc/docs/concepts/connectors/cloud-storage
- `content/gcp-pde/questions/design/gcppde-1c-port-hybrid-spark.yaml` — reference title corrected to "Cloud Storage connector | Managed Service for Apache Spark | Google Cloud Documentation" — https://docs.cloud.google.com/dataproc/docs/concepts/connectors/cloud-storage
- `content/gcp-pde/questions/ingestion/gcppde-2b-logic-hot-key-fanout.yaml` — reference title corrected to "Troubleshoot Dataflow errors | Google Cloud Documentation" — https://docs.cloud.google.com/dataflow/docs/guides/common-errors

## Facts settled from the writers' reports (no change needed beyond the lines above)

- Beam: accumulating vs discarding panes, default allowed lateness 0, GroupByKey on an unbounded PCollection without windowing/trigger fails at construction, Partition, combiner lifting, state per key and window — confirmed on the Apache Beam programming guide (beam.apache.org, not an allowed reference host, so the questions keep their Dataflow references, which don't state these points).
- Dataflow + Pub/Sub: dedup by message ID by default, ID attribute for publisher retries (10-minute window), exactly-once delivery not recommended with Dataflow — streaming-with-cloud-pubsub. STORAGE_WRITE_API exactly-once, STORAGE_API_AT_LEAST_ONCE duplicates possible, STREAMING_INSERTS best-effort dedup — write-to-bigquery.
- BigQuery time travel 2–7 days at dataset/project level, fail-safe fixed 7 days, recovery through Customer Care, physical billing charges time travel/fail-safe — time-travel and storage_overview pages; all bank questions on these points are consistent.
- PIPELINE job type = load and extract; without a PIPELINE assignment they run free in a shared pool with no capacity guarantee — reservations-workload-management. `none` assignments are QUERY-only; folder/org assignments unavailable to Standard edition; wait 5 minutes after creating an assignment — reservations-assignments.
- QUALIFY filters window-function results and needs only a window function (WHERE TRUE harmless) — query-syntax page.
- `--max_bad_records`, `--null_marker`, `--allow_jagged_rows`, `--allow_quoted_newlines`, `--skip_leading_rows`, gzip CSV not read in parallel — loading-data-cloud-storage-csv and local `bq load --help`; title of that page confirmed.
- BigQuery supports Cloud EKM keys; Key Access Justifications reason codes — kms/docs/ekm.
- TRANSFORM statistics applied automatically at prediction — manual-preprocessing.
- Cloud Storage default key affects new writes only; existing objects need a rewrite; `gcloud storage objects update --encryption-key`/`--storage-class` trigger a rewrite (local help).
- Lifecycle Delete waits for retention/holds; no Preview label on `sizeAboveBytes`.
- SDP date shifting can be consistent for the same context; transformation reference title confirmed.
- Workflows: 1,800 s per HTTP request, 1-year maximum execution.
- Subscription retention default 7 days, 10 minutes–31 days (local `gcloud pubsub subscriptions create --help`); `gcloud dataflow jobs update-options --max-num-workers` exists (local help).
- BigQuery sharing keeps the Analytics Hub role names; `Introduction to BigLake tables` is still the page title (no Lakehouse rename of BigLake tables); Apache Iceberg managed tables show no Preview notice (column security, masking, DML, Storage Write API).
- Migration: the general page is titled "Introduction to BigQuery migration | Google Cloud Documentation"; iterative use-case migration and DVT aggregations are on "Schema and data transfer overview".

## Near-duplicates left on purpose (different deciding requirement)

- 3b-pr-spark-bq-connector (governed reads, row/column policies) vs 2b-batch-spark-bigquery-connector (remove an export step).
- 5a-cluster-workflow-template (least overhead) vs 2b-batch-workflow-template (job prerequisites, triggered from Airflow).
- 3b-mo-jobs-view-cost (bytes billed per user) vs 4a-perf-information-schema-jobs (slot time).
- 5a-cost-time-travel-overwrite (multi, adds MERGE) vs 5b-err-time-travel-storage-cost (window only).
- 3a-cost-bq-physical-billing (switch to physical) vs 3a-req-time-travel-48h (stay logical): opposite answers, each right for its stem.
- 1c-cat-aspect-types was rewritten, so 3b-fg-central-aspect-types is now the only aspect-type question; 3b-fg-business-glossary the only glossary question.

## Not confirmed (left unchanged, nothing found contradicting them)

- Pub/Sub acknowledgment deadline maximum 600 s and 10 MB message limit as a fixed limit (not re-fetched).
- Gzip JSON not read in parallel (2a-src-gzip-avro-load option c; the CSV page states it for CSV only).
- Whether creating a data masking policy turns on taxonomy enforcement (4a-sec-taxonomy-enforcement distractor replaced so the question no longer depends on it).
- Whether materialized views can reference EXTERNAL_QUERY (explanation of 2c-src-federated-to-datastream reworded so it no longer depends on it).
- Launch stage of Kinesis import topics and STS event-driven transfers (believed GA; not stated on the fetched pages).
- Airflow core behaviour in 5a (catchup, trigger rules, sensors), Airflow DR snapshots on Gen 3, AlloyDB read pools region, Memorystore Basic tier — from the writers' reports, not re-fetched.
- Planning-phase questions 1c-plan-current-state (current-state inventory) still cite the general migration page, which doesn't describe the inventory; the answer is general practice.
- Reference titles not re-fetched: "BigQuery | Google Cloud" (pricing page, as two fetches returned), DTS introduction, Storage Write API, Transfer Appliance, Data Studio pages; the new reference "Inspect Google Cloud storage and databases for sensitive data | Sensitive Data Protection | Google Cloud Documentation" and "Introduction to geospatial analytics | BigQuery | Google Cloud Documentation" use the H1 plus the site's usual suffix.

## For a human decision

- 4.3.1/4.3.2 and 5.4.4 now each contain several rewritten questions; the writers' per-objective counts are unchanged.
