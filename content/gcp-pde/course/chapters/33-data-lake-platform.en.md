A data lake keeps data of every shape in open formats on Cloud Storage; a data platform combines that lake with the BigQuery warehouse, processing engines and a catalog so that every team finds, trusts and uses the same data under one set of rules. The exam asks how to manage the lake (discovery, access and cost), how to process and monitor it, how to assemble the platform from Google Cloud tools, and how to govern data that is owned by many domains. Current names matter: the guide's "Dataplex" and "Dataplex Catalog" are now **Knowledge Catalog** (API, CLI and IAM names unchanged), "BigLake" is now **Lakehouse** (BigLake tables keep their name in BigQuery), Dataproc is **Managed Service for Apache Spark** and Cloud Composer is **Managed Service for Apache Airflow**.

<!-- section: platform-design | objectives: 3.4.1 -->
## Building a data platform with Google Cloud tools

| Layer | Google Cloud tool | Role |
| --- | --- | --- |
| Storage of raw and semi-structured files | Cloud Storage buckets (one per zone or domain, in the required location) | Durable, cheap object storage in open formats (Parquet, Avro, ORC, JSON, CSV, Iceberg) |
| Governed tables over lake files | BigLake tables and Iceberg tables (Lakehouse) | Query Cloud Storage data from BigQuery and open engines with table-level security |
| Warehouse | BigQuery managed tables | Curated, high-performance analytics, BI and BigQuery ML |
| Batch and Spark processing | Managed Service for Apache Spark (clusters or serverless batches) | Existing Spark and Hadoop code, open-source libraries |
| Batch and streaming pipelines | Dataflow (Apache Beam) | Serverless, autoscaling pipelines, streaming with exactly-once processing |
| SQL transformation | Dataform, BigQuery scheduled queries | ELT inside BigQuery with dependencies, tests and version control |
| Orchestration | Managed Service for Apache Airflow, Workflows | Cross-service DAGs, retries, schedules |
| Catalog and governance | Knowledge Catalog | Search, metadata, glossaries, data profiling, data quality, lineage, data products |
| Sensitive data | Sensitive Data Protection | Discover, classify and de-identify PII |
| Sharing | BigQuery sharing | Publish datasets to other projects or organizations without copies |

A common layout separates **raw** (landing, immutable, as received), **curated** (cleansed and conformed, open columnar format or BigQuery) and **consumption** (marts, aggregates, data products) areas, each in its own bucket or dataset with its own IAM and lifecycle. The **lakehouse** pattern keeps a single copy in open formats on Cloud Storage and exposes it as tables to BigQuery and Spark, instead of copying files into the warehouse.

| Requirement | Platform choice |
| --- | --- |
| Analysts query Parquet files in Cloud Storage with row- and column-level security, without bucket access | BigLake table over Cloud Storage through a connection |
| Spark and BigQuery work on the same open tables | Apache Iceberg tables registered in the Lakehouse runtime catalog |
| Highest query performance, data only used from BigQuery | Load into BigQuery managed tables |
| Query data that stays in Amazon S3 or Azure Blob Storage | BigQuery Omni with BigLake tables on those stores |
| One-time exploration of a file | External table or a temporary load |

> **Exam trap.** A plain external table gives users access only if they can also read the bucket, and offers no fine-grained security or metadata caching. "Users must not access the bucket directly and need column-level security" points to a BigLake table, not to an external table or to granting `roles/storage.objectViewer`.

> **Exam trap.** BigQuery writes, DDL and DML on Iceberg tables in the Lakehouse are in Preview (with Iceberg V3 and cross-region replication), and BigLake tables are read-only (no DML). A design that must update lake data writes it with Spark or Dataflow; BigQuery reads it.

<!-- section: lake-management | objectives: 3.3.1 -->
## Managing the lake: discovery, access and cost controls

**Discovery.** Knowledge Catalog automatically crawls and indexes technical metadata from BigQuery and Cloud Storage without moving the data, and offers semantic (natural-language) and keyword search. Business context is added with **aspects** (structured metadata attached to entries) and **business glossaries**. Discovery of Cloud Storage data can publish the files it finds as tables queryable in BigQuery, which turns a bucket of files into a browsable catalog.

**Access.** The lake uses layered controls:

| Control | Scope | Use |
| --- | --- | --- |
| Uniform bucket-level access with IAM | Bucket (or managed folder) | Producers write, pipelines read; avoid object ACLs |
| BigLake table with a connection service account | Table | Users get access to the table only; the connection's service account reads the files (access delegation) |
| Row access policies, policy tags, dynamic data masking on BigLake tables | Rows and columns | Row-level and column-level security enforced in BigQuery and, through the Storage Read API, in Spark and other connectors; dynamic masking is available on Cloud Storage BigLake tables |
| VPC Service Controls perimeter | Projects and services | Stop exfiltration from Cloud Storage and BigQuery to projects outside the perimeter |
| Organization policies | Organization or folder | Resource locations, public access prevention, CMEK requirements |

Data analysts should not hold direct read access to the bucket nor permission to bind tables to connections, otherwise they bypass the table-level controls.

```bash
bq mk --connection --location=EU --connection_type=CLOUD_RESOURCE lake-conn
# grant the connection's service account roles/storage.objectViewer on the bucket, then:
bq mk --table \
  --external_table_definition=PARQUET=gs://example-lake-curated/sales/*.parquet@EU.lake-conn \
  curated.sales_lake
```

**Cost controls.**

| Cost driver | Control |
| --- | --- |
| Files kept forever in Standard storage | Lifecycle rules (change storage class, delete after N days) or Autoclass for unpredictable access |
| Many small files | Compact in Spark or Dataflow into larger Parquet or Iceberg files |
| Bytes scanned by BigQuery on lake tables | Hive-partitioned layout (`dt=2026-11-01/`) with partition filters, columnar formats, metadata caching |
| Runaway queries | Maximum bytes billed per query, custom per-user and per-project query quotas, reservations with a slot cap |
| Idle Spark clusters | Ephemeral job clusters or serverless batches, scheduled deletion of idle clusters |
| Egress | Keep buckets, datasets and compute in the same region |

**Metadata caching** on BigLake tables avoids listing Cloud Storage objects on every query: set a maximum staleness between 30 minutes and 7 days and refresh automatically or manually with `BQ.REFRESH_EXTERNAL_METADATA_CACHE`. Iceberg external tables do not use it because Iceberg manifests already carry the metadata.

<!-- section: lake-processing | objectives: 3.3.2 -->
## Processing data in the lake

| Need | Engine |
| --- | --- |
| Existing Spark, Hive or Hadoop jobs, minimal changes | Managed Service for Apache Spark: ephemeral cluster per job, or a serverless batch with no cluster to manage |
| New batch or streaming pipeline, autoscaling, no cluster | Dataflow |
| SQL transformations of lake data into curated tables | BigQuery SQL over BigLake tables, orchestrated with Dataform |
| Visual, low-code integration with many connectors | Cloud Data Fusion |
| Unstructured files (images, PDFs) | Object tables in BigQuery plus AI functions, or Dataflow |
| Shared tables written by Spark and read by BigQuery | Iceberg tables in the Lakehouse runtime catalog |

Recommended practices: write curated data in a columnar format (Parquet, ORC or Iceberg) partitioned by the filter column; keep raw data immutable so that curated data can be rebuilt; store Spark job state and output in Cloud Storage, not in cluster HDFS, so clusters stay ephemeral; read BigQuery tables from Spark with the BigQuery connector, which uses the Storage Read API and enforces row- and column-level policies.

```bash
gcloud dataproc batches submit pyspark gs://example-code/curate_sales.py \
  --region=europe-west1 \
  --deps-bucket=gs://example-code \
  -- --input=gs://example-lake-raw/sales/ --output=gs://example-lake-curated/sales/
```

> **Exam tip.** "Run nightly Spark jobs at the lowest cost without managing clusters" points to serverless batches or an ephemeral cluster created and deleted by the orchestrator, never to a persistent cluster sized for the peak.

<!-- section: lake-monitoring | objectives: 3.3.3 -->
## Monitoring the data lake

| What to monitor | Tool |
| --- | --- |
| Statistics, null rates, distributions, schema drift | Knowledge Catalog data profiling scans |
| Rules (non-null, ranges, uniqueness, regex, freshness, custom SQL) with pass/fail thresholds | Knowledge Catalog data quality scans (auto data quality); results published to BigQuery and Cloud Logging for alerting |
| Where a column came from and what is affected by a change | Knowledge Catalog lineage (column-level, OpenLineage integration) |
| Who read or changed data | Cloud Audit Logs: Admin Activity on by default; Data Access logs for Cloud Storage must be enabled, and even then access through `allUsers` or `allAuthenticatedUsers` is not logged (use usage logs); BigQuery data access is logged |
| Storage growth, object counts, request rates | Cloud Monitoring metrics, Storage Insights inventory reports |
| Query cost, slot use and failures | BigQuery `INFORMATION_SCHEMA.JOBS` views, administrative resource charts |
| Pipeline health | Dataflow and Spark job metrics in Cloud Monitoring, alerting policies on failures and backlog |

Data quality rules can be managed as code (YAML specification deployed with Terraform or CI/CD) and run on a schedule or on demand (console, `gcloud`, REST API); results can be exported to BigQuery for dashboards and alerts.

> **Exam trap.** Knowledge Catalog "data quality tasks" are legacy; for new designs the answer is data quality scans (auto data quality), not a custom Spark job or the legacy tasks.

<!-- section: federated-governance | objectives: 3.4.2 -->
## Federated governance for distributed data

A federated (data mesh) model gives each business **domain** ownership of its data and pipelines, while a central team sets standards and provides the platform. On Google Cloud:

| Principle | Implementation |
| --- | --- |
| Domain ownership | One or more projects per domain (folders in the resource hierarchy), domain teams administer their buckets and datasets |
| Data as a product | Knowledge Catalog data products: assets (tables, views, datasets, buckets), owners, access groups, a contract (refresh schedule, quality expectations), documentation and aspects |
| Self-service discovery and access | Consumers search the catalog, read the contract, request access; owners approve; access groups map to Google Groups |
| Federated computational governance | Central org policies (locations, CMEK), central policy tag taxonomies and data policies, shared glossaries and aspect types, VPC Service Controls; domains apply them |
| Interoperability | Shared conventions for formats and identifiers, BigLake or Iceberg tables in open formats, authorized views as product interfaces |
| Cross-organization exchange | BigQuery sharing listings and data exchanges (subscribers get a linked dataset, no copy) |

The central team owns the guardrails (taxonomies, org policies, perimeter, audit), the domains own the content (schemas, quality rules, documentation, access approvals). Each data product exposes a stable interface (a view or a curated table) so that producers can change internal tables without breaking consumers.

> **Exam trap.** Federated governance does not mean copying every domain's data into one central project. The answer keeps data in the domain projects, registers it in one catalog and shares it in place (authorized views, BigQuery sharing, data products), with central policies applied everywhere.

<!-- section: key-points -->
## Key points

- Current names: Knowledge Catalog (ex-Dataplex Universal Catalog), Lakehouse (ex-BigLake), Managed Service for Apache Spark, Managed Service for Apache Airflow.
- Lake zones (raw, curated, consumption) are separate buckets or datasets with their own IAM and lifecycle; the lakehouse keeps one copy in open formats.
- BigLake tables delegate file access to a connection service account and add row-level security, column-level security and masking; plain external tables do not.
- BigQuery writes and DML on Lakehouse Iceberg tables are Preview: let Spark or Dataflow write, BigQuery read.
- Control lake cost with lifecycle rules or Autoclass, file compaction, partitioned columnar layouts, metadata caching, maximum bytes billed, custom quotas and ephemeral Spark.
- Monitor with data profiling and data quality scans, lineage, audit logs (enable Cloud Storage Data Access logs), Cloud Monitoring and `INFORMATION_SCHEMA.JOBS`.
- Federated governance: domains own projects and data products, the central team owns policies, taxonomies, perimeter and catalog; share in place, never by mass copies.
