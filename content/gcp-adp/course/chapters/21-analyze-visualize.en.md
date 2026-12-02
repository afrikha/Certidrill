With clean data in BigQuery, the data practitioner answers business questions: writes the SQL, explores in a notebook when SQL isn't enough, and puts the result in front of decision makers in a dashboard. The exam tests SQL you must be able to read (aggregates, joins, window functions, cost control), when to open a Colab Enterprise notebook, how to turn a vague question into a correct query, and the choice between Looker and Data Studio (formerly Looker Studio), down to simple LookML edits.

<!-- section: bigquery-sql | objectives: 2.1.1 -->
## SQL queries in BigQuery for reports

BigQuery runs **GoogleSQL**. Queries reference tables as `` `project.dataset.table` ``. The building blocks of a report query:

| Need | SQL |
| --- | --- |
| Totals per group | `SUM()`, `COUNT()`, `AVG()` with `GROUP BY` |
| Filter rows before aggregation | `WHERE` |
| Filter on an aggregate | `HAVING SUM(amount) > 10000` |
| Group by month | `DATE_TRUNC(order_date, MONTH)`, or `EXTRACT(YEAR FROM order_date)` |
| Combine tables | `JOIN ... ON` (`INNER`, `LEFT`, `FULL`) |
| Break a query into readable steps | `WITH` common table expressions |
| Rank, running totals, previous period, share of total | Window functions: `RANK()`, `ROW_NUMBER()`, `LAG()`, `SUM() OVER (...)` |
| Keep the top row per group | `QUALIFY ROW_NUMBER() OVER (PARTITION BY ... ORDER BY ...) = 1` |
| Subtotals and grand total | `GROUP BY ROLLUP(region, product)` |
| Distinct users on billions of rows, approximate is acceptable | `APPROX_COUNT_DISTINCT(user_id)` |
| Avoid division by zero | `SAFE_DIVIDE(a, b)` returns `NULL` |

```sql
WITH monthly AS (
  SELECT
    DATE_TRUNC(order_date, MONTH) AS month,
    region,
    SUM(amount) AS revenue
  FROM `example-prj.sales.orders`
  WHERE order_date >= '2025-01-01'
  GROUP BY month, region
)
SELECT
  month,
  region,
  revenue,
  RANK() OVER (PARTITION BY month ORDER BY revenue DESC) AS rank_in_month,
  SAFE_DIVIDE(revenue, SUM(revenue) OVER (PARTITION BY month)) AS share_of_month
FROM monthly
ORDER BY month, rank_in_month;
```

**Cost and performance.** On-demand pricing bills the bytes a query scans; BigQuery stores data by column.

- Select only the columns you need: `SELECT *` reads every column.
- `LIMIT` doesn't reduce the bytes scanned on a regular table.
- Filter on the **partitioning** column (for example `order_date`) so BigQuery reads only the matching partitions; **clustering** reduces the blocks read when you filter on the clustered columns.
- Estimate before running: the console shows the bytes to be processed, and `bq query --dry_run` returns the estimate without running. A maximum bytes billed setting makes a query fail instead of exceeding a limit.

```bash
bq query --use_legacy_sql=false --dry_run \
  'SELECT region, SUM(amount) FROM `example-prj.sales.orders` WHERE order_date = "2026-11-01" GROUP BY region'
bq query --use_legacy_sql=false --maximum_bytes_billed=1000000000 \
  --destination_table=reports.daily_revenue --replace \
  'SELECT order_date, SUM(amount) AS revenue FROM `example-prj.sales.orders` GROUP BY order_date'
```

To reuse a result: save it to a destination table, create a **view** (the query runs each time it's read) or a **materialized view** (results precomputed and refreshed by BigQuery, cheaper for repeated aggregates). Recurring reports use scheduled queries (chapter 32).

> **Exam trap.** A filter on an aggregate in `WHERE` is a syntax error; it belongs in `HAVING`. A filter on a window function belongs in `QUALIFY` or an outer query.

<!-- section: notebooks | objectives: 2.1.2 -->
## Analyzing data in notebooks with Colab Enterprise

**Colab Enterprise** is the managed Jupyter notebook service of Google Cloud, part of Gemini Enterprise Agent Platform and embedded in BigQuery Studio. Use a notebook when SQL alone isn't enough: exploratory analysis mixing SQL and Python, statistics, charts with matplotlib or seaborn, a reproducible analysis to share.

| Feature | What to know |
| --- | --- |
| Runtimes | Compute Engine VMs provisioned for you, assigned to one user; no server to manage |
| Runtime templates | Define the machine type, accelerators and disk for runtimes |
| Idle shutdown | Stops an inactive runtime to save cost; the delay can be changed or disabled |
| BigQuery integration | Open a notebook from BigQuery Studio prefilled with a query; SQL cells save their results as a DataFrame; visualization cells chart a DataFrame without code |
| BigQuery DataFrames | A pandas-like Python API (`bigframes.pandas`) whose operations run as SQL in BigQuery, so large tables never need to fit in the runtime's memory |
| Sharing | Notebooks are shared with users, groups or a domain through IAM |
| Scheduling | A notebook can run once or on a recurring schedule; results are stored in Cloud Storage |
| Gemini | Gemini in Colab Enterprise helps write, explain and fix code |

Two ways to bring BigQuery data into a notebook:

```python
%%bigquery revenue_by_region
SELECT region, SUM(amount) AS revenue
FROM `example-prj.sales.orders`
GROUP BY region
```

```python
import bigframes.pandas as bpd

orders = bpd.read_gbq("example-prj.sales.orders")
revenue = orders.groupby("region")["amount"].sum()
revenue.to_pandas().plot(kind="bar", title="Revenue by region")
```

The `%%bigquery` cell magic runs the query and loads the full result into a local pandas DataFrame; BigQuery DataFrames keeps the work in BigQuery and only downloads what you convert with `to_pandas()`.

> **Exam trap.** Loading a multi-terabyte table into pandas runs out of memory on the runtime. When the stem says "the table is too large for the notebook's memory" and the team wants to keep a pandas-style syntax, the answer is BigQuery DataFrames, not a bigger runtime.

<!-- section: business-questions | objectives: 2.1.3 -->
## Analyzing data to answer business questions

Turn the question into four decisions before writing SQL:

1. **Metric**: what is measured (revenue, number of distinct customers, average basket, churn rate) and its exact definition.
2. **Grain**: one row per what (per day, per store, per customer).
3. **Filters**: period, segment, exclusions (test orders, cancelled orders).
4. **Comparison**: against what (previous month, same month last year, other regions, a target).

| Business question | Analysis |
| --- | --- |
| "Which products sell the most?" | `GROUP BY product` with `SUM(quantity)`, ordered, `LIMIT` |
| "Are sales growing?" | Monthly totals and `LAG()` to compare with the previous period |
| "Which customers are at risk?" | Days since last order per customer, `DATE_DIFF(CURRENT_DATE(), MAX(order_date), DAY)` |
| "What share of revenue does each region bring?" | `SUM() OVER ()` as the denominator |
| "Do discounts raise basket size?" | Compare averages of the two groups; `CORR()` for a linear relation (correlation isn't causation) |

```sql
SELECT
  month,
  revenue,
  LAG(revenue, 12) OVER (ORDER BY month) AS revenue_last_year,
  SAFE_DIVIDE(revenue - LAG(revenue, 12) OVER (ORDER BY month),
              LAG(revenue, 12) OVER (ORDER BY month)) AS yoy_growth
FROM `example-prj.reports.monthly_revenue`
ORDER BY month;
```

Pitfalls that produce wrong answers:

- **Join fan-out.** Joining orders to order lines, then summing the order total, counts each order once per line. Aggregate at the right grain first, then join.
- **NULL handling.** `AVG()` and `COUNT(column)` ignore `NULL`s; `COUNT(*)` counts every row.
- **Distinct counts.** "How many customers bought" is `COUNT(DISTINCT customer_id)`, not `COUNT(*)`.
- **Time zones.** `TIMESTAMP` values are UTC; convert with `DATE(ts, 'Europe/Paris')` before grouping by local day.

> **Exam tip.** When two options give a plausible number, check the grain and the filters against the question's wording: "per active customer", "excluding returns" and "last full month" are the details the wrong options miss.

<!-- section: dashboards | objectives: 2.2.1 -->
## Creating, modifying and sharing dashboards

**In Looker**, users explore data in an **Explore** (fields defined in LookML), save a visualization as a Look or a dashboard tile, and assemble tiles into a **dashboard**.

- **User-defined dashboards** are built in the UI (add tiles, text, filters, arrange the layout). **LookML dashboards** are written as code in a LookML project and versioned with Git.
- **Dashboard filters** apply to the tiles you link them to; **cross-filtering** lets a click on one tile filter the others.
- **Sharing**: dashboards live in folders, and folder access (View, or Manage Access, Edit) decides who sees and edits them; users only see data the model and their permissions allow.
- **Delivery**: schedule a dashboard to be sent (for example by email, as PDF or CSV) at a set time or when data changes, and set **alerts** on a tile's value.

**In Data Studio**, a **report** contains pages of charts and controls built on **data sources** (connectors such as BigQuery, Google Sheets, Google Analytics, Cloud SQL).

- Add charts, a **date range control** and **drop-down controls** so viewers filter the report themselves; **blending** combines data from several sources in one chart.
- **Sharing** works like Google Docs: invite people or groups as viewers or editors, or share by link; reports can be embedded in a web page and delivered by scheduled email.
- **Data credentials** of a data source decide whose access is used: **Owner's credentials** let viewers see data they can't query themselves; **Viewer's credentials** make each viewer use their own access (for example their BigQuery permissions).

> **Exam trap.** A Data Studio report on BigQuery with owner's credentials shows the data to every viewer, including people without BigQuery access. If each viewer must see only what they're allowed to query, set the data source to viewer's credentials.

<!-- section: looker-vs-data-studio | objectives: 2.2.2 -->
## Looker or Data Studio

| Requirement | Product |
| --- | --- |
| One governed definition of each metric shared by all teams, a semantic model maintained as code | **Looker** (LookML) |
| Fine-grained data access permissions, operational analytics, alerts and scheduled deliveries | **Looker** |
| Embed analytics in an application, or build custom data applications through APIs | **Looker** |
| Free, quick, self-service reports and ad hoc dashboards | **Data Studio** |
| Many different sources (more than 1,000 connectors), one-off visualizations, reports on a single source or pre-aggregated data | **Data Studio** |
| Data Studio with enterprise administration and technical support | **Data Studio Pro** (paid subscription) |

Looker queries the data in the database (BigQuery and other SQL databases): data stays there and isn't copied into Looker. It can be Google-managed (Looker (Google Cloud core)) or customer-hosted. Data Studio is a no-cost drag-and-drop report editor; Data Studio Pro adds enterprise capabilities and support on top.

> **Exam tip.** "Consistent definitions", "single source of truth", "governed" or "semantic layer" select Looker; "no cost", "quickly", "marketing team builds its own report" select Data Studio.

<!-- section: lookml | objectives: 2.2.3 -->
## Modifying a data model with simple LookML

A **LookML project** is a set of files in a Git repository:

| Object | File | Role |
| --- | --- | --- |
| `connection` | Model | The database connection the model uses |
| `explore` | Model | A starting point for queries, like the `FROM` clause; joins other views |
| `view` | View | Maps to a table or derived table and declares its fields |
| `dimension` | View | A groupable attribute, appears in `GROUP BY` (`type`, `sql`) |
| `dimension_group` | View | Several time dimensions from one column (`timeframes: [date, week, month]`) |
| `measure` | View | An aggregate (`type: count`, `sum`, `average`, `count_distinct`) |
| `derived_table` | View | A query result used as a table; persistent derived tables are rebuilt on a schedule |

```text
view: orders {
  sql_table_name: `example-prj.sales.orders` ;;

  dimension: order_id {
    primary_key: yes
    type: number
    sql: ${TABLE}.order_id ;;
  }

  dimension: status {
    type: string
    sql: ${TABLE}.status ;;
  }

  dimension_group: created {
    type: time
    timeframes: [date, week, month, year]
    sql: ${TABLE}.created_at ;;
  }

  measure: total_revenue {
    type: sum
    sql: ${TABLE}.amount ;;
    value_format_name: usd
    label: "Total revenue"
  }

  measure: order_count {
    type: count
  }
}
```

```text
connection: "bigquery_sales"
include: "/views/*.view.lkml"

explore: orders {
  join: customers {
    type: left_outer
    relationship: many_to_one
    sql_on: ${orders.customer_id} = ${customers.customer_id} ;;
  }
}
```

Simple edits the exam shows: add a measure (`type: sum` over a column), rename a field for users (`label`), explain it (`description`), hide a technical field (`hidden: yes`), format a number (`value_format_name`), add timeframes to a `dimension_group`, or add a `join` with its `sql_on` and `relationship`. `${TABLE}` refers to the view's table; `${field_name}` refers to another LookML field; every SQL expression ends with `;;`.

**Workflow**: switch to **Development Mode** (your own Git branch; your changes are visible only to you), edit, validate the LookML, commit, then **deploy to production**, where every user in Production Mode sees the change.

> **Exam trap.** Editing in Development Mode doesn't change what business users see. If "users still see the old field name", the change hasn't been committed and deployed to production.

<!-- section: key-points -->
## Key points

- Report SQL: `GROUP BY` with `HAVING`, `WITH` steps, window functions (`RANK`, `LAG`, `SUM() OVER`), `QUALIFY`, `SAFE_DIVIDE`; cut cost with fewer columns, partition filters and `--dry_run`, not `LIMIT`.
- Colab Enterprise notebooks in BigQuery Studio mix SQL, Python and charts; BigQuery DataFrames keeps large data in BigQuery; runtimes stop on idle shutdown; notebooks are shared through IAM and can be scheduled.
- Answer a business question by fixing metric, grain, filters and comparison; watch join fan-out, `NULL`s and distinct counts.
- Looker dashboards: tiles from Explores, filters, folders for access, schedules and alerts. Data Studio reports: connectors, controls, Docs-style sharing, owner's or viewer's credentials.
- Looker for governed metrics, permissions and embedding; Data Studio (formerly Looker Studio) for free self-service reports; Data Studio Pro for enterprise support.
- LookML: model (`connection`, `explore`, `join`), view (`dimension`, `dimension_group`, `measure`); edit in Development Mode, then commit and deploy to production.
