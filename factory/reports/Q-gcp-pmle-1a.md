# Q-gcp-pmle-1a

45 questions in `content/gcp-pmle/questions/lowcode/gcppmle-1a-*.yaml` (English only, status draft): 9 per objective 1.1.1–1.1.5; single 36, multi 9 (two per objective, one for 1.1.5; 5 options, "Choose two.", no scoring NOTE because the blueprint scores multi all or nothing). Difficulty 9 easy / 22 medium / 14 hard. Correct single positions: a 9, b 11, c 9, d 7.

Checks: `CERT=gcp-pmle npx tsx factory/validate.ts --prefix gcppmle-1a-` → 45 files, 0 problem(s); `npm run content:validate -- --cert gcp-pmle --prefix gcppmle-1a-` → 0 problem(s), 0 warning(s).

No other question existed in `content/gcp-pmle/questions/` before this batch; no course chapter exists yet for section 1.1. Decisions were varied against the gcp-pde BigQuery ML questions (TRANSFORM skew, class weights, custom split are not reused as the same decision).

## Pages fetched (all references point to these)
bigquery/docs: e2e-journey, inference-overview, forecasting-overview, preprocess-overview, manual-preprocessing, auto-preprocessing, xai-overview, anomaly-detection-overview, feature-serving, tune-evaluate, reference/standard-sql/bigqueryml-syntax-create-remote-model-tuned; vertex-ai/docs: tabular-data/classification-regression/prepare-data, tabular-data/classification-regression/train-model, beginner/beginners-guide. Agent Platform pages are titled "… | Gemini Enterprise Agent Platform | Google Cloud Documentation" (URLs still under /vertex-ai/).

## Doubts and facts from knowledge (not confirmed on a fetched page)
- `gcppmle-1a-fs-point-in-time`: that `ML.ENTITY_FEATURES_AT_TIME` takes a different cutoff per entity (vs a single cutoff for `ML.FEATURES_AT_TIME`) is from knowledge; the fetched feature-serving page only lists both functions. `ML.FEATURES_AT_TIME` is deliberately not offered as a distractor.
- `gcppmle-1a-pred-arima-anomalies-multi`: `ML.DETECT_ANOMALIES` on an ARIMA_PLUS model without new data flags anomalies in the training data — from knowledge; `ML.PREDICT` not supporting ARIMA_PLUS also from knowledge.
- `gcppmle-1a-pred-threshold` (`threshold` in the `ML.PREDICT` settings STRUCT, default 0.5), `gcppmle-1a-pred-explain-local` (top-k features in `ML.EXPLAIN_PREDICT`), `gcppmle-1a-pred-ml-recommend` (`ML.RECOMMEND` for matrix factorization), `gcppmle-1a-fs-l1-global-explain-multi` (`L1_REG`, `ENABLE_GLOBAL_EXPLAIN` needed for `ML.GLOBAL_EXPLAIN`), `gcppmle-1a-fe-tfidf-text` (`ML.TF_IDF` takes a tokenized array): syntax details from knowledge; function names verified.
- `gcppmle-1a-automl-objective-auc-pr` / `-rmsle`: the "when to use" guidance for AUC PR (rare class) and RMSLE (relative error, wide range) is from knowledge; the fetched train-model excerpt only confirmed the objective names (minimize-rmse/mae/rmsle, log loss).
- `gcppmle-1a-automl-cost-multi`: that AutoML tabular billing follows node hours actually used, so early stopping can lower cost, is from knowledge (train-model page confirms budget in milli node hours and the early-stopping setting, default enabled).
- `gcppmle-1a-automl-image-object-detection`: the Vision API "object localization" distractor name is from knowledge; AutoML image object detection is confirmed on the beginner's guide.
- `gcppmle-1a-forecast-covariates-multi`: AutoML forecasting covariates "available at forecast" from knowledge; AutoML tabular forecasting confirmed as current on the beginner's guide.
- `gcppmle-1a-tune-connection-role`: the fetched reference page still names the role "Vertex AI Service Agent"; distractor "Vertex AI User" kept with that legacy role name. If IAM role display names have been renamed to Agent Platform, update both.
- `gcppmle-1a-tune-generate-text`: correct answer is `AI.GENERATE_TEXT` (used by the tune-evaluate tutorial and the tuned-model reference); `ML.GENERATE_TEXT` is not offered to avoid two valid answers.
- TimesFM / `AI.FORECAST`: only used as a distractor that fails an explainability requirement (the forecasting page rates it low on explainability); its launch stage was not confirmed (only TimesFM 3.0 with covariates is marked Preview).
- The tuned-model reference page gives two conflicting defaults for `MAX_ITERATIONS` (300 vs one epoch); not tested.
- The beginner's guide summary gave "100 examples per label" as a floor for image classification; not used (could not confirm wording).
