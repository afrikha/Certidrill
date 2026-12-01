Preparing data for visualization means making the warehouse fast, cheap and safe for the people and tools that read it: connecting BI tools with the right identity, precomputing what dashboards ask for again and again, using the BigQuery features built for BI (BI Engine, materialized views, caching), finding why a query is slow, and protecting sensitive data with IAM, row-level and column-level security, dynamic data masking and Sensitive Data Protection. Product names: Looker Studio is now **Data Studio** (and Data Studio Pro), Looker stays Looker, and Cloud DLP is part of **Sensitive Data Protection** (the API is still the DLP API).

<!-- section: connecting-tools | objectives: 4.1.1 -->
## Connecting visualization tools to BigQuery

| Tool | Connection | Typical use |
| --- | --- | --- |
| **Data Studio** | Native BigQuery connector; data source credentials are the owner's or the viewer's | Self-service dashboards and reports, free tier; Data Studio Pro adds team workspaces and administration |
| **Looker** | Database connection to BigQuery with a service account (or OAuth per user), semantic model in LookML | Governed metrics defined once, embedded analytics, persistent derived tables |
| **Connected Sheets** | Google Sheets connected to BigQuery tables, queries run in BigQuery | Business users pivoting billions of rows from a spreadsheet |
| **Third-party BI** (Tableau, Power BI and others) | Google-provided JDBC and ODBC drivers or the tool's native connector, using the BigQuery API and Storage Read API | Existing enterprise BI estate |
| **Notebooks and custom apps** | BigQuery client libraries, Storage Read API for large result sets | Data science, embedded charts |

Identity decides both security and cost:

| Data Studio credentials | Effect |
| --- | --- |
| **Owner's credentials** | Every viewer sees the data the report owner can see; queries run as the owner. Simple sharing, but row-level security and per-user audit are lost |
| **Viewer's credentials** | Each viewer needs BigQuery access; row access policies, masking and audit apply per user |

A service account used by Looker or a BI server needs `roles/bigquery.jobUser` on the project that runs (and pays for) the queries and `roles/bigquery.dataViewer` on the datasets it reads; reading large results through the Storage Read API also requires `roles/bigquery.readSessionUser`.

> **Exam trap.** "Each sales manager must see only their region in the shared dashboard" fails with owner's credentials, because every query runs as the owner. Use viewer's credentials (or a Looker connection with per-user OAuth or user attributes) together with row access policies.

<!-- section: precalculating | objectives: 4.1.2 -->
## Precalculating fields

Dashboards recompute the same joins, aggregations and derived columns on every refresh. Precompute them once, close to the data:

| Technique | Freshness | Maintenance | Use it when |
| --- | --- | --- | --- |
| **Materialized view** | Automatic, incremental refresh; queries combine the view with base-table changes | None | Aggregations and supported joins over one or a few tables |
| **Scheduled query into a summary table** | As scheduled | Schedule, full or `MERGE` logic | Complex SQL not supported in materialized views, daily snapshots |
| **Dataform incremental table** | Each pipeline run | SQLX in version control, assertions | Derived columns and aggregates that are part of the transformation pipeline |
| **Derived columns in the pipeline** (Dataflow, Spark) | At ingestion | Pipeline code | Enrichment that needs lookups or code (geocoding, parsing) |
| **Looker persistent derived table (PDT)** and aggregate awareness | Per datagroup or trigger | LookML | Looker-only workloads, roll-up tables picked automatically by Looker |
| **Data Studio calculated field** | Computed at query time | Report | Simple per-report formulas; not a performance technique |

Typical precalculated fields: business keys and flags (`is_returning_customer`), date parts and fiscal periods, currency-converted amounts, sessionization, running totals and ranks from window functions, and daily or hourly aggregates at the grain the dashboard shows.

```sql
CREATE MATERIALIZED VIEW retail.mv_daily_store_sales
OPTIONS (enable_refresh = TRUE, max_staleness = INTERVAL "1:0:0" HOUR TO SECOND)
AS
SELECT DATE(order_ts) AS order_date, store_id,
       COUNT(*) AS orders, SUM(total_amount) AS revenue
FROM retail.orders
GROUP BY order_date, store_id;
```

> **Exam tip.** "Logic used in many reports must be defined once and stay consistent" points to the semantic layer (LookML in Looker) or a curated table or view in BigQuery, not to calculated fields copied into each Data Studio report.

<!-- section: bi-features | objectives: 4.1.3 -->
## BigQuery features for business intelligence

**BI Engine** is an in-memory analysis service that caches the parts of columns and partitions that queries use and runs them on a vectorized engine. It requires a capacity reservation with a supported BigQuery edition, created per project and region with a memory size. Any tool using the BigQuery API or the JDBC and ODBC drivers benefits without change. **Preferred tables** restrict acceleration to listed tables so that ad hoc queries do not evict dashboard data.

| BI Engine accelerates | BI Engine does not accelerate |
| --- | --- |
| Filters and aggregations on a fact table, `INNER` and `LEFT OUTER` joins of a large fact table with up to four small dimension tables (each under 5 million rows and small in size) | External and BigLake tables, JSON and `RANGE` data, wildcard tables |
| Dashboard queries returning small results (under 1 MiB recommended) | Queries writing to a permanent table, transactions, CDC upsert tables, BigQuery ML, search and vector search functions |
| Materialized views when both the view and its base table are preferred tables | JavaScript UDFs, remote functions, recursive queries, tables with row-level security |

Stages that BI Engine cannot accelerate fall back to regular slots without failing the query.

**Materialized views** keep precomputed results. **Incremental** materialized views (the default) support a limited SQL set but always return fresh data and enable **smart tuning**: BigQuery rewrites a query on the base table to read the view when the view can answer it. **Non-incremental** views (`allow_non_incremental_definition = true`) accept most SQL but recompute fully and require `max_staleness`. `max_staleness` (between 30 minutes and 3 days) lets BigQuery return the last refresh without reading recent changes, cutting cost. A materialized view cannot be built on another materialized view or on most external tables (referencing a logical view is in Preview, so not an exam answer), and its query cannot be changed after creation.

| Requirement | Feature |
| --- | --- |
| Sub-second dashboards over a few hot tables | BI Engine reservation with preferred tables |
| Same aggregation queried by many reports, data changes continuously | Incremental materialized view (smart tuning) |
| Slightly stale results are acceptable, lowest cost | Materialized view with `max_staleness` |
| Identical query rerun with unchanged data | Query result cache (no charge, best effort, about 24 hours, per user, project and exact query text; cross-user caching needs Enterprise or Enterprise Plus; not used for tables with row-level security, and column-level security or masking may prevent it) |
| Complex logic (outer joins, analytic functions) refreshed daily | Scheduled query or Dataform table |
| Isolate dashboard slots from ETL | Separate reservation assigned to the BI project |

> **Exam trap.** A logical view does not store data: it speeds nothing up and only hides SQL and controls access. "Reduce cost and latency of a repeated aggregation" is a materialized view or a summary table, not a view.

<!-- section: troubleshooting | objectives: 4.1.4 -->
## Troubleshooting poor performing queries

Start with evidence: the **execution graph** (query plan) in the console shows stages, slot time, bytes shuffled and records per step; **query performance insights** flag slot contention, insufficient shuffle quota, data input scale changes and partition skew; `INFORMATION_SCHEMA.JOBS` lists the most expensive and slowest queries across a project or organization.

```sql
SELECT user_email, query, total_bytes_processed, total_slot_ms,
       TIMESTAMP_DIFF(end_time, start_time, SECOND) AS seconds
FROM `region-eu`.INFORMATION_SCHEMA.JOBS
WHERE creation_time > TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 7 DAY)
  AND job_type = 'QUERY'
ORDER BY total_slot_ms DESC
LIMIT 20;
```

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Many bytes scanned | `SELECT *`, no partition filter, filter on a non-partition column | Select only needed columns, filter the partitioning column directly, cluster on filter columns, `require_partition_filter` |
| `LIMIT 10` still scans the whole table | `LIMIT` does not reduce bytes read on non-clustered tables | Use partition filters or table preview |
| One stage much slower than others, few workers busy | Data skew on a join or `GROUP BY` key (a dominant value or `NULL`) | Filter or handle the hot key separately, pre-aggregate before joining |
| Large shuffle in a join | Joining two big tables, or joining before filtering | Filter and aggregate first, denormalize with nested fields, declare `NOT ENFORCED` keys |
| `ORDER BY` stage exceeds resources | Global sort of a large result | Sort only the final small result, add `LIMIT` with `ORDER BY` |
| Exact distinct count slow | `COUNT(DISTINCT)` on huge data | `APPROX_COUNT_DISTINCT` when approximate results are acceptable |
| Query waits before running | Slot contention in a reservation | More baseline or autoscaling slots, separate reservations, batch priority for non-urgent jobs |
| Self-join to compute running values | Quadratic row explosion | Window functions |
| Repeated JavaScript UDF calls | UDF overhead | SQL functions or built-in functions |

Use a **dry run** (`bq query --dry_run`) to estimate bytes before running and **maximum bytes billed** to fail queries that would exceed a ceiling.

```bash
bq query --use_legacy_sql=false --dry_run 'SELECT store_id, SUM(total_amount) FROM retail.orders WHERE DATE(order_ts) = "2026-11-01" GROUP BY store_id'
bq query --use_legacy_sql=false --maximum_bytes_billed=10000000000 'SELECT ...'
```

> **Exam trap.** A slow query in an editions reservation that scans few bytes is usually limited by slots or by skew, not by bytes. Partitioning helps cost; slot capacity, skew fixes and precomputation help latency.

<!-- section: security-masking | objectives: 4.1.5 -->
## Security, data masking, IAM and Sensitive Data Protection

| Need | Control |
| --- | --- |
| Run queries and pay for them | `roles/bigquery.jobUser` (or `roles/bigquery.user`) on the project |
| Read a dataset or table | `roles/bigquery.dataViewer` on the dataset or table |
| Share query results without access to the source tables | Authorized view (or authorized dataset, authorized routine) |
| Filter rows by user or group | Row access policy (`CREATE ROW ACCESS POLICY ... FILTER USING`) |
| Hide a column entirely | Policy tag with column-level access control; readers need Fine-Grained Reader on the tag |
| Show a masked value instead of an error | Dynamic data masking: data policy with a masking rule on a policy tag or directly on a column; users get BigQuery Masked Reader |
| Find PII in tables and buckets | Sensitive Data Protection discovery and inspection |
| Transform PII permanently (pseudonymize, tokenize) | Sensitive Data Protection de-identification in the pipeline (masking, redaction, deterministic encryption, format-preserving encryption, date shifting, bucketing) |

```sql
CREATE ROW ACCESS POLICY emea_only
ON retail.orders
GRANT TO ('group:emea-analysts@example.com')
FILTER USING (region = 'EMEA');
```

**Dynamic data masking rules**: custom masking routine, date year mask, default masking value, email mask, first four characters, hash (SHA-256), random hash, last four characters, nullify. When several data policies apply to the same user, BigQuery uses the first matching rule in this order: custom routine, random hash, SHA-256, email mask, last four, first four, date year mask, default value, nullify. SHA-256 hashing keeps joins possible on masked columns across queries; random hash is salted per query, so it joins only within one query (and only when the data policies are in the same project), and it works only with data policies set directly on columns, not with policy tags; nullify and default value break joins. A user with Data Catalog Fine-Grained Reader on the policy tag sees clear values; a user with Masked Reader sees masked values; a user with neither gets an access error on the column.

| Approach | Data stored | Who sees clear data |
| --- | --- | --- |
| Dynamic masking or column-level security | Clear text in BigQuery | Principals with Fine-Grained Reader |
| De-identification with Sensitive Data Protection at ingestion | Tokens or masked values | Nobody, or only holders of the key (reversible deterministic or format-preserving encryption) |
| Authorized view omitting columns | Clear text in source | Users of the source dataset only |

> **Exam trap.** BI Engine does not accelerate tables with row-level security, and owner's credentials in Data Studio bypass per-user row filtering. When a stem combines "per-user row security" with "dashboard", check the credentials mode first.

> **Exam tip.** "Analysts need to join on customer email without seeing it" points to a hash (SHA-256) masking rule or deterministic tokenization, because the masked values stay consistent; nullify or default-value masking breaks the join.

<!-- section: key-points -->
## Key points

- Data Studio (ex-Looker Studio) uses owner's or viewer's credentials; per-user security needs viewer's credentials. Looker uses a connection and LookML; third-party tools use the JDBC and ODBC drivers.
- BI service accounts need Job User on the billing project and Data Viewer on the datasets.
- Precompute with materialized views, scheduled queries, Dataform tables or Looker PDTs; calculated fields in reports are not a performance fix.
- BI Engine needs an edition reservation, accelerates star joins with small dimensions, and skips external tables, row-level security, BigQuery ML and vector search; use preferred tables to protect dashboard memory.
- Incremental materialized views stay fresh and enable smart tuning; `max_staleness` trades freshness for cost; logical views do not speed queries up.
- Troubleshoot with the execution graph, query performance insights and `INFORMATION_SCHEMA.JOBS`; fix bytes with pruning and projection, latency with slots, skew fixes and precomputation.
- Security stack: IAM, authorized views, row access policies, policy tags, dynamic masking (rule precedence, hashing keeps joins), Sensitive Data Protection for discovery and de-identification.
