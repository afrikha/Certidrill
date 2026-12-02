# QZ-gcp-pde-12-reliability-fidelity — report

File: `content/gcp-pde/quizzes/12-reliability-fidelity.yaml` (10 questions, English only). Check: `npx tsx factory/check-quiz.ts gcp-pde 12-reliability-fidelity` → 0 problem(s), 0 warning(s).

Coverage: 1.2.1 (q1, q6), 1.2.2 (q3, q7), 1.2.3 (q5, q8 multi), 1.2.4 (q2, q9), 1.2.5 (q4, q10 multi). Mock-exam decisions avoided (checked against every 1.2.x question in `questions/design/`).

Pages fetched on 2026-12-01: Write queries with Gemini assistance, Bigtable overview and schema design, Scheduling queries, JOBS_BY_ORGANIZATION view, Managed Service for Apache Spark high availability mode and Cloud Storage connector, BigQuery multi-statement transactions, Dataform "Test data quality" and "Set dependencies".

## Doubts / not verified on a fetched page
- q1: that BigQuery Studio User and Service Usage Consumer contain no `cloudaicompanion.*` permission was not checked on the roles reference (consistent with the Gemini page, which lists only Gemini for Google Cloud User).
- q7: `total_slot_ms` column and the `region-eu` qualifier are standard but fell in the truncated part of the fetched page; the role (BigQuery Resource Viewer, `bigquery.jobs.listAll` on the organization) was verified. JOBS_BY_USER scope (current user's jobs) not re-read.
- q10: that a `rowConditions` expression with aggregates is invalid follows from "fails if any row evaluates to false" (per-row evaluation); primary keys `NOT ENFORCED` not re-read on a fetched page.
- The Gemini page labels "Convert comments to SQL" Preview but lists generating SQL from a comment without a label; q1/q6 rely only on the SQL generation tool (no Preview label).

## Chapter issues (12-reliability-fidelity.en.md)
- **Wrong/misleading Exam tip (1.2.5)**: "Stop the downstream steps when today's load contains duplicate keys is a Dataform assertion". By default a dependency's failing assertion does **not** block the dependent action; it must be added as a dependency (`dependOnDependencyAssertions: true`, `includeDependentAssertions`, or the assertion name in `dependencies`). The chapter should say so.
- Disaster recovery table: Managed Service for Apache Spark HA mode — add that all nodes of an HA cluster are in one zone (no zone or region protection) and that the number of masters is set only at creation.
- Transactions: the chapter could add that `CREATE TEMP TABLE` is allowed inside a transaction (only DDL on permanent entities is refused) and that session mode lets a transaction span several queries.
- Scheduled queries: minimum interval 5 minutes and failure email notifications are not in the chapter (only "one recurring SQL statement").
- Monitoring table: `INFORMATION_SCHEMA.JOBS_BY_ORGANIZATION` (organization-wide, BigQuery Resource Viewer on the organization) could be named next to `JOBS`.
