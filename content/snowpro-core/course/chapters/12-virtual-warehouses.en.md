A virtual warehouse is the compute that runs your queries, loads and Snowpark code. You choose its size, its type, when it stops and how many clusters it may start. Those four choices decide most of a Snowflake bill, and the exam asks about them in every form: a calculation, a slow query, a queue at nine o'clock, a budget to protect.

<!-- section: size-and-credits | objectives: 1.2.1 -->
## Size, credits and the 60-second minimum

Each step up doubles the compute resources and the credits. These are the hourly rates of a first-generation (Gen1) standard warehouse, for one cluster:

| Size | Credits per hour | Size | Credits per hour |
| --- | --- | --- | --- |
| X-Small | 1 | 2X-Large | 32 |
| Small | 2 | 3X-Large | 64 |
| Medium | 4 | 4X-Large | 128 |
| Large | 8 | 5X-Large | 256 |
| X-Large | 16 | 6X-Large | 512 |

Billing is **per second, with a minimum of 60 seconds each time the warehouse starts**. The meter runs while the warehouse is running, busy or idle. If you leave out the size, `CREATE WAREHOUSE` makes an X-Small.

| What happens on a Large warehouse (8 credits per hour) | Seconds billed |
| --- | --- |
| Runs for 20 seconds, then suspends | 60 |
| Runs for 90 seconds, then suspends | 90 |
| Runs for 90 seconds, suspends, resumes for 10 seconds | 90 + 60 = 150 |
| Runs for 30 minutes without a single query | 1,800, so 4 credits |

When you enlarge a running warehouse, the one-minute minimum applies again, but only to the **added** resources.

For a multi-cluster warehouse, multiply by the clusters that run. A Medium that runs one cluster for 1 hour, then three for 30 minutes, uses 4 × 1 + 4 × 3 × 0.5 = **10 credits**.

A bigger warehouse isn't always more expensive. If a query takes 60 minutes on a Small (2 credits) and 15 minutes on a Large (8 credits per hour, so 2 credits), the price is the same and the answer arrives four times sooner. This holds only while the query keeps scaling; a small query gains nothing.

| Workload | Choice |
| --- | --- |
| Complex joins, large scans, spilling to disk | Try a larger size |
| Short, simple queries | Stay small |
| Loading a few files | Stay small: speed depends on the number and size of files more than on the warehouse |
| Loading hundreds or thousands of files at once | A larger size can load more files in parallel |

> **Exam trap.** Doubling the size of a warehouse to load **one** large file doesn't help much. Split the file first, so that several can load in parallel.

<!-- section: warehouse-types | objectives: 1.2.2 -->
## Standard, Snowpark-optimized and interactive

| Type | Made for | Remember |
| --- | --- | --- |
| **Standard** | Most SQL: queries, loads, transformations | The default type. Two generations: Gen2 uses faster hardware and improves DML and large scans, but has no 5X-Large or 6X-Large |
| **Snowpark-optimized** | Code that needs a lot of memory on one node, such as training a model in a stored procedure | 16 times the memory per node by default; that configuration starts at Medium |
| **Interactive** | Dashboards and data APIs: many simultaneous, short, selective queries that must answer in under a second | Queries are limited to 5 seconds. Meant to stay on: automatic suspension after one hour at the earliest, and one hour billed at least at each start |

```sql
CREATE WAREHOUSE train_wh
  WAREHOUSE_TYPE = 'SNOWPARK-OPTIMIZED'
  WAREHOUSE_SIZE = 'MEDIUM';
```

Choose Snowpark-optimized for **memory**, not because the code is written with Snowpark: ordinary DataFrame code becomes SQL and runs very well on a standard warehouse. Snowpark-optimized warehouses also take longer to start.

You can change the generation of a warehouse, or switch between standard and Snowpark-optimized, with `ALTER WAREHOUSE`, without suspending it.

You may also meet the **adaptive** warehouse (Enterprise, in selected regions). Snowflake manages its resources, so you set no size, cluster count or suspension; you give a maximum performance level, and queries are billed for the work that they do. If a stem gives you a size and a number of clusters, it isn't about this type.

> **Exam trap.** Serverless features (Snowpipe, serverless tasks, automatic clustering) don't use any of your warehouses, whatever their type. Resizing one has no effect on them.

<!-- section: suspend-resume | objectives: 1.2.3 -->
## Suspending, resuming and resizing

| Property | Default | Effect |
| --- | --- | --- |
| `AUTO_SUSPEND` | 600 seconds | Suspends after this time without activity; `0` or `NULL` means never |
| `AUTO_RESUME` | `TRUE` | Starts the warehouse when a statement needs it |
| `INITIALLY_SUSPENDED` | `FALSE` | The warehouse starts as soon as it is created |

```sql
CREATE WAREHOUSE report_wh
  WAREHOUSE_SIZE = 'SMALL'
  AUTO_SUSPEND = 60
  AUTO_RESUME = TRUE
  INITIALLY_SUSPENDED = TRUE;

ALTER WAREHOUSE report_wh SET WAREHOUSE_SIZE = 'LARGE';
ALTER WAREHOUSE report_wh SUSPEND;
```

**How long before suspension?** A running warehouse keeps the table data that it has read in a local cache, and loses that cache when it suspends. Weigh credits against cache:

| Situation | Setting |
| --- | --- |
| Occasional queries, tasks, ad hoc work | Short, for example 60 seconds |
| Analysts who query the same tables every few minutes | Longer than the usual gap, for example 5 to 10 minutes |
| Steady work all day, no delay accepted | Longer still, or never, with a resource monitor as a safeguard |

A value shorter than the gaps in the workload costs more than it saves: each restart is billed for at least 60 seconds and begins with an empty cache.

**What happens to running queries?**

| Action | Queries already running | New queries |
| --- | --- | --- |
| `SUSPEND` | Finish; then the resources stop | Resume it, if `AUTO_RESUME` is on |
| Change of size | Finish on the old size | Use the new size when it is ready |
| `ABORT ALL QUERIES` | Cancelled | Accepted |

You can resize at any time, running or suspended. A suspended warehouse stays suspended: the new size applies when it resumes. Making a warehouse smaller also drops the cache held by the removed resources.

A session needs a current warehouse to run most queries. From weakest to strongest, it comes from the user's `DEFAULT_WAREHOUSE`, the client's configuration file, the connection parameters, then `USE WAREHOUSE`.

> **Exam trap.** Suspending a warehouse empties its local cache, but not the **result cache**, which lives in cloud services. An identical query can still get its result, with the warehouse suspended and no credit for compute.

<!-- section: multi-cluster | objectives: 1.2.4 -->
## Multi-cluster warehouses

With **Enterprise or higher**, one warehouse can run several clusters of the same size. This is scaling **out**, for more simultaneous users. It doesn't speed up a single slow query, because a query runs on one cluster.

| Setting | Mode | Use it when |
| --- | --- | --- |
| Minimum = maximum, above 1 | **Maximized**: all clusters start together | The number of users is high and stable |
| Minimum lower than maximum | **Auto-scale**: clusters start and stop with the load | The load varies during the day |

In auto-scale mode, the policy sets the pace:

| `SCALING_POLICY` | Starts a cluster | Favors |
| --- | --- | --- |
| `STANDARD` (default) | As soon as queries queue, or are expected to | Little or no waiting |
| `ECONOMY` | Only if the load should keep it busy for at least 6 minutes | Credits; some queries may wait |

```sql
CREATE WAREHOUSE bi_wh
  WAREHOUSE_SIZE = 'SMALL'
  MIN_CLUSTER_COUNT = 1
  MAX_CLUSTER_COUNT = 4
  SCALING_POLICY = 'STANDARD'
  AUTO_SUSPEND = 300;
```

This warehouse uses between 2 and 8 credits per hour while it runs. A change of size applies to every cluster. Extra clusters stop when the load falls; automatic suspension then stops the whole warehouse, when only the minimum number of clusters runs and nothing happens.

The largest possible `MAX_CLUSTER_COUNT` depends on the size: 300 for X-Small, Small and Medium, 160 for Large, 80 for X-Large, 40 for 2X-Large, 20 for 3X-Large and 10 above that. Snowsight offers up to 10; use SQL to go further.

| Symptom | Answer |
| --- | --- |
| Queries queue at peak hours, each one is fast alone | More clusters (auto-scale) |
| One query is slow, nothing queues | Improve the query, then a larger size |
| Peak hours on Standard Edition | Separate warehouses, or a larger size |
| Queuing, and cost matters more than delay | Auto-scale with `ECONOMY` |

> **Exam trap.** The scaling policy does nothing in maximized mode, because all the clusters are already running.

<!-- section: isolation-limits | objectives: 1.2.5 -->
## Isolating workloads and limiting queries

Warehouses share data, not compute. Give each type of work its own warehouse: the nightly load can't slow the dashboards, each one has a suitable size and suspension, and the cost of each team can be read directly.

```sql
CREATE WAREHOUSE load_wh   WAREHOUSE_SIZE = 'MEDIUM' AUTO_SUSPEND = 60;
CREATE WAREHOUSE adhoc_wh  WAREHOUSE_SIZE = 'XSMALL' AUTO_SUSPEND = 60
  STATEMENT_TIMEOUT_IN_SECONDS = 900
  STATEMENT_QUEUED_TIMEOUT_IN_SECONDS = 120;
```

| Parameter | Default | What it limits |
| --- | --- | --- |
| `STATEMENT_TIMEOUT_IN_SECONDS` | 172,800 (2 days) | Total time of a statement, waiting included, before Snowflake cancels it |
| `STATEMENT_QUEUED_TIMEOUT_IN_SECONDS` | 0 (no limit) | Time spent waiting in the queue |
| `MAX_CONCURRENCY_LEVEL` | 8 | How much work a cluster accepts at the same time before queries queue |

The two timeouts can also be set for the account, a user or a session. If the session and the warehouse have different values, the **lowest** non-zero value applies.

`MAX_CONCURRENCY_LEVEL` isn't an exact number of queries: small ones count for less than large ones. Lower it to give more resources to each query; expect more queuing, or more clusters in auto-scale mode.

Privileges on a warehouse are separate:

| Privilege | Allows |
| --- | --- |
| `USAGE` | Run queries; the warehouse can resume automatically for them |
| `OPERATE` | Suspend, resume, abort queries |
| `MODIFY` | Change properties, size included |
| `MONITOR` | See queries and usage |

To limit **credits** over a period, use a resource monitor. A statement timeout stops one long query; it doesn't cap a budget.

> **Exam tip.** In the warehouse activity chart, *queued* load means too much work for the clusters available: scale out or separate. *Queued (provisioning)* only means that the warehouse is starting. *Blocked* means waiting for a lock held by another transaction: a larger warehouse won't help.

<!-- section: key-points -->
## Key points

- Credits double with each size; billing is per second with 60 seconds minimum at each start.
- Scale up for one heavy query, out for many users. Multi-cluster needs Enterprise.
- Defaults: X-Small, suspension after 600 seconds, automatic resume, started at creation, one cluster.
- Suspension and resizing let running queries finish. Suspension empties the warehouse cache, not the result cache.
- `STANDARD` avoids queues; `ECONOMY` waits for 6 minutes of work.
- One warehouse per workload, a statement timeout for runaway queries, a resource monitor for the budget.
