The Professional Data Engineer exam checks that you can design, build, store, serve and run data systems on Google Cloud. Questions rarely ask what a product does: they describe a company, its data (volume, velocity, format, sensitivity), its current tools and one constraint, then offer several pipelines or storage designs that would all work. The right one meets the stated requirement with the least cost, latency or operational effort. This chapter explains the format, a reading method, the product names in use in November 2026, the pairs of options the exam sets against each other and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Duration | 2 hours |
| Questions | 40 to 50, multiple choice (one answer) and multiple select ("Choose two.") |
| Case studies | None |
| Result | Pass or fail; Google publishes no score and no passing score |
| Price and delivery | 200 USD; online proctored or at a test center |
| Languages | English and Japanese (Certidrill: English only) |
| Validity | 2 years |
| Prerequisites | None; 3+ years of industry experience, including 1+ year designing and managing solutions on Google Cloud, recommended |

The five sections of the exam guide don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1. Designing data processing systems | about 22 % | 11 to 13 |
| 2. Ingesting and processing the data | about 25 % | 21 to 23 |
| 3. Storing the data | about 20 % | 31 to 33 |
| 4. Preparing and using data for analysis | about 15 % | 41 to 43 |
| 5. Maintaining and automating data workloads | about 18 % | 51 to 54 |

Multiple choice questions have four options. Multiple select questions end with "Choose two." (five options) or "Choose three." (six options). Google doesn't publish partial credit, so Certidrill scores them all or nothing. There are no labs, but some options show code: BigQuery SQL and DDL, `bq` and `gcloud` commands, Apache Beam windowing and triggers, Airflow DAG fragments.

> **Exam tip.** Two hours for up to 50 questions gives more than two minutes each, more than most Google Cloud exams. Use it to read every option to the end: a design that is right for three components often fails on the fourth (a wrong region, a missing key, a cluster that stays up all night). Answer every question on the first pass and flag the doubtful ones.

<!-- section: reading-questions -->
## Reading a question

A stem describes a company in two to five sentences, its data, its current architecture, a constraint and a goal, then asks "What should you do?". Read it in this order:

1. Read the last sentence and its qualifier first: least operational overhead, minimize cost, lowest latency, least privilege, minimal changes to existing code, Google-recommended practice.
2. Note the data characteristics: batch or streaming, volume and growth, required freshness (seconds, minutes, daily), structured or not, access pattern (key lookups, scans, aggregations).
3. Note what already exists: Spark or Hadoop jobs, Kafka, SQL skills, an on-premises warehouse, Airflow DAGs. "Reuse existing code" changes the answer.
4. Note the non-functional constraints: region or country, CMEK, PII, separate environments, recovery objectives.
5. Eliminate each option that breaks a constraint, then apply the qualifier to the survivors.

| Words in the stem | What they usually select |
| --- | --- |
| "serverless", "no cluster to manage", "autoscaling stream processing" | Dataflow |
| "existing Spark or Hadoop jobs", "minimal code changes" | Managed Service for Apache Spark (job-based or serverless) |
| "the team writes SQL", "version-controlled transformations in BigQuery" | Dataform |
| "no-code", "visual pipeline", "business analysts build the pipeline" | Cloud Data Fusion |
| "change data capture from MySQL, PostgreSQL, Oracle or SQL Server into BigQuery" | Datastream |
| "migrate the operational database to Cloud SQL or AlloyDB with minimal downtime" | Database Migration Service |
| "recurring loads from Amazon S3, Teradata, Redshift or a SaaS application into BigQuery" | BigQuery Data Transfer Service |
| "hundreds of terabytes, slow network" | Transfer Appliance |
| "petabyte analytics with SQL" | BigQuery |
| "low-latency (millisecond) reads by key, time series, very high write rate" | Bigtable |
| "global relational database, strong consistency, horizontal scale" | Spanner |
| "only some columns or rows visible to a group" | Policy tags, dynamic data masking, row-level access policies, authorized views |
| "data must not leave the EU" | Regional resources plus the resource locations organization policy |

> **Exam trap.** Several options often work. A self-managed Kafka or Hadoop cluster on Compute Engine can do almost anything, but it loses to a managed or serverless service as soon as the stem says "minimize operational overhead". Conversely, the serverless answer loses when the stem requires reusing existing Spark code or open-source tooling unchanged.

<!-- section: product-names -->
## Product names and stages in November 2026

The exam guide still uses some older names. Documentation, the console and Certidrill use the current ones:

| Name in the exam guide or older material | Current name |
| --- | --- |
| Dataproc, Dataproc Serverless | Managed Service for Apache Spark |
| Cloud Composer | Managed Service for Apache Airflow (Gen 3; Gen 1 is legacy) |
| Dataplex, Dataplex Catalog, Dataplex Universal Catalog | Knowledge Catalog (API, CLI and IAM names unchanged) |
| BigLake, BigLake metastore | Lakehouse, Lakehouse runtime catalog |
| Analytics Hub | BigQuery sharing (IAM roles still `roles/analyticshub.*`) |
| Cloud DLP | Sensitive Data Protection (API still the DLP API) |
| Looker Studio | Data Studio (Looker keeps its name) |
| Vertex AI | Gemini Enterprise Agent Platform |
| Log Analytics | Observability Analytics |
| Cloud Functions | Cloud Run functions |

A feature in **Preview** is never the correct answer in Certidrill questions. In November 2026 this includes Gemini Cloud Assist, Gemini SQL translation rules, BigQuery writes and DML on Iceberg tables, Lakehouse cross-region replication, Iceberg V3 and Knowledge Catalog lightweight profiling. Knowledge Catalog data quality tasks are legacy (use data quality scans), Memorystore for Memcached is deprecated and Deployment Manager reached end of support on March 31, 2026.

<!-- section: confusing-pairs -->
## Options the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| BigQuery | Bigtable | Analytical SQL over large scans and aggregations; versus low-latency reads and writes by row key, no joins |
| Bigtable | Spanner | Wide-column NoSQL, single-row atomicity; versus relational SQL with multi-row ACID transactions across regions |
| Partitioning | Clustering | Partitions prune whole segments by ingestion time, a date or timestamp column, or an integer range and allow partition expiration; clustering sorts within partitions by up to four columns |
| Date-sharded tables (`events_20261130`) | Partitioned table | Sharding is a legacy pattern with per-table overhead; Google recommends one partitioned table |
| Dataflow drain | Dataflow cancel | Drain stops reading, finishes in-flight data and closes windows; cancel stops at once and loses buffered data |
| Watermark | Allowed lateness | The watermark estimates event-time completeness and fires default triggers; allowed lateness keeps a window open for data behind the watermark |
| Ephemeral job cluster | Persistent cluster | One cluster per job, deleted after, state in Cloud Storage and BigQuery; versus an always-on cluster paid even when idle |
| On-demand pricing | Capacity (editions and reservations) | Pay per TiB scanned; versus pay for slots, predictable cost, workload isolation |
| Interactive query | Batch query | Runs as soon as possible; versus queued and started when idle resources are available, for work that can wait |
| Authorized view | Copy of the data | Shares a subset without duplicating it and stays current; a copy goes stale and doubles storage |
| Google default encryption | CMEK | Always on, Google-managed keys; versus a Cloud KMS key you control, rotate, disable and audit |
| Cloud SQL high availability | Read replica | Synchronous standby with automatic failover, not readable; versus asynchronous copy for reads, promoted manually |
| Storage Transfer Service | BigQuery Data Transfer Service | Moves files into Cloud Storage; versus loads data into BigQuery tables on a schedule |
| Datastream | Database Migration Service | Continuous CDC into BigQuery or Cloud Storage for analytics; versus migrating a database to a new managed database |

<!-- section: study-plan -->
## A study plan that works

1. Read the chapters in order: the design chapters (11 to 13) introduce the governance, reliability and migration vocabulary that every later section reuses.
2. In a test project, load a public dataset into a partitioned and clustered BigQuery table, compare bytes processed with and without a partition filter, then add a row-level access policy and a policy tag.
3. Run a Dataflow template from Pub/Sub to BigQuery, then drain it; create a job-based Managed Service for Apache Spark cluster, run a job and delete the cluster.
4. Write one Airflow DAG and one Dataform workflow with assertions. Read each product's "best practices" page: BigQuery cost and performance, Bigtable schema design, Dataflow pipeline lifecycle.
5. After each module, take a mock exam. For every question, including the ones you got right, say which requirement each wrong option fails.
6. Book the exam when three full mock exams in a row reach 80 % or more within 2 hours on questions you haven't seen before.

<!-- section: key-points -->
## Key points

- 2 hours, 40 to 50 questions, multiple choice and multiple select, no case study, pass or fail, English and Japanese.
- Weights: design 22 %, ingestion and processing 25 %, storage 20 %, analysis 15 %, maintenance 18 %.
- Read the qualifier first; then the data characteristics, the existing tools and the constraints; eliminate, then apply the qualifier.
- Managed and serverless beats self-managed when the stem asks for low operational overhead; existing Spark or Hadoop code points to Managed Service for Apache Spark.
- Use current names: Managed Service for Apache Spark, Managed Service for Apache Airflow, Knowledge Catalog, Lakehouse, BigQuery sharing, Sensitive Data Protection, Data Studio.
- A Preview feature is never the correct answer.
