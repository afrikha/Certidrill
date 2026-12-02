# Q-gcp-adp-2c — report

56 questions in `content/gcp-adp/questions/analysis/gcpadp-2c-*.yaml` (2.3.2, 2.3.3, 2.3.4 and 2.3.5, 14 each). Types: 45 single, 11 multi. Difficulty: 16 easy, 28 medium, 12 hard. `CERT=gcp-adp npx tsx factory/validate.ts --prefix gcpadp-2c-` reports 0 problem(s).

Facts checked with WebFetch on docs.cloud.google.com on 2026-11-30: the AI.GENERATE_TEXT reference and how-to, the remote-model CREATE MODEL page, default connections, AI.GENERATE_TABLE, AI.GENERATE_EMBEDDING, vector search, generalized linear model options, CREATE MODEL/TRANSFORM, ARIMA_PLUS, k-means, ML.EVALUATE, the evaluation overview, ML.PREDICT, ML.FORECAST, ML.EXPLAIN_PREDICT, ML.DETECT_ANOMALIES, ML.RECOMMEND, ML.CONFUSION_MATRIX, ML.ROC_CURVE, ML.TRAINING_INFO, end-to-end journeys, Model Registry and scheduled queries.

## Doubts and points for review

1. **`ML.EVALUATE` without input data is deprecated.** The ML.EVALUATE reference says that calling it without input data is deprecated. The evaluation overview doesn't say so. Chapter `22-ml-models.en.md` presents that call as normal and should mention the deprecation. In `bqml-evaluate-holdout` it is only a distractor ("returns training-time metrics"). It is never a correct answer.
2. **Role title for the connection admin role.** The generate-text page names it "BigQuery Connections Admin (`roles/bigquery.connectionsAdmin`)". The default-connections page names it "BigQuery Connection Admin (`roles/bigquery.connectionAdmin`)". I used "BigQuery Connection Admin" in `llm-analyst-roles`.
3. **Gemini model names.** One stem (`llm-connection-location`) shows `ENDPOINT = 'gemini-3.5-flash'`, taken from the current default-connections example. The course chapter still shows `gemini-2.5-pro`, which may be outdated. Other questions avoid model names.
4. **Launch stage of `ground_with_google_search`.** The pages I fetched show it as a documented argument (default FALSE) without a Preview label, but they don't state its launch stage. It is the correct answer of `llm-grounding`.
5. **ML.PREDICT NULL imputation (`infer-null-features`).** The page says numeric NULLs are replaced with "the column mean" in training and prediction. I wrote "the mean value of the column" without saying whether it is the training-set mean.
6. **Overlap with other batches.** `infer-online-endpoint` (2.3.5) uses Model Registry deployment for online predictions, which is close to 2.3.6 (batch 2d). Questions on 2.3.2 test the mechanics of remote models, not the choice between an LLM and AutoML, to avoid overlap with 2.3.1 (batch 2b).
7. The 2.3.3 questions rely on general ML practice: leakage, baselines, test sets and drift. The BigQuery pages cover them only partly, through the evaluation overview, the end-to-end journeys page and the data split rules, so the references point to those pages.
