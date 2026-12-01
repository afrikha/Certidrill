# C-gcp-adp-2 — COURSE gcp-adp (2026-11-30)

Chapters written (English only): `22-ml-models`, `31-data-pipelines`, `32-schedule-monitor`, `41-access-governance`.
`npx tsx factory/check-cert.ts gcp-adp ...`: 0 course problems; `content:validate --course`: 0 problem(s), 44/44 objectives covered.
No questions exist yet in `content/gcp-adp/questions/` (nothing to grep).

## Verified on docs.cloud.google.com (WebFetch)
- BigQuery ML: model families, `INPUT_LABEL_COLS` default `label`, `AUTO_SPLIT` thresholds (500 / 50,000 / 10,000), `AUTO_CLASS_WEIGHTS` default FALSE, `ML.EVALUATE` without table = training-time metrics, `THRESHOLD` default 0.5 (binary only), `ML.PREDICT` output `predicted_<label>` / `_probs`; AutoML in BigQuery ML (1,000–200M rows, < 100 GB, `BUDGET_HOURS` 1.0–72.0, default 1.0); AutoML on Agent Platform = tabular + image only.
- Remote models: `REMOTE WITH CONNECTION {DEFAULT | project.region.connection}`, `ENDPOINT = 'gemini-2.5-pro'` (doc example), connection SA needs Agent Platform User; `AI.GENERATE_TEXT` reads a `prompt` column, returns `result`, `status`, `full_response`, `rai_result`; `max_output_tokens` default 1024, `temperature` default 0.
- Model Registry: options `MODEL_REGISTRY = 'VERTEX_AI'`, `VERTEX_AI_MODEL_ID`, `VERTEX_AI_MODEL_VERSION_ALIASES`; `ALTER MODEL` / `bq update --model --vertex_ai_model_id`; remote models cannot be registered; ID immutable; `default` alias rules.
- Renames: Managed Service for Apache Spark (formerly Dataproc), Managed Service for Apache Airflow (formerly Cloud Composer), Observability Analytics, BigQuery sharing (formerly Analytics Hub), IAM basic roles Admin/Writer/Reader (`roles/admin`, `roles/writer`, `roles/reader`) with legacy Owner/Editor/Viewer.
- Scheduled queries (5-minute minimum, `@run_time`/`@run_date`, write dispositions, `bq mk --transfer_config --data_source=scheduled_query`, backfill with `bq mk --transfer_run`), Dataflow job UI tabs and metrics, Pub/Sub BigQuery subscription options and `roles/bigquery.dataEditor`, Eventarc Standard destinations and trigger commands, uniform bucket-level access (90 days), public access prevention, Storage roles, BigQuery roles, authorized views, BigQuery sharing concepts and role IDs, Pub/Sub to BigQuery Flex template path.

## Doubts / not verified
- Launch stage of `AI.GENERATE_TEXT` is not stated on its reference page; course says `ML.GENERATE_TEXT` is still documented (true) and prefers `AI.GENERATE_TEXT` as the profile asks. Question writers should not make the AI vs ML function choice a deciding point.
- Gemini endpoint in the example (`gemini-2.5-pro`) is the doc's own example; the supported-model list appears to have moved to Gemini 3.x versions. Avoid endpoint version names in questions.
- Model Registry: the registry page names it "Gemini Enterprise Agent Platform Model Registry"; the BigQuery page still says "Vertex AI Model Registry" in one place. The SQL option values keep `VERTEX_AI`.
- Not individually verified, stated from established docs knowledge: BigQuery ML metric column names, `ML.FORECAST` struct arguments, `TRANSFORM` / `ML.QUANTILE_BUCKETIZE` syntax, `gcloud pubsub subscriptions create` flags `--use-table-schema` / `--write-metadata`, `bq ls --transfer_config --transfer_location`, Cloud Scheduler target types, `gcloud storage sign-url` (7-day V4 maximum), IAM recommender 90-day window, Data Access audit logs default-on for BigQuery only.
- `bq add-iam-policy-binding` is not documented for datasets: the chapter shows GRANT DCL and the `bq show` / `bq update --source` JSON method instead.
- Data clean rooms are mentioned briefly (no launch-stage label seen, details not fetched).
- Prose length: 22 and 32 are about 2,270–2,280 words by `wc` excluding code (tables inflate the count), slightly above the 2,200 target.
