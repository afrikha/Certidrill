# QZ-dea-c01-33-monitoring — report

File: `content/dea-c01/quizzes/33-monitoring.yaml` (10 questions: 8 single, 2 multi at positions 9 and 10). Check: 0 problem(s), 0 warning(s). All 8 objectives tested (3.3.4 and 3.3.7 twice).

## Pages fetched (2026-12-05)
Logging network activity events (CloudTrail); Log classes (CloudWatch Logs); Create a composite alarm; Creating a trail for an organization; Audit logging for Amazon Redshift Serverless; CloudWatch contributor insights for DynamoDB: How it works; Working with log groups and log streams; Planning and configuring instance fleets for your Amazon EMR cluster; SVV_TABLE_INFO; What is Amazon OpenSearch Service?; stats (CloudWatch Logs Insights). The Firehose buffering hints page returned no content (question dropped).

## Chapter checks
- **Log classes**: the page lists many more features unavailable in Essentials than the chapter (also facets, anomaly detection, field indexing, GetLogEvents/FilterLogEvents, Container/Lambda Insights, embedded metric format). It also says that from December 2026 the APIs return `ESSENTIALS` instead of `INFREQUENT_ACCESS`; `CloudFormation` example uses `STANDARD`, fine.
- **Retention**: the chapter says "set 1 day to 10 years per group (`put-retention-policy`)"; the fetched page documents account-level retention policies (`put-account-policy`, which override a group's own setting) and does not state the per-group range. The chapter does not mention account-level retention policies.
- Redshift Serverless audit logs: CloudWatch Logs only, log groups `/aws/redshift/<namespace>/<log_type>`, auto-created groups with retention Never Expire: matches the chapter.
- CloudTrail network activity events: the page adds an `errorCode` selector `VpceAccessDenied` to log denied calls only; not in the chapter.
- EMR instance fleets: up to 30 instance types per fleet with an allocation strategy (CLI/API); the page is internally inconsistent about console limits (5 vs 15 for task fleets).

## Doubts / unverified
- Q1 option d ("Service events"): AWS service events exist in CloudTrail, but were not on a fetched page.
- Q10: ANALYZE and VACUUM SORT ONLY behaviour is standard Redshift knowledge; the fetched page only defines `stats_off` and `unsorted`.
- Q6 option a: that DynamoDB Streams do not contain throttled requests is general knowledge.
- No mock-exam question found wrong or out of date for 3.3.x.
