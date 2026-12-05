# QZ-dea-c01-11-ingestion — report

File: `content/dea-c01/quizzes/11-ingestion.yaml` (10 questions, English only). Check: `npx tsx factory/check-quiz.ts dea-c01 11-ingestion` → 0 problem(s), 0 warning(s).

## Coverage deviation
The chapter has 12 objectives and the quiz 10 questions: the task asks for every objective, which is impossible; `check-quiz.ts` requires 10 different objectives in that case. Tested: 1.1.1, 1.1.3, 1.1.5, 1.1.6, 1.1.7, 1.1.8, 1.1.9, 1.1.10, 1.1.11, 1.1.12. **Not tested: 1.1.2 (batch sources) and 1.1.4 (data APIs)** — both have many mock-exam questions already.

Positions 6–10: multi (q6, q8), single (q7, q9, q10). New decisions vs the ~80 mock questions of 1.1.x: S3 events to SQS FIFO via EventBridge, COPY file splitting vs slices, ParallelizationFactor for lag, enhanced fan-out for KCL + Lambda, hot partition key, retention + idempotent replay, Glue SG outbound HTTPS to the S3 prefix list, Lambda tumbling-window limits vs Flink.

## Verified (pages fetched 2026-12-05)
DynamoDB Streams 24 h / 2 consumers per shard vs KDS for DynamoDB (1 year); EventBridge Scheduler cron + IANA time zone, rate(1 days) = 24 h; SQS FIFO and SNS FIFO not S3 notification destinations, EventBridge route; COPY: multiple of slices, 1 MB–1 GB compressed, common prefix; ParallelizationFactor 1–10, order per partition key, at-least-once; enhanced fan-out 2 MB/s dedicated, Lambda can map to an EFO consumer; shard limits and MD5 partition-key mapping; retention 24 h default up to 8,760 h; Glue SG self-referencing rule and outbound HTTPS to the S3 prefix list; Lambda tumbling-window state 1 MB per shard (window ends early); Flink checkpoints (60 s) and snapshots (exactly once across updates).

## Unverified / doubts
- q4 explanation: concurrent COPY commands into one table are serialized (well-known Redshift best practice, not on the fetched page).
- q1 distractor: 35 days = maximum PITR window (from memory).
- q9 uses the outbound S3 prefix-list rule, which the fetched Glue page states but the chapter does not spell out (chapter only says "an S3 gateway endpoint").

## Chapter remarks (`11-ingestion.en.md`)
- Enhanced fan-out "50 on On-demand Advantage streams": the page limits this to a list of Regions (e.g., us-east-1, eu-west-1, ap-northeast-1, us-gov-west-1); the chapter omits the Regional restriction.
- Glue allowlisting row could add: when outbound rules are restricted, an outbound HTTPS rule to the S3 gateway endpoint's managed prefix list is needed.
- Tumbling window maximum of 900 seconds not confirmed on the fetched Lambda page (not used in the quiz).
