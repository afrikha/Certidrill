The Data Engineer does not design model architectures (that is the Machine Learning Engineer exam), but delivers the data that models are trained, evaluated and served on: clean, leak-free, consistent features, reproducible splits, features available online at prediction time, and unstructured content turned into embeddings that retrieval-augmented generation (RAG) can search. BigQuery does most of this in SQL (BigQuery ML, AI functions, vector search); Gemini Enterprise Agent Platform (formerly Vertex AI, "Agent Platform" in the exam guide) hosts the Feature Store, the embedding and generative models and RAG Engine.

<!-- section: feature-preparation | objectives: 4.2.1 -->
## Preparing data for feature engineering and training

Good training data follows a few rules that the exam turns into scenarios:

| Rule | Why | How on Google Cloud |
| --- | --- | --- |
| One row per example at the prediction grain (one customer per month, one transaction) | The model predicts at that grain | Aggregate in BigQuery or Dataform to the entity and time of prediction |
| Only data known at prediction time | Using future data (target leakage) inflates offline metrics and fails in production | Point-in-time joins on a timestamp, features computed from events before the label date |
| Same transformations in training and serving | Different code paths cause training-serving skew | BigQuery ML `TRANSFORM` clause, or one Dataflow or Feature Store pipeline for both |
| Reproducible, representative splits | Comparable evaluations, no leakage across splits | Hash-based split on a stable key (`FARM_FINGERPRINT`), time-based split for forecasting, BigQuery ML `DATA_SPLIT_METHOD` |
| Handle missing values, outliers and class imbalance deliberately | Silent nulls and skewed labels bias the model | Imputation, capping, `CLASS_WEIGHTS` or resampling |
| Remove or protect PII | Compliance; models can memorize identifiers | Sensitive Data Protection de-identification, drop direct identifiers, masking |
| Label quality and lineage | Garbage labels cap model quality | Data quality scans on the training tables, lineage in Knowledge Catalog |

**BigQuery ML** trains and runs models with SQL where the data lives, which removes data movement and lets analysts build models. Preprocessing written in the **`TRANSFORM` clause** is saved with the model and applied automatically by `ML.PREDICT` and `ML.EVALUATE`, which removes training-serving skew. Manual preprocessing functions include `ML.STANDARD_SCALER`, `ML.MIN_MAX_SCALER`, `ML.BUCKETIZE`, `ML.QUANTILE_BUCKETIZE`, `ML.ONE_HOT_ENCODER`, `ML.FEATURE_CROSS` and `ML.IMPUTER`; BigQuery ML also applies automatic preprocessing (standardization of numerics, one-hot encoding of strings, null handling) for most model types.

```sql
CREATE OR REPLACE MODEL analytics.churn_model
TRANSFORM (
  ML.STANDARD_SCALER(tenure_days) OVER () AS tenure_scaled,
  ML.QUANTILE_BUCKETIZE(monthly_spend, 10) OVER () AS spend_bucket,
  plan_type,
  churned
)
OPTIONS (
  model_type = 'LOGISTIC_REG',
  input_label_cols = ['churned'],
  data_split_method = 'RANDOM',
  data_split_eval_fraction = 0.2,
  auto_class_weights = TRUE
) AS
SELECT tenure_days, monthly_spend, plan_type, churned
FROM analytics.customer_features
WHERE snapshot_date = '2026-10-31';

SELECT * FROM ML.EVALUATE(MODEL analytics.churn_model);
SELECT customer_id, predicted_churned
FROM ML.PREDICT(MODEL analytics.churn_model,
  (SELECT * FROM analytics.customer_features WHERE snapshot_date = '2026-11-30'));
```

`DATA_SPLIT_METHOD` values: `AUTO_SPLIT` (default), `RANDOM`, `CUSTOM` (a boolean column marks evaluation rows), `SEQ` (ordered by a column, for time-dependent data) and `NO_SPLIT`.

| Requirement | Where to train |
| --- | --- |
| Analysts with SQL skills, tabular data in BigQuery, standard model types (linear, logistic, boosted trees, k-means, ARIMA_PLUS, matrix factorization) | BigQuery ML |
| Generative or embedding models over BigQuery data | BigQuery ML remote models on Agent Platform endpoints (Gemini, embedding models) |
| Custom frameworks (TensorFlow, PyTorch), custom containers, GPUs | Agent Platform custom training reading BigQuery or Cloud Storage data |
| Use a BigQuery ML model online | Register it in the Agent Platform Model Registry and deploy to an endpoint, or export it (remote models can't be registered; ARIMA_PLUS, ARIMA_PLUS_XREG and imported XGBoost models can be registered but not deployed) |

> **Exam trap.** Randomly splitting time-series or repeated-entity data (the same customer in training and evaluation) leaks information. Split by time (`SEQ` or a custom column) or by a hash of the entity key.

<!-- section: feature-serving | objectives: 4.2.1 -->
## Features for serving: Agent Platform Feature Store

The current **Agent Platform Feature Store** uses **BigQuery as the offline store**: feature data stays in BigQuery tables or views (one column per feature, an entity ID column, a `feature_timestamp` column for time series), so there is no separate offline copy. Historical (point-in-time) training data comes from BigQuery queries over those tables.

| Resource | Meaning |
| --- | --- |
| Feature group | Registers a BigQuery source table or view with its entity ID columns (and timestamp) |
| Feature | One column of the feature group's source |
| Online store (`FeatureOnlineStore`) | The serving cluster for low-latency reads |
| Feature view | The set of features (from feature groups or a BigQuery table or view) synced periodically from BigQuery into an online store; a source used directly without feature groups needs a unique entity ID per row, and time-series data must go through a feature group with a timestamp column |

**Bigtable online serving** is the online serving type to use for large, frequently updated feature data. **Optimized online serving** is deprecated (no new features since May 17, 2026, sunset on February 17, 2027): migrate to Bigtable online serving, and to Vector Search for embeddings.

| Need | Design |
| --- | --- |
| Same features for training and online prediction, low-latency reads | Feature Store: BigQuery source, feature view synced to a Bigtable online store |
| Features computed from streams (clicks in the last 10 minutes) | Dataflow computes them from Pub/Sub and writes them to the BigQuery source table, which the feature view syncs to the online store |
| Batch predictions only | No online store; `ML.PREDICT` or batch prediction reading BigQuery |
| Simple key-value features for an application with sub-millisecond needs | Bigtable or Memorystore directly, if no Feature Store features are required |

> **Exam trap.** Optimized online serving is deprecated and never the right answer for a new design. Feature Store with Bigtable online serving is the current managed option.

<!-- section: unstructured-rag | objectives: 4.2.2 -->
## Preparing unstructured data for embeddings and RAG

RAG grounds a generative model in your own content: documents are split into chunks, each chunk is turned into an **embedding** (a vector that captures meaning), vectors are stored in an index, and at question time the most similar chunks are retrieved and added to the prompt.

| Step | Data engineering task | Google Cloud tools |
| --- | --- | --- |
| 1. Land and catalog | Store files (PDF, HTML, images) in Cloud Storage with metadata (source, owner, access level, date) | Cloud Storage, BigQuery object tables, Knowledge Catalog |
| 2. Parse | Extract text and layout from documents | Document AI (including `ML.PROCESS_DOCUMENT` in BigQuery), Dataflow, Spark |
| 3. Clean and protect | Remove boilerplate, deduplicate, redact PII before indexing | SQL, Dataflow, Sensitive Data Protection |
| 4. Chunk | Split text into passages that fit the embedding model, with overlap, keeping document ID and position | SQL, Dataflow, the parser's layout-aware chunking |
| 5. Embed | Generate one vector per chunk with one embedding model | BigQuery remote model on an Agent Platform embedding model (`ML.GENERATE_EMBEDDING`, `AI.GENERATE_EMBEDDING`) |
| 6. Index and store | Store vectors with metadata, build an approximate nearest neighbor index | BigQuery `CREATE VECTOR INDEX`, Agent Platform Vector Search, AlloyDB or Cloud SQL for PostgreSQL with pgvector |
| 7. Retrieve | Embed the question, search similar chunks, filter on metadata (access, date) | `VECTOR_SEARCH` in BigQuery, Vector Search queries |
| 8. Refresh | Re-embed changed documents, delete removed ones | Incremental pipelines orchestrated by Managed Service for Apache Airflow or Dataform |

An **object table** is a read-only BigQuery table over Cloud Storage objects (URI, content type, size, metadata) created with a connection; it lets SQL functions process unstructured files and applies BigQuery access control to them.

```sql
CREATE EXTERNAL TABLE docs.manuals
WITH CONNECTION `eu.lake-conn`
OPTIONS (object_metadata = 'SIMPLE', uris = ['gs://example-docs/manuals/*']);

CREATE OR REPLACE MODEL docs.embedding_model
REMOTE WITH CONNECTION `eu.lake-conn`
OPTIONS (endpoint = 'text-embedding-005');

CREATE OR REPLACE TABLE docs.chunk_embeddings AS
SELECT * FROM AI.GENERATE_EMBEDDING(
  MODEL docs.embedding_model,
  (SELECT chunk_id, doc_id, chunk_text AS content FROM docs.chunks));

CREATE VECTOR INDEX chunk_idx ON docs.chunk_embeddings(embedding)
OPTIONS (index_type = 'IVF', distance_type = 'COSINE');
```

`AI.GENERATE_EMBEDDING` needs a `STRING` input column named `content`; the model and the input table must be in the same region. The output adds an `embedding` column (`ARRAY<FLOAT64>`) and a `status` column (empty on success) that the pipeline should check to retry failed rows.

| Requirement | Choice |
| --- | --- |
| Corpus and metadata already in BigQuery, SQL team, moderate query rate | BigQuery embeddings, vector index and `VECTOR_SEARCH` |
| Very low-latency similarity search at high QPS for an application | Agent Platform Vector Search |
| Vectors next to transactional data in PostgreSQL | AlloyDB or Cloud SQL for PostgreSQL with pgvector |
| Managed RAG pipeline (ingestion, chunking, embedding, retrieval) with little code | RAG Engine on Gemini Enterprise Agent Platform, after checking its launch stage in the target region |
| Exact results on a small table | `VECTOR_SEARCH` without an index (brute force) |

Points to remember: embeddings from different models are not comparable, so changing model (embedding models such as `text-embedding-005` have a retirement date of April 1, 2027) means re-embedding the whole corpus and rebuilding the index; vector indexes are approximate (they trade some recall for speed) and are not supported in the Standard edition; queries using `VECTOR_SEARCH` are not accelerated by BI Engine; store access-control metadata with each chunk and filter on it so that retrieval never returns content the user cannot read.

> **Exam trap.** Embedding the question with a different model from the one used for the documents returns meaningless neighbors. One embedding model per index, and a full re-embedding when the model changes.

> **Exam tip.** "Minimize data movement and let the SQL team build semantic search over support tickets stored in BigQuery" points to a remote embedding model, a vector index and `VECTOR_SEARCH` in BigQuery, not to exporting data to a separate vector database.

<!-- section: key-points -->
## Key points

- Training data: one row per example at the prediction grain, only data known at prediction time, reproducible splits (time or hashed key), PII removed, labels checked.
- BigQuery ML: the `TRANSFORM` clause stores preprocessing with the model and prevents training-serving skew; `DATA_SPLIT_METHOD` controls evaluation splits; remote models reach Agent Platform models.
- Agent Platform Feature Store: BigQuery is the offline store, feature groups and feature views, Bigtable online serving; optimized online serving is deprecated.
- RAG data pipeline: land, parse, clean and redact, chunk, embed with one model, index, retrieve with metadata filters, refresh incrementally.
- BigQuery covers RAG in SQL: object tables, Document AI processing, `AI.GENERATE_EMBEDDING` or `ML.GENERATE_EMBEDDING`, `CREATE VECTOR INDEX`, `VECTOR_SEARCH`; indexes need an edition above Standard.
- Changing embedding model means re-embedding and re-indexing everything.
