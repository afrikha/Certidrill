# Q-gcp-pmle-3a — questions, domain modeling, objectives 3.1.1–3.1.4 (2026-12-01)

Files: 44 questions `content/gcp-pmle/questions/modeling/gcppmle-3a-*.yaml` (English only), 11 per objective.
Types: single 35, multi 9 (3.1.1: 2, 3.1.2: 2, 3.1.3: 2, 3.1.4: 3). Difficulty: 9 easy / 23 medium / 12 hard.
Check: `CERT=gcp-pmle npx tsx factory/validate.ts --prefix gcppmle-3a-` -> 44 files, 0 problem(s); `content:validate` 0 problem(s), 0 warning(s).
No other gcp-pmle questions existed when the batch was written (nothing to grep); decisions were varied inside the batch.
Multi stems end with "(Choose two.)" and carry no scoring NOTE (blueprint scores multi all_or_nothing).

## Pages fetched (docs.cloud.google.com), used as references
- BigQuery Explainable AI overview (functions per model type: EXPLAIN_PREDICT, GLOBAL_EXPLAIN, EXPLAIN_FORECAST, ADVANCED_WEIGHTS, FEATURE_IMPORTANCE; Tree SHAP, Shapley, decomposition).
- The CREATE MODEL statement for ARIMA_PLUS models (TIME_SERIES_ID_COL, HOLIDAY_REGION, defaults; AI.FORECAST/TimesFM is Preview, not used).
- End-to-end user journeys for ML models (BigQuery ML model types, implicit-feedback matrix factorization, autoencoder, PCA, wide and deep).
- Choose a training method (AutoML codeless, serverless training, training clusters, Ray, BigQuery ML).
- Overview of getting inferences on Agent Platform (online vs batch; batch needs no endpoint; AutoML tabular forecasting batch only; BigQuery ML models registered in Model Registry without export).
- Deploy a model to an endpoint (traffic split for gradual replacement; same model on several endpoints with different resources; PSC dedicated private endpoint listed as recommended in navigation).
- Configure GPU for Cloud Run services (L4, scale to zero, ~5 s start, instance-based billing).
- Introduction to tuning (start with prompting; SFT for classification/extraction; parameter-efficient vs full; hundreds to thousands of examples).
- Build a pipeline (TFX recommended for TensorFlow on terabytes of structured/text data; KFP otherwise).
- Introduction to Vertex Explainable AI (deprecated 2026-03-16; methods per model type) — used only as a reference for the attribution-method question; Explainable AI is never a correct answer.

## Doubts / from knowledge, not on a fetched page
- `ML.DETECT_ANOMALIES` with an AUTOENCODER model and its contamination threshold (autoencoder-anomalies): long-standing BigQuery ML feature, not re-fetched.
- ML.EXPLAIN_PREDICT supported-model list on the fetched page omits DNN (older docs listed DNN with integrated gradients). Two questions (explainable-accuracy-tradeoff, xreg-explain-drivers) rely on the current list; worth a recheck if Google lists DNN again.
- cloud-run-gpu-spiky: distractor explanation assumes a GA Agent Platform deployment keeps at least one node billed (scale to zero on endpoints, if any, is not GA). Not verified on a fetched page.
- private-endpoint-psc: "recommended" comes from the sidebar title of the deployment page, not the body text.
- precompute-lowlatency-store: Bigtable millisecond reads at high QPS from knowledge (no Bigtable page fetched; reference is the inference overview).
- model-garden-open-model and gemini-managed-api: references are the inference/deployment pages (Model Garden self-deployment appears there); no Model Garden page fetched.
- Intrinsic-vs-post-hoc and regulated-practice items (regulated-practices-multi, pca-loses-meaning, attribution-limits-multi) rest on general ML principles consistent with chapter 31, not on a specific Google page.
