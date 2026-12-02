# QZ-gcp-pde-13-portability-migrations — report

File: `content/gcp-pde/quizzes/13-portability-migrations.yaml` (10 questions, 8 single + 2 multi, English only). Check: `npx tsx factory/check-quiz.ts gcp-pde 13-portability-migrations` → 0 problem(s), 0 warning(s).

Objectives: 1.3.1 (q5), 1.3.2 (q4, q10), 1.3.3 (q1, q8), 1.4.1 (q3, q6), 1.4.2 (q2, q7, q9). Mock-exam questions of these objectives were read; the quiz tests other decisions (profile scan vs discovery, STS from Azure, interactive vs batch translator, BigLake row-level security, on-demand for sporadic use, waves by dependency, network vs appliance where the network wins, discovery + auto data quality, DMS promotion order, folder-level resource locations + non-retroactivity).

## Pages fetched (2026-12-01)

Data profiling overview, Storage Transfer Service overview, Introduction to BigLake tables, interactive SQL translator, Introduction to workload management, Transfer your large datasets (Architecture Center), Overview of sensitive data discovery, Auto data quality overview, DMS for PostgreSQL "Promote a migration job", Restrict resource locations + supported services, Introduction to BigQuery migration, Assess and discover your workloads.

## Doubts / not verified on a fetched page

- q5: "custom query quotas per day" as a hard cap: the workload management page says projects can set quotas as a hard cap on cost; the per-day granularity is from memory (QueryUsagePerDay).
- q9: "before promotion the destination can't take application writes" (read-only replica) is from memory; the promote page only says promotion makes it a standalone primary.
- q3: the interactive translator's `gcloud alpha bq migration translate` command is Preview; the question uses the console only.
- q6: the architecture page speaks of "batches" of workloads, not "waves"; the question's dependency reasoning follows the page (favor few, loosely coupled dependencies; non-critical first movers).
- q10: the page says Pub/Sub topics are global but message storage follows the constraint; the question names only datasets, buckets and Dataflow jobs, all confirmed.

## Chapter issues (13-portability-migrations.en.md)

- Lakehouse/BigLake: the fetched BigQuery page is still titled "Introduction to BigLake tables"; the chapter's "Lakehouse tables (formerly BigLake)" naming could confuse learners who search the docs. Not wrong per the profile, but worth a parenthetical "BigLake tables" in the table.
- Data profiling: the docs now list Iceberg, Hive and SAP BDC Delta Lake tables managed by Lakehouse, and note that multiple data profile scans aren't supported for Lakehouse tables; sampling is available only in Standard mode. Chapter is consistent but less precise.
- Auto data quality: the overview page doesn't state a launch stage for the feature as a whole (its debug query feature is Preview); the chapter presents data quality scans without a stage. Not changed.
- Transfer Appliance timings in the chapter (under 25 days capture, ~10 business days) were not on the fetched Architecture page; not verified.
- The BigQuery migration intro page lists Databricks among supported sources (chapter lists Teradata, Redshift, Snowflake, Oracle, Netezza, Hive, Spark SQL): the chapter could add it.
