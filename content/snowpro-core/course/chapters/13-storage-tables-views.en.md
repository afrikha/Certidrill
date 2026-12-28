Snowflake organizes storage for you, but you still make lasting choices: the type of table, the type of each column, the type of view. Each one decides what can be recovered, what is billed and who can see what. This chapter gives the rules, and the need that leads to each object.

<!-- section: micro-partitions | objectives: 1.3.1 -->
## Micro-partitions and pruning

Snowflake divides every standard table into **micro-partitions**, automatically, in the order in which data arrives. You don't declare or size them.

| Property | What to know |
| --- | --- |
| Size | 50 to 500 MB of data before compression; less once stored |
| Format | Columnar: each column is stored separately and compressed with a method that Snowflake chooses |
| Changes | A micro-partition isn't edited in place. `UPDATE`, `DELETE` and `MERGE` write new ones, and the old ones stay for Time Travel |
| Metadata | Range of values and number of distinct values for each column, kept in cloud services |

**Pruning** uses that metadata. For `WHERE order_date = '2026-12-01'`, Snowflake skips every micro-partition whose range of dates can't contain that day. Then it reads only the columns that the query names.

| Practice | Effect on pruning |
| --- | --- |
| Filter on a column that follows the order of loading, such as a date | Good: ranges barely overlap |
| Filter on a random identifier | Poor: almost every range contains the value |
| `SELECT *` on a wide table | Reads every column, whatever the filter |
| Filter that compares with the result of a subquery | Can't prune in advance from that predicate |

Some operations only touch metadata, so they are nearly instant: deleting all the rows of a table, dropping a column, cloning a table.

Overlap is measured by the **clustering depth**: close to 1 is ideal, and a high number means that many micro-partitions share the same values.

```sql
SELECT SYSTEM$CLUSTERING_INFORMATION('sales.eu.orders', '(order_date)');
```

> **Exam trap.** There are no indexes to create on a standard table, and no partitions to declare. An answer that offers `CREATE INDEX` for one is wrong. A clustering key, for very large tables, is the closest thing.

<!-- section: table-persistence | objectives: 1.3.2 -->
## Permanent, transient and temporary tables

| | Permanent | Transient | Temporary |
| --- | --- | --- | --- |
| Lives until | You drop it | You drop it | The session ends |
| Seen by | Any role with privileges | Any role with privileges | Its session only |
| Time Travel, Standard | 0 or 1 day | 0 or 1 day | 0 or 1 day |
| Time Travel, Enterprise | 0 to 90 days | 0 or 1 day | 0 or 1 day |
| Fail-safe | 7 days | None | None |
| Storage billed | Yes, with its history | Yes, with at most 1 day of history | Yes, while it exists |

The default retention is 1 day for all three. Now decide:

| Need | Type |
| --- | --- |
| Reference data that can't be rebuilt | Permanent |
| Staging data reloaded every night from files | Transient |
| Intermediate result for one script | Temporary |
| Work data that several sessions read | Transient, not temporary |

Rules that questions rely on:

- You can't convert a table from one type to another. Create a new table and copy the rows (`CREATE TABLE ... AS SELECT`), then rename.
- A clone of a transient or temporary table can't be permanent.
- Everything created in a transient database or schema is transient.
- A temporary table can have the same name as an existing table. Within the session, it **hides** the other one, for queries and for `DROP` too.
- A permanent table with a retention of 0 days still goes through Fail-safe when it is dropped, so its storage is billed for 7 more days.

```sql
CREATE TRANSIENT TABLE staging.raw.orders_load (id NUMBER, payload VARIANT)
  DATA_RETENTION_TIME_IN_DAYS = 0;
```

> **Exam trap.** To cut the storage cost of a large table rewritten every day, retention at 0 isn't enough: Fail-safe remains. Only a transient (or temporary) table removes it.

<!-- section: external-iceberg-hybrid | objectives: 1.3.3, 1.3.4 -->
## External, Iceberg and hybrid tables

| | External table | Iceberg table | Hybrid table |
| --- | --- | --- | --- |
| Data | Files in your cloud storage | Parquet files in the open Apache Iceberg format | Row store, with a columnar copy for analysis |
| Written by Snowflake | No, read-only | Yes with Snowflake as the catalog; for external catalogs, depends on the catalog | Yes |
| Best for | Querying a data lake without loading it | Sharing one copy of a table with other engines | Many small reads and writes of single rows |
| Keep in mind | Slower than a native table | Choose the catalog and the storage | Primary key required and enforced |

**External tables** expose each row in a `VARIANT` column named `VALUE`, and you can define virtual columns on it. They read the formats that `COPY INTO` accepts, except XML. Partition them by folder path to avoid reading every file. New files appear after a refresh: automatic, through event notifications from the cloud provider, or manual, with `ALTER EXTERNAL TABLE ... REFRESH`. A materialized view on top speeds up repeated queries. Time Travel and cloning don't work on an external table.

**Iceberg tables** ask two questions:

| Question | Options |
| --- | --- |
| Who is the catalog? | **Snowflake**: full read and write, with maintenance by Snowflake. **External** (for example AWS Glue or a REST catalog), through a catalog integration: fewer features |
| Where are the files? | An **external volume**, in cloud storage that you pay for directly, or **Snowflake storage**, only with Snowflake as the catalog |

On an external volume, there is no Fail-safe: protecting the files is your job. On Snowflake storage, a permanent Iceberg table has Fail-safe, billed by Snowflake.

**Hybrid tables** use row locks instead of locking whole partitions, enforce primary, unique and foreign keys, and accept secondary indexes. They use your warehouses, and you can join them with standard tables in one query. In exchange, they have no Fail-safe, no streams, no clustering key, no materialized views and no data sharing, and they can't be transient or temporary.

> **Exam trap.** "Query files in the data lake without copying them, read-only" points to an external table. "Spark and Snowflake work on the same table" points to Iceberg. "An application reads and updates one order at a time" points to hybrid.

<!-- section: data-types | objectives: 1.3.5 -->
## Data types

| Type | Default and limits | Remember |
| --- | --- | --- |
| `NUMBER(p, s)` | `NUMBER(38, 0)` | Exact. With the default, decimals are rounded away: give a scale for amounts |
| `INT`, `BIGINT`, `SMALLINT` | Same as `NUMBER(38, 0)` | You can't give them a precision |
| `FLOAT` | 64 bits | Approximate: not for money |
| `VARCHAR(n)` | 16,777,216 characters if you give no length; up to 128 MB | A long maximum costs nothing: only the real content is stored |
| `BINARY` | 8 MB by default, up to 64 MB | Bytes, not characters |
| `TIMESTAMP_NTZ` | What `TIMESTAMP` means by default | A date and time with no time zone |
| `TIMESTAMP_LTZ` | Stored in UTC | Shown in the `TIMEZONE` of the session |
| `TIMESTAMP_TZ` | Stored with an offset from UTC | Keeps the offset, not the name of the zone |
| `VARIANT` | Up to 128 MB of uncompressed data | Holds any type; made for JSON, Avro, ORC, Parquet and XML |
| `OBJECT`, `ARRAY` | Same limit as `VARIANT` | Key-value pairs; ordered list |
| `GEOGRAPHY`, `GEOMETRY` | | Points and shapes on a sphere or on a plane |
| `VECTOR(type, n)` | | Embeddings for similarity search |

| Need | Type |
| --- | --- |
| Moment of an event, displayed in each user's local time | `TIMESTAMP_LTZ` |
| Price with two decimals | `NUMBER(12, 2)` |
| JSON whose structure changes | `VARIANT` |

Dates and timestamps inside a `VARIANT` are stored as text, which makes them slower to filter. If you often filter on one, load it into a column of its own type.

**Constraints.** On a standard table, Snowflake enforces only `NOT NULL` and `CHECK`. Primary, unique and foreign keys are recorded for documentation and tools, but duplicates get in. Hybrid tables enforce all of them.

> **Exam trap.** `PRIMARY KEY` on a standard table doesn't prevent duplicates. Remove them yourself, for example with `MERGE` when you load.

<!-- section: views | objectives: 1.3.6 -->
## Standard, secure and materialized views

| | Standard view | Secure view | Materialized view |
| --- | --- | --- | --- |
| Stores data | No | No | Yes: the result, kept up to date |
| Definition visible to | Roles with privileges on the view | The owner role, and the few roles that can read the Account Usage views | As for a standard view, unless it is secure |
| Speed | The query runs each time | May be slower: some optimizations are off | Faster for repeated, costly queries |
| Cost | Compute of the query | Same | Storage, plus serverless maintenance |
| Edition | Standard | Standard | Enterprise |

```sql
CREATE SECURE VIEW sales.eu.my_orders AS
  SELECT order_id, amount FROM sales.eu.orders WHERE region = 'EU';

CREATE MATERIALIZED VIEW sales.eu.daily AS
  SELECT order_date, SUM(amount) AS total FROM sales.eu.orders GROUP BY order_date;
```

- With any view, a role needs privileges on the **view**, not on the tables behind it.
- Choose a **secure** view when the definition, or data that the filter hides, must not leak, above all for data sharing. If neither is sensitive, a standard view is faster. An existing view becomes secure with `ALTER VIEW ... SET SECURE`.
- A **materialized** view fits a costly query whose table changes rarely. It reads a **single table**: no join, no window function, no `HAVING`, `ORDER BY` or `LIMIT`. You can't insert into it.
- Its results are always current. If maintenance is late, Snowflake completes the answer from the base table. The optimizer can also use it for a query written on the base table.
- A materialized view can be secure too.

> **Exam trap.** "Precompute a join of three tables" excludes a materialized view. The answer is a dynamic table, or a table filled by a task.

<!-- section: storage-billing | objectives: 1.3.2 -->
## What you pay for storage

Snowflake bills the average amount stored over the month, **after compression** for tables, in all their states:

1. **Active** data, which queries read.
2. **Time Travel** data: old versions of changed or deleted rows, for the retention period.
3. **Fail-safe** data: 7 more days, for permanent tables only.

To these, add the files left in **internal stages** and the results of materialized views. Files in your own bucket (external stage, external table, Iceberg on an external volume) are billed by the cloud provider.

An example: a permanent table of 100 GB is entirely rewritten once a day, with a retention of 1 day. In steady state, it holds about 100 GB of active data, 100 GB in Time Travel and 700 GB in Fail-safe. A transient table would hold about 200 GB.

| Goal | Action |
| --- | --- |
| Find where the storage goes, table by table | `TABLE_STORAGE_METRICS`: active, Time Travel and Fail-safe bytes |
| Reduce history on tables that you can rebuild | Transient tables |
| Get a test copy without paying twice | Zero-copy clone: only later changes add storage |
| Clean a stage | `PURGE = TRUE` in `COPY INTO`, or `REMOVE` |

> **Exam trap.** Dropping a permanent table doesn't lower the bill at once. Its data passes through Time Travel, then Fail-safe, and is billed until the end.

<!-- section: other-objects | objectives: 1.3.7 -->
## The other objects of a schema

| Object | Role | Detail that is asked |
| --- | --- | --- |
| **Stage** | Location of files to load or unload | Internal (user, table or named) or external (Amazon S3, Google Cloud Storage, Azure) |
| **File format** | Reusable description of files: type, delimiter, header | CSV, JSON, Avro, ORC, Parquet, XML |
| **Sequence** | Unique numbers, with `seq.NEXTVAL` | Unique, but gaps are possible |
| **Pipe** | Wraps a `COPY INTO` for Snowpipe | Serverless: no warehouse |
| **Stream** | Shows the rows inserted, updated or deleted since the last use | Holds a position, not a copy of the data |
| **Task** | Runs SQL on a schedule, after another task, or when a stream has data | Created **suspended**: run `ALTER TASK ... RESUME` |

They often work together: files arrive in a stage, a pipe loads them with a file format, a stream records the new rows, and a task merges them into the final table.

> **Exam tip.** Warehouses, users, roles, integrations and external volumes are account objects. If a question asks what a schema contains, eliminate those first.

<!-- section: key-points -->
## Key points

- Micro-partitions are automatic; filters on well-ordered columns let Snowflake skip most of them.
- Only permanent tables have Fail-safe and more than 1 day of Time Travel, the latter with Enterprise.
- External: read-only over files. Iceberg: open format shared with other engines. Hybrid: fast single-row work with enforced keys.
- `NUMBER` has a scale of 0 by default; `TIMESTAMP` means `TIMESTAMP_NTZ` by default.
- A secure view hides its definition; a materialized view stores the result of a query on one table and needs Enterprise.
- Storage is billed for active, Time Travel and Fail-safe data, plus internal stages.
