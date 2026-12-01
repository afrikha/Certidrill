Low-code ML on Google Cloud has two entry points. **BigQuery ML** trains, evaluates and runs models with SQL where the data already lives, and can also tune and call Gemini models through remote models. **Agent Platform AutoML** (Gemini Enterprise Agent Platform, formerly Vertex AI) trains high-quality tabular and image models from a dataset without code, searching architectures and hyperparameters for you. The exam asks you to map a business problem to a model type, to pick between the two tools from the team's skills and constraints, and to read the SQL that engineers features, generates predictions and fine-tunes Gemini.

<!-- section: problem-to-model | objectives: 1.1.1 -->
## From the business problem to a model type

Start with the question the business asks and what the label looks like.

| Business problem | ML task | BigQuery ML `MODEL_TYPE` | AutoML on Agent Platform |
| --- | --- | --- | --- |
| Will this customer churn? Is this transaction fraudulent? | Binary classification | `LOGISTIC_REG`, `BOOSTED_TREE_CLASSIFIER`, `RANDOM_FOREST_CLASSIFIER`, `DNN_CLASSIFIER`, `AUTOML_CLASSIFIER` | Tabular classification |
| Which of 12 product categories does this ticket belong to? | Multi-class classification | Same classifiers | Tabular classification (2 to 500 classes) |
| How much will this customer spend? What price will this house sell for? | Regression | `LINEAR_REG`, `BOOSTED_TREE_REGRESSOR`, `RANDOM_FOREST_REGRESSOR`, `DNN_REGRESSOR`, `AUTOML_REGRESSOR` | Tabular regression |
| How many units will each store sell per day next month? | Time-series forecasting | `ARIMA_PLUS` (many series with `TIME_SERIES_ID_COL`), `ARIMA_PLUS_XREG` (with external regressors) | Tabular forecasting |
| Which groups of similar customers exist? | Clustering (no label) | `KMEANS` | Not offered |
| Which products should we show this user? | Recommendation | `MATRIX_FACTORIZATION` | Not offered |
| Which readings are unusual? | Anomaly detection | `KMEANS`, `ARIMA_PLUS`, `AUTOENCODER` or `PCA` with `ML.DETECT_ANOMALIES` | Not offered |
| Does this photo show a defect? Where are the damaged parts? | Image classification, object detection | Not offered for training (import a model instead) | Image classification, object detection |

Then choose the tool:

| Requirement | Choose |
| --- | --- |
| Data in BigQuery, SQL analysts, no data movement, standard model types | BigQuery ML |
| Highest accuracy on tabular data with no ML expertise, training time acceptable | AutoML (in the Agent Platform console, or `AUTOML_CLASSIFIER` / `AUTOML_REGRESSOR` from BigQuery ML) |
| Image classification or object detection without code | AutoML image |
| Clustering, recommendation or anomaly detection in SQL | BigQuery ML |
| Text classification, extraction or summarization | A Gemini model (prompting, or tuning in [BigQuery](#gemini-tuning-bigquery)); AutoML Text is shut down |
| Custom architecture or framework, unusual loss, very large unstructured data | Custom training (chapter 32), not low-code |

> **Exam trap.** A churn question asks whether a customer leaves: that is classification, even if the stem talks about "probability". A forecasting question needs a time column and future periods; predicting next month's spend of one customer from their attributes is regression, not `ARIMA_PLUS`.

> **Exam tip.** When two options both work, the qualifier decides: "the team only knows SQL" and "minimize data movement" select BigQuery ML; "no ML expertise" and "best possible accuracy" select AutoML; "fewest steps for image data" selects AutoML image.

<!-- section: bqml-training | objectives: 1.1.1 -->
## Building models in BigQuery ML

`CREATE MODEL` trains the model as a BigQuery job and stores it in a dataset. `CREATE OR REPLACE MODEL` retrains it. Linear, logistic, k-means, matrix factorization, PCA and ARIMA models train inside BigQuery; boosted trees, random forest, DNN, wide-and-deep, autoencoder and AutoML models are trained through Agent Platform behind the same SQL.

```text
CREATE OR REPLACE MODEL `retail.churn_bt`
OPTIONS (
  MODEL_TYPE = 'BOOSTED_TREE_CLASSIFIER',
  INPUT_LABEL_COLS = ['churned'],
  DATA_SPLIT_METHOD = 'SEQ',
  DATA_SPLIT_COL = 'snapshot_ts',
  DATA_SPLIT_EVAL_FRACTION = 0.2,
  AUTO_CLASS_WEIGHTS = TRUE,
  ENABLE_GLOBAL_EXPLAIN = TRUE
) AS
SELECT tenure_months, plan_type, monthly_charges, tickets_90d, snapshot_ts, churned
FROM `retail.customer_features`;
```

| Option | What to remember |
| --- | --- |
| `INPUT_LABEL_COLS` | The label column; defaults to a column named `label`. Every other selected column becomes a feature, so select only what the model may use |
| `DATA_SPLIT_METHOD` | `AUTO_SPLIT` (default), `RANDOM`, `CUSTOM` (a `BOOL` column: `TRUE` or `NULL` marks evaluation rows; with hyperparameter tuning a `STRING` column holding `TRAIN`, `EVAL` or `TEST`), `SEQ` (ordered by `DATA_SPLIT_COL`, which must be `NUMERIC`, `BIGNUMERIC`, `STRING` or `TIMESTAMP`, for time-dependent data), `NO_SPLIT` |
| `AUTO_SPLIT` sizes | Fewer than 500 rows: all for training; 500 to 50,000: 20 % for evaluation; more than 50,000: 10,000 rows for evaluation. With hyperparameter tuning and more than 500 rows: 80 % training, 10 % evaluation, 10 % test |
| `AUTO_CLASS_WEIGHTS` | Default `FALSE`; set it for imbalanced classes (fraud, rare failures) |
| `ENABLE_GLOBAL_EXPLAIN` | Computes global feature importance for `ML.GLOBAL_EXPLAIN` |

Evaluate before predicting. `ML.EVALUATE` without data returns the metrics computed on the evaluation split; with a table it evaluates on that held-out data. Classification returns precision, recall, accuracy, F1, log loss and ROC AUC; regression returns mean absolute error, mean squared error, R²; k-means returns the Davies-Bouldin index. For `ARIMA_PLUS` models use `ML.ARIMA_EVALUATE`. `ML.CONFUSION_MATRIX` and `ML.ROC_CURVE` help choose a classification threshold.

> **Exam trap.** A random split of time-ordered data (sales, sensor readings, customer snapshots) lets the model see the future during training, and the offline metrics look better than production will. Use `SEQ` on the time column, or a custom split.

<!-- section: bqml-feature-engineering | objectives: 1.1.2 -->
## Feature engineering and selection in BigQuery ML

BigQuery ML offers two kinds of preprocessing:

- **Automatic preprocessing** during training: for most model types, numeric features are standardized, `STRING` features are one-hot encoded and missing values are imputed. You get a working model with no feature code.
- **Manual preprocessing** with preprocessing functions, either in a query that prepares the training table or inside the **`TRANSFORM` clause** of `CREATE MODEL`.

The `TRANSFORM` clause is the exam's answer to training-serving skew in BigQuery ML. The transformations, including statistics learned during training (means, quantile boundaries, vocabularies), are saved with the model and applied automatically by `ML.EVALUATE` and `ML.PREDICT`, so callers send raw columns.

```text
CREATE OR REPLACE MODEL `mobility.fare_model`
TRANSFORM (
  ML.QUANTILE_BUCKETIZE(trip_km, 10) OVER () AS km_bucket,
  ML.STANDARD_SCALER(wait_minutes) OVER () AS wait_scaled,
  ML.FEATURE_CROSS(STRUCT(pickup_zone, CAST(EXTRACT(HOUR FROM pickup_ts) AS STRING) AS pickup_hour)) AS zone_hour,
  ML.IMPUTER(passenger_count, 'median') OVER () AS passengers,
  fare
)
OPTIONS (MODEL_TYPE = 'LINEAR_REG', INPUT_LABEL_COLS = ['fare']) AS
SELECT trip_km, wait_minutes, pickup_zone, pickup_ts, passenger_count, fare
FROM `mobility.trips`;
```

| Need | Function |
| --- | --- |
| Scale numeric features | `ML.STANDARD_SCALER`, `ML.MIN_MAX_SCALER`, `ML.MAX_ABS_SCALER`, `ML.ROBUST_SCALER`, `ML.NORMALIZER` |
| Turn a numeric value into ranges | `ML.BUCKETIZE` (your boundaries), `ML.QUANTILE_BUCKETIZE` (equal-population buckets) |
| Encode categories | `ML.ONE_HOT_ENCODER`, `ML.LABEL_ENCODER`, `ML.MULTI_HOT_ENCODER` |
| Combine features (zone × hour) | `ML.FEATURE_CROSS` |
| Fill missing values | `ML.IMPUTER` (mean, median, most frequent) |
| Text features | `ML.NGRAMS`, `ML.BAG_OF_WORDS`, `ML.TF_IDF` |
| Dates | `EXTRACT` in `TRANSFORM` (hour, day of week) |

Analytic preprocessing functions such as scalers and quantile buckets use `OVER ()` so that their statistics are computed on the training data once.

**Feature selection** in BigQuery ML relies on statistics and importance scores rather than a separate selection step:

| Question | Tool |
| --- | --- |
| What do my input columns look like (nulls, distinct values, ranges)? | `ML.FEATURE_INFO` on the model |
| Which features drive the model overall? | `ML.GLOBAL_EXPLAIN` (model trained with `ENABLE_GLOBAL_EXPLAIN = TRUE`); `ML.FEATURE_IMPORTANCE` for boosted tree and random forest models |
| Shrink useless weights in a linear model | `L1_REG` (drives weights to zero), `L2_REG` |
| Many correlated numeric columns | Reduce them with a `PCA` model, then train on the components |
| Remove leakage | Drop columns known only after the outcome (refund date, cancellation reason) from the `SELECT` |

> **Exam trap.** Preprocessing the training table in a query and then sending raw values to `ML.PREDICT` produces training-serving skew: the model sees unscaled or unencoded inputs. Move the logic into `TRANSFORM`, or apply the identical query at prediction time.

<!-- section: bqml-predictions | objectives: 1.1.3 -->
## Generating predictions with BigQuery ML

Inference in BigQuery ML is a query, billed like a query, with no endpoint to run.

```text
CREATE OR REPLACE TABLE `retail.churn_scores` AS
SELECT customer_id, predicted_churned, predicted_churned_probs
FROM ML.PREDICT(
  MODEL `retail.churn_bt`,
  (SELECT * FROM `retail.customer_features` WHERE DATE(snapshot_ts) = CURRENT_DATE()),
  STRUCT(0.35 AS threshold));
```

- Input columns must have the feature names used at training; extra columns (`customer_id`) pass through to the output.
- The output adds `predicted_<label>` and, for classifiers, `predicted_<label>_probs`.
- `THRESHOLD` (default 0.5) applies to binary classifiers: lowering it raises recall and lowers precision.

| Need | Function |
| --- | --- |
| Labels, values or cluster assignments | `ML.PREDICT` |
| Future values of a time series, with prediction intervals | `ML.FORECAST` on `ARIMA_PLUS` / `ARIMA_PLUS_XREG` (`horizon`, `confidence_level`) |
| Recommendations | `ML.RECOMMEND` on `MATRIX_FACTORIZATION` |
| Outliers | `ML.DETECT_ANOMALIES` (`contamination` for k-means, autoencoder and PCA; `anomaly_prob_threshold` for ARIMA) |
| A prediction and the features that drove it | `ML.EXPLAIN_PREDICT` (`top_k_features`); `ML.EXPLAIN_FORECAST` for time series |
| Generated text or embeddings | `AI.GENERATE_TEXT`, `AI.GENERATE_EMBEDDING` on a remote model |

| Serving pattern | Design |
| --- | --- |
| Score all customers every night and store the scores | Scheduled query that runs `ML.PREDICT` into a table |
| Dashboard or downstream SQL needs predictions | `ML.PREDICT` in a view or scheduled table |
| Application needs a prediction per request in milliseconds | Register the model in Model Registry (`MODEL_REGISTRY = 'VERTEX_AI'`) and deploy it to an Agent Platform endpoint, or export it |
| Model trained elsewhere (TensorFlow, ONNX, XGBoost), predictions in SQL | Import it into BigQuery ML from Cloud Storage, then `ML.PREDICT` |

Remote models can't be registered in Model Registry; `ARIMA_PLUS`, `ARIMA_PLUS_XREG` and imported XGBoost models can be registered but not deployed to an endpoint.

> **Exam tip.** "Predictions for millions of rows already in BigQuery, minimal engineering" is `ML.PREDICT` in a scheduled query. Exporting the data to Cloud Storage to run batch inference elsewhere adds steps for no benefit.

<!-- section: automl-training | objectives: 1.1.4 -->
## Training models with Agent Platform AutoML

AutoML trains a model from a managed dataset with no code. On Agent Platform it covers **tabular data** (classification, regression, forecasting) and **images** (classification, object detection). AutoML Text and AutoML Video are shut down: text and video tasks go to Gemini models.

The workflow: create a dataset from the source, choose the objective and the target column, configure the split and the budget, train, evaluate, then deploy the model to an endpoint or run batch inference. The model lands in Model Registry.

Tabular data requirements (classification and regression):

| Item | Value |
| --- | --- |
| Source | A BigQuery table or view (`bq://project.dataset.table`), or CSV files in Cloud Storage (header row, comma delimiter, 10 GB per file, 100 GB total) |
| Size | 100 GB or less; 1,000 to 100,000,000 rows; 2 to 1,000 columns |
| Target column | No null values; for classification, 2 to 500 distinct values |
| Default split | Random: 80 % training, 10 % validation, 10 % test |
| Other splits | Manual (a column assigns each row to training, validation or test), chronological (a time column: oldest rows train, newest rows test) |
| Weight column | Optional, numeric 0 to 10,000; higher values count more in training, 0 ignores the row; doesn't affect test evaluation |

Training choices:

- **Optimization objective.** Classification: maximize ROC AUC (binary default), minimize log loss, maximize precision-recall AUC (rare positives), or maximize precision at a fixed recall, or recall at a fixed precision. Regression: minimize RMSE (default), MAE (less sensitive to outliers) or RMSLE (relative errors, wide value ranges).
- **Budget** in node hours: a larger budget explores more models; early stopping ends training when no further improvement is found.
- **Transformations**: AutoML infers each column's type (numeric, categorical, text, timestamp) and engineers features; exclude identifiers and leaky columns from training.

From BigQuery ML, `AUTOML_CLASSIFIER` and `AUTOML_REGRESSOR` give the same AutoML search with SQL: input between 1,000 and 200,000,000 rows and under 100 GB, `BUDGET_HOURS` from 1.0 to 72.0 (default 1.0), and up to 1,000 distinct labels for `AUTOML_CLASSIFIER`. These models live in BigQuery: they aren't visible in the AutoML UI and can't be used for AutoML batch or online predictions.

For images, upload images to Cloud Storage and import them with a labels file; each image gets a label (classification) or bounding boxes (object detection). AutoML image models can be deployed to an endpoint, and edge-optimized variants can be exported for devices.

> **Exam trap.** A chronological split is required when rows are time-ordered and the model will predict the future. The default random split leaks future information into training, exactly like in BigQuery ML.

> **Exam tip.** "Fraud is 0.5 % of transactions and the business cares about catching fraud" points to the PR AUC objective (or recall at a fixed precision), not to the ROC AUC default and not to accuracy.

<!-- section: gemini-tuning-bigquery | objectives: 1.1.5 -->
## Fine-tuning Gemini models from BigQuery

BigQuery ML can run **supervised fine-tuning** of a Gemini model on examples stored in a BigQuery table, then call the tuned model from SQL. Tuning makes sense when prompting alone doesn't give the required format, style or accuracy and you have labeled prompt and response pairs (Google's guidance: start with prompting, move to tuning with about 100 or more good examples).

```text
CREATE OR REPLACE MODEL `support.reply_style_tuned`
  REMOTE WITH CONNECTION DEFAULT
  OPTIONS (
    ENDPOINT = 'gemini-3.5-flash',
    MAX_ITERATIONS = 300,
    LEARNING_RATE_MULTIPLIER = 1.0,
    DATA_SPLIT_METHOD = 'RANDOM',
    DATA_SPLIT_EVAL_FRACTION = 0.1,
    EVALUATION_TASK = 'TEXT_GENERATION'
  ) AS
SELECT ticket_text AS prompt, approved_reply AS label
FROM `support.reply_examples`;

SELECT *
FROM ML.EVALUATE(
  MODEL `support.reply_style_tuned`,
  (SELECT ticket_text AS prompt, approved_reply AS label FROM `support.reply_holdout`),
  STRUCT('text_generation' AS task_type));

SELECT ticket_id, result
FROM AI.GENERATE_TEXT(
  MODEL `support.reply_style_tuned`,
  (SELECT ticket_id, ticket_text AS prompt FROM `support.open_tickets`));
```

| Item | What to remember |
| --- | --- |
| Statement | `CREATE MODEL ... REMOTE WITH CONNECTION ... OPTIONS (ENDPOINT = '<Gemini model>') AS SELECT` with training data |
| Training columns | `prompt` and `label` (STRING), or other names given with `PROMPT_COL` / `INPUT_LABEL_COLS` or aliases; at least 10 training rows after the split |
| Tuning options | `MAX_ITERATIONS` (steps, converted to epochs and rounded up to a full epoch; roughly 100 steps per hour), `LEARNING_RATE_MULTIPLIER` (default 1.0) |
| Split | `DATA_SPLIT_METHOD` as for other models (`AUTO_SPLIT` default, `RANDOM`, `CUSTOM`, `SEQ`, `NO_SPLIT`), `DATA_SPLIT_EVAL_FRACTION` default 0.2 |
| `EVALUATION_TASK` | `TEXT_GENERATION`, `CLASSIFICATION`, `SUMMARIZATION` or `QUESTION_ANSWERING`: the metrics that suit the task |
| Evaluation | `ML.EVALUATE` with a task type; text generation returns BLEU and ROUGE-L scores, to compare with the base model |
| Inference | `AI.GENERATE_TEXT` (or `ML.GENERATE_TEXT`) on the tuned model |
| Permissions | The connection's service account needs the **Vertex AI Service Agent** role in the project for supervised tuning (the Agent Platform User role is enough for an untuned remote model) |
| Location | The connection must be in the dataset's location |
| Cost | BigQuery bills the bytes read from the training table; Agent Platform bills the tuning tokens |

Only some Gemini versions support supervised tuning; check the supported-models list before choosing the endpoint. The Google Cloud console's model creation page for this is in Preview; the SQL statement is the documented path.

| Situation | Answer |
| --- | --- |
| Outputs must follow a house format or tone; hundreds of approved examples in BigQuery; SQL team | Supervised tuning from BigQuery ML, then `AI.GENERATE_TEXT` |
| Answers need current facts from internal documents | Grounding (retrieval) rather than tuning, chapter 12 |
| A few examples, quick prototype | Prompting with few-shot examples, no tuning |
| Compare tuned and base models before switching | `ML.EVALUATE` both models on the same held-out table |

> **Exam trap.** Tuning is the tool for behavior (format, tone, task style), not for keeping facts that change up to date: retuning every time a policy or price changes is slow and costly. When the stem's problem is outdated or missing knowledge, grounding is the better answer even if the data is in BigQuery.

<!-- section: key-points -->
## Key points

- Map the problem first: category label → classification; number → regression; future periods of a series → `ARIMA_PLUS` or AutoML forecasting; no label → `KMEANS`; user-item → `MATRIX_FACTORIZATION`.
- SQL team, data in BigQuery, no data movement → BigQuery ML. No ML expertise, best accuracy on tabular or image data → AutoML. Text tasks → Gemini (AutoML Text is shut down).
- `DATA_SPLIT_METHOD = 'SEQ'` or a chronological split for time-ordered data; `AUTO_CLASS_WEIGHTS` or a PR AUC objective for rare positives.
- `TRANSFORM` stores preprocessing with the model and prevents training-serving skew; `ML.FEATURE_INFO`, `ML.GLOBAL_EXPLAIN`, `ML.FEATURE_IMPORTANCE` and `L1_REG` support feature selection.
- `ML.PREDICT` in a scheduled query for batch scores; Model Registry and an endpoint for online predictions; `ML.FORECAST`, `ML.RECOMMEND`, `ML.DETECT_ANOMALIES`, `ML.EXPLAIN_PREDICT` for the other tasks.
- AutoML tabular: 1,000 to 100,000,000 rows, 100 GB, 80/10/10 random split by default, weight column, objective and node-hour budget.
- Gemini fine-tuning from BigQuery: remote model with an endpoint and an `AS SELECT` of `prompt` and `label`, Vertex AI Service Agent role on the connection's service account, `ML.EVALUATE` with a task type, `AI.GENERATE_TEXT` for inference. Tune for behavior, ground for facts.
