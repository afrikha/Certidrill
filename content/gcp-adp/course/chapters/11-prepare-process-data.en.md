Before data can be analyzed, it has to be moved into Google Cloud, checked and cleaned. The exam tests four decisions here: where the transformation happens (ETL, ELT or ETLT), which tool moves the files (`gcloud storage`, Storage Transfer Service or Transfer Appliance), how you measure the quality of a dataset, and which product cleans it (BigQuery SQL, Dataform, Cloud Data Fusion or Dataflow). Each decision usually turns on one fact of the stem: data volume and bandwidth, the team's skills, batch or streaming, or the amount of effort accepted.

<!-- section: etl-elt-etlt | objectives: 1.1.1 -->
## ETL, ELT and ETLT

The three letters are the same (extract, transform, load); what changes is **where** the transformation runs.

| Methodology | Order | Where the transformation runs | Typical Google Cloud tools |
| --- | --- | --- | --- |
| **ETL** | Extract, transform, then load | In a processing engine before the warehouse | Dataflow, Cloud Data Fusion, Managed Service for Apache Spark (formerly Dataproc) |
| **ELT** | Extract, load raw data, then transform | Inside BigQuery, with SQL | BigQuery load jobs or BigQuery Data Transfer Service, then Dataform, scheduled queries or views |
| **ETLT** | Extract, light transform, load, then the main transform | A light step before loading (masking, format fixes, dropping bad records), the heavy step in BigQuery | Dataflow or Cloud Data Fusion for the first T, Dataform or SQL for the second |

When each one fits:

| Requirement in the stem | Methodology |
| --- | --- |
| Analysts know SQL, BigQuery is the destination, the raw data should stay available for reprocessing | **ELT** |
| Data must be heavily reshaped, enriched or aggregated before it lands, or the target isn't BigQuery (Cloud SQL, Bigtable) | **ETL** |
| Streaming events need parsing and windowing before they're written | **ETL** with Dataflow |
| Personal data (card numbers, emails) must be masked or removed **before** it reaches the warehouse, but the business logic stays in SQL | **ETLT** |
| No-code team, many sources, visual pipeline | ETL with Cloud Data Fusion |

ELT is the default on Google Cloud for analytics: BigQuery separates storage and compute, scales the transformation and keeps the raw layer, so a business rule can be changed and the data rebuilt without extracting it again. ETL keeps the warehouse cleaner and is needed when the data must be transformed in flight.

> **Exam trap.** "Sensitive columns must never be stored in BigQuery in clear text" rules out pure ELT: loading raw data first would store the sensitive values. Transform (mask or tokenize) before the load, which makes the pipeline ETL or ETLT.

<!-- section: transfer-tools | objectives: 1.1.2 -->
## Choosing a data transfer tool

| Source and situation | Tool |
| --- | --- |
| A few files or less than about 1 TB from a workstation or server, one-off | `gcloud storage cp` or `gcloud storage rsync` |
| Amazon S3, Azure Blob Storage, S3-compatible storage, a URL list or another Cloud Storage bucket, any size | **Storage Transfer Service** (agentless) |
| On-premises file system (POSIX) or HDFS, more than about 1 TB, good network | **Storage Transfer Service** with transfer agents in an agent pool |
| Tens or hundreds of terabytes, little or no bandwidth, upload would take more than a week | **Transfer Appliance** (offline) |
| SaaS or advertising data (Google Ads, YouTube, Salesforce), other warehouses (Amazon Redshift, Teradata, Snowflake) into BigQuery on a schedule | **BigQuery Data Transfer Service** (chapter 12) |
| Operational database (MySQL, PostgreSQL, SQL Server, Oracle) into Cloud SQL or AlloyDB | **Database Migration Service** (chapter 12) |

**Storage Transfer Service** is a managed service: no VM to run, retries and integrity checks included. A transfer job can run once, on a schedule or event-driven (it reacts to new objects in a Cloud Storage bucket, Amazon S3 or Azure Blob Storage). Options decide what happens at both ends: include or exclude prefixes, overwrite always, never or only when different, delete source files after transfer, or delete destination files that no longer exist at the source (a mirror). For file systems and HDFS you install agents on machines that can read the data; they are grouped in an agent pool.

```bash
# One-time copy between buckets
gcloud transfer jobs create gs://example-raw gs://example-archive/2026/
# Daily copy from Amazon S3, credentials in a local file
gcloud transfer jobs create s3://example-exports gs://example-landing \
  --source-creds-file=./aws-creds.json --schedule-repeats-every=1d
# On-premises file system through an agent pool
gcloud transfer jobs create posix:///data/exports/ gs://example-landing \
  --source-agent-pool=onprem-pool
```

**Transfer Appliance** is a physical storage server that Google ships to you. You copy the data to it (NFS share), seal it, ship it back, and Google uploads the data into your Cloud Storage bucket, then wipes the device. The TA40 holds up to 40 TB and the TA300 up to 300 TB; data is encrypted with AES-256 and can use a customer-managed key from Cloud KMS. Google's own example: 300 TB over a 100 Mbps link takes about 9 months, against under 25 days to capture on an appliance plus about 10 business days to reach Cloud Storage.

Quick estimate of network time: 1 TB over 100 Mbps takes about 22 hours, over 1 Gbps about 2.2 hours. Multiply by the volume and compare with the deadline.

> **Exam trap.** Storage Transfer Service, Transfer Appliance and BigQuery Data Transfer Service have similar names and different jobs. Files to Cloud Storage over the network: Storage Transfer Service. Files to Cloud Storage without usable bandwidth: Transfer Appliance. Recurring loads into BigQuery tables: BigQuery Data Transfer Service.

> **Exam tip.** Storage Transfer Service and Dataflow don't support objects encrypted with customer-supplied encryption keys (CSEK). To copy CSEK-encrypted objects, use `gcloud storage` (`cp`, `rsync`) and pass the keys: `--encryption-key` for the objects it writes, `--decryption-keys` (up to 100) for the objects it reads.

<!-- section: data-quality | objectives: 1.1.3 -->
## Assessing data quality

Assess quality **before** analysis and again after each load. The usual dimensions, with the check that measures each:

| Dimension | Question | Typical check |
| --- | --- | --- |
| Completeness | Are required values present? | Share of `NULL` or empty values per column |
| Uniqueness | Is each entity recorded once? | Duplicate keys (`GROUP BY` key `HAVING COUNT(*) > 1`) |
| Validity | Do values follow the format and allowed set? | Regex on emails or postcodes, values in an allowed list |
| Accuracy | Do values reflect reality? | Ranges (no negative quantity, no birth date in the future), comparison with a reference |
| Consistency | Do related values agree across columns and tables? | `ship_date` after `order_date`, every order's customer exists |
| Freshness (timeliness) | Is the data recent enough? | Latest timestamp against the expected arrival time |
| Volume | Did the expected amount of data arrive? | Row count per load against the usual range |

A quick profile in BigQuery SQL:

```sql
SELECT
  COUNT(*) AS row_count,
  COUNTIF(customer_email IS NULL) AS missing_emails,
  COUNT(DISTINCT order_id) AS distinct_orders,
  COUNTIF(quantity < 0) AS negative_quantities,
  MIN(order_date) AS first_order,
  MAX(order_date) AS last_order
FROM `example-prj.raw.orders`;
```

If `distinct_orders` is lower than `row_count`, `order_id` has duplicates.

Managed options, so you don't write the checks yourself:

- **Data profiling scans** of Knowledge Catalog (formerly Dataplex Universal Catalog) compute statistics per column of a BigQuery table (null ratio, distinct values, min, max, top values) and recommend quality rules.
- **Data quality scans** run rules on a BigQuery table on demand or on a schedule. Predefined rules: range, non-null, set, regular expression, uniqueness, statistic check (mean, minimum or maximum of a column within a range); custom SQL rules: row condition, table condition, SQL assertion. Each rule has a dimension (completeness, accuracy, validity, uniqueness, consistency, freshness, volume) and row-level rules have a passing threshold. Results can be exported to a BigQuery table (for a dashboard) and trigger email notifications or Cloud Logging alerts.
- **Dataform assertions** fail a SQL workflow when a check fails (`nonNull`, `uniqueKey`, row conditions), so bad data doesn't flow to downstream tables.

> **Exam trap.** A row-level rule with a threshold of 95 % passes even if 5 % of rows fail. When the stem says "no null values are allowed", the threshold must be 100 %.

<!-- section: data-cleaning | objectives: 1.1.4 -->
## Cleaning data

Choose the cleaning tool by the team's skills, where the data is, and whether it is batch or streaming:

| Requirement | Tool |
| --- | --- |
| Data is already in BigQuery, team knows SQL, one-off or simple cleanup | **BigQuery SQL** (a query writing a clean table, or a view) |
| SQL cleanup as a repeatable, versioned workflow with dependencies, tests and a schedule | **Dataform** |
| Business users, no code, visual cleanup and many sources (files, databases, SaaS) | **Cloud Data Fusion** and its **Wrangler** |
| Streaming data, very large batch files, or custom logic in Java or Python | **Dataflow** (Apache Beam), or a Google-provided template |
| Gemini suggestions of cleaning steps on a BigQuery table, applied in an editor | **BigQuery data preparation** (it runs on Dataform when scheduled) |

**BigQuery SQL** covers the common fixes:

| Problem | SQL fix |
| --- | --- |
| Leading or trailing spaces, inconsistent case | `TRIM()`, `LOWER()`, `UPPER()` |
| Text that should be a number or date, with bad values | `SAFE_CAST(x AS INT64)`, `SAFE.PARSE_DATE('%d/%m/%Y', x)`: `NULL` instead of an error |
| Missing values | `COALESCE(x, default)`, `IFNULL()` |
| Placeholder values (`'N/A'`, `-1`) | `NULLIF(x, 'N/A')` |
| Unwanted characters | `REGEXP_REPLACE(phone, r'[^0-9+]', '')` |
| Duplicate rows | `SELECT DISTINCT` (exact duplicates) or `QUALIFY ROW_NUMBER() OVER (...) = 1` (keep the latest version per key) |

```sql
CREATE OR REPLACE TABLE `example-prj.clean.customers` AS
SELECT
  customer_id,
  LOWER(TRIM(email)) AS email,
  NULLIF(TRIM(country), 'N/A') AS country,
  SAFE.PARSE_DATE('%d/%m/%Y', signup_date) AS signup_date
FROM `example-prj.raw.customers`
WHERE customer_id IS NOT NULL
QUALIFY ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY updated_at DESC) = 1;
```

**Cloud Data Fusion** is a managed data integration service built on the open source CDAP project. You draw a pipeline in the Studio (sources, transforms, sinks as nodes); the **Wrangler** lets you clean a sample interactively with directives (parse a CSV, filter rows, change types, mask or hash columns, fill nulls), and the steps become part of the pipeline. Pipelines run on ephemeral Managed Service for Apache Spark clusters that Cloud Data Fusion creates and deletes for each run. Editions: Developer, Basic, Enterprise.

**Dataflow** runs Apache Beam pipelines, batch or streaming, serverless with autoscaling. Use it when cleaning must happen in flight (events from Pub/Sub), at very large scale, or with code. Google-provided templates start common pipelines without writing code (for example Pub/Sub to BigQuery, or text files in Cloud Storage to BigQuery). A common pattern sends records that fail parsing to a **dead-letter** output (a table or a topic) instead of failing the job.

> **Exam trap.** `CAST` fails the whole query on the first bad value; `SAFE_CAST` returns `NULL` for that row. If the stem says "the query fails because some rows contain text in the amount column" and wants the load to continue, the answer is `SAFE_CAST` (then check the resulting nulls), not a bigger slot reservation.

> **Exam tip.** "The fewest changes for a team that already writes SQL" points to BigQuery SQL or Dataform; "the team doesn't write code" points to Cloud Data Fusion; "streaming" points to Dataflow.

<!-- section: key-points -->
## Key points

- ELT (load raw, transform in BigQuery with SQL) is the usual choice on Google Cloud; ETL transforms before the load; ETLT adds a light pre-load step such as masking sensitive data.
- `gcloud storage` for small one-off copies; Storage Transfer Service for online transfers from other clouds, buckets, URL lists and on-premises file systems (with agents); Transfer Appliance (40 or 300 TB) when the network is too slow.
- Storage Transfer Service jobs run once, on a schedule or on events, and can mirror or delete source files.
- Quality dimensions: completeness, uniqueness, validity, accuracy, consistency, freshness, volume. Knowledge Catalog profiling and data quality scans automate the checks; Dataform assertions stop a workflow on bad data.
- Cleaning: BigQuery SQL (`SAFE_CAST`, `TRIM`, `COALESCE`, `QUALIFY ROW_NUMBER()`), Dataform for versioned SQL workflows, Cloud Data Fusion Wrangler for no-code, Dataflow for streaming or code.
