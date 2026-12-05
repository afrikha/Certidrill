# QZ-dop-c02-41-metrics-collection — report

File: `content/dop-c02/quizzes/41-metrics-collection.yaml` (10 questions; objectives 4.1.1, 4.1.2, 4.1.5 ×3, 4.1.7 ×2, 4.1.8, 4.1.9 ×2; multi at positions 8 and 9 (choose two) and 10 (choose three)). Check: `npx tsx factory/check-quiz.ts dop-c02 41-metrics-collection` → 0 problem(s), 0 warning(s).

The 23 mock-exam questions of these objectives were read; the quiz avoids their decisions (cross-account observability, Container Insights, Application Signals, Synthetics, detailed monitoring, high-resolution PutMetricData alarm, dimension mismatch, statistic sets, Fluent Bit Pod Identity, agent instance role, S3 access logging, flow logs trust, metric filter default/JSON/term/CloudTrail, metric stream include/percentiles/monitoring account/partner, agent aggregation, EMF, agent memory/disk, agent fleet deployment).

## Pages fetched (2026-12-05)

Metrics concepts; Creating metrics from log events using filters; Log classes; Send Amazon ECS logs to CloudWatch; Amazon ECS task execution IAM role; Lambda Insights; procstat plugin; Set up a metric stream; Custom setup with Firehose; Using condition keys to limit access to CloudWatch namespaces; CloudWatch agent configuration file; interface VPC endpoints for CloudWatch; Example task definition: Route logs to FireLens; Publish custom metrics (PutMetricData / EMF).

## Doubts and unverified facts

- Q3: the "Send Amazon ECS logs to CloudWatch" page states no role for Fargate; the task execution role page lists "sending container logs to CloudWatch Logs with the awslogs log driver" among its uses. The question is set on Fargate for that reason (on EC2 the container instance role can also carry the permissions).
- Q6: the Custom setup page presents include and exclude as alternatives and says Exclude is for "most namespaces"; it does not state in words that namespaces created later are streamed automatically under an exclude filter (it follows from the exclusion logic). The chapter's "include or exclude, not both" is not stated on the fetched pages (only in the PutMetricStream API reference, not fetched).
- Q7: that PutMetricData has no resource-level permissions is implied by the namespace-condition page (Resource "*"), not stated; the Service Authorization Reference was not fetched.
- Q9: the FireLens page says the task role must hold the routing permissions but names no action; `firehose:PutRecordBatch` (used by the Fluent Bit Firehose output) is from general knowledge.
- Q10: relies on `force_flush_interval` of the metrics section (default 60 s, verified) and on high-resolution alarms with 10- or 30-second periods (verified on the PutMetricData page).

## Chapter remarks (not edited)

- Section "Creating metrics from log events with metric filters": "a log group can have up to 100 of them" is not on the metric filter page (quota page not fetched).
- Section "IAM roles and permissions": the row "ECS awslogs log driver → task execution role" is right for Fargate; for EC2 the ECS page also requires the permissions on the container instance role (or the execution role when assigned). Worth one clause.
- Log classes: AWS now documents that Infrequent Access is renamed Essentials and that, from December 2026, read APIs return `ESSENTIALS` in `logGroupClass`; the chapter's "(being renamed Essentials)" is consistent.
- Mock-exam questions read: none found wrong or out of date.
