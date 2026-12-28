This chapter covers the edges of the platform: writing data out to files, connecting applications to Snowflake, letting Snowflake reach other services safely, and choosing a path for data that comes in. The questions are mostly choices: given a client, a source or a constraint, which object or tool applies.

<!-- section: unload-basics | objectives: 3.3.1 -->
## Unloading with COPY INTO a location

The same command works in both directions; what follows `INTO` decides. `COPY INTO <table>` loads, `COPY INTO <location>` unloads. The source is a table or a whole query, and here **joins, filters and aggregations are allowed**, unlike in a load.

```sql
COPY INTO @export_stage/orders/2026/
FROM (
  SELECT o.order_id, c.region, o.amount
  FROM orders o JOIN customers c ON c.customer_id = o.customer_id
  WHERE o.order_date >= '2026-01-01'
)
FILE_FORMAT = (TYPE = CSV FIELD_OPTIONALLY_ENCLOSED_BY = '"')
HEADER = TRUE
INCLUDE_QUERY_ID = TRUE;
```

| Destination | What to do next |
| --- | --- |
| Internal stage (user, table or named) | Download with `GET` |
| External stage | Nothing: the files are in your bucket. Use the tools of the cloud provider to fetch them |

To bring query results to a laptop, the order is therefore `COPY INTO` an **internal** stage, then `GET`. No command writes from a table to a local disk in one step, and `GET` doesn't work on an external stage. An unload to another region or another cloud adds data transfer charges.

**Formats.** You can unload to delimited files (CSV, TSV), **JSON** and **Parquet**. Avro, ORC and XML can be loaded but **not** unloaded. For JSON, the source must be a single `VARIANT` column, so build one from relational columns:

```sql
COPY INTO @export_stage/json/
FROM (SELECT OBJECT_CONSTRUCT(*) FROM orders)
FILE_FORMAT = (TYPE = JSON);
```

Files are compressed by default, with gzip for CSV and JSON and with Snappy for Parquet.

> **Exam trap.** "Export the table to Avro" has no direct answer with `COPY INTO`. Formats that can be loaded and formats that can be unloaded are two different lists.

<!-- section: unload-options | objectives: 3.3.1 -->
## File size, single files and partitions

By default the warehouse writes **several files in parallel**, each around 16 MB, named with the prefix `data_` and a suffix such as `0_0_0`.

| Need | Option | Detail |
| --- | --- | --- |
| Larger files | `MAX_FILE_SIZE = 268435456` | In bytes, 16 MB by default, up to 5 GB. A target, not an exact size |
| Exactly one file | `SINGLE = TRUE` | Give the full name in the path, or the file is simply called `data`, with no extension |
| One folder per day or region | `PARTITION BY (...)` | The expression must return text |
| Column names in the output | `HEADER = TRUE` | `FALSE` by default; with Parquet, `FALSE` replaces the names with generic ones |
| Replace files with the same name | `OVERWRITE = TRUE` | Doesn't delete the other files of the path |
| Unique names at each run | `INCLUDE_QUERY_ID = TRUE` | Prevents one export from mixing with another |

```sql
COPY INTO @export_stage/orders.csv.gz
FROM orders
FILE_FORMAT = (TYPE = CSV COMPRESSION = GZIP)
SINGLE = TRUE
MAX_FILE_SIZE = 1073741824
OVERWRITE = TRUE;

COPY INTO @export_stage/by_day/
FROM orders
PARTITION BY ('day=' || TO_VARCHAR(order_date, 'YYYY-MM-DD'))
FILE_FORMAT = (TYPE = PARQUET)
HEADER = TRUE;
```

Rules that questions rely on:

- `SINGLE = TRUE` gives up parallelism, and `MAX_FILE_SIZE` still applies: raise it, or a large export doesn't fit in the single file.
- `PARTITION BY` can't be combined with `SINGLE = TRUE` or `OVERWRITE = TRUE`, and neither can `INCLUDE_QUERY_ID`, which is always on with `PARTITION BY`: a repeated export adds files instead of replacing them. Rows whose expression is NULL go to a `_NULL_` folder. Partition by date or by another value with few distinct results, not by a unique identifier.
- To tell NULL from an empty string in CSV, enclose the fields with `FIELD_OPTIONALLY_ENCLOSED_BY`, or set `EMPTY_FIELD_AS_NULL = FALSE` and choose a text with `NULL_IF`.
- `VALIDATION_MODE = RETURN_ROWS` shows the rows without writing any file. It is the only value accepted for an unload.
- A query that returns no row creates no file.
- Masking policies apply: the file contains what the **role that runs the command** may see.

> **Exam tip.** Two exports to the same path without `OVERWRITE` or `INCLUDE_QUERY_ID` can fail or leave a mix of old and new files. For repeated exports, use one path per run, or include the query ID.

<!-- section: drivers-connectors | objectives: 3.3.2 -->
## Drivers, connectors and the SQL API

A **driver** gives a programming language or a tool a connection on which it sends SQL. A **connector** links Snowflake to another data system.

| Client | Choice |
| --- | --- |
| Python script that runs SQL, reads into pandas or uses SQLAlchemy | **Python connector**, `snowflake.connector`. You don't have to install the JDBC or ODBC driver |
| Java application or Java-based tool | **JDBC** driver |
| BI or spreadsheet tool that asks for a data source on Windows, macOS or Linux | **ODBC** driver |
| Node.js, Go, .NET or PHP application | The driver for that language |
| Application that can only make HTTPS calls, or where nothing can be installed | **SQL API** |
| Existing Spark cluster that reads and writes Snowflake tables | **Spark connector** |
| Kafka topics that must land in tables | **Kafka connector** |
| Python, Java or Scala DataFrames executed **inside** Snowflake | **Snowpark**, not a connector |

**SQL API.** A REST interface: you send a statement to `/api/v2/statements`, follow it or cancel it, and fetch the result in partitions. It doesn't support `PUT` or `GET`. Commands that depend on a session, such as `USE`, `ALTER SESSION`, explicit transactions or temporary tables, only work inside a request that contains several statements. Network policies apply to it as to any client.

**Spark connector.** It works both ways, from table to DataFrame and back, and passes data through a stage: a temporary internal one that it manages (internal transfer), or a bucket that you provide (external transfer). With **query pushdown**, filters, projections and joins are translated to SQL and executed by the Snowflake warehouse, so less data travels to Spark.

**Kafka connector.** It runs in a **Kafka Connect** cluster, outside Snowflake, in a version for Confluent and one for open source Apache Kafka. It reads topics and writes to tables: it doesn't send data from Snowflake to Kafka. It loads through Snowpipe or Snowpipe Streaming depending on version and settings; the recent versions use streaming, which brings latency down to seconds.

> **Exam trap.** The Spark connector moves data to a Spark cluster and back; Snowpark runs the code on a Snowflake warehouse. "Avoid moving the data out" or "remove the Spark cluster" points to Snowpark.

<!-- section: integrations | objectives: 3.3.3 -->
## Integration objects

An **integration** is an account-level object that describes a trusted link with an external service. An administrator creates it once, and other roles receive `USAGE` on it, so users don't handle the secrets or the endpoint settings. Creating one requires ACCOUNTADMIN or the `CREATE INTEGRATION` privilege.

| Integration | Link described | Typical need |
| --- | --- | --- |
| **Storage** | Identity and allowed paths in S3, Google Cloud Storage or Azure storage | External stage without keys in SQL |
| **API** | An HTTPS service: a proxy such as Amazon API Gateway, or a Git provider | External functions, Git repositories in Snowflake |
| **Notification** | A cloud queue, an email channel or a webhook | Snowpipe auto-ingest on Google Cloud and Azure, pipeline error messages, alerts by email |
| **Security** | An identity provider or an OAuth client | SAML single sign-on, SCIM provisioning, OAuth |
| **External access** | Network rules and secrets that code may use | A UDF or a procedure that calls an outside API |
| **Catalog** | An external Iceberg catalog | Iceberg tables managed outside Snowflake |

Two pairs are often confused:

- **API or external access?** With an external function, the code runs **outside** Snowflake, behind a proxy service described by an API integration. With external access, the code runs **inside** Snowflake, in a UDF or stored procedure, and an external access integration lets its handler open connections to the destinations listed in an egress network rule. Credentials come from a `SECRET` object. The role that creates the function needs `USAGE` on the integration and `READ` on the secret.
- **Storage or notification?** For auto-ingest from Azure or Google Cloud, both are used: storage to read the files, notification to learn that they exist. On AWS, S3 event messages go to an SQS queue managed by Snowflake, so no notification integration is needed for auto-ingest.

```sql
CREATE NETWORK RULE rates_rule
  MODE = EGRESS TYPE = HOST_PORT
  VALUE_LIST = ('api.example.com:443');

CREATE EXTERNAL ACCESS INTEGRATION rates_access
  ALLOWED_NETWORK_RULES = (rates_rule)
  ALLOWED_AUTHENTICATION_SECRETS = (rates_token)
  ENABLED = TRUE;
```

> **Exam trap.** A network **policy** controls who can connect **to** Snowflake. To let a Python procedure call an outside address, you need an egress network **rule** in an external access integration.

<!-- section: ingestion-path | objectives: 3.3.4 -->
## Choosing an ingestion path

Start with the source, then look at the volume and at the delay accepted.

| Source and need | Path |
| --- | --- |
| One small file on a laptop, once | Upload in Snowsight |
| Local files, regular and scripted | `PUT` to a named stage, then `COPY INTO` |
| Large scheduled batches in cloud storage | `COPY INTO` from an external stage, run by a task |
| Files that arrive all day in cloud storage | Snowpipe with auto-ingest |
| Rows from an application, seconds of delay | Snowpipe Streaming |
| Kafka topics | Kafka connector |
| Operational database to replicate with its changes, SaaS application, documents from a content platform | **Openflow** connector, or a partner tool |
| Files queried now and then, without loading them | External table |
| Data already in another Snowflake account | Data sharing: nothing to ingest |

**Openflow** is Snowflake's managed data integration service, based on **Apache NiFi**. It provides connectors for:

- databases such as PostgreSQL, MySQL, Oracle and SQL Server, with change data capture;
- SaaS applications, such as Salesforce, Jira or advertising platforms;
- unstructured content, for example from SharePoint, Google Drive or Box, to be used by AI features;
- streams such as Kafka and Kinesis.

It runs either in Snowflake itself or in your own cloud account (*bring your own cloud*). It moves data from system to system; it doesn't replace streams, tasks or dynamic tables for transformations inside Snowflake.

**Third-party tools** remain a good answer when the company already uses a data integration product, when a source has no connector in Snowflake, or when one tool must feed several targets. They connect through the drivers and usually load with staged files and `COPY INTO`.

Three questions remove most wrong answers:

1. **Files or rows?** Files lead to `COPY INTO` or Snowpipe, rows to Snowpipe Streaming.
2. **Who produces them?** A database or a SaaS application can't call `insertFiles`: a connector must extract the data.
3. **What delay is really required?** "Every night" doesn't justify a streaming path; "within a few seconds" excludes files.

> **Exam trap.** Loading a large daily volume with single-row `INSERT` statements through a driver works, but it's never the efficient answer: stage the data as files and use `COPY INTO`.

<!-- section: key-points -->
## Key points

- `COPY INTO` a location unloads a table or any query, joins included; then use `GET`, from an internal stage only.
- Output formats: CSV, JSON and Parquet. JSON needs one `VARIANT` column, built with `OBJECT_CONSTRUCT`.
- Several files of about 16 MB by default; `SINGLE = TRUE` for one file, `PARTITION BY` for folders, never both.
- Python connector for Python, JDBC for Java, ODBC for BI tools, SQL API when only HTTPS is possible.
- The Kafka connector runs in Kafka Connect and only writes to Snowflake.
- Storage integration for stages, API for external functions, external access for code that runs in Snowflake.
- Openflow: managed, based on Apache NiFi, for databases, SaaS applications, documents and streams.
