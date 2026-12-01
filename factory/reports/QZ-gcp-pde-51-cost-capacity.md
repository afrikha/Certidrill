# QZ-gcp-pde-51-cost-capacity — report

File: `content/gcp-pde/quizzes/51-cost-capacity.yaml` (10 questions, 8 single + 2 multi, English only). Check: `npx tsx factory/check-quiz.ts gcp-pde 51-cost-capacity` → 0 problem(s), 0 warning(s).

Objectives: 5.1.1 (q1, q4, q7), 5.1.2 (q6), 5.1.3 (q3, q9), 5.3.1 (q5, q10), 5.3.2 (q2, q8). The mock bank covers these objectives densely (≈35 questions); the quiz avoids their decisions (dry run, BigQuery subscription vs pass-through Dataflow, Enterprise Plus for managed DR, Dataflow regional CPU quota, long-term storage reset by `CREATE OR REPLACE`, batch queries still using slots once started, which workloads suit job-based clusters, removing a `PIPELINE` assignment to use the free shared pool).

## Pages fetched (2026-12-01)
reservations-workload-management, editions-intro, query-queues, running-queries, best-practices-costs, best-practices-storage, pubsub/docs/bigquery, dataflow troubleshoot-autoscaling, dataproc autoscaling, cloud.google.com/bigquery/pricing.

## Doubts / unverified
- Title of `https://cloud.google.com/bigquery/pricing`: the fetch returned "BigQuery | Google Cloud" (used in q7, q10); other bank files use "BigQuery pricing | Google Cloud". Check the live title.
- q3 (persistent autoscaling cluster for jobs around the clock): the "wait for cluster creation" argument is general knowledge; the fetched autoscaling page supports "clusters that run many jobs" and scaling only secondary workers, not cluster start time.
- q5: that on-demand pricing has no managed disaster recovery is inferred from the editions table (feature listed for Enterprise Plus only).
- q10: that batch priority is a query-job setting and doesn't apply to load jobs comes from the chapter and the API (`configuration.query.priority`), not from a fetched page.

## Chapter issues found against current docs
- Chapter 51 table "Project caps (scheduling policies)" for 5.1.2: the reservations page describes project caps / maximum slots per project (minimum 100, approximate cap) but states no launch stage; the same page also shows new "reservation fairness" and "reservation predictability" settings (`ignore_idle_slots` must match the scaling mode). Check stages before teaching them as GA; the quiz doesn't use them.
- Chapter says the maximum concurrency target is for "Enterprise editions"; query-queues only says it can't be set on on-demand projects or Standard reservations (consistent, no fix needed).
- Pricing page: load jobs assigned to a reservation lose access to the free shared pool (`default-pipeline`). The chapter's "Assign PIPELINE jobs to a reservation" row could add that trade-off.
