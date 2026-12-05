# QZ-dea-c01-31-automation — report

File: `content/dea-c01/quizzes/31-automation.yaml` (10 questions: 7 single, 3 multi at positions 7, 9, 10). Check: 0 problem(s), 0 warning(s). All 9 objectives tested (3.1.8 twice).

## Pages fetched (2026-12-05)
Lambda quotas; How Lambda processes records from stream and queue-based event sources; Amazon Athena FAQs; ListObjectsV2; Cache settings for REST APIs in API Gateway; Using auto scaling for AWS Glue; Configuring flexible time windows in EventBridge Scheduler; Using Map state in Distributed mode; Managing Python dependencies in requirements.txt (MWAA); Managing access to service-specific VPC endpoints (MWAA); Create the VPC network (MWAA); Using Lambda with Amazon SQS; Handling errors for an SQS event source in Lambda; Comparison operators for use in event patterns (EventBridge); Scheduled queries with query editor v2; What is Amazon SageMaker Unified Studio?

## Chapter checks
- Lambda timeout "up to 30 minutes (1,800 seconds)": confirmed by the current Lambda quotas page (1,800 seconds; 5,400 seconds for Lambda Managed Instances with asynchronous and event source mapping invocations, which the chapter does not mention).
- **Athena "10 MB minimum per query"** (section "Querying data with Amazon Athena"): not found on the Athena FAQ page fetched; not verified. Q1 tests instead what the FAQ states (failed queries not charged, canceled queries charged for data scanned).
- **Glue Auto Scaling**: the current page describes a new *managed scaling profile* (`--scaling-profile balanced`, Spark ETL on Glue 6.0+) and calls `--enable-auto-scaling true` (Glue 3.0+) *legacy* auto scaling. The chapter mentions only "Auto Scaling"; consider adding the managed scaling profile. Mock questions `deac01-1c-glue-auto-scaling` and `deac01-1d-glue-auto-scaling-volume` should be checked against this change.
- MWAA: the chapter says to pin versions with the constraints file. For Private network environments without internet access, the MWAA page says to install from wheels in `plugins.zip` with `--find-links /usr/local/airflow/plugins` and `--no-index`, **without** `--constraint` (Q7). Worth an exam-trap line in the chapter.

## Doubts / unverified
- Q4: the cache page shows that query strings not declared as cache keys are ignored when serving a cached response; that no query string is a cache key by default is inferred, not stated verbatim.
- Q6: the query editor v2 overview page confirms schedules for ETL and refresh SQL; how scheduling works (EventBridge, Data API) was not on the fetched page. The scenario uses a provisioned cluster to avoid relying on unverified Serverless support.
- Q7 option a: that the web server access mode does not give workers internet access is from general MWAA knowledge, not quoted from a fetched page.
- Q9: the "six times the function timeout" guidance was not on the fetched pages, so the option only says "well above the function timeout"; the fetched page confirms messages are hidden for the visibility timeout and that by default a failed batch becomes visible again in full.
- Q10: Express vs Standard billing model (per execution/duration vs per state transition) comes from the chapter, not from a fetched page.
- No mock-exam question found wrong for 3.1.x beyond the Glue auto scaling note above.
