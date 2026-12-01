The Associate Data Practitioner exam does not ask you to write training code. It asks you to recognize which machine learning approach fits a business need, to plan the steps of a simple ML project, to write the BigQuery ML SQL that creates, evaluates and uses a model, to call a Google large language model from BigQuery through a remote model, and to organize models in Model Registry. Vertex AI is now presented as **Gemini Enterprise Agent Platform** (Agent Platform for short): AutoML, Model Registry and endpoints are documented under that name.

<!-- section: ml-use-cases | objectives: 2.3.1 -->
## Choosing between BigQuery ML, AutoML and pretrained models

Start from where the data lives, who will build the model and whether a model must be trained at all.

| Requirement | Answer |
| --- | --- |
| Data already in BigQuery, analysts who know SQL, standard prediction (churn, sales amount, segments, forecast) | **BigQuery ML**: `CREATE MODEL` in SQL, no data movement |
| Best possible accuracy on tabular data without choosing algorithms or features, little ML expertise | **AutoML** (tabular), from the Agent Platform console or as `AUTOML_CLASSIFIER` / `AUTOML_REGRESSOR` in BigQuery ML |
| Classify images or detect objects in images, no ML code | **AutoML** image classification or object detection on Agent Platform |
| Summarize, classify, extract or translate free text stored in a BigQuery table | **Remote model over a Gemini model** + `AI.GENERATE_TEXT`; no training |
| Group customers with no label to predict | BigQuery ML `KMEANS` (unsupervised) |
| Forecast a time series (daily sales per store) | BigQuery ML `ARIMA_PLUS` + `ML.FORECAST` |
| Recommend products from user-item interactions | BigQuery ML `MATRIX_FACTORIZATION` + `ML.RECOMMEND` |
| Detect unusual transactions | `ML.DETECT_ANOMALIES` on a `KMEANS`, `ARIMA_PLUS`, autoencoder or PCA model |
| Model already trained elsewhere (TensorFlow, ONNX, XGBoost) | Import it into BigQuery ML from Cloud Storage, then `ML.PREDICT` |

BigQuery ML model families, as listed in the BigQuery documentation:

| Family | Model types (`MODEL_TYPE`) | Typical use |
| --- | --- | --- |
| Built in, trained in BigQuery | `LINEAR_REG`, `LOGISTIC_REG`, `KMEANS`, `MATRIX_FACTORIZATION`, `PCA`, `ARIMA_PLUS`, `ARIMA_PLUS_XREG`, contribution analysis | Regression, classification, clustering, recommendation, dimensionality reduction, forecasting |
| Trained through Agent Platform | `DNN_CLASSIFIER` / `DNN_REGRESSOR`, Wide & Deep, autoencoder, `BOOSTED_TREE_CLASSIFIER` / `BOOSTED_TREE_REGRESSOR`, random forest, `AUTOML_CLASSIFIER` / `AUTOML_REGRESSOR` | More complex tabular problems, same SQL interface |
| Remote models | Gemini, partner and open models, embedding models | Generative AI and embeddings from SQL |
| Imported models | ONNX, TensorFlow, TensorFlow Lite, XGBoost | Reuse a model trained outside BigQuery |

AutoML facts the exam can use:

- AutoML on Agent Platform covers **tabular** data (binary and multi-class classification, regression, forecasting) and **images** (classification, object detection).
- In BigQuery ML, AutoML input must have between 1,000 and 200,000,000 rows and be under 100 GB; `BUDGET_HOURS` goes from 1.0 to 72.0 (default 1.0).

> **Exam trap.** If the task is to summarize or classify text with an LLM, nothing has to be trained: a remote model over Gemini is the least-effort answer. Choosing AutoML or a BigQuery ML classifier means labelling data and training for a task a pretrained model already does.

> **Exam tip.** "The data is in BigQuery and the team only knows SQL" points to BigQuery ML. "No ML expertise, highest accuracy, willing to pay for training time" points to AutoML. Exporting data to Cloud Storage to train elsewhere is rarely the least-effort answer.

<!-- section: ml-project-plan | objectives: 2.3.3 -->
## Planning a standard ML project

A standard supervised ML project follows the same stages whatever the tool:

| Stage | What you do | BigQuery ML / Agent Platform tool |
| --- | --- | --- |
| 1. Define the problem | Business question, label to predict, success metric (for example recall on churners) | — |
| 2. Collect data | Gather historical examples with the known outcome; join sources | BigQuery tables, loads, transfers |
| 3. Prepare data | Clean, handle nulls and outliers, encode, create features, avoid leakage | SQL, `TRANSFORM` clause, Dataform, Data Fusion |
| 4. Split data | Training, evaluation (validation) and test sets | `DATA_SPLIT_METHOD` (`AUTO_SPLIT` by default) |
| 5. Train | Fit the model | `CREATE MODEL` |
| 6. Evaluate | Measure on data the model did not see; compare with a baseline | `ML.EVALUATE`, `ML.CONFUSION_MATRIX`, `ML.ROC_CURVE` |
| 7. Deploy / predict | Batch predictions in SQL, or online predictions from an endpoint | `ML.PREDICT`; Model Registry + endpoint |
| 8. Monitor and retrain | Watch accuracy and data drift, retrain on new data | Scheduled `CREATE OR REPLACE MODEL`, new registry version |

Key ideas behind the stages:

- **Label and features.** The label is the column to predict; features are the input columns. A feature that is only known after the outcome (for example `cancellation_date` to predict churn) is **data leakage**: the model looks excellent in evaluation and fails in production.
- **Evaluation data must be unseen.** With `AUTO_SPLIT`, BigQuery ML uses all rows for training under 500 rows, 20 % for evaluation between 500 and 50,000 rows, and 10,000 rows for evaluation above 50,000 rows. Use `DATA_SPLIT_METHOD = 'SEQ'` with `DATA_SPLIT_COL` when time order matters (train on older rows, evaluate on newer ones).
- **Class imbalance.** When positives are rare (fraud), accuracy is misleading; look at precision, recall, F1 and ROC AUC, and consider `AUTO_CLASS_WEIGHTS = TRUE` (default `FALSE`, logistic regression and some other classifiers).

> **Exam trap.** Evaluating a model on the same rows it was trained on gives optimistic metrics. If a question says the model is excellent in testing but poor in production, look for leakage or an evaluation on training data.

<!-- section: bqml-create-evaluate | objectives: 2.3.4 -->
## Creating, training and evaluating models with BigQuery ML

`CREATE MODEL` trains the model as a query job and stores it as a dataset object. `CREATE OR REPLACE MODEL` retrains and overwrites it.

```sql
CREATE OR REPLACE MODEL `northwind_analytics.churn_model`
OPTIONS (
  MODEL_TYPE = 'LOGISTIC_REG',
  INPUT_LABEL_COLS = ['churned'],
  AUTO_CLASS_WEIGHTS = TRUE,
  DATA_SPLIT_METHOD = 'AUTO_SPLIT'
) AS
SELECT
  tenure_months,
  plan_type,
  monthly_charges,
  support_tickets_90d,
  churned
FROM `northwind_analytics.customer_features`
WHERE snapshot_date < '2026-10-01';
```

Rules to remember:

- `MODEL_TYPE` is required. `INPUT_LABEL_COLS` defaults to a column named `label`; every other selected column becomes a feature, so select only the columns you want.
- BigQuery ML does automatic preprocessing (for example one-hot encoding of `STRING` columns and standardization of numeric columns for linear models).
- The `TRANSFORM` clause stores feature engineering with the model, so the same transformations are applied automatically at prediction time:

```sql
CREATE OR REPLACE MODEL `northwind_analytics.fare_model`
TRANSFORM (
  ML.QUANTILE_BUCKETIZE(trip_distance_km, 10) OVER () AS distance_bucket,
  EXTRACT(HOUR FROM pickup_time) AS pickup_hour,
  fare_amount
)
OPTIONS (MODEL_TYPE = 'LINEAR_REG', INPUT_LABEL_COLS = ['fare_amount']) AS
SELECT trip_distance_km, pickup_time, fare_amount
FROM `northwind_analytics.trips`;
```

Other model types follow the same pattern:

```sql
-- Customer segments (no label)
CREATE OR REPLACE MODEL `northwind_analytics.segments`
OPTIONS (MODEL_TYPE = 'KMEANS', NUM_CLUSTERS = 5) AS
SELECT total_spend, orders_per_year, days_since_last_order
FROM `northwind_analytics.customer_features`;

-- Daily sales forecast per store
CREATE OR REPLACE MODEL `northwind_analytics.sales_forecast`
OPTIONS (
  MODEL_TYPE = 'ARIMA_PLUS',
  TIME_SERIES_TIMESTAMP_COL = 'sale_date',
  TIME_SERIES_DATA_COL = 'revenue',
  TIME_SERIES_ID_COL = 'store_id'
) AS
SELECT sale_date, store_id, revenue
FROM `northwind_analytics.daily_sales`;
```

**Evaluating.** `ML.EVALUATE` without an input table returns the metrics computed on the evaluation split during training; with a table or query, it evaluates on that data (for example a held-out test table). For time-series models (`ARIMA_PLUS`, `ARIMA_PLUS_XREG`), calling `ML.EVALUATE` without input data is deprecated: use `ML.ARIMA_EVALUATE` instead.

```sql
SELECT *
FROM ML.EVALUATE(
  MODEL `northwind_analytics.churn_model`,
  (SELECT * FROM `northwind_analytics.customer_features`
   WHERE snapshot_date >= '2026-10-01'),
  STRUCT(0.4 AS threshold));
```

| Model kind | Metrics returned by `ML.EVALUATE` | Better when |
| --- | --- | --- |
| Classification | `precision`, `recall`, `accuracy`, `f1_score`, `log_loss`, `roc_auc` | Higher (lower for `log_loss`) |
| Regression | `mean_absolute_error`, `mean_squared_error`, `mean_squared_log_error`, `median_absolute_error`, `r2_score`, `explained_variance` | Lower errors, `r2_score` closer to 1 |
| K-means | `davies_bouldin_index`, `mean_squared_distance` | Lower |

The `THRESHOLD` argument (default 0.5) only applies to binary classifiers. Lowering it catches more positives (higher recall, lower precision); raising it does the opposite.

> **Exam trap.** To find fraud or churners while missing as few as possible, optimize **recall**, not accuracy. On a table where 1 % of rows are positive, a model that always predicts "no" is 99 % accurate and useless.

<!-- section: bqml-inference | objectives: 2.3.5 -->
## Running inference with BigQuery ML models

Inference in BigQuery ML is a SQL query: batch predictions over a table, billed like a query, no endpoint to manage.

```sql
SELECT customer_id, predicted_churned, predicted_churned_probs
FROM ML.PREDICT(
  MODEL `northwind_analytics.churn_model`,
  (SELECT * FROM `northwind_analytics.customer_features`
   WHERE snapshot_date = CURRENT_DATE()),
  STRUCT(0.4 AS threshold));
```

- Input column names must match the feature names used at training; extra columns (like `customer_id`) are passed through to the output.
- Output columns are `predicted_<label>` and, for classifiers, `predicted_<label>_probs` (an array of label and probability).
- If the model was created with `TRANSFORM`, pass the raw columns: the transformations are reapplied automatically.

| Need | Function |
| --- | --- |
| Predict a label or value, assign a cluster | `ML.PREDICT` |
| Forecast future values of an `ARIMA_PLUS` model | `ML.FORECAST(MODEL m, STRUCT(30 AS horizon, 0.9 AS confidence_level))` |
| Recommendations from a matrix factorization model | `ML.RECOMMEND` |
| Flag anomalies | `ML.DETECT_ANOMALIES` |
| Prediction plus the features that drove it | `ML.EXPLAIN_PREDICT` |

To save predictions, wrap the query in `CREATE OR REPLACE TABLE ... AS SELECT` or schedule it as a scheduled query. For **online** (low-latency, per-request) predictions from an application, register the model in Model Registry and deploy it to an Agent Platform endpoint (see [Model Registry](#model-registry)).

> **Exam tip.** "Score every customer nightly and store the results" is a scheduled `ML.PREDICT` query. "A web app needs a prediction in milliseconds per request" needs an endpoint.

<!-- section: remote-llm | objectives: 2.3.2 -->
## Using pretrained Google LLMs through remote models

A **remote model** is a BigQuery ML model object that points to a model hosted on Agent Platform (Gemini, partner models such as Claude, open models, embedding models). BigQuery sends rows to the model and returns the responses as columns. Setup has three steps:

1. **Connection.** Create a Cloud resource connection in the same location as the dataset, or use the project's default connection (`REMOTE WITH CONNECTION DEFAULT`).
2. **Permission.** Grant the connection's service account the **Agent Platform User** role (`roles/aiplatform.user`) on the project.
3. **Model.** `CREATE MODEL ... REMOTE WITH CONNECTION ... OPTIONS (ENDPOINT = '...')`.

```bash
bq mk --connection --location=US --connection_type=CLOUD_RESOURCE gemini_conn
bq show --connection northwind-prod.us.gemini_conn   # shows the service account to grant
```

```sql
CREATE OR REPLACE MODEL `northwind_analytics.gemini_model`
  REMOTE WITH CONNECTION `northwind-prod.us.gemini_conn`
  OPTIONS (ENDPOINT = 'gemini-3.5-flash');

SELECT review_id, result, status
FROM AI.GENERATE_TEXT(
  MODEL `northwind_analytics.gemini_model`,
  (SELECT review_id,
          CONCAT('Classify the sentiment of this review as positive, neutral or negative: ',
                 review_text) AS prompt
   FROM `northwind_analytics.product_reviews`),
  STRUCT(256 AS max_output_tokens, 0.0 AS temperature));
```

- The text sent to the model comes from a column named **`prompt`**: alias your column or build the prompt with `CONCAT`.
- `result` holds the generated text; `status` is empty on success and holds the error otherwise (check it, a row can fail without failing the query). Gemini models also return `full_response` and safety (`rai_result`) columns.
- Options include `max_output_tokens` (default 1,024 for Gemini), `temperature` (0.0 to 1.0, default 0; low for deterministic classification), `top_p`, `stop_sequences` and `ground_with_google_search`.
- The function runs in the same region or multi-region as the remote model, and the model and input table must be in the same region.
- `ML.GENERATE_TEXT` is the older table-valued function and is still documented; `AI.GENERATE_TABLE` returns structured columns from Gemini; embedding models are used with `AI.GENERATE_EMBEDDING` / `ML.GENERATE_EMBEDDING` (for semantic search with `VECTOR_SEARCH`).

> **Exam trap.** A remote model needs a **connection** whose service account can call Agent Platform. "Permission denied" when running `AI.GENERATE_TEXT` usually means the connection's service account is missing the Agent Platform User role, not the analyst.

<!-- section: model-registry | objectives: 2.3.6 -->
## Organizing models in Model Registry

**Model Registry** (Gemini Enterprise Agent Platform Model Registry, formerly Vertex AI Model Registry) is the central place to track, version and deploy models built with AutoML, custom training and BigQuery ML. BigQuery ML models can be registered without exporting them.

| Concept | Meaning |
| --- | --- |
| Model ID | The registry entry; all versions of the same model share it |
| Version | Each new model registered under the same model ID becomes the next version (1, 2, 3...) |
| Alias | A named pointer to one version (`default`, `champion`, `staging`); one alias points to one version at a time and can be moved |
| `default` alias | Given to the first version automatically; always on exactly one version; used when no version is specified |
| Labels | Key-value tags to filter and organize models (team, use case) |
| Deployment | Deploy a version to an endpoint for online predictions, or run batch inference from the registry |

Register a BigQuery ML model at creation time or afterwards:

```sql
CREATE OR REPLACE MODEL `northwind_analytics.churn_model`
OPTIONS (
  MODEL_TYPE = 'BOOSTED_TREE_CLASSIFIER',
  INPUT_LABEL_COLS = ['churned'],
  MODEL_REGISTRY = 'VERTEX_AI',
  VERTEX_AI_MODEL_ID = 'customer_churn',
  VERTEX_AI_MODEL_VERSION_ALIASES = ['candidate']
) AS
SELECT * FROM `northwind_analytics.customer_training`;

-- Register an existing model
ALTER MODEL `northwind_analytics.legacy_churn`
SET OPTIONS (VERTEX_AI_MODEL_ID = 'customer_churn');
```

```bash
bq update --model --vertex_ai_model_id 'customer_churn' northwind-prod:northwind_analytics.legacy_churn
```

Facts the exam can test:

- The option value is still `'VERTEX_AI'`, and the option names start with `VERTEX_AI_`: the SQL keywords kept the old name.
- Retraining with `CREATE OR REPLACE MODEL` under a registered name replaces that registry version; register under the same `VERTEX_AI_MODEL_ID` from a new model to add a new version.
- `VERTEX_AI_MODEL_ID` cannot be changed after registration.
- Remote models cannot be registered. Imported XGBoost and `ARIMA_PLUS` / `ARIMA_PLUS_XREG` models can be registered but not deployed.
- Registering needs the Agent Platform API and a role such as Agent Platform Administrator (`roles/aiplatform.admin`).
- To delete a deployed BigQuery ML model, undeploy it from the endpoint in Model Registry first.

> **Exam tip.** "Promote the new version to production without changing the application" means moving an alias (or the `default` alias) to the new version: applications that call the alias pick it up, no version ID to edit.

<!-- section: key-points -->
## Key points

- Data in BigQuery + SQL skills → BigQuery ML. No ML expertise, tabular or image data, best accuracy → AutoML. Text generation, summarization or classification → remote model over Gemini, no training.
- Category label → classification (`LOGISTIC_REG`, boosted tree, `AUTOML_CLASSIFIER`); numeric label → regression; no label → `KMEANS`; time series → `ARIMA_PLUS` + `ML.FORECAST`.
- Project stages: problem, data collection, preparation, split, training, evaluation, prediction, monitoring and retraining. Watch for leakage and imbalance.
- `INPUT_LABEL_COLS` defaults to `label`; `AUTO_SPLIT` is the default split; `TRANSFORM` keeps preprocessing with the model.
- `ML.EVALUATE` with no table returns training-time evaluation metrics (deprecated for `ARIMA_PLUS` models: use `ML.ARIMA_EVALUATE`); `THRESHOLD` (default 0.5) only for binary classifiers.
- `ML.PREDICT` returns `predicted_<label>` (+ `_probs`); batch in SQL, online through a registered model deployed to an endpoint.
- Remote model = connection + Agent Platform User role for its service account + `CREATE MODEL ... REMOTE WITH CONNECTION`; `AI.GENERATE_TEXT` reads a `prompt` column and returns `result` and `status`.
- Model Registry: model ID, versions, aliases (`default` always on one version), labels; register with `MODEL_REGISTRY = 'VERTEX_AI'`; remote models cannot be registered.
