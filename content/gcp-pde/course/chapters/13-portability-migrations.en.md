Architectures outlive the requirements they were built for. This chapter covers how to turn business requirements into a design that can grow, how to keep data and code portable across clouds and regions, how to stage, catalog, profile and discover data so it stays governed, and how to plan a migration to Google Cloud: assessing what exists, choosing the transfer tool for each kind of data, and validating the result before cut-over.

<!-- section: requirements-mapping | objectives: 1.3.1 -->
## Mapping current and future business requirements to the architecture

Translate each business statement into a measurable technical requirement before you pick a product:

| Business statement | Technical requirement | Design consequence |
| --- | --- | --- |
| "Dashboards must show sales from the last minute" | Freshness in seconds | Streaming ingestion (Pub/Sub, Dataflow, BigQuery Storage Write API) instead of nightly batch |
| "Data volume will grow tenfold in two years" | Elastic scale | Serverless services (BigQuery, Dataflow, Pub/Sub) or autoscaling clusters; no fixed-size cluster |
| "Analysts and data scientists use the same data" | One copy, several engines | Storage separated from compute: BigQuery storage or open formats in Cloud Storage read by SQL and Spark |
| "Costs must be predictable" | Fixed monthly spend | BigQuery editions with reservations and commitments instead of on-demand |
| "New sources arrive every quarter" | Low cost of change | Decoupled ingestion through Pub/Sub topics, schema-on-read landing zone, reusable templates |
| "Keep the existing Spark and Kafka skills" | Open-source compatibility | Managed Service for Apache Spark, Managed Service for Apache Kafka |
| "We may use AI on this data later" | Clean, documented, accessible data | Curated BigQuery tables with descriptions, catalog entries and lineage |

Design principles that keep options open:

- **Decouple** producers from consumers with Pub/Sub: a new consumer is a new subscription, not a change to the producer.
- **Separate storage and compute**: data in BigQuery or Cloud Storage, compute started on demand (queries, Dataflow jobs, job-based Spark clusters), so each scales and is paid separately.
- **Land raw data unchanged** and transform afterwards (ELT): a new requirement can be met by reprocessing history.
- **Prefer managed and serverless** unless a requirement (existing code, specific engine, control over versions) says otherwise.

> **Exam tip.** When the stem mentions a future requirement ("next year the company will add real-time fraud detection"), prefer the option that handles both the current and future need without a redesign, as long as it doesn't break the current cost or effort constraint.

<!-- section: portability | objectives: 1.3.2 -->
## Designing for data and application portability

| Requirement | Design |
| --- | --- |
| Data readable by several engines and clouds without conversion | Open file and table formats in Cloud Storage: Parquet, Avro, ORC, **Apache Iceberg** |
| Query Iceberg or Parquet data in Cloud Storage with BigQuery security (row and column controls) without copying it | **Lakehouse** tables (still titled "BigLake tables" in the BigQuery docs) over Cloud Storage, with a connection that holds the access |
| Analyze data that stays in Amazon S3 or Azure Blob Storage | **BigQuery Omni** (the query engine runs in the other cloud; results can come back to Google Cloud) |
| Run the same pipeline code on other runners or clouds | **Apache Beam** (portable model; Dataflow is one runner) |
| Keep Spark, Hive or Kafka code and tooling | Managed Service for Apache Spark, Managed Service for Apache Kafka |
| Containerized processing portable to other Kubernetes platforms | GKE |
| Data must stay in a country while the application runs elsewhere | Regional storage, resource locations organization policy, process data in place (queries run where the data is) |

Data residency and multi-cloud often go together: instead of copying all data into one region, process it where it lives (BigQuery Omni on AWS or Azure, regional BigQuery datasets per country) and move only aggregated or de-identified results.

**Lakehouse** current facts (November 2026): reading Iceberg V2 tables is GA; BigQuery writes and DML on Iceberg tables, Lakehouse cross-region replication and Iceberg V3 are in Preview and are not exam answers.

> **Exam trap.** Portability has a cost. Exporting every BigQuery table to files "in case we leave" doubles storage and loses features. Choose open formats for data that several engines must share now; keep data in native BigQuery storage when only BigQuery uses it and performance matters.

<!-- section: catalog-discovery | objectives: 1.3.3 -->
## Data staging, cataloging, profiling and discovery

**Staging.** A layered layout keeps raw data reproducible and curated data trustworthy:

| Zone | Content | Who writes, who reads |
| --- | --- | --- |
| Landing or raw | Files or tables exactly as received, immutable | Ingestion pipelines write; almost nobody reads |
| Staging | Cleaned, typed, deduplicated; short expiration | Transformation jobs |
| Curated | Business-ready tables, documented | Analysts, BI, ML |
| Sandbox | Personal or team experiments, expiring | Data scientists |

**Cataloging.** **Knowledge Catalog** (formerly Dataplex Universal Catalog) is the central metadata catalog. It harvests technical metadata of BigQuery, Cloud SQL, Spanner, Pub/Sub and other Google Cloud resources automatically, lets you add business metadata (aspects, glossaries) and search across projects, and records **data lineage** for BigQuery jobs and other supported services. Access to the data itself still goes through IAM on the data.

**Profiling.** Knowledge Catalog **data profile scans** compute per-column statistics on BigQuery tables and Lakehouse tables: null percentage, approximate distinct percentage, top 10 values, and for numbers average, standard deviation, min, quartiles, median and max. Scans run on a schedule or on demand, can sample a percentage of rows to save cost, publish results on the table's Data profile tab in BigQuery and Knowledge Catalog, can export results to a BigQuery table, and can recommend rules for data quality scans. Lightweight profiling is in Preview.

**Discovery of sensitive data.** Sensitive Data Protection discovery profiles BigQuery, Cloud SQL and Cloud Storage continuously to find where PII lives, which is a different question from statistical profiling.

| Question | Tool |
| --- | --- |
| "Which tables contain customer emails?" | Sensitive Data Protection discovery |
| "What is the null rate and value distribution of this column?" | Knowledge Catalog data profile scan |
| "Where does this dashboard's data come from?" | Knowledge Catalog data lineage |
| "Find all datasets about invoices, across projects" | Knowledge Catalog search |
| "Does this table meet our quality rules every day?" | Knowledge Catalog data quality scan |

> **Exam trap.** A spreadsheet or wiki of datasets is out of date the day after it is written. "Data analysts can't find the data they need" is answered with Knowledge Catalog search and business metadata, which are kept current automatically for supported sources.

<!-- section: migration-planning | objectives: 1.4.1 -->
## Analyzing the current state and planning the target

A migration plan starts from what exists, not from the target products:

1. **Stakeholders and users**: who produces, transforms and consumes the data, which reports and SLAs they depend on, who approves the cut-over.
2. **Processes**: batch windows, data refresh schedules, downstream dependencies, manual steps, regulatory reports.
3. **Technologies**: inventory of databases, warehouses, Hadoop clusters, ETL tools and schedulers, with data volumes, change rates, SQL dialects and stored procedures.
4. **Target state and gap**: map each workload to a Google Cloud service and list what has to change (SQL translation, job rewrites, security model).
5. **Waves**: start with a pilot use case that has value and limited risk, then migrate in waves grouped by dependency; plan a parallel run and a rollback path.

For data warehouses, the **BigQuery Migration Service** covers these phases from the BigQuery console: a **migration assessment** of the source warehouse, a **batch SQL translator** and an **interactive SQL translator** (plus a translation API) that convert Teradata, Redshift, Snowflake, Oracle, Netezza, Hive and Spark SQL to GoogleSQL, and data transfer through BigQuery Data Transfer Service. The managed data validation service and migration lineage are in Preview; the open-source Data Validation Tool covers validation.

Migration strategies:

| Strategy | Meaning | Example |
| --- | --- | --- |
| Lift and shift (rehost) | Move as is | Hadoop jobs to Managed Service for Apache Spark, HDFS to Cloud Storage, minimal code changes |
| Improve and move (replatform) | Adapt to managed services | Teradata to BigQuery with translated SQL |
| Rip and replace (rebuild) | Redesign | Hand-written batch ETL replaced by Dataflow streaming |

> **Exam tip.** In Hadoop migrations, Google recommends moving data from HDFS to **Cloud Storage** and running job-based (ephemeral) clusters instead of recreating one large persistent cluster: storage and compute are then paid separately and clusters are sized per job.

<!-- section: migration-tools | objectives: 1.4.2 -->
## Migration tools, networking and validation

Pick the tool by what moves and where it lands:

| What moves | Tool |
| --- | --- |
| Files from on-premises, Amazon S3, Azure Blob Storage, HTTP sources or another bucket into Cloud Storage, scheduled or one-off, large volumes | **Storage Transfer Service** (agents for on-premises file systems) |
| A small set of files, ad hoc | `gcloud storage cp` or `rsync` |
| Hundreds of terabytes when the network would take more than a week | **Transfer Appliance** (TA40 or TA300, AES-256 encryption, CMEK possible) |
| Recurring loads into BigQuery from Amazon S3, Azure Blob Storage, Cloud Storage, Teradata, Amazon Redshift, Snowflake, SaaS and Google marketing sources | **BigQuery Data Transfer Service** |
| A MySQL, PostgreSQL, SQL Server or Oracle database moving to Cloud SQL or AlloyDB with minimal downtime | **Database Migration Service** (full load, continuous replication, promotion) |
| Ongoing change data capture from MySQL, PostgreSQL, AlloyDB, Oracle, SQL Server, MongoDB, Spanner or Salesforce into BigQuery or Cloud Storage | **Datastream** |
| Kafka topics | Managed Service for Apache Kafka (with replication) or Pub/Sub |

Transfer Appliance timing: at 100 Mbps, 300 TB takes about nine months over the network, whereas an appliance can capture it in under 25 days and data is typically in Cloud Storage about 10 business days after the appliance is shipped back. An **online mode** streams data to the bucket as it is copied, without waiting for shipping.

```bash
# Storage Transfer Service: copy an S3 bucket into Cloud Storage
gcloud transfer jobs create s3://example-legacy-raw gs://example-landing-raw \
  --source-creds-file=aws-creds.json --schedule-repeats-every=1d

# BigQuery Data Transfer Service: daily load from Amazon S3 into a table
bq mk --transfer_config --data_source=amazon_s3 \
  --target_dataset=landing --display_name="s3-orders" \
  --params='{"data_path":"s3://example-legacy-raw/orders/*.parquet","destination_table_name_template":"orders","file_format":"PARQUET","access_key_id":"AKIA_EXAMPLE","secret_access_key":"EXAMPLE_SECRET"}'
```

**Networking.** Estimate the transfer time first: 1 TB over 100 Mbps takes about 22 hours at full line rate, so 100 TB takes about three months. Options: the public internet (encrypted, variable), **Cloud VPN** (encrypted tunnels over the internet, a few Gbps), **Partner Interconnect** or **Dedicated Interconnect** (private capacity with 10 or 100 Gbps circuits for Dedicated). Private Google Access for on-premises hosts lets transfers reach Google APIs over the private connection. Throttle large transfers (Storage Transfer Service bandwidth limits) so they don't saturate production links.

**Validation and cut-over.**

| Step | How |
| --- | --- |
| Compare data | Row counts, column sums and min or max, row-level hashes; Data Validation Tool for automated source-to-target comparison |
| Compare results | Run the same reports on both systems during a parallel run |
| Cut over | Stop writes or catch up with CDC (Database Migration Service, Datastream), validate, switch consumers, keep the source read-only for rollback |
| After | Decommission the source when the rollback window ends |

> **Exam trap.** Three products have similar names and different jobs. **Storage Transfer Service** moves files into Cloud Storage. **BigQuery Data Transfer Service** loads data into BigQuery tables on a schedule. **Transfer Appliance** is a physical device for offline transfer. And Datastream feeds analytics with changes; it doesn't migrate an application's database, which is Database Migration Service.

<!-- section: key-points -->
## Key points

- Turn business statements into measurable requirements (freshness, scale, cost model, skills) and design for the stated future need without breaking today's constraint.
- Decouple with Pub/Sub, separate storage and compute, land raw data unchanged, prefer serverless unless existing code says otherwise.
- Portability: open formats (Parquet, Avro, Iceberg), Lakehouse tables, BigQuery Omni for data in AWS or Azure, Apache Beam, Managed Service for Apache Spark and Kafka; BigQuery DML on Iceberg is Preview.
- Zones raw, staging, curated, sandbox; Knowledge Catalog for search, business metadata and lineage; data profile scans for statistics; Sensitive Data Protection discovery for PII.
- Migration planning: stakeholders, processes, technologies, target and gap, pilot and waves, parallel run and rollback; BigQuery Migration Service assesses and translates SQL.
- Tools: Storage Transfer Service (files), `gcloud storage` (small), Transfer Appliance (network over a week), BigQuery Data Transfer Service (scheduled loads into BigQuery), Database Migration Service (database to Cloud SQL or AlloyDB), Datastream (CDC to BigQuery or Cloud Storage).
- Estimate network time before choosing; validate with counts, aggregates, hashes and the Data Validation Tool before cut-over.
