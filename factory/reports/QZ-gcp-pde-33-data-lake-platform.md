# QZ-gcp-pde-33-data-lake-platform — notes

`content/gcp-pde/quizzes/33-data-lake-platform.yaml`: 10 questions, English only, `draft`. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 3.3.1 (q3, q6, q8), 3.3.2 (q4), 3.3.3 (q1, q5, q9), 3.4.1 (q2, q10), 3.4.2 (q7). Types: 8 single, 2 multi (q8 choose two, q10 choose three). There is no scoring NOTE because the blueprint scores `multi` all or nothing.

## New decisions (not used by the 40 mock questions of these objectives)

- Data profile scan versus quality scan, lineage and glossary (q1).
- BigLake tables are read-only for DML (q2).
- Maximum bytes billed on one job versus a project quota, a dry run or `LIMIT` (q3).
- `--delete-max-idle` versus max-age, expiration time or autoscaling (q4).
- Cloud Storage Data Access audit logs are off by default (q5).
- A Hive partitioning option that requires a partition filter on a BigLake table (q6).
- One VPC Service Controls perimeter for all domain projects, versus one perimeter per domain (q7).
- A row access policy plus an enforced policy tag on a BigLake table, enforced through the Storage Read API (q8).
- Data quality scans as code, exported to BigQuery, versus profile scans, legacy tasks or console scans (q9).
- Data Fusion, Sensitive Data Protection discovery and Dataflow (q10).

## Chapter vs current docs (fix in the chapter, not done here)

- **BigLake read-only**: "Introduction to BigLake tables" lists read-only as a limitation of *all* BigLake tables ("cannot modify … using DML statements or other methods"). The chapter states it only for BigLake tables over Cloud Storage files. It's consistent, but the chapter could state it generally.
- **Who may bind tables to connections**: the same page names the BigQuery Connection Administrator role as an example of the ability analysts shouldn't have. The chapter only says "permission to bind tables to connections", which is fine.
- **Dynamic data masking on BigLake**: the page says it's available for Cloud Storage-based BigLake tables. It says the Storage API enforces *row- and column-level* policies on all BigLake access, but it doesn't say this explicitly for masking. The chapter's access table says masking is enforced "through the Storage Read API, in Spark and other connectors". That holds for row and column policies, and is not explicit for masking.
- **Cloud Storage audit logs**: confirmed off by default. Missing from the chapter: access through `allUsers`/`allAuthenticatedUsers` is never logged, even with Data Access logs enabled (usage logs are recommended instead). Lifecycle and Autoclass changes are also not tracked.
- **Scheduled deletion**: the gcloud flags are `--delete-max-idle` (5 min–14 days), `--delete-max-age` and `--delete-expiration-time` (10 min–14 days). By default, idle accounts for YARN activity as well as Jobs API jobs. The chapter doesn't give flags, so there's no error.
- **Data quality "triggered after a load by the orchestrator"** (chapter, 3.3.3): the "Auto data quality overview" page mentions scheduled or on-demand runs, gcloud/REST, and rules as code (Terraform, Cloud Build, GitHub). It doesn't mention triggering from Managed Service for Apache Airflow or stopping a pipeline. I didn't verify this claim; no question relies on it.
- **Data profiling**: Lightweight profiling mode is labeled Preview. Standard mode has no label, and the page doesn't say GA explicitly. Supported sources now include Iceberg, Hive and SAP Business Data Cloud Delta Lake tables managed by Lakehouse.

## Doubts / not verified on a fetched page

- q6: the Hive partitioning page says `requirePartitionFilter` is set when the table is created, so the option says "re-create". I didn't check whether an existing table can be updated in place.
- q4: "can't repeat every day" is inferred from the flag taking a single timestamp 10 min–14 days ahead.
- q10: Dataflow facts (serverless, autoscaling streaming) are not backed by a fetched page; the references are Data Fusion and SDP discovery. The Data Fusion overview says "visually design data and control flows" and lists plugins. It doesn't say "code-free".
- q3: maximum bytes billed is presented as a per-job setting. I didn't check whether an administrator can enforce a project-level default.
- No Preview or deprecated feature is a correct answer.
