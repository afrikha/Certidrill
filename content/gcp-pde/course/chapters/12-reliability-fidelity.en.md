A pipeline is reliable when it keeps running, recovers from failures without losing or duplicating data, and produces data people can trust. This chapter covers the five design decisions the exam groups under reliability and fidelity: which tool prepares and cleans the data, how pipelines are monitored and orchestrated, how they survive zone and region failures, which storage gives the transactional guarantees the workload needs, and how data is validated before anyone uses it.

<!-- section: data-preparation | objectives: 1.2.1 -->
## Preparing and cleaning data

Cleaning means fixing types and formats, trimming and standardizing values, removing duplicates, handling nulls and rejecting malformed records. The tool depends on where the data is, the team's skills and the latency:

| Situation | Tool |
| --- | --- |
| Data already in BigQuery, team writes SQL, transformations must be versioned, tested and scheduled | **Dataform** (SQLX in a Git repository, dependency graph, assertions) |
| Streaming data, or batch transformations in code (Java, Python, Go), or cleaning before the data lands | **Dataflow** (Apache Beam) |
| No-code, visual pipelines built by analysts or integration teams, many connectors | **Cloud Data Fusion** (Wrangler for interactive cleaning; pipelines run on ephemeral Managed Service for Apache Spark clusters) |
| Existing Spark code | Managed Service for Apache Spark |
| A one-off fix or a simple scheduled transformation | BigQuery SQL (scheduled query) |

SQL patterns the exam shows:

```sql
-- Standardize, cast safely and keep the latest version of each order
CREATE OR REPLACE TABLE `sales-prd.curated.orders` AS
SELECT
  order_id,
  UPPER(TRIM(country)) AS country,
  SAFE_CAST(amount AS NUMERIC) AS amount,
  COALESCE(channel, 'unknown') AS channel,
  updated_at
FROM `sales-prd.raw.orders`
WHERE order_id IS NOT NULL
QUALIFY ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY updated_at DESC) = 1;
```

In Dataflow, malformed records go to a **dead-letter** output (a side output written to a BigQuery error table or a Pub/Sub topic) instead of failing the pipeline, so one bad message doesn't stop the stream and nothing is silently dropped.

```python
# Apache Beam: route records that fail parsing to a dead-letter output
results = (messages
           | "Parse" >> beam.ParDo(ParseOrder()).with_outputs("invalid", main="valid"))
results.valid | "WriteOrders" >> beam.io.WriteToBigQuery("sales-prd:curated.orders")
results.invalid | "WriteErrors" >> beam.io.WriteToBigQuery("sales-prd:errors.orders_invalid")
```

**Prompting LLMs for query generation.** Gemini in BigQuery generates SQL from a natural-language prompt or comment in the query editor, explains queries and suggests fixes. It needs Gemini in BigQuery set up for the project and the Gemini for Google Cloud User role (`roles/cloudaicompanion.user`). Prompts are in English; adding column descriptions to tables improves the generated SQL. The same prompt can return different SQL, and the output can look plausible and still be wrong, so generated queries are reviewed and tested like any other code before they enter a pipeline. Several Gemini assistance features (SQL completion, fixing errors, Gemini Cloud Assist generation) are in Preview.

> **Exam trap.** Cloud Data Fusion is chosen for "no code" and "visual", not for low latency or minimal cost: each pipeline run starts a Spark cluster. When the team already writes SQL and the data is in BigQuery, Dataform is the lower-overhead answer.

<!-- section: monitoring-orchestration | objectives: 1.2.2 -->
## Monitoring and orchestrating pipelines

**Orchestration** decides the order, retries and dependencies of steps:

| Need | Choose |
| --- | --- |
| Many dependent tasks across services (Spark job, then BigQuery load, then Dataform run), backfills, sensors, Python code, retries per task | **Managed Service for Apache Airflow** (DAGs) |
| A short sequence of API calls, event-driven, serverless, low cost | **Workflows** |
| SQL transformations inside BigQuery with dependencies | Dataform workflow configurations |
| One recurring SQL statement | BigQuery scheduled query |
| Run a step when a file lands | Eventarc or a Cloud Storage trigger starting a Cloud Run function, a Workflows execution or a DAG |

Airflow gives reliability features per task: `retries` and `retry_delay`, timeouts, sensors that wait for a file or a partition, and idempotent tasks that can be rerun for a past date (backfill) without duplicating data. Make each task write by partition (`WRITE_TRUNCATE` on `orders$20261130`) so a rerun replaces instead of appends.

**Monitoring** uses Cloud Monitoring metrics, Cloud Logging and alerting policies with notification channels:

| Signal | Metric or source | Meaning |
| --- | --- | --- |
| Streaming backlog | Dataflow **system lag**, **data freshness** | Pipeline falling behind |
| Undelivered messages | Pub/Sub `subscription/num_unacked_messages_by_region`, `oldest_unacked_message_age_by_region` (recommended over the global `num_undelivered_messages` and `oldest_unacked_message_age`, which leave gaps during a regional outage) | Subscribers too slow or stopped |
| Job failures | Dataflow job status, Airflow task failures, BigQuery Data Transfer Service run notifications | Broken pipeline |
| Query cost and slot use | BigQuery `INFORMATION_SCHEMA.JOBS`, administrative resource charts | Expensive or slow queries, reservation pressure |
| Errors in worker code | Cloud Logging, log-based metrics, Error Reporting | Exceptions to fix |
| Data quality | Dataform assertions, Knowledge Catalog data quality scans | Data wrong although the job succeeded |

> **Exam tip.** "Alert when the streaming pipeline falls more than five minutes behind" is an alerting policy on Dataflow system lag or data freshness. "Know that the job succeeded but the data is wrong" needs data quality checks, not job monitoring.

<!-- section: disaster-recovery | objectives: 1.2.3 -->
## Disaster recovery and fault tolerance

Start from two numbers: **RPO** (how much data may be lost) and **RTO** (how long the service may be down). Then protect against three different failures:

| Failure | Protection |
| --- | --- |
| Zone outage | Regional services: BigQuery, Pub/Sub, Cloud Storage regional buckets, Dataflow (reschedules workers), Cloud SQL high availability, Spanner and Bigtable with replication |
| Region outage | Data copied to a second region and a way to run there: dual-region or multi-region buckets, BigQuery cross-region replication or managed disaster recovery, Spanner multi-region, Bigtable replication across regions, Cloud SQL cross-region replica |
| Human error or corruption | Point-in-time copies: BigQuery time travel and snapshots, Cloud Storage soft delete and Object Versioning, Cloud SQL backups and point-in-time recovery, Pub/Sub seek |

Product facts the exam uses:

| Product | Recovery features |
| --- | --- |
| BigQuery | **Time travel** 2 to 7 days (default 7); **fail-safe** 7 more days, recovered through Customer Care; **table snapshots** for longer retention; **cross-region dataset replication** (read-only secondary); **managed disaster recovery** with an Enterprise Plus failover reservation for compute and storage failover |
| Cloud Storage | Multi-region or dual-region buckets; **turbo replication** on dual-regions for a 15-minute RPO; soft delete (default 7 days) |
| Pub/Sub | Message retention on the subscription and on the topic; **snapshots** and **seek** to replay messages after a bad deployment |
| Dataflow | Streaming jobs survive worker failures; **drain** before an incompatible change; **update** in place for compatible changes; job snapshots to restart a streaming job from saved state |
| Managed Service for Apache Spark | High availability mode (three master nodes, chosen at creation only) survives a master failure, but all nodes are in one zone, so it doesn't protect against a zone outage; state kept in Cloud Storage and BigQuery, not HDFS, so a cluster can be recreated in another zone or region |
| Managed Service for Apache Airflow | Environment snapshots to recreate an environment; DAGs kept in Git |

```sql
-- Restore a table as it was before a bad load
CREATE OR REPLACE TABLE `sales-prd.curated.orders_restored` AS
SELECT * FROM `sales-prd.curated.orders`
  FOR SYSTEM_TIME AS OF TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 2 HOUR);

-- Read-only replica of a dataset in a second region
ALTER SCHEMA `sales-prd.curated`
  ADD REPLICA `curated_us_east4` OPTIONS (location = 'us-east4');
```

```bash
# Replay Pub/Sub messages after a faulty subscriber release
gcloud pubsub snapshots create pre-release --subscription=orders-sub
gcloud pubsub subscriptions seek orders-sub --snapshot=pre-release
```

> **Exam trap.** Replication copies mistakes. A cross-region replica protects against a region outage, not against a `DELETE` without a `WHERE` clause; that needs time travel, snapshots or backups. And cross-region dataset replication alone doesn't let you write in the secondary during an outage: that is what managed disaster recovery adds.

<!-- section: acid-availability | objectives: 1.2.4 -->
## ACID compliance and availability decisions

Choose the store by the transactional guarantee the business needs, then check availability and scale:

| Store | Transactions and consistency | Availability and scale |
| --- | --- | --- |
| **Spanner** | ACID transactions across rows, tables and regions; external consistency (strong) | Horizontal scale; regional, dual-region or multi-region configurations; multi-region SLA 99.999 % |
| **Cloud SQL**, **AlloyDB** | ACID (MySQL, PostgreSQL, SQL Server engines) | One writable primary in one region; HA standby in another zone; read replicas |
| **Firestore** | ACID transactions, strong consistency | Serverless document database, regional or multi-region |
| **Bigtable** | Atomic per **row** only; no multi-row transactions | Very high throughput; replication between clusters is eventually consistent; single-cluster routing gives read-your-writes |
| **BigQuery** | Each DML statement is atomic; **multi-statement transactions** with snapshot isolation across tables, datasets and projects | Analytical, not for high-rate single-row updates |
| **Cloud Storage** | Strong read-after-write and list consistency per object; no multi-object transactions | 11 nines durability |

BigQuery multi-statement transactions:

```sql
BEGIN TRANSACTION;
  DELETE FROM `sales-prd.curated.inventory` WHERE sku = 'A-100';
  INSERT INTO `sales-prd.curated.inventory` (sku, qty) VALUES ('A-100', 42);
COMMIT TRANSACTION;
```

Limits: up to 100 tables and 100,000 partition modifications per transaction; no DDL on permanent tables inside it; transactions can't be nested; updates and deletes lock the whole table, and a conflicting concurrent transaction fails ("Transaction is aborted due to concurrent update") instead of waiting, so retry with backoff. A query that ends without `COMMIT` is rolled back.

> **Exam trap.** "Transfer funds between accounts, strongly consistent, users on three continents" is Spanner; Cloud SQL can't write in several regions and Bigtable can't update two rows atomically. "Millions of sensor writes per second, single-key reads" is Bigtable even though it lacks multi-row transactions, because the workload doesn't need them.

<!-- section: data-validation | objectives: 1.2.5 -->
## Data validation

Validate at three points: when data enters (schema, format), after each transformation (business rules) and after a migration (source and target match).

| Check | Tool |
| --- | --- |
| Reject rows that don't match the schema | BigQuery load job schema and `--max_bad_records`; Pub/Sub topic schemas (Avro or Protocol Buffers); Dataflow parsing with a dead-letter output |
| Rules on tables built in BigQuery (unique keys, not null, valid ranges) | **Dataform assertions** |
| Scheduled quality rules on any BigQuery table, with scores and alerts | **Knowledge Catalog data quality scans** (auto data quality) |
| Understand a dataset before writing rules | Knowledge Catalog **data profile scans** (null percentage, distinct values, top values, min, max, quartiles) that can recommend quality rules |
| Source and target match after a migration | Row counts, column aggregates and row hashes; the open-source **Data Validation Tool** |

**Dataform assertions** are queries that return the rows breaking a rule; any returned row fails the assertion. Built-in assertions go in the table's `config` block; manual assertions are separate SQLX files of `type: "assertion"`. Each assertion becomes a view in the assertions dataset (default `dataform_assertions`).

```text
config {
  type: "table",
  assertions: {
    uniqueKey: ["order_id"],
    nonNull: ["order_id", "customer_id"],
    rowConditions: ["amount >= 0", "order_date <= CURRENT_DATE()"]
  }
}
SELECT * FROM ${ref("stg_orders")}
```

**Knowledge Catalog data quality scans** apply predefined rules (range, non-null, set, regular expression, uniqueness, statistic range) and custom SQL rules (row condition, table condition, SQL assertion) on a schedule or on demand, publish results to the table's page and can export them to BigQuery for dashboards and alerts. The older Knowledge Catalog data quality tasks are legacy.

> **Exam tip.** "Stop the downstream steps when today's load contains duplicate keys" is a Dataform assertion that the downstream actions depend on: by default a dependency's failing assertion does not block the dependent action, so add the assertion to `dependencies`, or set `includeDependentAssertions: true` on the dependency or `dependOnDependencyAssertions: true` on the dependent action (or use an Airflow task that checks a quality result before continuing). "Track the quality of hundreds of tables over time with minimal code" is Knowledge Catalog data quality scans.

<!-- section: key-points -->
## Key points

- Cleaning: Dataform for SQL in BigQuery, Dataflow for streaming or code, Cloud Data Fusion for no-code, Managed Service for Apache Spark for existing Spark; dead-letter outputs keep bad records.
- Gemini in BigQuery generates SQL from prompts; review generated SQL, add column descriptions, and never pick a Preview assistance feature as the answer.
- Orchestration: Managed Service for Apache Airflow for complex DAGs, Workflows for serverless API sequences, scheduled queries for one SQL statement; idempotent tasks make reruns safe.
- Monitor Dataflow system lag and data freshness, Pub/Sub undelivered messages and oldest unacked age, BigQuery `INFORMATION_SCHEMA.JOBS`; alert through Cloud Monitoring.
- Zone, region and human-error failures need different protections; replication copies mistakes; BigQuery managed disaster recovery needs Enterprise Plus.
- Spanner for global ACID, Cloud SQL and AlloyDB for regional ACID, Bigtable atomic per row only, BigQuery multi-statement transactions with snapshot isolation and a 100-table limit.
- Validate with schemas, Dataform assertions, Knowledge Catalog profiling and data quality scans, and the Data Validation Tool after migrations.
