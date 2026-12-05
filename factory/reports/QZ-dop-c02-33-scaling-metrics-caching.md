# QZ-dop-c02-33-scaling-metrics-caching — report

File: `content/dop-c02/quizzes/33-scaling-metrics-caching.yaml` (10 questions; multi at positions 9 (choose two) and 10 (choose two); objectives 3.2.1 (Q1, Q8), 3.2.2 (Q2, Q9), 3.2.5 (Q4, Q6), 3.2.6 (Q3, Q7), 3.2.8 (Q5, Q10)). Check: `npx tsx factory/check-quiz.ts dop-c02 33-scaling-metrics-caching` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)

Kinesis Data Streams CloudWatch metrics, terminology and concepts, enhanced fan-out; Lambda SQS pages (with-sqs, configure, scaling, error handling); ALB capacity (LCU) reservations; Application Auto Scaling target tracking and "how target tracking works"; S3 Multi-Region Access Points; KMS multi-Region keys; Secrets Manager replica secrets; API Gateway REST cache settings; RDS Proxy; SQS standard queues; DynamoDB global secondary indexes.

## Overlap with mock exam

Several mock questions of 3.2.3/3.2.9 (chapter 34) also test chapter-33 material: `dopc02-3b-lambda-sqs-batch-failures` (ReportBatchItemFailures + visibility timeout six times), `dopc02-3b-lambda-rds-proxy`, `dopc02-3b-sqs-esm-max-concurrency`, `dopc02-3c-apigw-cache-key`. First drafts that repeated those decisions were replaced; Q4 (provisioned mode) and Q7 (InvalidateCache authorization) test other decisions on the same services.

## Doubts and unverified facts

- Q5: that S3 website endpoints serve only anonymous HTTP reads (distractor d) and that CloudFront origin groups do primary/secondary failover (distractor c) were not re-fetched in this run; both are long-standing documented behaviour.
- Q6: the GSI page confirms separate GSI capacity and base-table throttling; that a GSI is its own Application Auto Scaling scalable target is confirmed only by the cooldown list of the "how target tracking works" page ("DynamoDB tables and global secondary indexes"). DAX being write-through is from memory (also stated in the chapter's DAX row only as "item cache").
- Q9: retention period values (24 hours default) were not fetched, so the stem only says "readings that are still retained". The FIFO and SNS distractors avoid SNS FIFO topics on purpose (SNS FIFO archive and replay would make a distractor arguable).
- Q4: the 300-per-minute / 1,250 limits and provisioned mode figures (1,000 per minute, 100,000) are from the Lambda pages fetched today.

## Chapter remarks (not edited)

- Section "Identifying and remediating scaling issues", Lambda SQS row: consistent with the Lambda scaling page. Worth adding that provisioned mode can't be combined with maximum concurrency (MaximumPollers caps concurrency instead), and that each poller handles up to 10 concurrent invokes.
- Section "Selecting auto scaling, load balancing and caching", ALB LCU row: the fetched page insists on `PeakLCUs`, not `ConsumedLCUs` (the latter aggregates billing dimensions only); the chapter says PeakLCUs, correct. It could also mention the per-minute Sum statistic.
- Section "Choosing the right metric for scaling": could state the Application Auto Scaling rule for several target tracking policies (scale out if any, scale in only if all with scale-in enabled), which the exam likes.
- Section "Deploying in multiple Regions": correct; could add that an existing single-Region KMS key can't be converted to multi-Region (re-encryption needed).
- Kinesis enhanced fan-out limit is 20 consumers per stream (50 with On-demand Advantage mode), per the fetched page; not in the chapter.
- Mock-exam questions of 3.2.1/3.2.2/3.2.5/3.2.6/3.2.8 read: none found wrong or out of date.
