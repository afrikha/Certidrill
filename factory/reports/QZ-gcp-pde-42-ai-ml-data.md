# QZ-gcp-pde-42-ai-ml-data — report

File: `content/gcp-pde/quizzes/42-ai-ml-data.yaml` (10 questions, English only). Check: `npx tsx factory/check-quiz.ts gcp-pde 42-ai-ml-data` → 0 problem(s), 0 warning(s).

Objectives: 4.2.1 (q1, q5, q6, q7), 4.2.2 (q2, q3, q4, q8, q9, q10). Multi at q8 and q10.

## Pages fetched (2026-12-01)
- docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-ai-generate-embedding (`content` column, same region, `status` empty on success)
- docs.cloud.google.com/bigquery/docs/vector-index (automatic asynchronous refresh, unindexed rows searched by brute force, STORING)
- docs.cloud.google.com/bigquery/docs/vector-search-intro (index not usable in Standard edition, no BI Engine acceleration, model migration steps, April 1, 2027 retirements)
- docs.cloud.google.com/vertex-ai/docs/featurestore/latest/overview (BigQuery offline store, unique entity ID without registry, feature groups with timestamp serve latest values, Optimized online serving deprecated)
- docs.cloud.google.com/bigquery/docs/managing-models-vertex (MODEL_REGISTRY = 'VERTEX_AI', remote models can't be registered, ARIMA_PLUS can't be deployed, US multi-region → us-central1)

## Doubts / not verified
- q9: the docs say "using an index isn't supported in Standard editions"; that the queries then run brute force is my inference (consistent with the vector-index page's fallback behaviour). On-demand pricing was deliberately not offered as an option (it would also allow the index).
- q6: per-request latency of `ML.PREDICT` is not quantified in the docs; the stem asks for tens of milliseconds, which only an endpoint gives.
- Launch stage of `AI.GENERATE_EMBEDDING` not visible on the fetched page portions (the chapter and mock bank already use it as GA).

## Chapter remarks (not edited)
- Chapter says vector indexes "are not supported in the Standard edition"; the docs say *using* an index isn't supported in Standard (creation not stated). Minor wording.
- Chapter does not mention that a feature view built directly on a BigQuery source needs a unique entity ID per row, nor that time-series sources must be registered as feature groups with a timestamp (tested in q7, reasonable extension of the chapter's resource table). Worth adding one sentence.
- Chapter does not mention that remote models can't be registered in the Model Registry and that ARIMA_PLUS / ARIMA_PLUS_XREG / imported XGBoost models can't be deployed to an endpoint; worth adding to the "Use a BigQuery ML model online" row.
- The docs now list `AI.EMBED`, `AI.SEARCH`, `AI.SIMILARITY` and autonomous embedding generation; the chapter does not (stages not checked, not used in the quiz).
