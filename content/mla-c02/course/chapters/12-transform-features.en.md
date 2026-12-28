Raw data rarely suits a model. This task covers the work between the data lake and the training job or the vector store: choosing a transformation tool, building and sharing features, processing streams, scaling and encoding, creating embeddings, preparing text, cutting documents for RAG, hiding sensitive data and formatting datasets for FM customization. Questions often turn on one of two ideas: apply the same transformation in training and in inference, and never let information from the test set or the future reach the training set.

<!-- section: transformation-tools | objectives: 1.2.1 -->
## Choosing a transformation tool

| Requirement | Tool |
| --- | --- |
| Serverless Spark ETL on large data, scheduled, with a catalog | AWS Glue job |
| Visual cleaning by analysts, no code, over 250 ready-made steps | AWS Glue DataBrew (recipes and recipe jobs) |
| Full control of Spark and its configuration, existing cluster code | Spark on Amazon EMR; EMR Serverless to avoid managing clusters |
| Low-code preparation aimed at ML: encoding, balancing, leakage analysis, quick model | SageMaker Data Wrangler, in SageMaker Canvas |
| Your own scikit-learn or Spark script as one step of an ML pipeline | SageMaker Processing job |
| SQL on S3 data | Athena `CREATE TABLE AS SELECT` |

Data Wrangler builds a **data flow**: import (S3, Redshift, Athena, RDS and others), transform, analyze, then export to S3, Feature Store, SageMaker Pipelines, a Python script or a serial inference pipeline. That last export applies the same steps to new data at prediction time.

DataBrew works on a sample in the project; the **recipe job** applies the recipe to the full dataset. Glue Ray jobs are closed to new customers: distributed Python goes to Spark on Glue or EMR.

> **Exam trap.** DataBrew and Data Wrangler are both visual. DataBrew is the answer for analysts cleaning data in general; Data Wrangler is the answer when the stem mentions features, target leakage, class balancing or an export to Feature Store or SageMaker Pipelines.

<!-- section: feature-store | objectives: 1.2.2 -->
## Creating and managing features

SageMaker Feature Store is the shared catalog of features. It prevents **training-serving skew** because training and inference read values computed by the same code.

| Store | Content | Use |
| --- | --- | --- |
| Online | Latest record per identifier, millisecond reads with `GetRecord` | Real-time inference |
| Offline | Append-only history in your S3 bucket, Parquet, registered in the Glue Data Catalog | Training sets, batch inference, Athena queries |

| Setting | Choice |
| --- | --- |
| Online storage type | `Standard` (default); `Standard_V2` to update single features with `UpdateRecord`; `InMemory` for the lowest latency (online only, no offline replication) |
| Offline table format | Glue (default) or Iceberg, which can compact many small files; Iceberg needs a `String` event time |
| Throughput | On-demand for unpredictable traffic; provisioned for steady traffic, without auto scaling |
| `TtlDuration` | Removes expired records from the online store; the offline history stays |

Feature groups can evolve: `UpdateFeatureGroup` adds features. The **Feature Processor** SDK (`@feature_processor`) turns a transformation function into a scheduled or event-driven SageMaker pipeline with lineage.

**Point-in-time correctness.** A training row dated March 3 must use the feature values known on March 3, not today's. Query the offline store with the event time, or use `create_dataset()` with `point_time_accurate_join`. If corrections arrive late with their original event time, also filter on `api_invocation_time`, a column of the offline store that says when Feature Store received the record.

> **Exam trap.** The online store holds only the latest values. Building a training set from it, or joining the current value to past labels, leaks future information: use the offline store with a point-in-time join.

<!-- section: streaming-transforms | objectives: 1.2.3 -->
## Transforming streaming data

| Need | Service |
| --- | --- |
| Small stateless change to each record (mask, parse, enrich) before delivery to S3 | Lambda function attached to Data Firehose |
| Light processing of each Kinesis batch | Lambda event source mapping; filter criteria skip useless records |
| Count or sum over short, non-overlapping windows with little code | Lambda tumbling window (state up to 1 MB per shard) |
| Sliding or session windows, stream joins, large state, exactly-once state | Managed Service for Apache Flink |
| Micro-batches with existing Spark code | Glue streaming job, or Spark Structured Streaming on EMR |

A typical real-time feature pipeline is Kinesis Data Streams, then Flink computing "transactions in the last 10 minutes" per card, then `PutRecord` into the online store, read by the fraud model.

Handle late events with event time and watermarks rather than arrival time, and make writes idempotent, because Lambda and Kinesis deliver records at least once.

> **Exam trap.** A sliding 10-minute aggregate over millions of keys is too much state for Lambda. Choose Flink. A simple per-record mask on its way to S3 doesn't justify Flink: Firehose with Lambda is enough.

<!-- section: feature-engineering | objectives: 1.2.4 -->
## Feature engineering techniques

| Technique | What it does | Use it when |
| --- | --- | --- |
| Min-max normalization | Rescales to a range such as 0 to 1 | Bounded features, neural networks, distance-based models; sensitive to outliers |
| Standardization (z-score) | Mean 0, standard deviation 1 | Linear models, SVM, PCA, K-means |
| Robust scaling | Uses the median and quantiles | Outliers must stay in the data |
| Log transformation | Compresses large values | Right-skewed positive data such as income or prices |
| Binning (bucketization) | Turns numbers into ranges | Non-linear effect of age, noise reduction |
| Feature splitting | Cuts one column into several | Date into day, month, weekday; address into city and postcode |
| Feature crossing | Combines columns | Interaction of city and hour |
| Dimensionality reduction (PCA) | Fewer uncorrelated components | Many correlated numeric columns; standardize first |

| Categorical encoding | Use it when |
| --- | --- |
| One-hot | Few unordered categories |
| Ordinal | Ordered categories (small, medium, large) |
| Similarity encoding or embeddings | Many categories, misspellings |
| Target encoding | High cardinality; compute it on the training folds only, or it leaks the label |

Tree-based models such as XGBoost don't need scaling. K-nearest neighbors, K-means, SVM and neural networks do.

**Fit on training data only.** Compute the mean, bins or vocabulary on the training split, save them, then apply them unchanged to validation, test and inference data.

```python
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
import joblib

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42)

scaler = StandardScaler().fit(X_train)
X_train_s = scaler.transform(X_train)
X_test_s = scaler.transform(X_test)
joblib.dump(scaler, "/opt/ml/processing/output/scaler.joblib")
```

> **Exam trap.** Excellent test results followed by poor production results often mean leakage: the scaler was fitted before the split, or a column contains information unavailable at prediction time. Data Wrangler's target leakage analysis reveals the second case.

<!-- section: embedding-models | objectives: 1.2.5 -->
## Using embedding models

An embedding model turns text or an image into a vector in which similar meanings are close.

| Need | Choice |
| --- | --- |
| Text search or RAG | A text embedding model, for example Amazon Titan Text Embeddings V2 (1,024, 512 or 256 dimensions, up to 8,192 tokens) |
| Search images with a text query | A multimodal model that puts text and images in one space, such as Titan Multimodal Embeddings |
| Text, documents, images, audio and video together | Amazon Nova Multimodal Embeddings (3,072, 1,024, 384 or 256 dimensions) |
| Several languages | A multilingual model; test it on queries in each language |

```python
import json
import boto3

bedrock = boto3.client("bedrock-runtime")
response = bedrock.invoke_model(
    modelId="amazon.titan-embed-text-v2:0",
    body=json.dumps({
        "inputText": "How do I return a damaged item?",
        "dimensions": 512,
        "normalize": True,
    }),
)
vector = json.loads(response["body"].read())["embedding"]
```

- Use the **same model and the same dimension** for documents and queries.
- Normalized vectors make cosine similarity and dot product rank results the same way.
- Fewer dimensions reduce storage and search cost; measure the loss of recall before you accept it.
- Split long documents before embedding: one vector for 50 pages is too vague to be found.
- Bedrock throttles embedding models on requests per minute, so control concurrency during a large indexing job.

> **Exam trap.** Changing the embedding model means re-embedding the whole corpus into a new index. Old and new vectors can't be compared, even when they have the same dimension.

<!-- section: text-preprocessing | objectives: 1.2.6 -->
## Advanced text pre-processing

| Technique | Purpose |
| --- | --- |
| Normalization (Unicode, case, whitespace, HTML removal) | Same text, same tokens |
| Word tokenization, stop-word removal, stemming, lemmatization | Classic models with bag-of-words or TF-IDF |
| Subword tokenization (BPE, WordPiece) | Transformers; rare words are split into known pieces |
| N-grams | Keep short phrases such as "not good" |
| Truncation and padding | Fit a fixed sequence length; the attention mask ignores the padding |

Match the pre-processing to the model. Always use the tokenizer that belongs to the pre-trained model. Stemming and stop-word removal help TF-IDF, and they usually harm a transformer or an FM, which uses word order and grammar.

**Domain-specific augmentation** creates realistic variants when labeled text is scarce: synonyms from a medical or legal glossary, expanded abbreviations, back-translation with Amazon Translate, or paraphrases generated by an FM. Check that the label remains true, augment the training split only, and have experts review a sample. Adding domain terms to the vocabulary also reduces the number of fragments per word.

> **Exam trap.** Random synonym replacement can reverse the meaning of clinical or legal text. When the stem insists on domain accuracy, the answer uses a controlled glossary or reviewed generation, not generic word swapping.

<!-- section: rag-documents | objectives: 1.2.7 -->
## Preparing documents for RAG

The order is parse, clean, chunk, add metadata, embed, index.

**Parsing** in Bedrock Knowledge Bases: the default parser reads text only, at no charge. For tables, charts and images inside PDF files, choose Bedrock Data Automation as the parser, or a foundation model when you need to customize the extraction prompt.

| Chunking strategy (customer-managed knowledge base) | Choose it when |
| --- | --- |
| Default | About 300 tokens per chunk, whole sentences kept; no special need |
| Fixed-size | You control the token count and the overlap percentage |
| Hierarchical | Precise match on small child chunks, with the larger parent returned for context |
| Semantic | Topics change inside a section; costs more because it calls a model |
| None | Files already split, one topic per file |
| Custom Lambda transformation | Split by clause, heading or record |

```json
{
  "chunkingConfiguration": {
    "chunkingStrategy": "HIERARCHICAL",
    "hierarchicalChunkingConfiguration": {
      "levelConfigurations": [
        { "maxTokens": 1500 },
        { "maxTokens": 300 }
      ],
      "overlapTokens": 60
    }
  }
}
```

A chunk that is too small loses context; one that is too large mixes topics, dilutes the embedding and costs more prompt tokens. Overlap protects sentences cut at a boundary. You can't change the chunking of an existing data source: create a new one. Hierarchical chunking isn't recommended when the vector store is Amazon S3 Vectors.

**Metadata extraction.** Record title, date, department, product and language for each document, from the source system, Amazon Comprehend entities or an FM. In an S3 data source, a file named `<document>.metadata.json` beside the document carries the attributes used as filters.

> **Exam trap.** "Answers quote an outdated policy although the new one is indexed" is a metadata problem: filter on the effective date or remove the old version. A larger chunk or a bigger model won't fix it.

<!-- section: data-masking | objectives: 1.2.8 -->
## Masking, redacting and anonymizing data

| Technique | Reversible | Can still join on the value |
| --- | --- | --- |
| Redaction (remove or replace with a label) | No | No |
| Masking (`****1234`) | No | No |
| Salted hashing | No | Yes, with the same salt |
| Deterministic encryption or tokenization | Yes, with the key or the vault | Yes |
| Generalization (age 37 becomes 30 to 39) or aggregation | No | No, but it lowers the re-identification risk |

Hashing or tokenizing an identifier is **pseudonymization**: the remaining columns can still identify a person. Anonymization also treats combinations such as postcode, birth date and gender.

| Data and place | Service |
| --- | --- |
| Find sensitive data in S3 buckets | Amazon Macie (discovers, doesn't mask) |
| Tables in a Glue job | Glue Detect PII transform: detect, mask or remove |
| Visual recipe | DataBrew steps `MASK_CUSTOM`, `CRYPTOGRAPHIC_HASH`, `DETERMINISTIC_ENCRYPT`, `SHUFFLE_ROWS` |
| Free text in S3 | Amazon Comprehend asynchronous job in `ONLY_REDACTION` mode (English or Spanish) |
| Clinical text | Comprehend Medical detection of protected health information |
| Call recordings | Amazon Transcribe PII redaction |
| Prompts and responses at run time | Bedrock Guardrails sensitive information filters: block or mask |

> **Exam trap.** Remove personal data **before** training or indexing. A guardrail masks an answer at run time, but it doesn't erase what a fine-tuned model has memorized or what a vector store contains.

<!-- section: fm-datasets | objectives: 1.2.9 -->
## Datasets for fine-tuning, continued pre-training and distillation

| Goal | Data | Record format (JSON Lines) |
| --- | --- | --- |
| Supervised fine-tuning: a task, tone or format | Labeled pairs, a few hundred good ones or more | `prompt` and `completion`, or a conversation with `messages` |
| Continued pre-training: vocabulary and knowledge of a domain | Large volume of raw, unlabeled text | One `text` field per line |
| Distillation: a cheaper, faster student model | Prompts typical of the use case; labeled pairs are optional | Conversation with the prompt; Bedrock generates the teacher's answers |
| Reinforcement fine-tuning: behavior that can be scored | Prompts plus a reward function | Prompts, or invocation logs |

```json
{"schemaVersion": "bedrock-conversation-2024", "system": [{"text": "You classify support tickets."}], "messages": [{"role": "user", "content": [{"text": "My parcel arrived broken."}]}, {"role": "assistant", "content": [{"text": "category: damaged_goods"}]}]}
```

- Put training and validation files in S3, in different files, without overlap.
- Use the same system prompt and format in training and in production.
- Deduplicate, balance the tasks and keep each record under the model's token limit.
- For distillation in Bedrock, you can reuse **invocation logs** from production. Using the logged responses directly requires that the teacher model of the job is the model that produced them.
- "Continuous pre-training" in the exam guide is what AWS documentation calls continued pre-training (CPT). AWS documents it for Amazon Nova models in SageMaker AI, on very large corpora, and an instruction tuning step normally follows.

> **Exam trap.** Raw manuals without question-answer pairs aren't a fine-tuning dataset. With a huge corpus and a need for domain fluency, the answer is continued pre-training; with facts that change, it is RAG; with a few hundred labeled examples of the expected output, it is supervised fine-tuning.

<!-- section: key-points -->
## Key points

- Glue for serverless Spark, DataBrew for no-code cleaning, Data Wrangler for ML-oriented preparation, EMR for control.
- Feature Store: online for the latest value, offline for history; point-in-time joins avoid leakage; `Standard_V2` updates single features, `InMemory` is online only.
- Streams: Lambda for simple records, Flink for windows and state.
- Split first, then fit scalers and encoders on the training set only; trees don't need scaling.
- Same embedding model and dimension for documents and queries; a new model means a new index.
- Use the model's own tokenizer; no stemming for transformers.
- Chunking: hierarchical for precision plus context, semantic for shifting topics; metadata filters handle date and department.
- Hash or tokenize to keep joins, redact when the value is useless; clean personal data before training.
- Pairs for fine-tuning, raw text for continued pre-training, prompts for distillation.
