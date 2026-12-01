# QZ-gcp-pde-53-monitoring-troubleshooting

File: `content/gcp-pde/quizzes/53-monitoring-troubleshooting.yaml` (10 questions, English only; 8 single, 2 multi at positions 6 and 9). Check: 0 problem(s), 0 warning(s).

Objectives: 5.4.1 (q1, q6), 5.4.2 (q3, q9), 5.4.3 (q2, q4, q7, q10), 5.4.4 (q5, q8). Mock-exam decisions of these objectives were avoided (no Composer metrics, log-based counter, INFORMATION_SCHEMA labels, forecast budget, custom quota, quota alert, assign none, cancel job, idle sharing, PIPELINE assignment, backendError, notFound location, responseTooLarge, billingTierLimit).

## Doubts and unverified facts
- q8: `gcloud dataflow jobs update-options` (in-flight update of min/max workers for Streaming Engine jobs) is documented on "Update an existing pipeline", but the fetched text did not show a launch stage. I believe it is GA; please confirm no Preview banner.
- q5: that `gcloud dataproc jobs delete` refuses an active job and that `--num-workers=0` is invalid on a standard cluster come from knowledge, not from a fetched page (only `jobs kill` was fetched).
- q1: Data Access vs Admin Activity split for BigQuery dataset deletion/IAM change relies on the general audit-logs page, not the BigQuery audit-logs reference.

## Chapter issues against current docs
- Chapter table lists `rateLimitExceeded` (403). The current "HTTP status and error codes for BigQuery API" page (bigquery/docs/errors) shows a `jobRateLimitExceeded` reason (400) for job rate and concurrency limits; `rateLimitExceeded` still appears on "Troubleshoot quota and limit errors". Worth checking the table.
- Chapter maps `resourcesExceeded` fixes generally; the query troubleshooting page now gives a specific "Top memory consumer(s): ORDER BY operations" variant (remove ORDER BY in subqueries/WITH, add LIMIT, avoid large OFFSET) that the chapter could mention.
- Budgets page now mentions a separate "spend cap" budget type for some services, while "alerts-only" budgets don't cap spend. The chapter does not mention it.
- BigQuery labels: dataset labels go to storage billing only, table/view labels are not in billing, and job labels can't attribute costs under capacity pricing in Billing Reports. The chapter says labels on "datasets, tables, reservations and jobs ... appear in the billing export", which overstates tables.
- "Table update operations" limit cannot be increased (troubleshoot-quotas); the chapter's quota-vs-limit paragraph could cite it as an example.
