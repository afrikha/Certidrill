Building a pipeline means picking the processing service, writing the transformations (batch, streaming, business logic, AI enrichment), cleansing the data on the way, and bringing in data from existing and new sources. Exam questions describe the team's skills, the existing code, the latency target and the overhead the company accepts, and expect the one service or Beam construct that fits. Most wrong options are real services used in the wrong place.

<!-- section: services | objectives: 2.2.2 -->
## Identifying the services

| Service | What it is | Choose it when |
| --- | --- | --- |
| Dataflow | Serverless runner for Apache Beam pipelines (Java, Python, Go), autoscaling workers | New batch or streaming pipelines, one code base for both, windowing and late data, least cluster management |
| Apache Beam | Open-source programming model (PCollections, PTransforms, runners) | Portability: the same pipeline runs on Dataflow, Spark or Flink |
| Managed Service for Apache Spark | Managed Spark and Hadoop ecosystem (Hive, Pig, Presto, Flink) on clusters, or serverless Spark batches | Existing Spark or Hadoop jobs migrated with minimal code changes; Spark ML; notebooks |
| Cloud Data Fusion | Managed, code-free pipeline designer (CDAP) with connectors and plugins; pipelines execute on ephemeral Spark clusters | Integration teams without coding skills, many connectors, visual lineage |
| BigQuery | Serverless warehouse; SQL transformations, scheduled queries, continuous queries | ELT, data already in BigQuery, SQL skills |
| Pub/Sub | Global, serverless messaging, at-least-once delivery, push, pull, BigQuery and Cloud Storage subscriptions | Decoupling producers and consumers, event ingestion |
| Managed Service for Apache Kafka | Managed Apache Kafka clusters, Kafka Connect | Applications already use Kafka APIs and must keep them |
| Dataform | SQLX workflows compiled to BigQuery SQL, with dependencies, assertions and Git | SQL ELT with version control and testing |
| Datastream | Serverless change data capture | Replicate database changes to BigQuery or Cloud Storage continuously |

Managed Service for Apache Spark choices:

- **Ephemeral (job-scoped) clusters**: create a cluster per workflow, delete it when the job ends; data in Cloud Storage (the Cloud Storage connector replaces HDFS) so nothing is lost when the cluster disappears.
- **Serverless batches**: submit a Spark job without any cluster to size or tune.
- **Persistent clusters**: only for constant interactive use; use autoscaling and Spot secondary workers for cost.

> **Exam trap.** "Migrate existing Spark jobs with minimal changes" points to Managed Service for Apache Spark, not to a rewrite in Beam on Dataflow. "New streaming pipeline, no infrastructure to manage" points to Dataflow, not to a Spark cluster.

> **Exam trap.** Pub/Sub Lite is deprecated: for a new design use Pub/Sub, or Managed Service for Apache Kafka when Kafka compatibility is required.

<!-- section: batch | objectives: 2.2.3 -->
## Batch transformations

Batch pipelines read bounded data, transform it and write it in one run.

- **BigQuery SQL** for ELT: `CREATE TABLE AS SELECT`, `INSERT ... SELECT`, `MERGE` for upserts, scheduled queries or Dataform for recurrence. Load jobs from Cloud Storage use the free shared slot pool; prefer Avro or Parquet.
- **Dataflow batch**: `ReadFromText` or `ReadFromBigQuery`, `ParDo`/`Map`, `GroupByKey`, `CoGroupByKey` (join two PCollections by key), `Combine` (aggregations), side inputs for small lookup data broadcast to every worker. Dataflow Shuffle moves the shuffle out of the workers for batch jobs.
- **Spark** on Managed Service for Apache Spark for existing code or Spark SQL/DataFrames.

```sql
MERGE `example-data.sales.customers` AS t
USING `example-data.staging.customers_daily` AS s
ON t.customer_id = s.customer_id
WHEN MATCHED THEN
  UPDATE SET email = s.email, updated_at = s.updated_at
WHEN NOT MATCHED THEN
  INSERT (customer_id, email, updated_at) VALUES (s.customer_id, s.email, s.updated_at);
```

> **Exam tip.** To re-run a daily batch safely, overwrite the target partition (`WRITE_TRUNCATE` on `table$20261130`) or use `MERGE`; appending creates duplicates on every retry.

<!-- section: streaming | objectives: 2.2.4 -->
## Streaming transformations: windowing and late data

Unbounded data is aggregated in **windows** based on **event time** (when the event happened), not processing time (when it arrives).

| Window | Behavior | Example |
| --- | --- | --- |
| Fixed (tumbling) | Consecutive, non-overlapping intervals of equal length | Sales per 5-minute interval |
| Sliding (hopping) | Fixed length, start every period, windows overlap | Average over the last 10 minutes, computed every minute |
| Session | Per key, closed after a gap of inactivity | User session ends after 30 minutes without clicks |
| Global (default) | One window for all data | Needs a trigger to emit anything on unbounded data |

Key concepts:

- **Watermark**: the system's estimate that all data up to a given event time has arrived. When the watermark passes the end of a window, the default trigger emits the result.
- **Late data**: elements whose event time is behind the watermark. By default the allowed lateness is zero and late elements are dropped.
- **Allowed lateness**: keeps the window state open for that extra time; each late element can trigger an updated result.
- **Triggers**: `AfterWatermark` (with early firings on processing time and late firings per element), `AfterProcessingTime`, `AfterCount`, and composites.
- **Accumulation mode**: *accumulating* panes contain everything so far (the sink overwrites the previous value); *discarding* panes contain only new elements since the last firing (the sink adds them up).

```python
import apache_beam as beam
from apache_beam.transforms import window, trigger

totals = (
    events
    | "Timestamp" >> beam.Map(lambda e: window.TimestampedValue(e, e["event_ts"]))
    | "Window" >> beam.WindowInto(
        window.FixedWindows(5 * 60),
        trigger=trigger.AfterWatermark(
            early=trigger.AfterProcessingTime(60),
            late=trigger.AfterCount(1)),
        allowed_lateness=2 * 60 * 60,
        accumulation_mode=trigger.AccumulationMode.ACCUMULATING)
    | "Key" >> beam.Map(lambda e: (e["store_id"], e["amount"]))
    | "Sum" >> beam.CombinePerKey(sum)
)
```

**Delivery guarantees.** Dataflow streaming jobs run in **exactly-once** mode by default: records are neither dropped nor duplicated inside the pipeline, which aggregations need. **At-least-once** mode (service option `streaming_mode_at_least_once`) lowers cost and latency for map-only pipelines whose sink deduplicates or tolerates duplicates; with BigQuery it uses the `STORAGE_API_AT_LEAST_ONCE` write method. A running job's mode is changed by launching a replacement job.

**BigQuery continuous queries** run SQL continuously on rows as they are inserted and write to a BigQuery table, Pub/Sub, Bigtable or Spanner. They need an Enterprise or Enterprise Plus reservation with a `CONTINUOUS` assignment (no on-demand). Their stateful operations (joins, aggregations, windowing) are in Preview, so for windowed aggregations with late data use Dataflow.

> **Exam trap.** Results "missing" for events that arrive a few minutes late come from the default zero allowed lateness: set allowed lateness and a late trigger. Switching to processing-time windows hides the problem but assigns events to the wrong interval.

> **Exam trap.** Using processing time when the requirement says "by the time the event occurred" (device timestamps, offline mobile clients) is wrong: assign event timestamps and use event-time windows.

<!-- section: processing-logic | objectives: 2.2.5 -->
## Processing logic

Patterns that exam scenarios name without saying "pattern":

| Need | Construct |
| --- | --- |
| Element-wise transform, filter, parse | `Map`, `FlatMap`, `Filter`, `ParDo` with a `DoFn` |
| Aggregate per key | `CombinePerKey` (pre-combines on each worker, cheaper than `GroupByKey` then sum) |
| Join two large datasets by key | `CoGroupByKey`, or a BigQuery SQL join in ELT |
| Enrich with a small, slowly changing reference table | Side input (refreshed periodically in streaming) |
| Route bad records without failing the job | Multiple outputs (tagged outputs) to a dead-letter sink |
| Remove duplicates | `Distinct`, deduplicate on a business key, or Pub/Sub message ID in exactly-once mode |
| Per-key state across elements | Stateful `DoFn` with timers |

**Hot keys**: one key with most of the data overloads one worker. Use `CombinePerKey` with fanout (`with_hot_key_fanout`) or add a random suffix and aggregate twice.

**Ordering of operations**: filter and project early to reduce shuffled data; aggregate with combiners before writing; write to BigQuery with the Storage Write API for streaming.

> **Exam tip.** "Malformed messages must not stop the pipeline and must be kept for analysis" means a try/except in the `DoFn` with a tagged output to a dead-letter table or topic, not retries until success.

<!-- section: ai-enrichment | objectives: 2.2.6 -->
## AI data enrichment

Enrichment adds information to records in flight or in the warehouse: features, classifications, translations, extracted entities, embeddings.

| Where | Mechanism |
| --- | --- |
| Dataflow (Python) | **Enrichment** transform: key-value lookup with `BigTableEnrichmentHandler`, `BigQueryEnrichmentHandler` or `VertexAIFeatureStoreEnrichmentHandler` (online feature serving); client-side adaptive throttling and retries with backoff |
| Dataflow | **RunInference** transform: run a model (scikit-learn, PyTorch, TensorFlow, or a model deployed on a Gemini Enterprise Agent Platform endpoint) on each element |
| BigQuery | AI functions: `AI.GENERATE` (Gemini response, optionally structured), `AI.GENERATE_TABLE` (structured output in a schema, through a remote model), managed functions such as `AI.CLASSIFY` and `AI.IF` |
| BigQuery | Task-specific functions over Cloud AI APIs through a remote model: `ML.TRANSLATE`, `ML.UNDERSTAND_TEXT`, `ML.PROCESS_DOCUMENT` |
| BigQuery | `AI.GENERATE_EMBEDDING` (or `ML.GENERATE_EMBEDDING`) to produce embeddings for vector search |
| Pipeline | Sensitive Data Protection to inspect and de-identify PII before enrichment or storage |

```sql
SELECT ticket_id, text_content AS ticket_text, ml_translate_result
FROM ML.TRANSLATE(
  MODEL `example-data.ai.translate_model`,
  (SELECT ticket_id, text AS text_content FROM `example-data.support.tickets`),
  STRUCT('translate_text' AS translate_mode, 'en' AS target_language_code));
```

Design considerations: remote models in BigQuery use a **connection** whose service account needs access to the Agent Platform or Cloud AI API; model calls are billed by the model service and subject to quotas, so batch the work and enrich only the rows that need it; for streaming per-event enrichment with low latency, call the model or feature store from Dataflow.

> **Exam trap.** Joining a stream against a large, frequently updated table with a side input forces the whole table into worker memory; use the Enrichment transform with a Bigtable or BigQuery lookup instead.

<!-- section: cleansing | objectives: 2.2.1 -->
## Data cleansing

Cleansing fixes types, formats, duplicates, missing values and invalid records before data is trusted.

| Tool | Cleansing capability |
| --- | --- |
| BigQuery SQL | `SAFE_CAST` (NULL instead of an error), `REGEXP_REPLACE`, `TRIM`, `COALESCE`, deduplication with `QUALIFY ROW_NUMBER()` |
| Dataform | Assertions (`nonNull`, `uniqueKey`, row conditions) that fail on bad data; downstream actions wait for them only if the assertions are declared as dependencies |
| Dataflow | Validation in a `DoFn`, dead-letter outputs, deduplication |
| Cloud Data Fusion | Wrangler transformations, visually, on sample data |
| Knowledge Catalog | Data quality scans with rules (non-null, range, regex, uniqueness) and data profiling |
| Sensitive Data Protection | Discover and de-identify sensitive values |

```sql
SELECT * EXCEPT(rn)
FROM (
  SELECT *, SAFE_CAST(amount AS NUMERIC) AS amount_num,
         ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY ingest_ts DESC) AS rn
  FROM `example-data.raw.orders`)
WHERE rn = 1 AND amount_num IS NOT NULL;
```

> **Exam tip.** Keep the raw data unchanged in a landing zone (Cloud Storage or a raw dataset) and write cleansed data to a separate curated layer: cleansing rules can then be fixed and replayed.

<!-- section: acquisition-import | objectives: 2.2.7 -->
## Data acquisition and import

| Source and constraint | Service |
| --- | --- |
| Files from Amazon S3, Azure Blob Storage, HTTP lists, another bucket; scheduled or event-driven | Storage Transfer Service |
| Large on-premises file systems over the network | Storage Transfer Service with agents |
| Small, one-off copy | `gcloud storage cp` or `rsync` |
| Hundreds of TB with limited bandwidth, network transfer too slow | Transfer Appliance (offline shipping) |
| SaaS and warehouse data on a schedule into BigQuery (Google Ads, YouTube, Amazon S3, Teradata, Amazon Redshift migrations) | BigQuery Data Transfer Service |
| Files in Cloud Storage into BigQuery | Load jobs (`bq load`), BigQuery Data Transfer Service for Cloud Storage on a schedule |
| Events into BigQuery with no transformation | Pub/Sub BigQuery subscription |
| Events or records written by an application | BigQuery Storage Write API |
| Continuous replication of database changes | Datastream |
| Database migration to Cloud SQL or AlloyDB | Database Migration Service |

```bash
bq load --source_format=PARQUET --time_partitioning_field=order_date \
  example-data:sales.orders "gs://example-landing/orders/2026-11-30/*.parquet"
```

> **Exam trap.** A Pub/Sub BigQuery subscription writes each message as a row, with no windowing, joins or lookups; if records must be windowed, joined or enriched, put Dataflow between Pub/Sub and BigQuery.

<!-- section: new-sources | objectives: 2.2.8 -->
## Integrating with new data sources

A new source raises four questions: how to connect, how to handle its schema, how to evolve the pipeline without breaking consumers, and whether the data must move at all.

- **Connect**: a native connector (BigQuery Data Transfer Service, Datastream, Cloud Data Fusion plugins, Kafka Connect on Managed Service for Apache Kafka, Beam I/O connectors), or a Pub/Sub topic the new producer publishes to.
- **Query in place**: federated queries with `EXTERNAL_QUERY` for Cloud SQL, Spanner and AlloyDB; BigLake tables over Cloud Storage (and other clouds) with fine-grained security; external tables for ad hoc exploration without governance needs.
- **Schema**: Pub/Sub topic schemas with revisions let producers evolve a schema compatibly; BigQuery load jobs can add columns with `--schema_update_option=ALLOW_FIELD_ADDITION` or relax `REQUIRED` columns with `ALLOW_FIELD_RELAXATION`.
- **Discover and govern**: register the new data in Knowledge Catalog (automatic discovery of Cloud Storage data, metadata, lineage) so consumers find it.
- **Isolate**: land the new source in its own raw dataset and join it in the curated layer, so a bad feed does not break existing reports.

```sql
SELECT o.order_id, o.status, c.segment
FROM EXTERNAL_QUERY(
  'example-data.europe-west1.crm-sql',
  'SELECT order_id, status, customer_id FROM orders WHERE updated_at > NOW() - INTERVAL 1 DAY') AS o
JOIN `example-data.crm.customers` AS c USING (customer_id);
```

> **Exam trap.** Federated queries avoid copying data but push load onto the operational database and are slower than native tables; for frequent, heavy analytics replicate with Datastream instead.

<!-- section: key-points -->
## Key points

- Dataflow for new serverless batch or streaming; Managed Service for Apache Spark for existing Spark/Hadoop; Cloud Data Fusion for code-free; Dataform for SQL ELT; Managed Service for Apache Kafka to keep Kafka APIs.
- Event-time windows (fixed, sliding, session); watermark closes windows; default allowed lateness is zero; triggers and accumulation modes control updated results.
- Dataflow streaming is exactly-once by default; at-least-once mode is cheaper for map-only pipelines with deduplicating sinks.
- Dead-letter outputs for bad records; `CombinePerKey` and hot-key fanout for skew.
- Enrichment transform and RunInference in Dataflow; AI functions and remote models in BigQuery.
- Storage Transfer Service online, Transfer Appliance offline, BigQuery Data Transfer Service for SaaS, Datastream for CDC, Database Migration Service for database migrations.
