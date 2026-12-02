A data pipeline moves data from sources to a destination and transforms it on the way or after arrival. Exam questions give a short business requirement (streaming or batch, code or no code, SQL team or Spark team, existing jobs to migrate, least operational overhead) and ask which Google Cloud transformation tool to pick, whether the design should be ETL or ELT, and which products together make up a basic pipeline. Several products were renamed: Dataproc is now **Managed Service for Apache Spark** and Cloud Composer is now **Managed Service for Apache Airflow** (Managed Airflow); the exam guide still uses the old names.

<!-- section: transformation-tools | objectives: 3.1.1 -->
## Selecting a data transformation tool

| Tool | What it is | Who uses it | Batch / streaming | Choose it when |
| --- | --- | --- | --- | --- |
| **BigQuery SQL** | Transform with SQL inside the warehouse (`CREATE TABLE AS SELECT`, `MERGE`, views) | SQL analysts | Batch | Data is already in BigQuery; simple transformations |
| **Dataform** | SQL workflows in BigQuery: SQLX files, dependencies through `ref()`, assertions, incremental tables, Git version control, scheduling | Analysts and analytics engineers who know SQL | Batch | Many dependent SQL transformations in BigQuery that need testing, documentation and version control |
| **Dataflow** | Fully managed, serverless Apache Beam runner; autoscaling; Google-provided templates | Data engineers (Java, Python, Go), or anyone using a template | Batch **and** streaming with the same code | Streaming (Pub/Sub to BigQuery), windowing and aggregation in flight, large-scale ETL with low operations |
| **Cloud Data Fusion** | Managed, visual data integration based on open-source CDAP; drag-and-drop pipelines, plugins for many sources and sinks, Wrangler for interactive data preparation | Business analysts and integrators who prefer no code | Batch and real-time | Graphical, code-free ETL from many connectors (databases, SaaS, files) |
| **Managed Service for Apache Spark** (formerly Dataproc) | Managed Spark and Hadoop, on clusters or serverless | Teams with existing Spark, Hadoop, Hive or PySpark jobs | Batch and Spark Structured Streaming | Migrate existing Spark/Hadoop jobs without rewriting them; open-source ecosystem |
| **Managed Service for Apache Airflow** (formerly Cloud Composer) | Managed Apache Airflow: DAGs written in Python | Data engineers | Orchestrates, does not transform itself | Coordinate many tasks across services with dependencies, retries and schedules |

Decision shortcuts:

| Requirement in the question | Answer |
| --- | --- |
| "Real-time" or "streaming" events from Pub/Sub, transformation before loading | Dataflow (for example the **Pub/Sub to BigQuery** template) |
| "No code", "visual interface", "drag and drop", many connectors | Cloud Data Fusion |
| "Existing Spark jobs", "Hadoop", "minimal code changes" | Managed Service for Apache Spark |
| "SQL only", data already in BigQuery, need dependency management, tests and Git | Dataform |
| One-off or simple SQL cleanup in BigQuery | A BigQuery query (or a scheduled query) |
| "Orchestrate" several steps across services, Python DAGs | Managed Service for Apache Airflow |
| Same pipeline code for batch and streaming | Dataflow (Apache Beam unified model) |
| Least operational overhead, no cluster to manage | Serverless options: BigQuery, Dataform, Dataflow, Spark serverless |

Details that separate the tools:

- **Dataflow templates** let you run a pipeline without writing Beam code: Google-provided templates include *Pub/Sub to BigQuery*, *Pub/Sub Subscription to BigQuery*, *Cloud Storage Text to BigQuery*, *Cloud Storage CSV files to BigQuery* and *JDBC to BigQuery*. Your own pipelines are packaged as Flex Templates.
- **Cloud Data Fusion** runs each pipeline on an **ephemeral Managed Service for Apache Spark cluster** that it creates in your project and deletes after the run. Instances come in **Developer**, **Basic** and **Enterprise** editions. Data Fusion builds both batch and real-time pipelines (for example from a Pub/Sub source), but when a stream needs custom windowing, low latency and autoscaling at scale, Dataflow is the usual answer.
- **Dataform** compiles SQLX into BigQuery SQL and runs it in dependency order. Assertions check data quality (uniqueness, nulls, custom conditions). Runs are scheduled with workflow configurations (or triggered by Airflow, Workflows or Cloud Build).
- **Managed Service for Apache Spark** clusters are billed while they run; ephemeral clusters (created per job, for example by a Workflow Template) avoid paying for idle clusters. The serverless deployment runs Spark batches with no cluster at all.

```text
-- Dataform SQLX file: definitions/daily_revenue.sqlx
config {
  type: "incremental",
  assertions: { nonNull: ["order_date", "store_id"] }
}
SELECT order_date, store_id, SUM(amount) AS revenue
FROM ${ref("clean_orders")}
${when(incremental(), `WHERE order_date > (SELECT MAX(order_date) FROM ${self()})`)}
GROUP BY order_date, store_id
```

> **Exam trap.** Managed Airflow (Cloud Composer) **orchestrates**: it calls BigQuery, Dataflow or Spark to do the work. When a question asks which tool transforms streaming data, Airflow is a distractor; when it asks how to run five dependent jobs in order with retries, it is a candidate.

> **Exam trap.** Rewriting working Spark jobs in Apache Beam for Dataflow is not "minimal changes". Existing Spark or Hadoop code goes to Managed Service for Apache Spark.

<!-- section: etl-vs-elt | objectives: 3.1.2 -->
## Evaluating use cases for ELT and ETL

| Pattern | Order | Where transformation runs | Fits when |
| --- | --- | --- | --- |
| **ETL** | Extract → Transform → Load | Before the warehouse: Dataflow, Data Fusion, Spark | Data must be cleaned, masked or reshaped before it lands (sensitive fields removed, format conversion, streaming enrichment); the target cannot or should not do the processing |
| **ELT** | Extract → Load → Transform | Inside BigQuery: SQL, Dataform, scheduled queries | Raw data can be stored as is; analysts transform with SQL; you want to keep raw data to reprocess later; BigQuery scales the compute |
| **ETLT** | Extract → light Transform → Load → Transform | Light cleanup in flight, heavy modelling in BigQuery | Some data must be filtered or masked before loading, the rest of the modelling is done in SQL |

Why ELT is common on Google Cloud: loading into BigQuery is fast and inexpensive, BigQuery separates storage from compute and processes SQL at scale, and keeping the raw layer lets you rebuild derived tables when business rules change. A typical ELT layout uses three layers: **raw** (as loaded), **staging/clean** (typed, deduplicated), **curated/reporting** (aggregates, star schemas), each built by SQL or Dataform.

ETL stays the right answer when:

- Personally identifiable information must never be stored in the warehouse in clear text (mask or tokenize before loading).
- Data arrives as a stream and must be enriched, windowed or aggregated before storage.
- Source formats need heavy parsing that SQL handles poorly (binary formats, complex nested files), or the destination is not BigQuery (for example Bigtable for low-latency serving).

> **Exam tip.** "The analytics team knows SQL and wants to keep the raw data" points to ELT with BigQuery and Dataform. "Sensitive columns must be removed before data reaches the warehouse" points to ETL (or ETLT) with Dataflow or Data Fusion.

<!-- section: basic-pipelines | objectives: 3.1.3 -->
## Choosing products for basic transformation pipelines

A basic pipeline is a combination of four roles: **ingest**, **store**, **transform**, **orchestrate/schedule**. Recognize the common combinations:

| Scenario | Ingest | Transform | Store / serve | Schedule or trigger |
| --- | --- | --- | --- | --- |
| Daily CSV exports from partners | Storage Transfer Service or `gcloud storage cp` to Cloud Storage | BigQuery load job, then SQL or Dataform | BigQuery | Scheduled query, Dataform workflow configuration, or Airflow DAG |
| Clickstream events in real time | Pub/Sub | Dataflow streaming (template or Beam code) | BigQuery | Always running |
| Events that need no transformation | Pub/Sub | None | BigQuery through a **BigQuery subscription** | Always running |
| SaaS or other warehouse data (Google Ads, YouTube, Amazon S3, Teradata, Amazon Redshift) | BigQuery Data Transfer Service | SQL or Dataform | BigQuery | Data Transfer Service schedule |
| On-premises MySQL or PostgreSQL to the cloud | Database Migration Service (to Cloud SQL or AlloyDB) | — | Cloud SQL | Continuous migration |
| Legacy Spark ETL moved to the cloud | Cloud Storage | Managed Service for Apache Spark (Workflow Template, ephemeral cluster) | BigQuery or Cloud Storage | Airflow or a Workflow Template |
| Visual integration of ERP and database data | Data Fusion source plugins | Data Fusion transforms and Wrangler | BigQuery | Data Fusion schedule or Airflow |
| File arrival starts processing | Cloud Storage upload | Cloud Run function, Workflows or Dataflow | BigQuery | Eventarc trigger on object finalized |

Pipeline example, batch ELT with the CLI:

```bash
# 1. Land the file
gcloud storage cp ./orders_2026-11-30.csv gs://northwind-raw/orders/

# 2. Load into a raw table (schema autodetection)
bq load --source_format=CSV --skip_leading_rows=1 --autodetect \
  northwind_raw.orders gs://northwind-raw/orders/orders_2026-11-30.csv

# 3. Transform in BigQuery
bq query --use_legacy_sql=false \
  'CREATE OR REPLACE TABLE northwind_curated.daily_orders AS
   SELECT DATE(order_ts) AS order_date, store_id, SUM(amount) AS revenue
   FROM northwind_raw.orders GROUP BY 1, 2'
```

Streaming ETL with a Google-provided template:

```bash
gcloud dataflow flex-template run clickstream-to-bq \
  --region=us-central1 \
  --template-file-gcs-location=gs://dataflow-templates/latest/flex/PubSub_to_BigQuery_Flex \
  --parameters=inputSubscription=projects/northwind-prod/subscriptions/clicks-sub,outputTableSpec=northwind-prod:web.clicks
```

Product boundaries the exam checks:

- **Pub/Sub** buffers and delivers messages; it does not transform them (apart from lightweight single message transforms). **Dataflow** does the transformation.
- **BigQuery Data Transfer Service** loads from supported SaaS applications, other warehouses and cloud storage into BigQuery on a schedule; **Storage Transfer Service** copies files into Cloud Storage; **Database Migration Service** migrates databases to Cloud SQL or AlloyDB.
- A pipeline that only needs SQL on BigQuery data needs no Dataflow, Spark or Data Fusion.

> **Exam trap.** Adding a Dataflow job between Pub/Sub and BigQuery when messages need no transformation adds cost and operations. A Pub/Sub BigQuery subscription writes messages directly to a table.

<!-- section: key-points -->
## Key points

- Streaming or unified batch/streaming → Dataflow. No code, visual, many connectors → Cloud Data Fusion. Existing Spark/Hadoop → Managed Service for Apache Spark (formerly Dataproc). SQL in BigQuery with dependencies, tests and Git → Dataform.
- Managed Service for Apache Airflow (formerly Cloud Composer) orchestrates; it does not transform data itself.
- Data Fusion runs pipelines on ephemeral Spark clusters; editions Developer, Basic, Enterprise.
- ETL transforms before loading (masking, streaming enrichment, non-BigQuery targets); ELT loads raw data into BigQuery then transforms with SQL; ETLT does light cleanup first.
- Basic pipelines combine ingest (Storage Transfer Service, BigQuery Data Transfer Service, Pub/Sub), transform (SQL, Dataform, Dataflow, Data Fusion, Spark), store (BigQuery, Cloud Storage) and schedule or trigger (scheduled queries, Airflow, Eventarc).
- Least operational overhead favours serverless tools and Google-provided Dataflow templates.
