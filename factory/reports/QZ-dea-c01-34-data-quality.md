# QZ-dea-c01-34-data-quality — report

File: `content/dea-c01/quizzes/34-data-quality.yaml` (10 questions: 8 single, 2 multi at positions 7 and 9). Check: 0 problem(s), 0 warning(s). All 5 objectives tested (3.4.2 three times; 3.4.1, 3.4.3 and 3.4.5 twice; 3.4.4 once).

## Pages fetched (2026-12-05)
Data Quality Definition Language (DQDL) reference; IsPrimaryKey; Anomaly detection in AWS Glue Data Quality; Evaluating data quality for ETL jobs in AWS Glue Studio; AWS Glue Data Quality; Validating data quality in AWS Glue DataBrew; Creating and working with AWS Glue DataBrew recipe jobs; Transform data (SageMaker Canvas); Parallelize tasks (AWS Prescriptive Guidance).

## Chapter out of date / to correct (not edited)
- **Dynamic rules in the Data Catalog**: the chapter's table says Data Catalog-based quality has no dynamic rules. The current "AWS Glue Data Quality" comparison table says dynamic rules are **supported** in both the Data Catalog and ETL jobs, while the DQDL reference still says "Dynamic rules are only supported in AWS Glue ETL". AWS pages disagree; no quiz question depends on it.
- **Anomaly detection**: the current page says anomaly detection is supported in both Glue ETL and the Data Catalog (`ObservationScope: ALL`), needs at least three data points, and that anomalies do not change the data quality score. The DQDL page says analyzers are not supported in the Data Catalog. The chapter ties anomaly detection to analyzers only; worth clarifying.
- **"Fail job after loading data to target"**: the Glue Studio page describes this action as "The job fails and no data is saved. In order to save the results, choose an Amazon S3 location..."; the chapter (and the action's name) suggests the data is loaded before the job fails. The documentation wording is ambiguous; I avoided this action as a correct answer. Mock questions that rely on this action should be rechecked.
- `where` clause: the DQDL page says it is "only supported in AWS Glue 4.0" (likely 4.0 and later); Q8 uses Glue 4.0.

## Doubts / unverified
- Q2: the exact null behaviour of IsUnique was not on a fetched page; the explanation avoids claiming it.
- Q3: Deequ/PyDeequ as a library for EMR comes from the chapter; the fetched page only says Glue Data Quality is built on Deequ.
- Q5/Q10: that coalesce merges partitions without redistributing records, and that maxRecordsPerFile does not split one task's work, are standard Spark behaviour; the fetched page says repartition(N) divides data equally and warns about skewed partition values in partitioned writes.
- Q6 option a: the `Outcome` column name of rule outcomes was not verified (the option is a distractor).
- Q9 option d: that a profile job still completes when its data breaks the rules is inferred from the validation event description.
- No mock-exam question found wrong or out of date for 3.4.x, apart from the "Fail job after loading" note above.
