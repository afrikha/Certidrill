The Associate Data Practitioner exam checks that you can move data into Google Cloud, clean it, analyze it, present it, run simple pipelines and keep the data secure and affordable. It is an entry-level exam: most questions describe a small data need and ask which product or action fits it best, then a smaller share asks for the concrete step, such as a BigQuery SQL or BigQuery ML statement, a `bq` or `gcloud storage` command, a lifecycle rule or a predefined IAM role. This chapter explains the format, how to read scenarios and SQL options, the product names in use today and the pairs of answers the exam sets against each other.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Duration | 2 hours |
| Questions | 50 to 60, multiple choice |
| Case studies | None |
| Result | Pass or fail; Google publishes no score and no passing score |
| Price and delivery | 125 USD plus tax; online proctored or at a test center |
| Languages | English and Japanese (Certidrill: English only) |
| Validity | 3 years; renewal through a learning path on Google Skills, not a renewal exam |
| Prerequisites | None; 6+ months of hands-on experience working with data on Google Cloud recommended |

The four sections of the exam guide don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1. Data preparation and ingestion | about 30 % | 11 and 12 |
| 2. Data analysis and presentation | about 27 % | 21 and 22 |
| 3. Data pipeline orchestration | about 18 % | 31 and 32 |
| 4. Data management | about 25 % | 41, 42 and 43 |

Most questions have four options and one correct answer. Google's exams also use **multiple select** questions that end with "Choose two." or "Choose three." and offer more options than answers; Certidrill includes some and scores them all or nothing, because Google doesn't publish partial credit. There are no labs, no drag-and-drop and no case studies.

> **Exam tip.** Two hours for up to 60 questions gives 2 minutes each, which is generous for short stems. Answer every question on the first pass, mark the ones you doubt and come back to them: an unanswered question can't earn credit.

<!-- section: reading-questions -->
## Reading a question

A stem describes a team or a company in two to four sentences: where the data is, how large it is, how often it changes, who uses it and one constraint. It ends with "What should you do?" or "Which tool should you use?". Read it in this order:

1. Read the last sentence and its qualifier: least effort, lowest cost, no code, near real time, least privilege, Google-recommended practice.
2. Note the hard facts: data volume, network bandwidth, batch or streaming, structured or not, SQL skills or not, location constraints.
3. Eliminate options that break a fact (an offline appliance for data that arrives every second, a transactional database for petabyte analytics).
4. Between the survivors, apply the qualifier.

| Words in the stem | What they usually select |
| --- | --- |
| "analysts only know SQL" | BigQuery SQL, scheduled queries, Dataform, BigQuery ML |
| "no code", "visual interface", "business users build the pipeline" | Cloud Data Fusion (pipelines), Data Studio (reports) |
| "streaming", "real time", "events every second" | Pub/Sub with a BigQuery subscription, or Dataflow |
| "hundreds of terabytes", "limited bandwidth", "weeks to upload" | Transfer Appliance |
| "from Amazon S3", "from another bucket", "from an on-premises file share" over the network | Storage Transfer Service |
| "Google Ads", "YouTube", "Salesforce", "every day into BigQuery" | BigQuery Data Transfer Service |
| "migrate a MySQL/PostgreSQL database with minimal downtime" | Database Migration Service |
| "governed metrics", "single definition of revenue" | Looker and LookML |
| "free", "quick report", "ad hoc dashboard" | Data Studio |
| "least effort", "fully managed" | A managed feature: scheduled query, lifecycle rule, BigQuery subscription, template |

> **Exam trap.** "Google-recommended practice" is the option that follows the documentation: managed services over scripts on VMs, load jobs over row-by-row inserts, predefined roles on the narrowest resource, groups instead of individuals. A cron job on a VM that would also work is rarely the answer.

<!-- section: reading-sql-commands -->
## Reading SQL and command options

This exam shows more SQL than other associate exams. BigQuery uses GoogleSQL; table names are written `project.dataset.table` in backticks.

```sql
SELECT region, SUM(amount) AS revenue
FROM `example-prj.sales.orders`
WHERE order_date >= '2026-01-01'
GROUP BY region
ORDER BY revenue DESC;
```

```bash
bq load --source_format=PARQUET sales.orders gs://example-landing/orders/*.parquet
bq query --use_legacy_sql=false --dry_run 'SELECT region FROM `example-prj.sales.orders`'
gcloud storage cp ./exports/*.csv gs://example-landing/exports/
gcloud storage buckets create gs://example-landing --location=europe-west1
```

How to eliminate options quickly:

- **Wrong tool.** BigQuery jobs (load, query, extract, tables, datasets) use `bq`; Cloud Storage objects and buckets use `gcloud storage` (the older `gsutil` still exists); Dataflow jobs use `gcloud dataflow`.
- **Wrong clause.** A filter on an aggregate belongs in `HAVING`, not `WHERE`; a filter on a window function result belongs in `QUALIFY`.
- **Wrong cost lever.** `LIMIT` doesn't reduce the bytes a BigQuery query scans; selecting fewer columns and filtering on the partitioning column do.
- **Invented syntax.** Distractors use plausible flags or functions that don't exist. Certidrill only uses syntax checked in the documentation.

<!-- section: renamed-products -->
## Product names in November 2026

The exam guide was written with older product names. Google renamed several of them in 2025 and 2026, and Certidrill uses the current names, with the old one in brackets the first time:

| Name in the exam guide | Current name |
| --- | --- |
| Looker Studio | Data Studio (paid edition: Data Studio Pro) |
| Analytics Hub | BigQuery sharing |
| Vertex AI, Model Registry | Gemini Enterprise Agent Platform ("Agent Platform"), Agent Platform Model Registry; AutoML and Colab Enterprise are documented under it |
| Dataproc | Managed Service for Apache Spark (Workflow Templates keep their name) |
| Cloud Composer | Managed Service for Apache Airflow |
| Cloud Functions | Cloud Run functions |
| Dataplex Universal Catalog | Knowledge Catalog (data quality and profiling scans) |
| Log Analytics | Observability Analytics |
| Basic roles Owner, Editor, Viewer | Admin, Writer, Reader; Owner, Editor and Viewer remain as legacy basic roles |

A feature in **Preview** is never the correct answer in Certidrill questions. Gemini Cloud Assist is in Preview in November 2026. Customer-supplied encryption keys (CSEK) are deprecated for Compute Engine but still supported for Cloud Storage objects.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| Storage Transfer Service | Transfer Appliance | Online transfer over the network; versus a physical device shipped to Google when the network is too slow |
| Storage Transfer Service | BigQuery Data Transfer Service | Copies files into Cloud Storage; versus scheduled loads into BigQuery tables, from SaaS apps, other warehouses or storage |
| ETL | ELT | Transform before loading (Dataflow, Cloud Data Fusion); versus load raw data first and transform with SQL in BigQuery (Dataform, scheduled queries) |
| Dataflow | Cloud Data Fusion | Code (Apache Beam) or templates, batch and streaming; versus a visual drag-and-drop pipeline designer |
| Dataform | Scheduled queries | Versioned SQL workflows with dependencies and assertions; versus one SQL statement run on a schedule |
| BigQuery | Cloud SQL | Analytics over terabytes; versus transactional MySQL, PostgreSQL or SQL Server for an application |
| Bigtable | Spanner | Wide-column NoSQL with millisecond latency at huge throughput; versus relational, strongly consistent and globally scalable |
| Looker | Data Studio | Governed semantic model in LookML; versus free, self-service reports over many sources |
| Nearline, Coldline, Archive | Standard | Minimum storage durations of 30, 90 and 365 days and retrieval fees; versus none |
| Lifecycle `Delete` | `SetStorageClass` | Removes objects; versus moves them to a colder class |
| Uniform bucket-level access | Fine-grained access | IAM only for the whole bucket (recommended); versus IAM plus per-object ACLs |
| High availability | Backup | A standby protects against a zone failure; only a backup protects against a deleted table or corrupted data |
| CMEK | CSEK | Key kept in Cloud KMS, you control rotation and disabling; versus a key you supply with every request, and losing it loses the data |

<!-- section: study-plan -->
## A study plan that works

1. Read the chapters in order: module 1 (ingestion) creates the data that modules 2 to 4 analyze, schedule and protect.
2. Use a Google Cloud project with the free trial or the BigQuery sandbox. Load a public CSV and a Parquet file with `bq load`, write queries with `GROUP BY`, `JOIN` and a window function, open a Colab Enterprise notebook from BigQuery, build a Data Studio report, create a BigQuery ML model, schedule a query, create a bucket with a lifecycle rule. Delete everything afterwards.
3. Learn the decision tables of each chapter by heart: most questions are a product choice driven by one requirement.
4. After each module, take a mock exam. For every question, including the ones you got right, say why each wrong option fails.
5. Book the exam when three full mock exams in a row reach 80 % or more within 2 hours on questions you haven't seen before.
