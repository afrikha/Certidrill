# C-gcp-pmle-1 — COURSE gcp-pmle (2026-11-30)

Chapters written (English only): `00-getting-started`, `11-bigquery-ml-automl`, `12-ai-apis-foundation-models`, `21-data-exploration-preprocessing`.
`npx tsx factory/check-cert.ts gcp-pmle <4 chapters>`: 0 course problems for these chapters; `content:validate --course --chapters ...`: 0 problem(s).
No questions exist yet in `content/gcp-pmle/questions/` (nothing to grep).

## Verified on docs.cloud.google.com (WebFetch, 2026-11-30)
- BigQuery Gemini tuning (`bigqueryml-syntax-create-remote-model-tuned`, `generate-text-tuning`): syntax, `PROMPT_COL` (default `prompt`), `INPUT_LABEL_COLS`, `MAX_ITERATIONS` (~100 steps/hour), `LEARNING_RATE_MULTIPLIER` default 1.0, split options and AUTO_SPLIT sizes, `DATA_SPLIT_EVAL_FRACTION` 0.2, `EVALUATION_TASK` values, ≥10 training rows, Vertex AI Service Agent role for the connection SA, billing (BigQuery bytes + Agent Platform tuning tokens), `ML.EVALUATE` with `text_generation` (BLEU/ROUGE-L), `AI.GENERATE_TEXT`; console UI for this is Preview.
- Agent Platform tuning intro: SFT / preference / RLFT, supported Gemini versions (SFT incl. 3.5 Flash), adapter vs full fine-tuning, "start with prompting", ~100 examples, tuning reduces inference cost/latency.
- Open models overview: MaaS vs self-deployed criteria, prebuilt containers (vLLM, Hex-LLM, TGI, SGLang, TensorRT-LLM), custom vLLM.
- Consumption options: Standard / Priority / Flex PayGo, Deferred tier, Batch (50 % discount), Provisioned Throughput (1 week to 1 year), global endpoint, latency/cost/availability advice.
- Document AI processor list (OCR, Form Parser, Layout Parser, Custom Extractor, pretrained parsers, stages); Translation editions (Basic vs Advanced: glossaries, batch/document, TLLM, adaptive).
- AutoML tabular prepare-data page: sources, 100 GB, 1,000–100M rows, 2–1,000 columns, 2–500 classes, 80/10/10 default, manual/chronological split, weight column 0–10,000.
- Reused from verified sibling chapters/reports: BigQuery ML model types, AUTO_SPLIT thresholds, AutoML in BigQuery ML limits (gcp-adp); Feature Store / Optimized online serving deprecation (gcp-pde, A-gcp-pmle); Imagen retired 2026-06-30 (gcp-gail fix report).

## Doubts / not verified on a fetched page
- **Imagen**: objective 1.2.3 names Imagen, but Imagen is retired on Google Cloud (2026-06-30, per earlier gail reports); the chapter says so and points to Gemini image models. Veo tuning was not found in the tuning docs, so the chapter doesn't claim Veo can be tuned.
- `MAX_ITERATIONS` default is contradictory on the BigQuery page (300 vs one epoch): not stated; the example sets 300 explicitly. Supported tunable endpoint names change often: questions should avoid version names.
- From established knowledge, not re-fetched: BigQuery ML manual preprocessing function list (`ML.ROBUST_SCALER`, `ML.MAX_ABS_SCALER`, `ML.NORMALIZER`, `ML.LABEL_ENCODER`, `ML.MULTI_HOT_ENCODER`, `ML.NGRAMS`, `ML.BAG_OF_WORDS`, `ML.TF_IDF`, `ML.FEATURE_CROSS`, `ML.IMPUTER`), `ML.FEATURE_IMPORTANCE`, `ML.GLOBAL_EXPLAIN` / `ENABLE_GLOBAL_EXPLAIN`, `ML.EXPLAIN_FORECAST`, `ML.DETECT_ANOMALIES` options; AutoML optimization objectives and defaults (ROC AUC / log loss / RMSE), node-hour budget and early stopping, AutoML image edge export; Vision API feature names; Sensitive Data Protection transformation list and the "prefer deterministic encryption over FPE" recommendation; context caching (no discount figure given on purpose); BigQuery DataFrames; TFRecord shard size guidance (~100 MB, stated as "roughly").
- Explainable AI deprecation: `ML.EXPLAIN_PREDICT` / `ML.GLOBAL_EXPLAIN` are BigQuery ML functions; whether they depend on the deprecated Agent Platform Explainable AI was not checked.
- Exam format: the certification page says "multiple choice" only; the chapter states this and presents Certidrill's "Choose two." questions as a Certidrill addition. Renewal options not described (not verified).
- Code fences: SQL shown in `text` fences (the course.yaml header allows bash/yaml/json/text only).
- Length: prose counts (excluding code) 1,754 / 2,618 / 2,280 / 2,132 words by `wc`; tables inflate the count; chapter 11 is above the 2,200 target because it covers 5 objectives.
