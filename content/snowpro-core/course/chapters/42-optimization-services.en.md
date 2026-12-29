When a query stays slow on a warehouse of the right size, the next lever is how the table is read. Snowflake has four paid techniques for that: clustering keys, search optimization, query acceleration and materialized views. Exam scenarios describe a query and a table, then ask which technique fits, which edition it needs or what it bills.

<!-- section: clustering-key | objectives: 4.2.1 -->
## Does the table need a clustering key?

Every table is already split into micro-partitions, and Snowflake keeps the minimum and maximum of each column per micro-partition. A filter skips (prunes) the micro-partitions whose range can't match. Data loaded in date order prunes well on the date without any key. A **clustering key** is worth paying for when that natural order is missing or has degraded.

| Sign | Clustering key? |
| --- | --- |
| Table of several terabytes, many micro-partitions | Candidate |
| Most queries filter or sort on the same few columns, and read a small part of the table | Candidate |
| The table is read far more often than it is changed | Candidate |
| Small table, or queries that read most of the rows | No: there is little to prune |
| Heavy, constant updates spread over the whole table | Rarely: reclustering costs can exceed the gain |
| Each query filters on a different column | No: a table has only one key |

Choosing the columns:

1. Start with the columns used in the most **selective filters**, then those used in joins. `GROUP BY` and `ORDER BY` columns help less.
2. Check the **cardinality** (number of distinct values). It must be high enough to prune, and low enough for Snowflake to group equal values together.
3. Keep the key to three or four columns or expressions at most, ordered from the lowest to the highest cardinality.

| Column | As a key | Better choice |
| --- | --- | --- |
| Boolean flag | Poor: two values, almost no pruning | Another column |
| Order date | Good when queries filter on dates | Keep it |
| Timestamp to the nanosecond, unique ID | Poor directly: nearly every value is distinct | An expression that keeps the order: `TO_DATE(ts)`, `TRUNC(id, -5)` |
| `VARIANT`, `OBJECT`, `ARRAY` or `GEOGRAPHY` column | Not allowed directly | A path with a cast, such as `v:region::VARCHAR` |

```sql
CREATE TABLE sales (sold_at TIMESTAMP_NTZ, region VARCHAR, amount NUMBER)
  CLUSTER BY (region, TO_DATE(sold_at));

ALTER TABLE sales CLUSTER BY (TO_DATE(sold_at));   -- replace the key
ALTER TABLE sales DROP CLUSTERING KEY;
```

A changed key acts on existing rows only once they are reclustered. `CREATE TABLE ... AS SELECT` doesn't carry the key over, a clone does. Clustering is available in **every edition**.

> **Exam trap.** A clustering key isn't an index and doesn't enforce uniqueness. A unique ID as the key is a classic wrong answer: for lookups by ID, think of search optimization.

<!-- section: depth-automatic-clustering | objectives: 4.2.2 -->
## Clustering depth and Automatic Clustering

**Clustering depth** measures how many micro-partitions overlap on average for given columns. An empty table has a depth of 0, a populated table at least 1. The smaller the number, the better the table is clustered on these columns.

```sql
SELECT SYSTEM$CLUSTERING_DEPTH('sales', '(region)');
SELECT SYSTEM$CLUSTERING_INFORMATION('sales', '(region, TO_DATE(sold_at))');
```

`SYSTEM$CLUSTERING_INFORMATION` returns JSON with the partition count, the average overlaps, the average depth and usually a histogram. Both functions work on a table **without** a key, as long as you name the columns: a way to test a candidate key before paying for it. Depth isn't an absolute grade. The deciding measure is the query itself, in the profile: partitions scanned against partitions total.

**Automatic Clustering** is the background service that maintains the key once it is defined.

| Point | Behavior |
| --- | --- |
| Compute | Serverless: no warehouse to create, size or keep running |
| When it works | Only when the table would benefit, not after every statement |
| Effect on users | Doesn't block queries or DML |
| Cost 1 | Credits for the reclustering work, higher when the table changes often |
| Cost 2 | Storage: rows are rewritten to new micro-partitions, and the old ones go through Time Travel and Fail-safe |
| Control | `ALTER TABLE ... SUSPEND RECLUSTER` and `RESUME RECLUSTER` |
| Estimate | `SYSTEM$ESTIMATE_AUTOMATIC_CLUSTERING_COSTS`, an approximation only |
| Follow-up | `AUTOMATIC_CLUSTERING_HISTORY` |

On a cloned table, Automatic Clustering starts out suspended: resume it if the clone should be maintained. On the other hand, changing the clustering key of a table **resumes** a suspended Automatic Clustering, with its cost.

> **Exam trap.** Resource monitors watch warehouses. They stop neither Automatic Clustering nor the other serverless services of this chapter. To cap that spending, use a budget for alerts, and suspend or remove the feature.

<!-- section: search-optimization | objectives: 4.2.3 -->
## Search optimization for selective lookups

The **search optimization service** (Enterprise edition or higher) builds a *search access path*, a structure beside the table that records which micro-partitions may contain which values. A query that looks for a few rows in a very large table then skips almost everything.

It helps with:

- equality and `IN` filters on a column with many distinct values (an ID, an email, an IP address), about 100,000 distinct values or more;
- substring and regular expression searches (`LIKE`, `RLIKE`), when the text to find has at least five characters in a row, and text search functions;
- fields inside `VARIANT` columns, and some geospatial predicates;
- several different filter columns, where a single clustering key can't serve them all.

It doesn't help range scans over a large share of the table, nor queries that already answer in about a second. External, hybrid and temporary tables, materialized views and `FLOAT` columns are out of scope, and Time Travel queries don't use it.

```sql
SELECT SYSTEM$ESTIMATE_SEARCH_OPTIMIZATION_COSTS('events', 'EQUALITY(device_id)');

ALTER TABLE events ADD SEARCH OPTIMIZATION
  ON EQUALITY(device_id), SUBSTRING(message);

SHOW TABLES LIKE 'events';   -- column search_optimization_progress
```

Naming the columns and the method is cheaper than enabling the whole table. The role needs `OWNERSHIP` on the table and `ADD SEARCH OPTIMIZATION` on the schema. Readers need nothing more than `SELECT`. The access path isn't used until it is fully built, and results stay correct while it catches up with new data.

| Cost | What drives it |
| --- | --- |
| Storage | Number of columns and distinct values: often about a quarter of the table size, up to the size of the table when almost every value is unique |
| Maintenance (serverless) | Volume of inserted, changed and reclustered rows |

To limit maintenance, group DML into batches and avoid heavy reclustering on the same table. The estimate function covers the build, the storage and the maintenance, with a wide margin of error.

<!-- section: query-acceleration | objectives: 4.2.4 -->
## Query acceleration for large scans

The **query acceleration service** (QAS, Enterprise edition or higher) is a property of the **warehouse**. When a query contains a large scan that can be cut up, part of the work goes to shared serverless compute. It is aimed at *outliers*: a few queries much heavier than the rest, for which a permanently larger warehouse would be wasted.

| Eligible | Not eligible |
| --- | --- |
| Large scan followed by an aggregation | Too few micro-partitions to share out |
| Large scan with a selective filter | Filter that keeps most rows, or `GROUP BY` with very many groups |
| | Functions such as `RANDOM` or `SEQ` that change at each call |

```sql
SELECT SYSTEM$ESTIMATE_QUERY_ACCELERATION('<query_id>');

ALTER WAREHOUSE bi_wh SET
  ENABLE_QUERY_ACCELERATION = TRUE
  QUERY_ACCELERATION_MAX_SCALE_FACTOR = 5;
```

The **scale factor** caps the extra compute as a multiple of the warehouse size. A Medium warehouse uses 4 credits per hour, so a factor of 5 allows up to 20 more credits per hour. The default is **8**, and **0 removes the limit**. The cap applies to the warehouse as a whole, all clusters included. Acceleration is billed per second, apart from the warehouse, and only when it is used.

To find candidates, read the `QUERY_ACCELERATION_ELIGIBLE` view, which lists past queries that would have benefited, by warehouse. Afterwards, `QUERY_ACCELERATION_HISTORY` shows the credits used.

> **Exam trap.** `QUERY_ACCELERATION_MAX_SCALE_FACTOR = 0` doesn't turn the service off. It lifts the cap. To disable it, set `ENABLE_QUERY_ACCELERATION = FALSE`.

<!-- section: materialized-views | objectives: 4.2.5 -->
## Materialized views

A **materialized view** (Enterprise edition or higher) stores the result of a query. It pays off when the result is read often, changes rarely, is much smaller than its base table and costs a lot to compute, for example an aggregation, or fields extracted from semi-structured data or from an external table.

- **Always current.** A background service updates it. If it is behind, Snowflake completes the answer from the base table.
- **Used automatically.** The optimizer can rewrite a query on the base table to read the view. No query needs changing.
- **Billed twice.** Storage for the result, and serverless credits for maintenance: more if the base table changes often.
- **One table only.** No join, no other view, no window function, `HAVING`, `ORDER BY`, `LIMIT` or user-defined function, and a limited set of aggregates.
- **Fragile on schema change.** Dropping or altering a column of the base table suspends the view, even when the view doesn't use that column. In most cases, the view must then be recreated. A column added to the base table isn't added to the view.

A materialized view can have its own clustering key. That is the workaround when a table needs to be ordered in two ways: one key on the table, another on the view.

> **Exam tip.** A result that needs a join can't be a materialized view. A dynamic table accepts joins, but it is refreshed to a target lag, so it can trail its sources.

<!-- section: choose-technique | objectives: 4.2.5 -->
## Which technique for which slow query

Read the query profile first. If the time goes to queuing or spilling, the answer is the warehouse, not this table.

| Symptom | Technique | Edition | Applies to | Billed for |
| --- | --- | --- | --- | --- |
| Range or equality filters on the same columns, poor pruning on a huge table | Clustering key | Standard | Table | Reclustering, storage |
| Very few rows wanted, by ID or by substring | Search optimization | Enterprise | Table or columns | Access path storage, maintenance |
| Same costly aggregation on one table, repeated all day | Materialized view | Enterprise | Query result | Result storage, maintenance |
| A few unpredictable queries with huge scans slow the warehouse down | Query acceleration | Enterprise | Warehouse | Serverless compute when used |
| Exactly the same query, unchanged data | Nothing: the result cache answers | All | Account | No warehouse compute |

The techniques combine. Search optimization prunes first, then query acceleration can share out what is left to scan. But maintenance costs combine too: a clustered table with search optimization pays for the access path again each time rows are rewritten. Start with one or two tables, measure a baseline, then compare.

**Snowflake Optima** is a set of optimizations that Snowflake applies by itself, in all editions, on Gen2 standard warehouses and adaptive warehouses. For example, it can create hidden indexes for repeated point lookups, with nothing to configure and no extra charge for them. The query profile shows when it took part. It works on a best effort basis: when a lookup needs guaranteed, predictable speed, enable search optimization explicitly.

<!-- section: key-points -->
## Key points

- Clustering key: very large table, repeated selective filters on the same columns, few changes. All editions, one key per table.
- Order the key from low to high cardinality, and reduce unique values or timestamps with an expression such as `TO_DATE`.
- Lower depth means better clustering. Both functions can test columns before any key exists.
- Automatic Clustering is serverless, bills credits and adds storage. Resource monitors don't cover it.
- Search optimization finds a few rows by equality or substring. It costs storage and maintenance: estimate first.
- Query acceleration is set on the warehouse. The scale factor caps it: 8 by default, 0 for no cap.
- Materialized view: one table, no join, always current, maintained by a serverless service.
- Search optimization, query acceleration and materialized views need Enterprise. Optima is automatic and free of settings, but best effort.
