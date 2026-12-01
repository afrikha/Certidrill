A BigQuery data warehouse is planned in four steps that the exam tests separately: the data model (facts, dimensions, nested and repeated fields), how far to normalize, how business requirements (freshness, history, cost, location, governance) become table and dataset settings, and how the physical layout (partitioning, clustering, materialized views, indexes, serving layers) follows the way the data is read. BigQuery is a columnar, serverless engine billed by bytes scanned (on-demand) or by slots (editions), so the right model is the one that scans the fewest bytes for the queries that matter, not the one that saves the most storage.

<!-- section: data-model | objectives: 3.2.1 -->
## Designing the data model

| Model | Shape | Strengths | Weaknesses |
| --- | --- | --- | --- |
| **Star schema** | One fact table (events, measures, foreign keys) surrounded by denormalized dimension tables | Familiar to BI tools and analysts, dimensions reused by many facts, easy slowly changing dimensions | Joins at query time; large dimension joins cost slots |
| **Snowflake schema** | Star schema whose dimensions are normalized into sub-dimensions | Less redundancy | More joins for little benefit in BigQuery; rarely the right answer |
| **Denormalized wide table with nested and repeated fields** | One row per parent (an order) with `STRUCT` and `ARRAY` columns for children (order lines) | No join for parent-child data, children stored next to the parent, scans only the columns used | Updating a child means rewriting the row; awkward for dimensions shared by many facts |
| **Data vault / normalized staging** | Hubs, links, satellites or 3NF tables | Auditability and integration of many sources | A raw or integration layer, not the layer BI tools query |

Google's recommended pattern for BigQuery is a star schema for shared dimensions and **nested and repeated fields** for data that always travels with its parent (order lines, event parameters, address history). A `STRUCT` groups related columns; an `ARRAY` of `STRUCT` stores a one-to-many relationship in the same row; `UNNEST` flattens it at query time.

```sql
CREATE TABLE retail.orders (
  order_id STRING NOT NULL,
  order_ts TIMESTAMP NOT NULL,
  customer_id STRING,
  store_id STRING,
  shipping STRUCT<city STRING, country STRING>,
  lines ARRAY<STRUCT<sku STRING, quantity INT64, unit_price NUMERIC>>
)
PARTITION BY DATE(order_ts)
CLUSTER BY customer_id, store_id;

SELECT o.order_id, l.sku, l.quantity * l.unit_price AS amount
FROM retail.orders AS o, UNNEST(o.lines) AS l
WHERE DATE(o.order_ts) = '2026-11-01';
```

Typical layering of datasets: a **raw / landing** dataset (data as received, append-only), a **staging or integration** dataset (cleansed, conformed, deduplicated), and a **curated / presentation** dataset (star schemas, marts, aggregates) that analysts and BI tools read. Dataform or scheduled queries move data between layers. Datasets are the unit of location, default expiration, access control and sharing, so layer boundaries are usually dataset boundaries.

> **Exam trap.** "Orders and their line items are always queried together and the join is slow" is solved with an `ARRAY` of `STRUCT` in the orders table, not with clustering the line-items table or moving the data to Bigtable.

<!-- section: normalization | objectives: 3.2.2 -->
## Deciding the degree of normalization

| Situation | Degree of normalization |
| --- | --- |
| Operational source in 3NF (Cloud SQL, AlloyDB, Spanner) replicated by Datastream | Keep a normalized replica in a raw dataset, then denormalize in the curated layer |
| Child rows always read with the parent, few updates to children | Denormalize into nested and repeated fields |
| Dimension shared by many fact tables (customer, product, calendar) | Separate dimension table (star schema) |
| Dimension small and stable (country codes, status labels) | Either denormalize the label into the fact or keep a small dimension; small joins are cheap |
| Dimension attributes change and history matters | Separate dimension with type 2 slowly changing dimension rows (valid-from, valid-to, current flag) |
| Very frequent updates to individual attributes | Keep them normalized: DML rewrites whole rows and partitions, and nested arrays make it worse |
| Dashboard queries on the same aggregate | Precompute (materialized view or summary table), see the visualization chapter |

BigQuery supports **primary and foreign key constraints declared `NOT ENFORCED`**. They are not checked on load or DML, so uniqueness must be guaranteed by the pipeline, but the optimizer uses them to eliminate unnecessary joins and to choose better join plans.

```sql
ALTER TABLE retail.dim_customer ADD PRIMARY KEY (customer_id) NOT ENFORCED;
ALTER TABLE retail.fact_sales
  ADD CONSTRAINT fk_customer FOREIGN KEY (customer_id)
  REFERENCES retail.dim_customer (customer_id) NOT ENFORCED;
```

Denormalizing trades storage (cheap, compressed, columnar) for fewer joins and less shuffle. It is wrong when it multiplies the data that must be rewritten on each change or when the same attribute must stay consistent across many tables.

> **Exam trap.** A primary key in BigQuery does not prevent duplicates. "Ensure that no duplicate rows are loaded" needs deduplication in the pipeline (a `MERGE` on the key, `QUALIFY ROW_NUMBER() OVER (...) = 1` in Dataform, or exactly-once processing upstream), not a constraint.

<!-- section: business-requirements | objectives: 3.2.3 -->
## Mapping business requirements to warehouse design

| Business requirement | Design decision |
| --- | --- |
| Dashboards must reflect events within seconds | Streaming ingestion with the BigQuery Storage Write API (directly, from Dataflow, or a Pub/Sub BigQuery subscription) |
| Operational database changes must appear within minutes | Datastream change data capture into BigQuery, with a `max_staleness` on the target tables to balance freshness and cost |
| Daily reports are enough | Batch loads (load jobs are free on shared slots) or scheduled transfers |
| Recover from an accidental delete or bad update | Time travel (window of 2 to 7 days, set per dataset, default 7) and `FOR SYSTEM_TIME AS OF`; fail-safe gives 7 more days but only through Google support |
| Keep a point-in-time copy for audit or month-end | Table snapshots (store only the bytes that differ from the base table) or table clones for writable copies |
| Keep only 2 years of detail | Partition expiration on the table, default table expiration on staging datasets |
| Store data in a specific country or region | Dataset location chosen at creation (single region or multi-region); it cannot be changed later; to move it, export to Cloud Storage, copy to a bucket in the new location and load (dataset copy is Beta) |
| Different teams own different data | One dataset (or project) per domain, IAM on datasets, authorized views for curated sharing |
| Control spend per team | Separate projects per team (billing and quotas), custom query quotas, reservations assigned per project or folder |
| Predictable cost | BigQuery editions with reservations and autoscaling instead of on-demand |
| Long retention of rarely changed data | Long-term storage pricing applies automatically to tables or partitions not modified for 90 consecutive days; physical (compressed) storage billing can be chosen per dataset |

Requirements also decide the **grain** of fact tables (one row per transaction vs per day), the **history strategy** of dimensions (overwrite, type 2 rows, snapshots) and the **SLA** of each layer. Write the requirement down as a measurable target (freshness, retention, cost ceiling, allowed regions), then pick the setting that enforces it rather than relying on conventions.

> **Exam tip.** When a stem says "minimize operational overhead", prefer table and dataset options (partition expiration, time travel, default expiration, `max_staleness`) and managed services (Datastream, Data Transfer Service) over custom jobs that delete, copy or reconcile data.

<!-- section: access-patterns | objectives: 3.2.4 -->
## Architecture that supports data access patterns

**Partitioning, clustering and sharding.**

| Feature | How it works | Use it when |
| --- | --- | --- |
| **Time-unit column partitioning** | Partitions by a `DATE`, `TIMESTAMP` or `DATETIME` column (hourly, daily, monthly or yearly) | Queries filter on a business date; the most common choice |
| **Ingestion-time partitioning** | Partitions by load time (`_PARTITIONTIME`) | No reliable date column in the data |
| **Integer-range partitioning** | Partitions by ranges of an `INT64` column | Filters on an integer key such as a customer bucket or a store number |
| **Clustering** | Sorts storage blocks by up to 4 columns, in the declared order | Filters or aggregations on high-cardinality columns (customer, SKU), alone or inside partitions |
| **Date-sharded tables** (`events_20261101`) | One table per day, queried with wildcards | Legacy pattern: replace with a partitioned table |

Partitioning gives a guaranteed cost estimate (the dry run shows pruned bytes) and partition-level operations (expiration, `DELETE` of a partition, load into a partition decorator). A table has a maximum number of partitions (check the current quota), so very fine partitioning of long histories (hourly over many years) is a design error: partition by day or month and cluster by the finer column. Clustering is free, is maintained automatically by BigQuery, and works best on large tables; its pruning is not reflected in the dry-run estimate.

`require_partition_filter = TRUE` rejects queries that do not filter on the partitioning column, which protects large tables from full scans.

```sql
ALTER TABLE retail.orders
SET OPTIONS (require_partition_filter = TRUE, partition_expiration_days = 730);
```

> **Exam trap.** Wrapping the partitioning column in a function that BigQuery cannot map to partitions, or filtering through a subquery evaluated at run time, can disable pruning. Filter the partitioning column directly with constants or query parameters.

**Matching the pattern to the architecture.**

| Access pattern | Architecture |
| --- | --- |
| Ad hoc analytics over large history | Partitioned and clustered tables, curated star schema |
| Same dashboard aggregations repeated all day | Materialized views or summary tables, BI Engine reservation |
| Point lookups of a few rows by a text token (logs, IDs in text) | Search index and the `SEARCH` function |
| Millisecond key lookups from an application at high QPS | Not BigQuery: serve from Bigtable (or Memorystore, Spanner), exported or reverse-ETL'd from BigQuery |
| Spark or other engines reading warehouse tables | BigQuery Storage Read API (parallel streams, column projection and row filtering) |
| Data science on a sample | Table sampling (`TABLESAMPLE SYSTEM`) or a reduced copy in a sandbox project |
| Many teams querying the same curated data | Authorized views or authorized datasets instead of copies; BigQuery sharing listings across organizations |
| Hot recent data and cold history | One partitioned table: recent partitions active storage, old partitions move to long-term pricing automatically |

Workload isolation is part of the access-pattern design: separate reservations (or projects on on-demand) for ETL, BI dashboards and ad hoc analysis prevent a heavy transformation from slowing dashboards. Interactive queries run immediately; batch-priority queries wait for idle slots.

> **Exam trap.** BigQuery is not a serving database for an application that needs single-digit-millisecond lookups at thousands of requests per second. The answer moves the serving copy to Bigtable or Memorystore and keeps BigQuery for analytics.

<!-- section: key-points -->
## Key points

- Model with a star schema for shared dimensions and nested and repeated fields (`STRUCT`, `ARRAY`, `UNNEST`) for child data that travels with its parent; snowflake schemas rarely help in BigQuery.
- Layer datasets (raw, staging, curated); datasets carry location, expiration, IAM and sharing.
- Keep normalized replicas of sources in the raw layer and denormalize in the curated layer; keep frequently updated attributes and shared dimensions in separate tables.
- Primary and foreign keys are `NOT ENFORCED`: they help the optimizer but never block duplicates.
- Translate each requirement into a setting: Storage Write API or Datastream for freshness, time travel and snapshots for recovery, partition expiration for retention, dataset location for residency, reservations for predictable cost.
- Partition by the date that queries filter on, cluster by up to 4 high-cardinality filter columns, replace date-sharded tables, and set `require_partition_filter` on large tables.
- Precompute repeated aggregates, use search indexes for needle-in-haystack lookups, the Storage Read API for Spark, and Bigtable or Memorystore for application serving.
