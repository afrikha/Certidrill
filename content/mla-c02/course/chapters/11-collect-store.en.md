Before any training job or RAG application, the data has to reach a store that fits how it will be read. Questions on this task give you a source, a volume, an access pattern and a budget, then ask how to extract the data, where to put it, in which format, or why ingestion slowed down. This chapter covers sources, storage choices, streams, formats, merging, vector stores, unstructured data, Feature Store and capacity problems.

<!-- section: extract-sources | objectives: 1.1.1 -->
## Extracting data from AWS sources

Training and preparation tools read most easily from Amazon S3, so many answers are "move it to S3 without disturbing production".

| Source | Way out | Facts that decide |
| --- | --- | --- |
| Amazon S3 | Direct read by Glue, EMR, Athena, SageMaker AI | Same Region as the training job; execution role with `s3:GetObject` (and `kms:Decrypt` if SSE-KMS) |
| Amazon EBS | Copy from the instance to S3, or attach a volume created from a snapshot | Block storage: no service reads it directly |
| Amazon EFS | AWS DataSync to S3, or mount the file system | NFS shared by many instances; needs VPC access |
| Amazon RDS, Aurora | Glue JDBC connection, snapshot export to S3, Aurora zero-ETL integration to Amazon Redshift | Snapshot export writes Parquet and does not load the active database |
| Amazon DynamoDB | Export to S3, or a Glue read | Export needs point-in-time recovery, consumes no read capacity, writes DynamoDB JSON or Amazon Ion, full or incremental |
| Amazon OpenSearch Service | Glue connection or paged search API | Queries compete with search traffic |

```bash
aws dynamodb export-table-to-point-in-time \
  --table-arn arn:aws:dynamodb:eu-west-1:111122223333:table/Orders \
  --s3-bucket example-ml-raw --s3-prefix orders/ \
  --export-format DYNAMODB_JSON
```

> **Exam trap.** "Without affecting the performance of the production table" excludes a `Scan` and a plain Glue read of DynamoDB, which consume read capacity. Choose export to S3. For RDS, choose a snapshot export or a read replica.

<!-- section: storage-decisions | objectives: 1.1.2 -->
## Choosing storage by cost, performance, structure and compliance

| Requirement | Store |
| --- | --- |
| Data lake for training data, any format, lowest administration | Amazon S3 |
| Single-digit millisecond object access next to the training instances | S3 Express One Zone (directory bucket in one Availability Zone) |
| Very high throughput, sub-millisecond file access to many small files, linked to S3 | Amazon FSx for Lustre |
| Shared POSIX file system for notebooks and several instances | Amazon EFS |
| Block volume for one instance | Amazon EBS (`gp3` by default, `io2` for sustained high IOPS; `gp3a` and `io2a` bill only the storage used) |
| Relational data with transactions and joins | Amazon RDS or Aurora |
| Key lookups at any scale in single-digit milliseconds | DynamoDB |
| SQL analytics on large structured data | Amazon Redshift, or Athena on S3 |
| Full-text and vector search | OpenSearch Service |
| Relationships between entities | Amazon Neptune |

**Cost.** S3 Lifecycle rules move raw data to colder classes. Use S3 Intelligent-Tiering when access patterns are unknown, Standard-IA for infrequent but immediate access, and the Glacier classes for archives. One Zone classes suit data you can recreate.

**Compliance.** Encrypt with SSE-KMS and a customer managed key when you must control and audit key use; S3 Object Lock for write-once retention; S3 Versioning to reproduce a training set; AWS Lake Formation for column-level and row-level permissions; Amazon Macie to find sensitive data in S3; a chosen Region for residency.

**Training access.** A SageMaker AI training job reads S3 in one of these modes:

| Mode | Behavior | Choose it when |
| --- | --- | --- |
| File (default) | Downloads the whole dataset before training | Small dataset; instance storage must hold it all |
| Fast file | Streams S3 objects on demand behind a file interface | Large dataset, quick start, no code change |
| Pipe | Streams through a named pipe | Older streaming code; largely replaced by fast file |

> **Exam trap.** "Training waits a long time while terabytes are downloaded" is solved by fast file mode, not by a larger instance. When the training reads millions of small files repeatedly, FSx for Lustre is the stronger answer, at the price of a VPC configuration.

<!-- section: streaming-ingestion | objectives: 1.1.4 -->
## Ingesting streams

| Service | Role | Choose it when |
| --- | --- | --- |
| Kinesis Data Streams | Durable stream with ordered shards, replay from 24 hours to 365 days | Several custom consumers, low latency, AWS-native producers |
| Amazon Data Firehose | Managed delivery to S3, Redshift, OpenSearch and others, buffered | "Load the stream into S3 with the least code" |
| Amazon MSK | Managed Apache Kafka (Provisioned or Serverless) | Existing Kafka applications must not change |
| Managed Service for Apache Flink | Stateful processing in Java, Scala, Python or SQL | Windows, joins and aggregates over a stream |
| Glue streaming job | Spark Structured Streaming | Spark skills, micro-batches |
| Kinesis Video Streams | Video ingestion from cameras | Video analysis |

Firehose can invoke a Lambda function on each buffered batch (at most 5 minutes per invocation) and convert **JSON** to Parquet or ORC by using a schema from the Glue Data Catalog. CSV input must first be turned into JSON by that function.

A Kinesis data stream in on-demand mode can also deliver directly to S3 or to Apache Iceberg tables, without a consumer to write. Its **queues** track each record for parallel workers, with at-least-once delivery and no guaranteed order.

> **Exam trap.** Firehose delivers data; it stores nothing for replay and serves no custom consumers. When a second team must reread yesterday's events, the design needs Kinesis Data Streams or MSK in front.

<!-- section: data-formats | objectives: 1.1.5 -->
## Data formats and access patterns

| Format | Layout | Best for |
| --- | --- | --- |
| Apache Parquet | Columnar, compressed, splittable | Analytics and feature selection: read a few columns of many |
| ORC | Columnar | Same benefits, common with Hive |
| Avro | Row-based, schema evolution | Write-heavy streams and Kafka |
| CSV | Row text, no types | Exchange, small tabular training sets |
| JSON, JSON Lines | Semi-structured text | Nested events; JSON Lines for FM fine-tuning and batch inference |
| RecordIO-protobuf | Binary records | Several SageMaker AI built-in algorithms |

Columnar files let Athena and Spark skip columns and use min and max statistics to skip blocks, so queries scan less and cost less. Partition by the columns used in filters (date, Region), and avoid thousands of tiny files.

The training algorithm also has a say. SageMaker AI built-in algorithms that accept `text/csv` expect no header row, with the target in the first column. DeepAR and BlazingText accept JSON Lines.

> **Exam tip.** "Queries read 5 of 300 columns" points to Parquet or ORC. "Applications write whole records one by one and the schema evolves" points to Avro.

<!-- section: merge-sources | objectives: 1.1.6 -->
## Merging data from several sources

| Situation | Tool |
| --- | --- |
| Terabytes across S3, JDBC and DynamoDB, serverless | AWS Glue job (Spark), Data Catalog as common schema |
| Existing Spark code, cluster control | Amazon EMR |
| Analysts, no code | Glue DataBrew `JOIN` and `UNION`, or Data Wrangler join and concatenate |
| One-off SQL join on S3 tables, plus RDS through federated query | Athena |
| Records with no common key ("J. Smith" and "John Smith") | Glue FindMatches transform, taught with labeled examples |

A **join** adds columns by key; a **union** or concatenation adds rows with the same schema. Before joining, align key types, time zones and units, and remove duplicate keys, which multiply rows.

```python
from pyspark.sql import functions as F

orders = spark.read.parquet("s3://example-ml-raw/orders/")
customers = spark.read.parquet("s3://example-ml-raw/customers/").dropDuplicates(["customer_id"])

merged = orders.join(F.broadcast(customers), on="customer_id", how="left")
merged.write.mode("overwrite").partitionBy("order_date").parquet("s3://example-ml-curated/orders/")
```

The broadcast sends the small table to every executor and avoids shuffling the large one. When training labels depend on time, join only feature values known **before** the event, otherwise the model learns from the future.

<!-- section: vector-databases | objectives: 1.1.7 -->
## Configuring scalable vector databases

A vector store keeps embeddings and finds the nearest ones to a query.

| Store | Choose it when | Scaling and limits |
| --- | --- | --- |
| Amazon S3 Vectors | Large corpus, infrequent queries, lowest cost, no infrastructure; also full-text and hybrid queries | Up to 2 billion vectors per index; sub-second queries, about 100 ms when frequent |
| OpenSearch Serverless, vector collection | High query rate, low latency, hybrid search, aggregations, no cluster | Capacity scales automatically |
| OpenSearch Service domain | Fine control of shards, instances and index settings | You size nodes; vector graphs use memory outside the Java heap |
| RDS or Aurora PostgreSQL with `pgvector` | Vectors beside relational data, SQL filters and joins | Scale the instance and add read replicas; HNSW index |
| DynamoDB vector index | Items already in DynamoDB | Approximate nearest neighbor search on the table's items |

Four settings must match the application:

1. **Dimension**: equal to the output of the embedding model (for example 1,024). Fewer dimensions cost less storage and memory, with some loss of accuracy.
2. **Distance metric**: the one recommended for the model, often cosine; Euclidean when magnitude matters.
3. **Index type**: exact search compares everything; HNSW is approximate, fast and memory hungry. Raising `m` and `ef_construction` improves recall and costs memory and build time.
4. **Metadata**: attributes such as department, date or tenant, stored for filtering.

In S3 Vectors, dimension, distance metric and non-filterable metadata keys can't be changed after creation: you create a new index. Full-text and hybrid queries need an index in `ENHANCED` mode, which also applies the metadata filter before the vector search. A `CLASSIC` index can move to this mode in place, without loading the vectors again. As a vector store for Bedrock Knowledge Bases, S3 Vectors accepts floating-point embeddings only.

```sql
CREATE EXTENSION IF NOT EXISTS vector;
CREATE TABLE docs (id bigint PRIMARY KEY, tenant text, body text, embedding vector(1024));
CREATE INDEX ON docs USING hnsw (embedding vector_cosine_ops);

SELECT id, body FROM docs
WHERE tenant = 'retail'
ORDER BY embedding <=> $1 LIMIT 5;
```

> **Exam trap.** "Millions of vectors queried a few times a day, MOST cost-effective" is S3 Vectors. "Hundreds of queries per second with low latency" is OpenSearch. "The team already runs PostgreSQL and filters by business columns" is `pgvector`.

<!-- section: diverse-data | objectives: 1.1.8 -->
## Text, images, audio and video

Store the original files in S3 and the extracted text, labels and attributes in a searchable store, linked by object key.

| Data | Turn it into usable input with |
| --- | --- |
| Scanned documents and forms | Amazon Textract |
| Audio | Amazon Transcribe |
| Images | Amazon Rekognition labels, or a multimodal embedding model |
| Mixed documents, images, audio and video through one API | Amazon Bedrock Data Automation |
| Medical text | Amazon Comprehend Medical; AWS HealthLake for FHIR records |

Move large on-premises collections with AWS DataSync, or Amazon S3 File Gateway (AWS Storage Gateway) when applications keep using local file access. Use multipart upload for large objects, and S3 Transfer Acceleration when distant clients upload to one central bucket. For training on many small images, pack them into larger record files or read them through FSx for Lustre.

<!-- section: feature-store-ingestion | objectives: 1.1.9 -->
## Ingesting into SageMaker Feature Store

A **feature group** is a table of features with a **record identifier** and an **event time**. It can have an online store, an offline store, or both.

| Path | API or tool | Result |
| --- | --- | --- |
| Streaming | `PutRecord`, from Lambda or Flink reading Kinesis or Kafka | Online store updated at once, offline store within minutes |
| Bulk | `BatchWriteRecord`, up to 25 records per call | Online and offline |
| Large batch | Feature Store Spark connector on EMR, Glue or SageMaker Processing | Both, or directly to the offline store with `target_stores=["OfflineStore"]` |
| Low code | Data Wrangler export | Notebook that creates and fills the feature group |

```python
import boto3

runtime = boto3.client("sagemaker-featurestore-runtime")
runtime.put_record(
    FeatureGroupName="customer-activity",
    Record=[
        {"FeatureName": "customer_id", "ValueAsString": "C-1042"},
        {"FeatureName": "orders_7d", "ValueAsString": "3"},
        {"FeatureName": "event_time", "ValueAsString": "2026-12-01T10:15:00Z"},
    ],
)
```

The online store keeps the record with the latest event time; a late record with an older or equal event time does not replace it, but it is appended to the offline store. A record can't exceed 350 KB.

> **Exam trap.** Backfilling years of history through `PutRecord` is slow, and historical writes consume extra write capacity in the online store. Write history directly to the offline store with the Spark connector.

<!-- section: ingestion-troubleshooting | objectives: 1.1.3 -->
## Troubleshooting capacity and scalability

| Symptom | Cause | Fix |
| --- | --- | --- |
| S3 `503 Slow Down` | Request rate on one prefix grew faster than S3 partitioned it (at least 3,500 writes or 11,000 reads per second per partitioned prefix) | Spread keys over more prefixes, retry with backoff |
| Kinesis `WriteProvisionedThroughputExceeded` | A shard takes 1 MB/s or 1,000 records/s | More shards or on-demand mode; high-cardinality partition key if one shard is hot |
| Kinesis consumers fall behind | Consumers share 2 MB/s per shard | Enhanced fan-out |
| DynamoDB throttling | Hot partition key or low provisioned capacity | Better key, on-demand mode or auto scaling |
| RDS storage full | Growth not planned | Storage autoscaling (starts at 10 % free space for five minutes; storage grows only) |
| MSK disks full | Fixed broker storage | Storage auto scaling policy, shorter retention |
| Glue job out of memory on many small files | Driver tracks every file | `groupFiles` set to `inPartition`, compaction, larger workers |
| EBS volume saturated | IOPS or throughput limit | Raise `gp3` IOPS or throughput independently of size, or move to `io2` |
| EFS slow under spikes | Bursting credits exhausted | Elastic throughput mode |
| Feature Store write throttling during backfill | Provisioned capacity too low | On-demand mode, or raise write capacity before the load |

> **Exam trap.** On-demand Kinesis streams still throttle when traffic more than doubles its previous peak within 15 minutes. For a known peak, the account-level **On-demand Advantage** mode lets you set a warm throughput in advance, in exchange for a minimum usage commitment. And adding shards doesn't help when one partition key carries most records: change the key.

<!-- section: key-points -->
## Key points

- Extract without hurting production: DynamoDB export to S3, RDS snapshot export, read replicas, DataSync for files.
- S3 is the default training store; fast file mode avoids the full download; FSx for Lustre serves many small files at high throughput.
- Firehose delivers and converts JSON to Parquet or ORC; Kinesis Data Streams and MSK keep data for replay; Flink computes over windows.
- Parquet and ORC for column reads, Avro for row writes, JSON Lines for FM data.
- Glue or EMR for large merges; FindMatches when no key exists; join only features known before the event.
- Vector stores: S3 Vectors for low cost and infrequent queries, OpenSearch for high query rates and low latency, `pgvector` beside relational data. Dimension must match the embedding model.
- Feature Store: `PutRecord` for streams, Spark connector to the offline store for history; the online store keeps only the latest event time.
- Throttling: spread keys first, add capacity second.
