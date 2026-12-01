# Q-gcp-pde-2b — GCP-PDE questions, domain ingestion (2.2.2–2.2.6)

45 files in `content/gcp-pde/questions/ingestion/gcppde-2b-*.yaml`, English only, `status: draft`.
- 9 per objective (2.2.2, 2.2.3, 2.2.4, 2.2.5, 2.2.6).
- Types: single 37, multi 8 ("Choose two.", 5 options, no scoring NOTE, as in batch 1b). One multi fewer than the approximate target of 9.
- Difficulty: 9 easy / 22 medium / 14 hard (20 / 49 / 31 %).
- Single-answer positions: a 9, b 9, c 9, d 10. Multi answers vary (a+c, b+d, b+e, a+b, c+e).
- Checks: `CERT=gcp-pde npx tsx factory/validate.ts --prefix gcppde-2b-` → 45 files, 0 problem(s); `npm run content:validate -- --cert gcp-pde --prefix gcppde-2b-` → 0 problem(s), 0 warning(s).

## Overlap checks
- Before writing: grepped the design stems (1a, 1b). Avoided the decisions already tested there: Data Fusion for no-code teams, CoGroupByKey for a large join, dead-letter outputs, QUALIFY for the latest row, WRITE_TRUNCATE on a partition for idempotent reruns.
- Batch 2c was being written at the same time. Its `gcppde-2c-acq-pubsub-bq-subscription` (2.2.7) tested the same decision as one of my 2.2.2 drafts (Avro topic → BigQuery subscription, least overhead), so I replaced mine with a question on Beam portability (`svc-beam-portability`). Remaining contact points, with different decisions: `2c-orch-scheduled-query-merge` vs my MERGE questions (MERGE semantics, not scheduling), `2c-cicd-incompatible-side-input` vs `logic-side-input`. Batch 2a (2.2.1 cleansing) had no files when I finished, so it still needs comparing.
- Within the batch, two questions involve continuous queries (`svc-continuous-query-export`: reservation/CONTINUOUS assignment vs on-demand; `ai-continuous-query-service-account`: 2-day user-account limit vs 150-day service account) and two involve the Enrichment transform (choice vs Bigtable side input; true/false facts). The decisions they test are different.

## Sources fetched (2026-12-01)
Dataflow: streaming pipelines, streaming modes, enrichment, Dataflow ML, pipeline best practices, FlexRS, common errors (hot keys), Beam programming model. Managed Service for Apache Spark: serverless overview, serverless vs cluster comparison, workflow templates, BigQuery connector. Managed Service for Apache Kafka overview. Pub/Sub: BigQuery subscriptions, SMT overview, UDF overview. BigQuery: generative AI overview, continuous queries, AI.CLASSIFY, AI.GENERATE_TABLE, ML.TRANSLATE, ML.UNDERSTAND_TEXT, AI.GENERATE_EMBEDDING, DML (MERGE), arrays, window function calls. Dataform: incremental tables (only the old cloud.google.com URL loaded; the reference uses the docs.cloud.google.com URL).

## Doubts
- **Beam facts not on a fetched page**, from general Beam knowledge and believed correct:
  - accumulating vs discarding panes (`stream-accumulating-mode`);
  - the Python construction error for GroupByKey on an unbounded global window with the default trigger (`stream-global-window-gbk`);
  - Pub/Sub `id_label`/`withIdAttribute` deduplication on Dataflow, and the fact that exactly-once mode deduplicates by message ID only (`stream-pubsub-id-label`);
  - exactly-once semantics of the `STORAGE_WRITE_API` method and best-effort dedup of `STREAMING_INSERTS` (`stream-storage-write-api`);
  - combiner lifting in CombinePerKey (`logic-combine-vs-groupbykey`);
  - `Partition` (`logic-split-outputs`);
  - stateful DoFn and timers (`logic-stateful-timers`);
  - the Flink runner (`svc-beam-portability`);
  - `timestamp_attribute` and allowed lateness defaults (`stream-event-time-late`).
- **Other facts not on a fetched page**, also believed correct:
  - MERGE `NOT MATCHED BY SOURCE` and the rule that DELETE is not allowed in `NOT MATCHED BY TARGET` (the DML page loaded only the cost and error parts);
  - Pub/Sub subscription filters work on attributes only (`logic-pubsub-udf`);
  - Spot VMs as secondary workers combined with an autoscaling policy (`batch-spark-persistent-cost`);
  - the default window frame giving a running total (`logic-sql-running-total`; the window-function page loaded only its title).
- **Weak references**: these questions cite the closest fetched page rather than one dedicated to the point: `logic-combine-vs-groupbykey`, `logic-split-outputs` and `logic-stateful-timers` (best practices page), `stream-global-window-gbk` and `stream-accumulating-mode` (streaming pipelines page), `stream-storage-write-api` and `stream-pubsub-id-label` (streaming modes page), and `svc-bigquery-elt` (Dataform incremental tables page).
- **Reference titles**: built as "<H1> | <product> | Google Cloud Documentation". The product segment of Dataflow pages is a guess ("Cloud Dataflow", as batch 1a used). The best-practices title reuses batch 1b's.
- **Naming**:
  - The enrichment page still names `VertexAIFeatureStoreEnrichmentHandler` / "Vertex AI Feature Store". The questions say only "feature store handlers" (`ai-enrichment-facts`).
  - Embeddings use `AI.GENERATE_EMBEDDING`, which the current docs present. Course chapter 22 still names `ML.GENERATE_EMBEDDING`; consider updating it.
- **Launch stages**:
  - AI.CLASSIFY, AI.GENERATE_TABLE, ML.TRANSLATE, ML.UNDERSTAND_TEXT and Pub/Sub JavaScript UDF SMTs show no Preview label on their pages, so they are treated as GA.
  - Pub/Sub AI Inference SMTs were not used, because their stage could not be confirmed.
  - Continuous-query stateful operations are Preview: they are used only as a wrong option (`svc-dataflow-new-streaming`).
- **`ai-classify`**: it relies on AI.CLASSIFY needing no remote model (the connection is optional, as the reference says), and on AI.GENERATE_TABLE requiring a remote model.
