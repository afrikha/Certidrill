# QZ-gcp-adp-32-schedule-monitor — report

File: `content/gcp-adp/quizzes/32-schedule-monitor.yaml` (10 questions, 8 single + 2 multi; check: 0 problem(s), 0 warning(s)).

## Verified (docs.cloud.google.com, 2026-12-01)
- Scheduling queries: DTS required; 5-minute minimum; `bq update --update_credentials --service_account_name --transfer_config`; owner = identity whose credentials run the query; `mytable${run_date}` recommended for ingestion-time partitioning with partitioning field blank.
- Dataflow data sampling: exception sampling on by default (Java/Python 2.51+), Portable Runner required, viewed in the Data Sampling tab of the logs panel. Launch stage not stated on the page.
- Dataflow Execution details: streaming data freshness per stage with "potential slowness/stuckness" flags, Stage Info (system lag, watermark, stragglers); critical path and worker progress are batch views.
- Create BigQuery subscriptions: `data` column (BYTES/STRING/JSON) when no schema option; Write metadata columns; Drop unknown fields; BigQuery Data Editor for the service agent or user-managed SA.
- Log-based metrics overview: counter vs distribution; user-defined metrics are not retroactive.
- Workflow templates overview (managed cluster vs cluster selector, job prerequisites); Dataform "Schedule runs" (workflow configurations, unix-cron).
- Trigger Managed Airflow DAGs with Cloud Run functions: Eventarc trigger -> function -> Airflow REST API with `conf`; trigger SA needs Composer User; doesn't work with Private IP / VPC SC.
- Eventarc Standard Cloud Storage route: bucket in same project and same region or multi-region as the trigger; Cloud Storage service agent needs Pub/Sub Publisher.

## Doubts / not verified
- q8: that `WRITE_TRUNCATE` with a `${run_date}` partition decorator overwrites only that partition is standard BigQuery behaviour but the fetched page only recommends the decorator and does not state partition-only overwrite explicitly.
- Managed Airflow environment billing while idle: not stated on the fetched overview; q7 relies only on "persistent GKE-based deployment" (stated) and the stem's "no environment that stays deployed between runs".
- Data sampling launch stage not stated on the page (assumed GA; it is not the decisive point of a hard question).

## Chapter issues
- Section dataflow-monitoring: the "Data sampling" row is fine, but the chapter does not mention that exception sampling is on by default and that samples appear in the Data Sampling tab of the logs panel; could be added.
- Section pubsub-to-bigquery: "BigQuery subscription with a single message transform" is presented without a launch stage; the SMT overview page does not state GA/Preview: to verify before relying on it.
- Section eventarc-triggers (Managed Airflow row): the chapter omits the Composer User role for the trigger's service account and the Private IP / VPC SC limitation of the REST-API pattern.
