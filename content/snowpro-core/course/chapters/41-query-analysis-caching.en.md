A slow query has a reason, and Snowflake shows it in figures. This chapter follows the order of a real diagnosis: find the query, read its profile, name the cause, check whether a cache was involved, and only then choose between more compute and a better query.

<!-- section: query-history | objectives: 4.1.1 -->
## Finding the query

The **Query History** page of Snowsight (Monitoring) lists the statements of the last **14 days**. Filter by user, warehouse, status, duration, SQL text or **query tag**, a label that an application sets with the `QUERY_TAG` session parameter. SQL offers two other sources:

| Source | Retention | Delay | Use |
| --- | --- | --- | --- |
| Query History in Snowsight | 14 days | None | Look at one query and open its profile |
| `QUERY_HISTORY` functions, Information Schema | 7 days | Very short | Script on recent activity |
| `QUERY_HISTORY` view, `SNOWFLAKE.ACCOUNT_USAGE` | 365 days | Up to 45 minutes | Trends, audit, most expensive queries of the quarter |

The functions return at most 10,000 rows, and only 100 unless you raise `RESULT_LIMIT`. Filters in `WHERE` apply **after** that limit.

**Who sees what?** You always see your own queries. To see those of other users, the role needs `MONITOR` or `OPERATE` on the warehouse that ran them; ACCOUNTADMIN sees all of them. Seeing a query doesn't give access to its **result**: only the user who ran it can display that in the history.

```sql
SELECT query_id, warehouse_name, total_elapsed_time / 1000 AS seconds,
       partitions_scanned, partitions_total,
       bytes_spilled_to_remote_storage, queued_overload_time
FROM snowflake.account_usage.query_history
WHERE start_time >= DATEADD(day, -7, CURRENT_TIMESTAMP())
ORDER BY total_elapsed_time DESC
LIMIT 20;
```

> **Exam trap.** "Three months ago" means Account Usage. "Five minutes ago" excludes it, because the view can be 45 minutes late.

<!-- section: query-profile | objectives: 4.1.1 -->
## Reading the query profile

The **Query Profile** tab of a query draws the execution plan as a tree of **operators**. Data flows from the scans, at the bottom, to the result, at the top. Each node shows its share of the total time, and each arrow the number of rows passed on.

Read it in this order:

1. **Most Expensive Nodes**: which operators take the time.
2. **Profile Overview**: how that time is spent.
3. **Statistics**: partitions, bytes scanned, spilling.
4. **Attributes** of the costly node: join condition, filter, columns read.

| Operator | Meaning |
| --- | --- |
| `TableScan` | Reads a table; shows partitions scanned and partitions total |
| `ExternalScan` | Reads files in a stage |
| `Filter` | Removes rows after they were read |
| `JoinFilter` | Removes early the rows that can't match a later join |
| `Join` | Combines two inputs |
| `Aggregate` | `GROUP BY` or `DISTINCT` |
| `Sort`, `SortWithLimit` | `ORDER BY`, without or with `LIMIT` |
| `Flatten` | Expands semi-structured data |

| Time category | What a high share suggests |
| --- | --- |
| Processing | The CPU works: a heavy calculation or too many rows |
| Local Disk IO | Reads and writes on the warehouse disks: cache or local spilling |
| Remote Disk IO | Reads from table storage, or remote spilling |
| Network Communication | Data exchanged between the nodes of the warehouse |
| Synchronization | Processes waiting for one another |
| Initialization | Preparation of the query |

The **Query Insights** pane states some findings in plain words, such as a join without a condition. The same figures are available in SQL with `GET_QUERY_OPERATOR_STATS`, for completed queries of the last 14 days. `EXPLAIN` is different: it shows the plan **without running** the query, so it needs no running warehouse and gives no actual time or spilling.

<!-- section: diagnosis | objectives: 4.1.2 -->
## From the figures to the cause

| Figure | Problem | First correction |
| --- | --- | --- |
| Bytes spilled to **local** storage above zero | Intermediate results don't fit in memory | Process less data at a time, or use a larger warehouse |
| Bytes spilled to **remote** storage above zero | Memory **and** local disk are full: much slower | Larger warehouse, smaller batches |
| Partitions scanned close to partitions total, with a selective filter | Poor pruning | Filter on a column that follows the order of the data; review clustering |
| `Join` outputs far more rows than it receives | Row-multiplying ("exploding") join | Correct or complete the join condition; remove duplicate keys |
| `Aggregate` just above `UnionAll` | `UNION` removes duplicates | `UNION ALL` if duplicates are impossible or accepted |
| High `QUEUED_OVERLOAD_TIME` | Too many queries at the same time | More clusters or a second warehouse |
| High `QUEUED_PROVISIONING_TIME` | The warehouse was starting or being resized | Review auto-suspend; expected after a pause |
| High `TRANSACTION_BLOCKED_TIME` | Waiting for a lock held by other DML | Shorter transactions, fewer concurrent updates |

**Pruning.** Snowflake stores the range of values of each column for every micro-partition, and skips the partitions that can't contain the filtered value. A scan of 40 partitions out of 90,000 is excellent; 88,000 out of 90,000 means that the filter didn't help. Some causes are in the query: no `WHERE` clause, a `LIKE` pattern that starts with `%`, or a function applied to the column in a way that hides its range. Others are in the table: the filtered values are spread over all the partitions.

A query that must return most of the table is **not** a pruning problem. Scanning everything is then the right plan.

**Exploding joins.** Compare the rows on the arrows that enter and leave the `Join` node. If 2 million and 50,000 rows go in and 900 million come out, a condition is missing or the key isn't unique on the expected side. A `DISTINCT` added at the end hides the symptom and keeps the cost.

```sql
SELECT operator_id, operator_type,
       operator_statistics:input_rows  AS input_rows,
       operator_statistics:output_rows AS output_rows
FROM TABLE(GET_QUERY_OPERATOR_STATS(LAST_QUERY_ID()))
WHERE operator_type LIKE '%Join%';
```

> **Exam trap.** Spilling concerns **one** query that needs more memory: scale **up**. Queuing concerns **many** queries that wait: scale **out**. The two answers are always offered together.

<!-- section: result-reuse | objectives: 4.1.3 -->
## When a query result is reused

Snowflake keeps the result of each query for **24 hours**. If the same query comes back and nothing has changed, the stored result is returned **without a warehouse**. Each reuse restarts the 24 hours, up to **31 days** after the first execution.

Reuse requires all of these conditions:

- The text of the query is the same. A different letter case or a new table alias is enough to prevent reuse.
- The data of the tables hasn't changed, and neither have their micro-partitions: reclustering counts as a change.
- The query has no function that must be evaluated again, such as `RANDOM` or `UUID_STRING`, no external function and no hybrid table.
- The settings that affect the result are the same.
- The role has the privileges needed on the tables used. The **user** can be a different one. For a `SHOW` command, the role must be the same.

Even then, reuse isn't guaranteed.

| Situation | Result reused? |
| --- | --- |
| Same text, another user whose role can read the tables | Yes |
| Same text, warehouse suspended or a different warehouse | Yes |
| Same text, one row inserted in the table since | No |
| `select` instead of `SELECT` | No |
| Same text, 30 hours after the last execution | No |

To measure the real speed of a query or of a warehouse size, turn reuse off:

```sql
ALTER SESSION SET USE_CACHED_RESULT = FALSE;
```

You can also **query a stored result** with `RESULT_SCAN`, for instance to filter the output of a `SHOW` command:

```sql
SHOW TABLES;
SELECT "name", "rows" FROM TABLE(RESULT_SCAN(LAST_QUERY_ID())) WHERE "rows" = 0;
```

> **Exam trap.** Suspending the warehouse has no effect on stored results. They belong to the cloud services layer, not to the warehouse.

<!-- section: three-caches | objectives: 4.1.4 -->
## Result cache, warehouse cache, metadata

| | Result cache | Warehouse cache | Metadata |
| --- | --- | --- | --- |
| Holds | Final results | Table data read by earlier queries | Row counts and value ranges |
| Located in | Cloud services | Local disks of the warehouse | Cloud services |
| Shared by | All warehouses | Queries on **that** warehouse only | The whole account |
| Needs a running warehouse | No | Yes | No |
| Lost when | 24 hours pass without reuse, or the data changes | The warehouse is suspended | Doesn't expire: updated with the table |
| Helps | The identical query | Different queries on the same data | `COUNT(*)` without a filter |
| Sign in the profile | `Query Result Reuse` | "Percentage scanned from cache" above zero | `Metadata-based Result` |

The warehouse cache grows with the size of the warehouse. Reducing the size drops the part of the cache held by the resources that are removed.

**Auto-suspend** is therefore a compromise between credits and a warm cache. Snowflake's guidance:

| Workload | Auto-suspend |
| --- | --- |
| Tasks | Immediate |
| Ad hoc, DevOps and data science work | About 5 minutes |
| BI and repeated `SELECT` queries | At least 10 minutes |

A long delay isn't useful if queries are far apart: with one query every 30 minutes and a 10-minute auto-suspend, you pay for the idle time and the cache is still lost.

> **Exam tip.** Second run, same text, no warehouse used: result cache. Second run, a different filter on the same table, faster on the same warehouse: warehouse cache.

<!-- section: choose-correction | objectives: 4.1.5 -->
## Larger, wider, separate or rewritten

| Symptom | Decision | Why |
| --- | --- | --- |
| One complex query is slow, with spilling | **Larger** warehouse (scale up) | More memory, disk and compute for that query |
| Many small queries wait at peak hours | **More clusters** (scale out), Enterprise edition or higher | More queries at once; each one isn't faster |
| Same peak, Standard edition | **Additional warehouses** and queries spread between them | Multi-cluster isn't available |
| Nightly loads slow the dashboards | **Separate warehouses** by workload | Isolation, and a size suited to each |
| Exploding join, useless `UNION`, columns that nobody needs | **Rewrite the query** | More compute would only pay for the waste |
| Selective filter but nearly all partitions scanned | Review the filter, then the clustering | The data layout is the cause |

What to know about resizing:

- It can be done while the warehouse runs. Queries already running **don't benefit**; queued and new ones do.
- Each size generally consumes twice the credits per hour of the one below. If the query then runs twice as fast, it costs the same.
- Small, simple queries gain little from a larger warehouse.
- Test without the result cache, with the same query on several sizes, and return to the smaller size if the gain is weak.

With multi-cluster warehouses, the *Economy* scaling policy saves credits by keeping clusters full, so some queries may still queue. When waiting isn't acceptable, use *Standard* or raise the maximum number of clusters.

The usual order is: check the query, then the pruning, then the warehouse. Paying for a larger warehouse comes first only when the profile shows spilling on a query that is already correct.

> **Exam trap.** Clusters are added for concurrency, not to speed up a single long query. If the scenario has one user and one report, "increase the maximum number of clusters" is wrong.

<!-- section: key-points -->
## Key points

- Snowsight: 14 days. Information Schema: 7 days. Account Usage: 365 days, up to 45 minutes late.
- In the profile, start with the most expensive nodes, then compare partitions scanned and total, rows in and out, and bytes spilled.
- Remote spilling is worse than local spilling; both call for more memory or less data.
- Results live 24 hours, renewed at each reuse, 31 days at most; the text must be identical and the data unchanged.
- The result cache needs no warehouse; the warehouse cache disappears on suspension.
- Up for one heavy query, out for many concurrent ones, separate for workloads that disturb each other, rewrite for a bad join.
