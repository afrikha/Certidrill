Data work takes most of an ML project, and the exam tests the decisions behind it: where each data type should live so that experiments, training and serving read it efficiently; which tool preprocesses it at its size and complexity; how features are created once and shared through **Agent Platform Feature Store**; and how personally identifiable information (PII) is found and protected before it reaches a model. The deciding facts are data size, data type, freshness, team skills and the need for the same transformations at training and serving.

<!-- section: organize-explore | objectives: 2.1.1 -->
## Organizing and exploring data by type

| Data type | Store it in | Train from it | Notes |
| --- | --- | --- | --- |
| Tabular, structured | BigQuery | BigQuery ML in place; AutoML from a table; custom training through the BigQuery Storage Read API or exported files | Partition and cluster large tables; keep a snapshot or a date column so a training run can be reproduced |
| Images, audio, video | Cloud Storage objects, labels in a manifest (JSON Lines or CSV) or a BigQuery table | AutoML image, custom training, Gemini | Use object tables to query metadata and labels with SQL; keep one bucket region close to training |
| Text and documents | Cloud Storage for files, BigQuery for records (tickets, reviews) | Gemini prompting or tuning, embeddings, custom training | Parse documents with Document AI; store chunks and embeddings with their metadata |
| Time series | BigQuery with a timestamp and a series ID | `ARIMA_PLUS`, AutoML forecasting, custom models | Never shuffle across time when splitting |
| Large training sets for TensorFlow or PyTorch | Sharded files in Cloud Storage: TFRecord, Parquet, Avro, WebDataset | Custom training reading shards in parallel | Many shards of roughly 100 MB or more beat millions of tiny files, which slow the input pipeline |

For efficient experimenting, training and serving:

- **Version the data.** Record which table snapshot, partition or object generation a model was trained on; ML Metadata and Experiments link the dataset to the run (chapter 22).
- **Keep data close to compute.** Training jobs, buckets and datasets in the same region avoid egress cost and latency.
- **Avoid copies.** BigQuery ML and AutoML read BigQuery directly; Feature Store uses BigQuery as its offline store.
- **Managed datasets** on Agent Platform register tabular, image or text data with its annotations for AutoML and custom training, and track which data trained which model.

Exploration tools:

| Need | Tool |
| --- | --- |
| Summary statistics, distributions, nulls in a BigQuery table | SQL, data profile scans in Knowledge Catalog, `ML.FEATURE_INFO` on a BigQuery ML model |
| Interactive analysis and charts in Python | Colab Enterprise or Workbench notebooks, BigQuery DataFrames (pandas-like API executed in BigQuery) |
| Schema and statistics checks, anomalies between training and serving data | TensorFlow Data Validation (TFDV) in a pipeline |
| Sample of a huge table for a quick look | `TABLESAMPLE SYSTEM` in BigQuery, then pandas on the sample |

Things exploration must catch: class imbalance, missing values and their meaning, outliers, duplicates, leakage (columns that are only known after the outcome), skew between sources, and labels of poor quality.

> **Exam trap.** Loading a multi-terabyte BigQuery table into a pandas DataFrame in a notebook fails or takes hours. Explore with SQL or BigQuery DataFrames, which push the work to BigQuery, and pull only a sample into memory.

<!-- section: preprocessing-tools | objectives: 2.1.2 -->
## Choosing the preprocessing tool by scale and complexity

| Tool | Best for | Avoid when |
| --- | --- | --- |
| **BigQuery (SQL)** | Structured data already in BigQuery: joins, aggregations, window features, filtering, sampling, at any scale; BigQuery ML `TRANSFORM` for model-bound preprocessing | Complex per-record logic on unstructured data, low-latency streaming transformations with custom code |
| **Dataflow** (Apache Beam) | Large-scale batch and streaming pipelines, unstructured data (images, text, audio), the same code for batch and streaming, TensorFlow Transform (`tf.Transform`) to compute full-pass statistics and export a transform graph for serving | Small data that fits in memory, pure SQL work already in BigQuery |
| **Managed Service for Apache Spark** | Existing Spark or PySpark code, Spark ML, teams with Spark skills, large data in Cloud Storage or a lakehouse; serverless batches or clusters | New pipelines with no Spark code or skills, where Dataflow or BigQuery need less operations |
| **In-memory Python** (pandas, NumPy, scikit-learn) in a notebook or training container | Data that fits in memory (up to a few gigabytes), prototyping, small datasets, custom Python logic | Data larger than memory, production pipelines that must scale |
| **BigQuery DataFrames** | Pandas and scikit-learn-like code over BigQuery tables, executed in BigQuery | Libraries that need the data locally |

Decision path:

1. Data in BigQuery and the transformation expressible in SQL → BigQuery.
2. Streaming, or unstructured data, or more than memory with custom code → Dataflow.
3. Existing Spark jobs or skills → Managed Service for Apache Spark (migrate without rewriting).
4. Small data and fast iteration → pandas in a notebook.

Consistency between training and serving matters as much as the tool:

| Approach | How it avoids training-serving skew |
| --- | --- |
| BigQuery ML `TRANSFORM` | Preprocessing is stored with the model and replayed by `ML.PREDICT` |
| `tf.Transform` on Dataflow | Full-pass statistics are computed once; the transform graph is attached to the serving model |
| Shared preprocessing component | The same library or container is called by the training pipeline and the serving code (custom prediction routine) |
| Feature Store | Features are computed once and read by both training (offline) and serving (online) |

> **Exam trap.** Normalizing with statistics computed per batch at serving time, or reimplementing the training transformations in another language for the application, causes training-serving skew. Retraining doesn't fix it; a single preprocessing path does.

> **Exam tip.** "The team has hundreds of existing PySpark jobs" selects Managed Service for Apache Spark even when Dataflow could do the work; "minimal operational overhead for a new streaming feature pipeline" selects Dataflow.

<!-- section: feature-store | objectives: 2.1.3 -->
## Creating and consolidating features in Feature Store

**Agent Platform Feature Store** manages features for training and online serving, with **BigQuery as the offline store**: feature data stays in BigQuery tables or views, so there is no separate offline copy and training sets come from BigQuery queries.

| Resource | Meaning |
| --- | --- |
| Feature group | Registers a BigQuery table or view as a feature source, with one or more entity ID columns and, for time-series data, a timestamp column (`feature_timestamp` by default, or another name you set) |
| Feature | One column of a feature group's source |
| Online store | The serving resource for low-latency reads; **Bigtable online serving** is the serving type to use, including for large, frequently updated data |
| Feature view | A set of features synced from BigQuery into an online store on a schedule or on demand |

Consolidating features means one definition per feature, owned by one pipeline, discoverable by every team:

- Compute features once in BigQuery (scheduled SQL, Dataform) or with Dataflow for streaming aggregates, writing to the source tables.
- Register them as feature groups so other teams find and reuse them instead of rebuilding "customer lifetime value" five ways.
- Build training data from BigQuery with **point-in-time** correctness: for each label timestamp, use only feature values known at that time. The GA path is SQL in BigQuery: `ML.FEATURES_AT_TIME` and `ML.ENTITY_FEATURES_AT_TIME` over the feature tables (fetching historical values through the Feature Store SDK is Preview).
- Serve the same features online through a feature view, so training and serving read identical definitions.

| Need | Design |
| --- | --- |
| Same features for training and low-latency online predictions | Feature groups on BigQuery, feature view synced to a Bigtable online store |
| Features from clickstreams in the last few minutes | Dataflow aggregates Pub/Sub events into the BigQuery source; the feature view syncs them |
| Batch predictions only | No online store needed; read features from BigQuery |
| Embeddings for similarity search | Vector Search, not an online feature store |

**Feature Store (Legacy)** and **Optimized online serving** are deprecated (shutdown on February 17, 2027): new designs use the BigQuery-based Feature Store with Bigtable online serving.

> **Exam trap.** A random join of the latest feature values onto historical labels leaks future information into training. Point-in-time lookups on the feature timestamp (`ML.ENTITY_FEATURES_AT_TIME` in BigQuery) are required for historical training data.

<!-- section: data-privacy | objectives: 2.1.4 -->
## Protecting privacy and sensitive data

**Sensitive Data Protection** (formerly Cloud DLP) discovers, classifies and de-identifies sensitive data in BigQuery, Cloud Storage and in content sent through its API. It recognizes built-in **infoTypes** (email address, phone number, credit card number, national identifiers...) and custom infoTypes (dictionaries, regular expressions).

| De-identification method | Result | Reversible | Keeps joins |
| --- | --- | --- | --- |
| Redaction | Value removed | No | No |
| Replacement | Value replaced by a fixed string or its infoType name | No | No |
| Character masking | Characters replaced by `#` or `*`, optionally partially | No | No |
| Cryptographic hashing | Keyed one-way hash of the value | No | Yes: the same input gives the same token |
| Deterministic encryption (AES-SIV) | Surrogate token, consistent | Yes, with the key | Yes |
| Format-preserving encryption | Token with the same length and alphabet as the input | Yes, with the key | Yes |
| Bucketing | Value generalized into a range (age 30–39) | No | Partly |
| Date shifting | Dates moved by a random number of days per entity, intervals preserved | No | Yes, within an entity |

Google recommends deterministic encryption over format-preserving encryption unless the format must be kept. Keys for reversible methods are wrapped by Cloud KMS.

Design rules for ML data:

| Requirement | Design |
| --- | --- |
| Train on transactions without exposing card numbers, still join per customer | Tokenize identifiers with deterministic encryption or cryptographic hashing before landing data in the training dataset |
| Analysts must re-identify a flagged customer later | A reversible method (deterministic encryption) with a key only the investigation team can use |
| Free-text notes may contain names and phone numbers | Inspect and de-identify the text with Sensitive Data Protection in the Dataflow pipeline before training or before sending it to an LLM |
| Find which BigQuery tables contain PII across the organization | Sensitive Data Protection discovery, with data profiles |
| Restrict columns to authorized users | BigQuery column-level access with policy tags, or dynamic data masking |
| Prevent data from being copied out of the ML project | VPC Service Controls perimeter around BigQuery, Cloud Storage and Agent Platform |
| Control encryption keys of training data and models | CMEK with Cloud KMS on buckets, datasets and Agent Platform resources |

Other practices: drop identifiers that aren't features (a name doesn't predict churn), keep the minimum data needed, generalize quasi-identifiers (ZIP code, birth date) that can re-identify people when combined, and grant access to the de-identified dataset rather than to the raw one.

> **Exam trap.** Removing a column such as `email` is not enough when free-text fields contain the same information. Inspect unstructured columns too, and de-identify before the data reaches training tables, notebooks or prompts.

> **Exam tip.** "Keep the ability to join records across tables while hiding the real value" eliminates redaction and masking: the answer is deterministic tokenization (deterministic encryption or cryptographic hashing).

<!-- section: key-points -->
## Key points

- Tabular data in BigQuery; images, audio, video and documents in Cloud Storage with labels in manifests or BigQuery; large training sets as sharded TFRecord, Parquet or Avro files. Version data and keep it in the training region.
- Explore at scale with SQL, data profile scans or BigQuery DataFrames; pull only samples into pandas. Look for leakage, imbalance, missing values and skew.
- BigQuery for SQL on structured data; Dataflow for large, streaming or unstructured data and `tf.Transform`; Managed Service for Apache Spark for existing Spark code; pandas only when data fits in memory.
- Training-serving skew is fixed by one preprocessing path (`TRANSFORM`, `tf.Transform`, a shared component, Feature Store), not by retraining.
- Feature Store: BigQuery offline store, feature groups, feature views, Bigtable online serving, point-in-time training data. Legacy Feature Store and Optimized online serving are deprecated.
- Sensitive Data Protection: infoTypes, inspection, discovery, and de-identification by redaction, masking, hashing, deterministic or format-preserving encryption, bucketing, date shifting. Add VPC Service Controls, CMEK and column-level access.
