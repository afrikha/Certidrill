# QZ-dea-c01-13-orchestration — notes

`content/dea-c01/quizzes/13-orchestration.yaml`: 10 questions, `draft`, English only. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 1.3.1 (q3, q5, q10), 1.3.2 (q4, q7, q9), 1.3.3 (q2, q6), 1.3.4 (q1, q8). Positions 6–10: single x3, multi x2 (q7, q10).

## Decisions tested (kept apart from the mock exam)

The mock exam already covers `.sync` instead of polling (twice), Glue workflows for Glue-only chains, MWAA for existing DAGs, EventBridge Scheduler time zones, Express for high volume, Express logging, Distributed Map tolerated failures, SNS subscription DLQs, Glue failure email and S3 to Step Functions. The quiz tests other decisions: SNS vs SQS for people, the Standard type for a 3-hour run, Glue conditional triggers with "all" vs "any", idempotent Redshift loads (staging + MERGE), a Lambda orchestrator that hits its timeout, callbacks for a 3-day human approval, redrive + Retry with backoff, an encrypted SNS topic that breaks EventBridge alerts (customer managed key), `MaxConcurrency` on a Distributed Map to protect a database, and EventBridge Pipes with an Express enrichment.

## Verified on fetched pages (docs.aws.amazon.com, 2026-12-05)

- Standard vs Express: 1 year vs 5 minutes, Express supports neither `.sync` nor `.waitForTaskToken`, history 90 days for Standard.
- Redrive: Standard only, from the failed step, 14 days, retry counters reset.
- Pipes enrichment: Step Functions Express only, invoked synchronously.
- SNS encryption with AWS service event sources: customer managed key with `kms:GenerateDataKey*` and `kms:Decrypt` for `events.amazonaws.com`; no `aws:SourceArn`/`aws:SourceAccount` conditions for EventBridge.
- Glue conditional triggers: any/all logic, job and crawler states.
- Distributed Map: unlimited `MaxConcurrency` = 10,000 children; AWS advises not exceeding the capacity of downstream services.
- Lambda maximum timeout: 1,800 seconds (the chapter is right; the 15-minute figure is out of date).

## Not verified on a fetched page

- q6: AWS managed keys' policies cannot be edited (q8 options a and d rely on this too) — general KMS knowledge.
- q9: Inline Map runs at most 40 concurrent iterations — taken from the chapter.
- q10: Amazon Data Firehose as a Pipes target and DynamoDB stream records not reaching the default event bus — general knowledge; the enrichment page only covers enrichments.
- q6: "about 860 invocations" is 3 days x 24 h x 12 polls per hour.
- SNS email page: subscriptions only on standard topics (q1 uses a standard topic).

## Chapter remarks (not edited)

- The SNS section could add that the AWS managed key `aws/sns` cannot be used with EventBridge or CloudWatch alarm sources (the chapter says "customer managed KMS key", which is correct, but the trap is worth an Exam trap callout).
- The redrive row could mention that retry counters reset on redrive and that a definition change requires a new execution.
- No out-of-date statement found in the chapter.
