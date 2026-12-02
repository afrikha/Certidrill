# Report — Q-gcp-psoe-6b (GCP-PSOE, observability, 6.2.3–6.2.6)

29 standalone questions in `content/gcp-psoe/questions/observability/`, prefix `gcppsoe-6b-`.
Per objective: 6.2.3 = 8, 6.2.4 = 7, 6.2.5 = 7, 6.2.6 = 7. Types: single 23, multi 6 ("Choose two.", 5 options, no scoring NOTE because multi is all_or_nothing).
Difficulty: 6 easy / 14 medium / 9 hard. Validators: `factory/validate.ts` and `content:validate` both report 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-01) and used as references

- Analyze ingestion with Cloud Monitoring (SecOps) — chronicle/docs/ingestion/ingestion-notifications-for-health-metrics
- Configure silent-host monitoring (SecOps) — chronicle/docs/ingestion/silent-host-monitoring
- Manage audit logs (SecOps) — chronicle/docs/reference/audit-logging
- Create and manage notification channels — monitoring/support/notification-options
- Behavior of metric-based alerting policies — monitoring/alerts/concepts-indepth
- Annotate notifications with user-defined documentation — monitoring/alerts/doc-variables
- Cloud Audit Logs overview — logging/docs/audit
- Analyze logs using Logs Explorer and Observability Analytics — logging/docs/log-analytics

## Doubts and observations

1. **Silent-forwarder timing (course chapter 62, section silent-sources).** The fetched SecOps page says that for a 60-minute alert the rolling window plus the trigger absence time must total 1 hour (both "up to 1 hour"). The chapter's pattern shows rolling window 1 hour + absence time 1 hour with "Result: alert after 60 minutes", which looks inconsistent. No question tests this timing; the course owner should re-check the chapter.
2. **Google Chat notification channel is Preview** on the notification-channels page. Chapter 62 lists Google Chat among channels without that mark; no question uses Google Chat as a correct answer. Suggest marking it Preview in the chapter.
3. **SecOps Data Access audit logs are enabled by default** (SecOps audit-logging page), unlike most Google Cloud services (Cloud Audit Logs overview: disabled by default except BigQuery). The profile's trap "Data Access audit logs off by default" applies to Google Cloud services in general, not to SecOps' own audit logs; question `who-changed-feed` relies on Admin Activity logs only, so it is unaffected.
4. **`alert-policy-role`**: correct answer `roles/monitoring.alertPolicyEditor` follows the SecOps page's stated prerequisite. Whether that role alone lets the console list existing notification channels was not verified; the stem says channels already exist and are managed by another team.
5. **Notification channel roles**: the notification-channels page names Monitoring Editor for creating channels; not used in a question.
6. Gemini Cloud Assist (Preview) and Health Hub / feed analysis in Cloud Logging (Preview) are never correct answers; 6.2.5 relies on Cloud Monitoring metrics, feed status, audit logs in Logs Explorer and Observability Analytics.
7. Existing `gcppsoe-1a-silent-edr-source` (absence per `log_type` after a feed credential rotation) overlaps the 6.2.6 theme; 6b questions test different decisions (grouping by `collector_id`, per-host ingestion labels, active-passive trigger, feed_name grouping, dashboard vs alert, agent metric).
