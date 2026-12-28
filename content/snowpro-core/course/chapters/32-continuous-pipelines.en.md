A continuous pipeline has two halves: getting new data into a table shortly after it is produced, then transforming only what changed. Snowpipe and Snowpipe Streaming cover the first half; streams with tasks, or dynamic tables, cover the second. Most questions ask which of these objects fits a latency, a source or a type of transformation.

<!-- section: snowpipe | objectives: 3.2.1 -->
## Snowpipe: files loaded as they arrive

A **pipe** is a schema object that contains one `COPY INTO` statement. Snowpipe runs it for each new file with compute managed by Snowflake: there is no warehouse to size or suspend. Files are usually available within about a minute after the notification, but neither the delay nor the loading order is guaranteed.

```sql
CREATE PIPE orders_pipe
  AUTO_INGEST = TRUE
AS
  COPY INTO orders
  FROM @sales_ext/orders/
  FILE_FORMAT = (FORMAT_NAME = 'csv_semicolon');
```

Two ways to tell the pipe that a file has arrived:

| Trigger | How it works | Stage |
| --- | --- | --- |
| **Auto-ingest** | The cloud storage sends an event: Amazon SQS for S3, Pub/Sub for Google Cloud, Event Grid for Azure. The last two need a **notification integration** | External stage |
| **REST API** | Your application calls `insertFiles` with the names of the staged files, using key pair authentication or workload identity federation | External, named internal or table stage, never the user stage |

A success code from `insertFiles` means that the files are **queued**, not loaded. Check the outcome with `insertReport` or `COPY_HISTORY`.

Snowpipe and a bulk `COPY` don't behave the same way:

| Point | Bulk `COPY INTO` | Snowpipe |
| --- | --- | --- |
| Compute | Your warehouse | Serverless |
| Billing | Warehouse time | Credits per GB of data loaded |
| Load metadata | 64 days, on the table | 14 days, on the pipe |
| Default `ON_ERROR` | `ABORT_STATEMENT` | `SKIP_FILE` |
| File modified, same name | Loaded again | **Not** loaded again |
| `FORCE`, `PURGE`, `FILES`, `SIZE_LIMIT`, `VALIDATION_MODE` | Available | Not available in a pipe |

Daily operations:

- `SYSTEM$PIPE_STATUS` shows whether the pipe is running and how many files are waiting; `VALIDATE_PIPE_LOAD` returns the errors.
- Files staged **before** the notifications were configured aren't loaded on their own. `ALTER PIPE ... REFRESH` queues those staged within the last **7 days**; for older files, run a `COPY INTO`.
- `ALTER PIPE ... SET PIPE_EXECUTION_PAUSED = TRUE` pauses a pipe. After more than 14 days of pause it's stale, and resuming it requires `SYSTEM$PIPE_FORCE_RESUME`.
- The `COPY` statement of a pipe can't be edited: recreate the pipe. Its load history is lost, so a refresh without a date limit can load files twice.
- A resource monitor doesn't control Snowpipe credits, because it acts on warehouses. A budget can follow them.

File size still matters: 100 to 250 MB compressed remains the target. When the source can't fill such a file quickly, staging one file per minute is a good compromise between cost and delay.

> **Exam trap.** A corrected file staged under the **same name** is ignored by Snowpipe, although a bulk load would take it. Give it a new name.

<!-- section: snowpipe-streaming | objectives: 3.2.2 -->
## Snowpipe Streaming: rows without files

Snowpipe Streaming writes **rows** straight into tables. Nothing is staged. An application sends them through an SDK (Java, Python and others), through a REST API or through the Kafka connector, and they can be queried within seconds.

- Rows go through a **channel**. In a named channel, rows keep their order, and the application stores an **offset token** with them. After a failure it reads the last committed token and resumes from there, which gives exactly-once delivery. Snowflake doesn't use the token to refuse rows: a client that resumes too early creates duplicates.
- A `PIPE` object sits on the server side in the high-performance architecture. It validates the rows and can transform them on the way in with `COPY` syntax.
- It is serverless, billed on the volume ingested.

| Requirement | Choice |
| --- | --- |
| Files dropped in cloud storage all day, minutes of delay accepted | Snowpipe with auto-ingest |
| Events from an application, available in seconds, no files | Snowpipe Streaming |
| Kafka topics to Snowflake tables | Kafka connector, which can use Snowpipe Streaming |
| One nightly delivery of a large volume, warehouse already running | `COPY INTO`, started by a task |

> **Exam trap.** Snowpipe Streaming doesn't replace Snowpipe. If the data already arrives as files, use Snowpipe or `COPY INTO`; if the source produces rows, writing small files only to load them adds delay and cost.

<!-- section: streams | objectives: 3.2.3 -->
## Streams: what changed since the last read

A **stream** records changes made to a source object: change data capture. It holds no copy of the data. It stores an **offset**, a point in the history of the source, and returns the net difference between that point and now.

```sql
CREATE STREAM orders_stream ON TABLE orders;

INSERT INTO orders_history (order_id, amount, change_type)
SELECT order_id, amount, METADATA$ACTION
FROM orders_stream;
```

Three columns are added to those of the source:

| Column | Content |
| --- | --- |
| `METADATA$ACTION` | `INSERT` or `DELETE`; there is no `UPDATE` value |
| `METADATA$ISUPDATE` | `TRUE` when the row is half of an update, recorded as a `DELETE` plus an `INSERT` |
| `METADATA$ROW_ID` | Identifier that stays the same for a row over time |

Because the result is a net difference, a row inserted and then deleted between two reads doesn't appear, and a row inserted and then updated appears as one plain `INSERT`.

**The offset moves only when the stream is used in a DML statement that is committed**: `INSERT`, `MERGE`, `CREATE TABLE ... AS SELECT` or `COPY INTO` a location. A simple `SELECT` doesn't consume anything. Inside an explicit transaction, every statement sees the same content of the stream, so you can feed several tables and then commit. The offset moves to the **start** of the transaction: changes committed meanwhile stay in the stream. Independent consumers each need **their own stream** on the source.

| Type | Captures | Sources |
| --- | --- | --- |
| Standard (default) | Inserts, updates, deletes, truncates | Tables, views, dynamic tables, directory tables and others |
| Append-only, `APPEND_ONLY = TRUE` | Inserts only: lighter for pipelines that only add rows | Tables, views, dynamic tables |
| Insert-only, `INSERT_ONLY = TRUE` | New files or rows; deletions aren't recorded | **External tables** |

A stream becomes **stale** when its offset falls outside the retention period of the source, and unread changes are then lost. If retention is shorter than 14 days, Snowflake extends it for unread streams, up to `MAX_DATA_EXTENSION_TIME_IN_DAYS` (14 by default). `SHOW STREAMS` displays `STALE_AFTER`. A stale stream must be recreated, and recreating the source table also makes its streams stale; renaming the table doesn't.

> **Exam trap.** "The stream still shows the same rows after I queried it" is normal. Only a committed DML statement advances the offset.

<!-- section: tasks | objectives: 3.2.4 -->
## Tasks: schedules, graphs and compute

A **task** runs one SQL statement, a stored procedure call or a Snowflake Scripting block. It is created **suspended**: nothing happens until `ALTER TASK ... RESUME`.

```sql
CREATE TASK merge_orders
  WAREHOUSE = etl_wh
  SCHEDULE = '5 MINUTES'
  WHEN SYSTEM$STREAM_HAS_DATA('orders_stream')
AS
  INSERT INTO orders_history (order_id, amount, change_type)
  SELECT order_id, amount, METADATA$ACTION FROM orders_stream;

ALTER TASK merge_orders RESUME;
```

| Start | How |
| --- | --- |
| At a fixed interval | `SCHEDULE = '5 MINUTES'` |
| At precise times | `SCHEDULE = 'USING CRON 0 6 * * 1-5 Europe/Paris'`, with a time zone |
| When a stream receives data | `WHEN SYSTEM$STREAM_HAS_DATA(...)` **without** a schedule: a **triggered task** |
| After another task | `AFTER parent_task` |
| Once, now | `EXECUTE TASK merge_orders` |

With a schedule and a `WHEN` condition, a run whose stream is empty is **skipped** without starting the warehouse. By default runs don't overlap: if one is still active at the next scheduled time, that time is skipped.

**Compute.** With `WAREHOUSE = ...`, the task uses your warehouse: suited to a warehouse kept busy by several tasks. Without this parameter the task is **serverless**: Snowflake picks and adjusts the size, up to the equivalent of a 2X-Large, and bills actual use. This suits short or irregular tasks.

| Privilege of the role that owns the task | Why |
| --- | --- |
| `EXECUTE TASK` on the account | To run any of its tasks |
| `USAGE` on the warehouse | For a task with a warehouse |
| `EXECUTE MANAGED TASK` on the account | For a serverless task |

**Task graphs.** A root task carries the schedule or the trigger; children use `AFTER` and have no schedule. One child can wait for several parents. An optional **finalizer** (`FINALIZE = root_task`) runs after all the others, even when one failed: use it for cleanup or notification. All tasks of a graph have the same owner and live in the same schema, with a maximum of 1,000 tasks per graph.

To change a graph, suspend the root first. `SYSTEM$TASK_DEPENDENTS_ENABLE` resumes the root and all its children in one call.

**Follow-up.** `TASK_HISTORY` lists runs and errors. By default a task is suspended after 10 failed runs in a row (`SUSPEND_TASK_AFTER_NUM_FAILURES`). `EXECUTE TASK ... RETRY LAST` restarts a failed graph from the tasks that failed. A suspended child task is skipped, and the graph continues without it.

> **Exam trap.** A new task that never runs, with no error in its history, is most often still suspended. The second suspect is a missing `EXECUTE TASK` privilege.

<!-- section: dynamic-tables | objectives: 3.2.5 -->
## Dynamic tables: declare the result

A **dynamic table** stores the result of a `SELECT`, and Snowflake keeps it up to date. You state the result and the freshness you accept, not the steps.

```sql
CREATE DYNAMIC TABLE daily_sales
  TARGET_LAG = '15 minutes'
  WAREHOUSE = etl_wh
AS
  SELECT o.order_date, c.region, SUM(o.amount) AS total
  FROM orders o JOIN customers c ON c.customer_id = o.customer_id
  GROUP BY o.order_date, c.region;
```

- **`TARGET_LAG`** is the maximum staleness you aim for, not a refresh schedule and not a guarantee. The minimum is 60 seconds.
- **`TARGET_LAG = DOWNSTREAM`** refreshes the table only when dynamic tables that read it need it. Put it on the intermediate steps, and a time value on the last table. If no other dynamic table reads it, it's never refreshed automatically: a view or a user's query doesn't count.
- In a chain, Snowflake works out the order of the refreshes and keeps the tables consistent with one another. A table can't be fresher than the ones it reads.
- **Refresh mode**: an *incremental* refresh processes only the changes, a *full* refresh runs the whole query again. Some constructs, such as `EXCEPT` or exact percentiles, force a full refresh. The `refresh_mode` and `refresh_mode_reason` columns of `SHOW DYNAMIC TABLES` tell which one applies and why.
- Refreshes use the warehouse you name, so a very short lag keeps it running. `ALTER DYNAMIC TABLE ... SUSPEND` stops the refreshes; `REFRESH` runs one immediately.

| Requirement | Choice |
| --- | --- |
| Several steps of joins and aggregations in SQL, freshness of minutes, no orchestration to write | Dynamic tables |
| `MERGE` with your own logic, stored procedure, external function, exact hour | Streams and tasks |
| Speed up repeated aggregations on **one** table, results always current | Materialized view |
| Only a stored query, computed at each read | Standard view |

> **Exam trap.** "Refresh at 06:00 every working day" isn't a target lag: a dynamic table accepts no CRON expression. "At most ten minutes behind the source" is one.

<!-- section: key-points -->
## Key points

- Snowpipe loads **files**, serverless, triggered by a cloud event or a REST call; Snowpipe Streaming loads **rows** in seconds.
- Pipe metadata lasts 14 days; a modified file with the same name isn't loaded again; `REFRESH` goes back 7 days.
- A stream is an offset, not a copy. Only committed DML moves it. One stream per consumer.
- An update appears as `DELETE` plus `INSERT` with `METADATA$ISUPDATE = TRUE`.
- Tasks are created suspended. No `WAREHOUSE` means serverless, with `EXECUTE MANAGED TASK`.
- `SYSTEM$STREAM_HAS_DATA` avoids empty runs; without a schedule, it makes a triggered task.
- Dynamic tables: SQL result plus target lag. Streams and tasks: control of each step and of the time.
