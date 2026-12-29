A Snowflake bill is the sum of a few components that follow different rules. The exam checks that you can say which component a feature belongs to, which tool can limit it, and which view shows it.

<!-- section: bill-components | objectives: 2.4.1 -->
## What a bill is made of

| Component | What is measured | Example |
| --- | --- | --- |
| **Virtual warehouses** | Credits while a warehouse **runs**, per second, with a 60-second minimum at each start | Queries, loads with `COPY INTO` |
| **Serverless features** | Credits for compute that Snowflake manages, on separate lines | Snowpipe, Automatic Clustering, search optimization, materialized view maintenance, serverless tasks |
| **Compute pools** | Credits while the nodes run | Snowpark Container Services, notebooks |
| **AI services** | Credits, mainly from tokens | Cortex AI Functions |
| **Cloud services** | Credits for coordination work: compilation, metadata, authentication | `SHOW` commands, very small frequent queries |
| **Storage** | A flat rate per terabyte, on the **average of daily bytes** in the month | Tables, Time Travel, Fail-safe, files in internal stages |
| **Data transfer** | Bytes that **leave** for another region or another cloud | Unload to a remote bucket; replication, billed to the **target** account |

Rules worth knowing by heart:

- a **suspended** warehouse uses no credit. A running warehouse is billed even with no query;
- storage counts **compressed** bytes, and includes Time Travel and Fail-safe history. Transient and temporary tables have no Fail-safe;
- loading data **into** Snowflake has no transfer charge from Snowflake. Transfer inside the same region is free.

**The cloud services adjustment.**

Cloud services are billed only for the part that exceeds **10% of the daily warehouse credits**. The calculation is made for each day, in UTC. Serverless credits do not count in the 10%.

| Day | Warehouses | Cloud services | Adjustment | Billed |
| --- | --- | --- | --- | --- |
| Monday | 100 | 8 | −8 | 100 |
| Tuesday | 100 | 15 | −10 | 105 |
| Sunday | 0 | 3 | 0 | 3 |

The adjustment is the smaller of the two numbers: 10% of the warehouse credits, or the cloud services used. An unused allowance is not carried to the next day.

> **Exam trap.** On a day with no warehouse activity, 10% of zero is zero: all cloud services credits are billed. A monthly average hides this.

<!-- section: resource-monitors | objectives: 2.4.2 -->
## Resource monitors: stop warehouses

A **resource monitor** counts the credits of warehouses over an interval and acts at thresholds.

```sql
USE ROLE ACCOUNTADMIN;
CREATE RESOURCE MONITOR etl_limit WITH
  CREDIT_QUOTA = 400
  FREQUENCY = MONTHLY
  START_TIMESTAMP = IMMEDIATELY
  TRIGGERS ON 75 PERCENT DO NOTIFY
           ON 90 PERCENT DO SUSPEND
           ON 100 PERCENT DO SUSPEND_IMMEDIATE;

ALTER WAREHOUSE etl_wh SET RESOURCE_MONITOR = etl_limit;
```

| Action | Effect |
| --- | --- |
| `NOTIFY` | Sends a notification and changes nothing else |
| `SUSPEND` | Notifies, lets **running statements finish**, then suspends |
| `SUSPEND_IMMEDIATE` | Notifies, **cancels** running statements and suspends |

| Property | What to remember |
| --- | --- |
| Quota | In credits, reset at each interval |
| Frequency | Daily, weekly, monthly, yearly or never. Monthly by default. Resets happen at 00:00 UTC |
| Level | **One** monitor for the account, plus monitors for warehouses |
| Assignment | A monitor can cover many warehouses. A warehouse belongs to **one** warehouse monitor only |
| Creation | `ACCOUNTADMIN` only. It can then grant `MONITOR` and `MODIFY` to other roles |

An account monitor and a warehouse monitor act independently: the first one to reach its threshold suspends the warehouse. Suspended warehouses can run again when the next interval starts, when the quota or threshold is raised, or when the monitor is removed.

What a resource monitor **cannot** do:

- cover serverless features, AI services or compute pools;
- stop at the exact number. Usage can go beyond the quota while warehouses suspend, so place `SUSPEND` below 100%;
- reflect the bill exactly. It counts the cloud services of the warehouses **without** the 10% adjustment;
- work before it is **assigned**, or without any action.

> **Exam trap.** Snowpipe and Automatic Clustering doubled the bill, and the resource monitor stayed silent. That is normal: it sees warehouses only. Use a budget.

<!-- section: budgets | objectives: 2.4.3 -->
## Budgets: follow everything, serverless included

A **budget** sets a monthly spending limit in credits and warns when the **forecast** says the limit will be exceeded, by default from 110 % of the limit. You can change this threshold.

| | Resource monitor | Budget |
| --- | --- | --- |
| Scope | Warehouses | Warehouses, serverless features, compute pools, AI services |
| Interval | Your choice | Calendar month |
| Reaction | Notifies **and can suspend** | **Notifies**. Does not suspend by itself |
| Trigger | Credits already used | Expected spending at the end of the month |

Two kinds exist:

- the **account budget** follows all the credit usage of the account. Activate it first;
- a **custom budget** follows a group of objects, added one by one or **through a tag**. Adding a schema or a database includes the supported objects it contains.

An object can be counted in several custom budgets when they follow its tags. A tag change can take up to 6 hours to be taken into account.

Notifications go to email, to a cloud queue or to a webhook for a messaging tool. A budget can also call a **stored procedure** at a threshold. This is how you build an automatic reaction, such as suspending a task, that the budget does not offer directly.

By default, the usage data of a budget can be up to 6.5 hours old. A budget is therefore a warning system, not an emergency stop.

> **Exam tip.** "Prevent", "stop" or "suspend" with a warehouse: resource monitor. "Be warned" or "serverless included" or "by project": budget.

<!-- section: usage-views | objectives: 2.4.4 -->
## ACCOUNT_USAGE or the Information Schema

Both contain views with similar names. Three differences decide.

| | `SNOWFLAKE.ACCOUNT_USAGE` | `INFORMATION_SCHEMA` |
| --- | --- | --- |
| Where | One schema in the shared `SNOWFLAKE` database, for the whole account | One schema in **each database** |
| Dropped objects | **Included** | Not included |
| Latency | **45 minutes to 3 hours** for most views | None |
| Retention of history | **1 year** | 7 days to 6 months, depending on the function |

| Requirement | Answer |
| --- | --- |
| Queries of the last ten minutes | `TABLE(INFORMATION_SCHEMA.QUERY_HISTORY())` |
| Failed sign-ins over the last eight months | `ACCOUNT_USAGE.LOGIN_HISTORY` |
| Tables dropped last month | `ACCOUNT_USAGE.TABLES`, where `deleted` is not null |
| Credits per warehouse over a year | `ACCOUNT_USAGE.WAREHOUSE_METERING_HISTORY` |
| Billed cloud services per day, adjustment included | `ACCOUNT_USAGE.METERING_DAILY_HISTORY` |
| Usage of **all accounts** of the organization | `SNOWFLAKE.ORGANIZATION_USAGE` |

```sql
SELECT warehouse_name, SUM(credits_used) AS credits
FROM SNOWFLAKE.ACCOUNT_USAGE.WAREHOUSE_METERING_HISTORY
WHERE start_time >= DATEADD('day', -30, CURRENT_TIMESTAMP())
GROUP BY warehouse_name
ORDER BY credits DESC;
```

`ACCOUNTADMIN` can read these views and opens them to other roles: grant `IMPORTED PRIVILEGES` on the database, or only a narrower database role such as `USAGE_VIEWER` (consumption), `GOVERNANCE_VIEWER`, `OBJECT_VIEWER` or `SECURITY_VIEWER`:

```sql
GRANT DATABASE ROLE SNOWFLAKE.USAGE_VIEWER TO ROLE finops;
```

> **Exam trap.** A query that ended two minutes ago is missing from `ACCOUNT_USAGE.QUERY_HISTORY`. This is latency, not a privilege problem.

<!-- section: attribution-alerts | objectives: 2.4.5 -->
## Attribute costs and get warned

Choose the method from the way teams share compute:

| Situation | Method |
| --- | --- |
| Each team has its own warehouse | **Tag the warehouse** (`cost_center`), then join `TAG_REFERENCES` with `WAREHOUSE_METERING_HISTORY` |
| Several teams share one warehouse | **Tag the users**, then add up `QUERY_ATTRIBUTION_HISTORY` by user |
| One application runs queries for several teams | Set a **query tag** in each session, then group by it |

```sql
ALTER WAREHOUSE finance_wh SET TAG gov.tags.cost_center = 'finance';

ALTER SESSION SET QUERY_TAG = 'team=marketing;job=weekly_report';

SELECT query_tag, SUM(credits_attributed_compute) AS credits
FROM SNOWFLAKE.ACCOUNT_USAGE.QUERY_ATTRIBUTION_HISTORY
WHERE start_time >= DATEADD('month', -1, CURRENT_DATE())
GROUP BY query_tag;
```

`QUERY_ATTRIBUTION_HISTORY` gives the warehouse credits of each query. It **excludes idle time**, and leaves out very short queries (about 100 ms or less), so the sum is lower than the credits of the warehouse. Decide how teams share the difference. Its latency can reach 8 hours.

A dedicated warehouse per team is the simplest attribution, and it also isolates performance. The price is more idle time when each warehouse is little used.

**Alerts** check a condition of your own. An **alert** is a schema object with a schedule, a condition and an action:

```sql
CREATE ALERT ops.mon.heavy_day
  WAREHOUSE = admin_wh
  SCHEDULE = 'USING CRON 0 8 * * * UTC'
  IF (EXISTS (
    SELECT 1 FROM SNOWFLAKE.ACCOUNT_USAGE.WAREHOUSE_METERING_HISTORY
    WHERE start_time >= DATEADD('day', -1, CURRENT_TIMESTAMP())
    GROUP BY warehouse_name HAVING SUM(credits_used) > 50))
  THEN CALL SYSTEM$SEND_EMAIL('ops_mail', 'ops@example.com', 'Heavy warehouse', 'Over 50 credits in a day');

ALTER ALERT ops.mon.heavy_day RESUME;
```

A new alert is **suspended**: without `RESUME`, it never runs. If you omit `WAREHOUSE`, the alert uses serverless compute. Snowsight also detects **cost anomalies**, days when consumption leaves the expected range, with no condition to write.

Finally, reduce the cause: short automatic suspension, `STATEMENT_TIMEOUT_IN_SECONDS` against runaway queries, and `CREATE WAREHOUSE` or `MODIFY` granted to few roles.

<!-- section: key-points -->
## Key points

- Warehouses, serverless features, compute pools, AI and cloud services are billed in credits; storage per terabyte; transfer when data leaves the region or cloud.
- Cloud services are billed above 10% of the **daily** warehouse credits.
- Resource monitor: warehouses only, can suspend, created by `ACCOUNTADMIN`.
- Budget: monthly, includes serverless and AI, warns on a forecast, does not suspend by itself.
- `ACCOUNT_USAGE`: one year, dropped objects, delay. Information Schema: immediate, short history, existing objects only.
- Dedicated warehouse: tag it. Shared warehouse: tag users or queries, and use `QUERY_ATTRIBUTION_HISTORY`, which leaves out idle time.
- An alert must be resumed after its creation.
