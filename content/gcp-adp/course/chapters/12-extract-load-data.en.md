Once you know where the data comes from, you must recognize its format, pick the tool that extracts it, choose the storage system and its location, and load it with the right command or service. Exam questions in this area are mostly product choices: a SaaS source on a daily schedule, a MySQL database to move with little downtime, a petabyte-scale analytics need, a mobile app's documents, a stream of sensor readings. This chapter gives the decision tables and the `bq`, `gcloud storage` and client library calls behind them.

<!-- section: data-formats | objectives: 1.2.1 -->
## Data formats

| Format | Layout | Schema | Nested and repeated fields | Typical use |
| --- | --- | --- | --- | --- |
| **CSV** | Text, one row per line | Not included: supply one or use auto-detection | No | Exports from spreadsheets and legacy systems |
| **JSON** (newline-delimited) | Text, one object per line | Not included: supply one or auto-detect | Yes | API and application logs, events |
| **Avro** | Binary, row-oriented | Embedded in the file (self-describing) | Yes | Fast, reliable loads into BigQuery; streaming records |
| **Parquet** | Binary, column-oriented | Embedded | Yes | Data lakes, analytics, Spark output, external tables |
| **ORC** | Binary, column-oriented | Embedded | Yes | Hive and Hadoop exports |
| **Database tables** | Rows and typed columns in a DBMS | Defined by the database | Depends | Operational data in Cloud SQL, AlloyDB, on-premises databases |

What the exam expects you to know:

- BigQuery batch loads accept Avro, CSV, JSON (newline-delimited), ORC and Parquet.
- **Avro** is binary and self-describing: BigQuery reads the schema from the files and can read compressed Avro blocks in parallel, with no encoding problems. It is the safest choice for fast loads.
- **Parquet and ORC** are columnar: a query that reads a few columns reads only those columns, which makes them efficient for data lakes and external tables.
- **CSV** has no nested or repeated data, no types and no embedded schema; gzip-compressed CSV can't be read in parallel, so it loads slower. Quoted newlines need `--allow_quoted_newlines`.
- **JSON** for BigQuery must be newline-delimited (one object per line), not a single JSON array.

> **Exam trap.** "Keep the schema with the data and avoid type errors when loading" points to a self-describing format (Avro or Parquet), not CSV with auto-detection: auto-detection guesses types from a sample and can guess wrong.

<!-- section: extraction-tools | objectives: 1.2.2 -->
## Choosing an extraction tool

| Source and need | Tool |
| --- | --- |
| Google Ads, Google Analytics 4, YouTube, Campaign Manager, Google Play; Salesforce, ServiceNow; Amazon S3, Azure Blob Storage, Cloud Storage files; Amazon Redshift, Teradata, Snowflake; into BigQuery on a schedule | **BigQuery Data Transfer Service** |
| Move a MySQL, PostgreSQL or SQL Server database to Cloud SQL, or Oracle or PostgreSQL to AlloyDB or Cloud SQL for PostgreSQL, with minimal downtime | **Database Migration Service** |
| Replicate changes from an operational database into BigQuery continuously for analytics (change data capture) | **Datastream** |
| Custom extraction logic, batch or streaming, large scale, code or templates (for example JDBC to BigQuery, Pub/Sub to BigQuery) | **Dataflow** |
| Many heterogeneous sources, no-code visual pipelines with prebuilt connectors | **Cloud Data Fusion** |
| Files to Cloud Storage | Storage Transfer Service, Transfer Appliance, `gcloud storage` (chapter 11) |

**BigQuery Data Transfer Service** is configured once (source, destination dataset, schedule) and runs managed, recurring loads. The transfer configuration lives in the same location as the destination dataset. Once loaded, normal BigQuery storage and query pricing applies.

**Database Migration Service** migrations are either **continuous** (initial dump and load, then change data capture until you promote the destination: minimal downtime) or **one-time** (a snapshot; writes to the source must stop during the migration). **Homogeneous** migrations keep the same engine (MySQL to Cloud SQL for MySQL); **heterogeneous** ones change it (Oracle to Cloud SQL for PostgreSQL) and use a **conversion workspace** to convert the schema and code.

> **Exam trap.** Database Migration Service moves a database to a new managed **database**; it doesn't feed BigQuery. "Keep BigQuery up to date with changes in the production PostgreSQL database" is Datastream; "load Salesforce data into BigQuery every night" is BigQuery Data Transfer Service.

<!-- section: storage-solution | objectives: 1.2.3 -->
## Choosing a storage solution

| Need in the stem | Product |
| --- | --- |
| Files of any type and size: raw landing zone, images, video, backups, data lake | **Cloud Storage** |
| Serverless analytics and data warehouse, SQL over terabytes to petabytes, dashboards and ML | **BigQuery** |
| Relational database for an application, MySQL, PostgreSQL or SQL Server, one region, existing schema | **Cloud SQL** |
| Relational, strongly consistent, horizontal scale, multi-region writes, very high availability | **Spanner** |
| Document database for web and mobile apps, flexible schema, real-time updates, offline sync | **Firestore** |
| Wide-column NoSQL, very high read and write throughput at low latency: time series, IoT, ad tech, key lookups | **Bigtable** |

How to separate the close pairs:

- **BigQuery vs Cloud SQL.** Analytics (aggregates over many rows, few users) is BigQuery. Many small transactions from an application (insert an order, update a stock level) is Cloud SQL.
- **Cloud SQL vs Spanner.** One region and a standard relational engine: Cloud SQL. Global scale, writes in several regions, or more data and throughput than one instance can handle: Spanner.
- **Bigtable vs BigQuery.** Bigtable serves single-row reads and writes by row key in milliseconds at huge throughput; BigQuery scans and aggregates with SQL. Sensor data written millions of times per second and read per device: Bigtable. The same data analyzed by month: BigQuery.
- **Firestore vs Bigtable.** Firestore is a serverless document database for apps (documents, collections, queries, listeners). Bigtable is a provisioned wide-column store for very large, high-throughput workloads.

> **Exam trap.** BigQuery is not an application database. A stem with "thousands of small updates per second from the checkout service" never has BigQuery as its answer, even if the data is later analyzed.

<!-- section: location-types | objectives: 1.2.4 -->
## Choosing a location type

| Location type | What it means | Choose it when |
| --- | --- | --- |
| **Zonal** | One zone of a region | Lowest latency to compute in that zone, highest performance (Cloud Storage zonal buckets, Cloud SQL without HA, Bigtable clusters); data at risk if the zone fails |
| **Regional** | Spread across zones of one region | Data and compute in the same region, data residency in one region, lowest storage price |
| **Dual-region** | Two specific regions | Geo-redundancy with a known pair of regions, high availability, data kept in one country or area |
| **Multi-region** | A large area with two or more regions (`US`, `EU`, `ASIA`) | Content served to users across a continent, highest availability, no need to pick regions |

By product:

- **Cloud Storage**: region, dual-region (predefined pairs such as `EUR4`, `NAM4`, or a configurable pair within one area), multi-region (`US`, `EU`, `ASIA`), and zone only through **Rapid Bucket** (objects always in the Rapid storage class, for AI and analytics workloads that need the highest I/O; no Autoclass, Object Versioning, soft delete or CSEK). Dual-region and multi-region buckets replicate asynchronously (recovery point objective 12 hours by default); **turbo replication**, for dual-regions only, gives a 15-minute RPO.
- **BigQuery**: a dataset is in a region (`europe-west1`) or a multi-region (`US`, `EU`). The location is set at creation and can't be changed (copy the dataset instead), and a query can only join tables in the same location. A BigQuery multi-region doesn't give regional redundancy: the data is stored and processed in one region within it, so cross-region protection needs dataset replication or managed disaster recovery. For loads from Cloud Storage, keep the bucket in the same location as the dataset, as the loading documentation requires; a cross-region load job is billed for network data transfer.
- **Cloud SQL**: an instance in one zone, or regional with high availability (a standby in a second zone); cross-region read replicas for disaster recovery.
- **Spanner**: regional, dual-region or multi-region instance configurations.
- **Firestore**: a regional or multi-region location, chosen when the database is created.

```bash
gcloud storage buckets create gs://example-eu-raw --location=EU
gcloud storage buckets create gs://example-dr --location=EUR4 --rpo=ASYNC_TURBO
bq --location=europe-west1 mk --dataset example-prj:sales
```

> **Exam trap.** "Data must stay in Germany" rules out the `EU` multi-region (it spans several countries). Use a region (`europe-west3`) or a configurable dual-region within Germany.

<!-- section: data-structure | objectives: 1.2.5 -->
## Structured, semi-structured and unstructured data

| Type | Description | Examples | Where it usually goes |
| --- | --- | --- | --- |
| **Structured** | Fixed schema of typed columns | Orders, invoices, customer tables, sales extracts | BigQuery, Cloud SQL, Spanner |
| **Semi-structured** | Self-describing, flexible or nested fields | JSON events, API responses, logs, Avro records, product catalogs with varying attributes | BigQuery (`JSON` type, `STRUCT` and `ARRAY` columns), Firestore, Bigtable |
| **Unstructured** | No data model | Images, PDFs, audio, video, free text emails | Cloud Storage; analyzed in BigQuery through object tables |

- A **BigQuery object table** is a read-only table over the objects of a Cloud Storage prefix: each row is an object's metadata (URI, size, content type), which can be queried with SQL and passed to AI functions or models.
- Semi-structured data can stay nested in BigQuery: `STRUCT` and `ARRAY` columns avoid joins, and the `JSON` type keeps fields whose schema changes often.

> **Exam tip.** The type of data rarely is the whole question: it narrows the product. "Scanned contracts to keep for ten years" (unstructured) means Cloud Storage; "JSON events with fields that change every month, analyzed with SQL" means BigQuery with a `JSON` column.

<!-- section: loading-tools | objectives: 1.2.6 -->
## Loading data with the right tool

| Situation | Tool |
| --- | --- |
| Upload local files to Cloud Storage | `gcloud storage cp` (or `rsync` to synchronize a folder) |
| Load files from Cloud Storage or a local file into a BigQuery table, one-off | `bq load` or the `LOAD DATA` SQL statement |
| Same load, recurring, managed, no script | BigQuery Data Transfer Service (Cloud Storage source) |
| Query files in Cloud Storage without loading them | An external table (`CREATE EXTERNAL TABLE`) |
| An application loads or streams rows from code | Client libraries (load jobs) or the BigQuery Storage Write API (streaming) |
| Messages already in Pub/Sub, written as-is to BigQuery | A Pub/Sub BigQuery subscription |
| Import a CSV or SQL dump into Cloud SQL | `gcloud sql import csv` or `gcloud sql import sql` |

```bash
gcloud storage cp ./daily/*.csv gs://example-landing/sales/
bq load --source_format=CSV --skip_leading_rows=1 --autodetect \
  sales.orders gs://example-landing/sales/*.csv
bq load --replace --source_format=PARQUET sales.products gs://example-landing/products/*.parquet
bq load --source_format=NEWLINE_DELIMITED_JSON sales.events gs://example-landing/events/*.json ./events_schema.json
gcloud sql import csv orders-db gs://example-landing/stores.csv --database=shop --table=stores
```

- `bq load` appends by default; `--replace` overwrites the table. `--autodetect` infers the schema of CSV and JSON; Avro, Parquet and ORC carry their own. `--max_bad_records` tolerates a number of bad rows before failing.
- `LOAD DATA INTO` appends and `LOAD DATA OVERWRITE` replaces, in SQL.
- **BigQuery Data Transfer Service from Cloud Storage** runs every 24 hours by default, at most every 15 minutes, with a write disposition `APPEND` or `MIRROR`; the destination table must exist first.

```sql
LOAD DATA INTO `example-prj.sales.orders`
FROM FILES (format = 'AVRO', uris = ['gs://example-landing/orders/*.avro']);

CREATE EXTERNAL TABLE `example-prj.lake.clicks`
OPTIONS (format = 'PARQUET', uris = ['gs://example-lake/clicks/*.parquet']);
```

```python
from google.cloud import bigquery

client = bigquery.Client()
job_config = bigquery.LoadJobConfig(
    source_format=bigquery.SourceFormat.PARQUET,
    write_disposition=bigquery.WriteDisposition.WRITE_APPEND,
)
job = client.load_table_from_uri(
    "gs://example-landing/orders/*.parquet", "example-prj.sales.orders", job_config=job_config
)
job.result()  # waits for the load job to finish
```

```bash
bq mk --transfer_config --data_source=google_cloud_storage \
  --target_dataset=sales --display_name="Nightly orders" \
  --params='{"data_path_template":"gs://example-landing/orders/*.csv","destination_table_name_template":"orders","file_format":"CSV","write_disposition":"APPEND","skip_leading_rows":"1"}'
```

> **Exam trap.** Batch load jobs are the recommended way to bring files into BigQuery; batch loads from Cloud Storage are free on the shared slot pool, while streaming is billed per volume (the Storage Write API's first 2 TiB per month are free) and is only justified when the data must be queryable within seconds. For streaming, the Storage Write API (gRPC) is the recommended interface, not the legacy `insertAll` method (now documented as the Storage Write API (REST)).

<!-- section: key-points -->
## Key points

- Avro (row) and Parquet or ORC (columnar) embed their schema; CSV has no types and no nesting; JSON must be newline-delimited for BigQuery.
- BigQuery Data Transfer Service: scheduled loads from SaaS, Google advertising products, other clouds and warehouses into BigQuery. Database Migration Service: database to Cloud SQL or AlloyDB. Datastream: CDC into BigQuery.
- Cloud Storage for files, BigQuery for analytics, Cloud SQL for regional relational apps, Spanner for global relational scale, Firestore for app documents, Bigtable for high-throughput key access.
- Location types: zonal (Rapid Bucket in Cloud Storage), regional, dual-region (turbo replication 15-minute RPO), multi-region. A BigQuery dataset's location is fixed at creation.
- Structured goes to tables, semi-structured to nested or `JSON` columns or Firestore, unstructured to Cloud Storage (object tables to analyze it).
- Load with `bq load` or `LOAD DATA`, schedule with BigQuery Data Transfer Service, query in place with external tables, stream with the Storage Write API or a Pub/Sub BigQuery subscription.
