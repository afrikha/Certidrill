# Q-gcp-pdbe-2a — report

56 standalone questions in `content/gcp-pdbe/questions/manage/`, prefix `gcppdbe-2a-`, 8 per objective (2.1.1, 2.1.2, 2.2.1–2.2.5).
Types: single 45, multi 11 (5 options, "Choose two.", no scoring NOTE because multi is all_or_nothing). Difficulty: 11 easy / 28 medium / 17 hard.
`CERT=gcp-pdbe npx tsx factory/validate.ts --prefix gcppdbe-2a-` → 0 problem(s); `npm run content:validate -- --cert gcp-pdbe --prefix gcppdbe-2a-` → 0 problem(s), 0 warning(s).
No existing gcp-pdbe question stems when the batch was written (bank empty), so no overlap check was possible against other batches; course chapters for the manage domain did not exist yet.
All references are docs.cloud.google.com pages fetched on 2026-11-30/12-01, titles as returned by the pages.

## Doubts / inferences (not stated word for word on a fetched page)

- `iam-condition-instance`: the explanation states that Cloud SQL roles are granted at project (or higher) level rather than on an individual instance policy, inferred from the "Use IAM Conditions" page (its per-instance example uses a project binding with a resource.name condition). Reviewer: confirm that Cloud SQL has no instance-level IAM policy.
- `valkey-iam-auth`: the Memorystore for Valkey IAM authentication page does not state its launch stage; assumed GA (no Preview label on the page). Whether it must be enabled at creation is not stated; the option says only "Enable IAM authentication on the instance".
- `iam-token-expiry`: "a 12-hour lifetime isn't an option" relies on the Cloud SQL IAM authentication page (tokens valid for one hour); `gcloud sql generate-login-token` has no documented lifetime option on the fetched page.
- `mysql-slow-log` (`long_query_time`) and `pg-blocking-session` (`pg_blocking_pids()`, `pg_terminate_backend()`, VACUUM FULL exclusive lock) rely on standard MySQL/PostgreSQL behaviour; the Cloud SQL pages fetched mention slow_query_log/log_output and pg_terminate_backend but not long_query_time or pg_blocking_pids.
- `sqlserver-ad-logins`: IAM database authentication being MySQL/PostgreSQL only is from general Cloud SQL knowledge (consistent with the IAM authentication pages, which exist for MySQL and PostgreSQL only).
- `quota-request-roles`: uses role display names (Quota Administrator, Service Usage Admin) as given by the "Quota permissions" page; role IDs not verified, so not written.
- `databoost-concurrency`: the Spanner quotas page gives 1,000 concurrent Data Boost requests in us-central1 and 400 per region elsewhere, but does not say whether the quota is adjustable; the correct answer therefore limits parallelism instead of requesting an increase.
- Quota adjuster: the page gives no launch stage for the adjuster itself (only the Cloud Quotas API folder/org settings are Preview) and does not list Spanner; used only as a distractor.
- Avoided on purpose: Bigtable numeric CPU recommendations (the performance page now gives 90 % throughput / 60 % latency "regardless of the number of clusters", which conflicts with older per-routing figures); `database/memory/components` as a correct answer (the metric is BETA in the metrics list, though the Cloud SQL memory pages recommend it); the AI-assisted troubleshooting of Query insights (Preview).
- Related but distinct decisions: `spanner-multiregion-cpu` (multi-region, 45 % per region → add capacity) and `spanner-regional-alerts` (regional, 65 % / 90 % alert thresholds); `spanner-lock-rows` (identify contention with LOCK_STATS) and `spanner-lock-fixes` (reduce contention); `spanner-databoost-bq` (Data Boost is right) and `spanner-low-priority` (Data Boost excluded by cost, priority is right).
- Bigtable now has Enterprise and Enterprise Plus editions (Data Boost on both; Enterprise Plus adds SQL and HDD/tiered storage); not tested here, but other batches should check edition wording.
