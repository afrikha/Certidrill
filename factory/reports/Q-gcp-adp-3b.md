# Q-gcp-adp-3b — report

38 questions in `content/gcp-adp/questions/orchestration/` (prefix `gcpadp-3b-`): 3.2.1 = 13, 3.2.2 = 13, 3.2.3 = 12; single 30, multi 8; difficulty 11 easy / 19 medium / 8 hard. Validator: 0 problem(s).

Facts checked with WebFetch on 2026-11-30 (docs.cloud.google.com): Scheduling queries (BigQuery), About Cloud Scheduler, Cloud Scheduler HTTP target auth, Write Airflow DAGs (Managed Service for Apache Airflow), Dataflow monitoring interface / job metrics / job graphs / execution details / pipeline logs, Dataflow horizontal autoscaling (in-flight update of max workers for Streaming Engine), Logging query language, log-based metrics, log-based alerting policies, sinks, Observability Analytics, Cloud Audit Logs, Cloud Monitoring alerting overview.

Doubts:
- `gcpadp-3b-log-sink-bigquery-multi`: for a sink created in the console to a BigQuery dataset in the same project, the writer identity's permission may be granted automatically; the "grant BigQuery Data Editor" option is still a correct step per the routing page, but a reviewer may want "in another project" in the stem.
- `gcpadp-3b-log-metric-count-alert`: Cloud Monitoring also has SQL-based alerting policies over log data; the distractor is "an Observability Analytics query" (no alert), so the log-based counter metric remains the single answer, but the distractor is close.
- `gcpadp-3b-sq-write-truncate-snapshot`: distractor `WRITE_EMPTY` is a BigQuery write disposition not offered by the scheduled query UI; explanation says so.
- `gcpadp-3b-sq-pause-during-migration`: the "On-demand then re-enter schedule" distractor is technically workable; it is wrong only because the stem requires keeping the schedule unchanged.
- Reference title for `using-monitoring-intf` taken as "Dataflow job metrics | Google Cloud Documentation" (H1 seen; suffix assumed by analogy with other Dataflow pages).
- `gcpadp-3b-log-admin-activity-dataset-delete-multi` relies on BigQuery dataset deletion being an Admin Activity (ADMIN_WRITE) entry — not re-fetched on the BigQuery audit log page.
