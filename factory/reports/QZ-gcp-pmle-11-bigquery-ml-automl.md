# QZ-gcp-pmle-11-bigquery-ml-automl — notes

`content/gcp-pmle/quizzes/11-bigquery-ml-automl.yaml`: 10 questions, English only, `draft`. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 1.1.1 (q1, q6), 1.1.3 (q2, q8), 1.1.2 (q3, q7), 1.1.4 (q4, q9), 1.1.5 (q5, q10). Difficulty 1,1,2,2,2 then 3 ×5. Positions 6–10: single ×3, multi ×2 (q7, q9). Multi is all-or-nothing in the blueprint, so there is no scoring NOTE.

## Chapter vs current docs (fix in the chapter, not done here)

- **`SEQ` split column type.** The boosted tree `CREATE MODEL` page lists `NUMERIC`, `BIGNUMERIC`, `STRING` or `TIMESTAMP` for `DATA_SPLIT_COL` with `SEQ`. `DATE` isn't listed. The chapter's example uses `DATA_SPLIT_COL = 'snapshot_date'`, a name that suggests a DATE column. Use a TIMESTAMP, or say that the column must be one of these types. q6 uses `snapshot_ts` (TIMESTAMP).
- **`AUTO_SPLIT` with hyperparameter tuning.** The page adds a case that the chapter's table leaves out: with tuning and more than 500 rows, the split is 80 % training, 10 % evaluation and 10 % test. The chapter could add it.
- **`CUSTOM` split semantics.** In the BOOL column, `TRUE` or `NULL` marks *evaluation* rows. The chapter only says "a boolean column marks evaluation rows", which is correct. With hyperparameter tuning, the column is a STRING holding `TRAIN`/`EVAL`/`TEST`. q10 tests the inversion trap.
- **`MAX_ITERATIONS` for Gemini tuning.** The tuned-remote-model page gives a default of 300, but its description also says the default is one epoch. It also says that Gemini converts the value to epochs, rounded up to a full epoch. The chapter says only "steps; roughly 100 steps per hour". Mention the epoch rounding.
- **BigQuery ML AutoML models.** The AutoML `CREATE MODEL` page says these models aren't visible in the AutoML UI and can't be used for AutoML batch or online predictions. The default limit is 5 concurrent training jobs. The `AUTOML_CLASSIFIER` label can have up to 1,000 unique values, compared with 500 for Agent Platform AutoML. The chapter could add these.
- **Tuning and "new information".** The "Use tuning and evaluation" page says that tuning lets the model "update itself with new information". The chapter's trap ("tuning doesn't teach a model facts that change; it teaches behavior") is sound practice, but it is stronger than this page. No quiz question depends on it.
- Confirmed as written: Model Registry rules (remote models can't be registered; `ARIMA_PLUS`, `ARIMA_PLUS_XREG` and imported XGBoost models can be registered but not deployed). AutoML tabular limits (100 GB, 1,000–100,000,000 rows, 2–1,000 columns, 10 GB per CSV, target 2–500 classes, 80/10/10). BigQuery ML AutoML limits (1,000–200,000,000 rows, under 100 GB, `BUDGET_HOURS` 1.0–72.0, default 1.0). `ML.PREDICT` output columns and the 0.5 threshold. `ML.FEATURE_INFO` columns. The Vertex AI Service Agent role for tuning (Agent Platform User role for untuned models). Billing split (BigQuery bytes, Agent Platform tuning tokens). `EVALUATION_TASK` values. An untuned remote model can be evaluated with `ML.EVALUATE`.

## Doubts / not verified on a fetched page

- q2: `ML.TRAINING_INFO` (distractor in q3 and q5) wasn't fetched. Its existence and purpose (training iterations) are standard BigQuery ML.
- q7: the "Manual feature preprocessing" page says that statistics of ML analytic functions in `TRANSFORM` are applied automatically at prediction, and that they need an empty `OVER()`. It doesn't list `ML.STANDARD_SCALER` explicitly as an analytic function. The chapter and the BigQuery ML reference use `ML.STANDARD_SCALER(x) OVER ()`. The explanation of distractor d (automatic standardization uses training statistics) comes from the chapter. I didn't fetch the "Automatic feature preprocessing" page.
- q8: the output of `ML.ARIMA_EVALUATE` ("evaluation metrics per time series") comes from the chapter, not from a fetched page.
- q4: the exact values that the AutoML manual split column accepts aren't named in the question, on purpose (not fetched).
- Fetches were sparse because of the shared budget. References cite only pages fetched in this session.

## Design notes

- I avoided the decisions of the 45 mock questions on 1.1.x. The new decisions are: the regression model type for a length-of-stay problem; `ML.PREDICT` column names; `ML.FEATURE_INFO`; an AutoML manual split for a fixed audited test set; base versus tuned model evaluation on the same held-out table; a BigQuery ML `SEQ` split for monthly snapshots; two fixes for preprocessing done outside `TRANSFORM` (with the batch-statistics trap); `ARIMA_PLUS` not deployable, so a scheduled `ML.FORECAST`; the row limits of BigQuery ML AutoML versus Agent Platform AutoML; and the inverted `CUSTOM` split column for Gemini tuning.
- No Preview or deprecated feature is a correct answer.
