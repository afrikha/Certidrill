# QZ-dva-c03-12-lambda

File: `content/dva-c03/quizzes/12-lambda.yaml` (10 questions, 4 multi). `npx tsx factory/check-quiz.ts dva-c03 12-lambda`: 0 problem(s), 0 warning(s).

Objectives: 1.2.2 (q1, q5, q6, q10), 1.2.3 (q2, q7, q9), 1.2.4 (q3, q8), 1.2.1 (q4).

## Pages fetched (2026-12-05)

Lambda quotas; How Lambda handles errors and retries with asynchronous invocation; Capturing records of Lambda asynchronous invocations; Configuring reserved concurrency for an Event Function; Understanding Lambda Event Function scaling; Giving Lambda Event Functions access to resources in an Amazon VPC; Working with resource-based policies in Lambda; How Lambda processes records from stream and queue-based event sources; Control which events Lambda sends to your Event Function; Improving startup performance with Lambda SnapStart; Creating and configuring an Amazon SQS event source mapping; Invoke (API reference).

## Chapter points checked

- Confirmed on the quotas page: timeout up to 1,800 seconds (30 minutes; 90 minutes for some Lambda Managed Instances invocations), memory 128-10,240 MB, 4 KB environment variables, 5 layers, 6 MB / 1 MB payloads, 1,000 default concurrency. The chapter's 30-minute statement is correct.
- Confirmed: S3 as an on-failure-only destination; destinations vs DLQ table; SnapStart runtimes and incompatibilities; 100 unreserved units.

## Chapter points that are incomplete

- **SQS visibility timeout.** The chapter says "at least six times the function timeout". The SQS event source mapping page adds the batching window: six times the function timeout **plus** `MaximumBatchingWindowInSeconds`. It also says Lambda validates that the function timeout is not greater than the visibility timeout when the mapping is created or updated. Suggest updating the chapter sentence (q9 uses the full rule).
- **Naming.** Lambda documentation page titles now say "Event Function(s)" ("Configuring reserved concurrency for an Event Function", "Understanding Lambda Event Function scaling"...). The chapter never uses the term; a one-line mention may help learners match the docs. Reference titles in the quiz copy the current titles.
- The chapter doesn't mention that SnapStart reuses one snapshot, so unique values (random seeds, IDs) must be created after initialization (tested in q6), nor that an idle VPC function becomes Inactive after 14 days.
- The chapter says the AWS Parameters and Secrets extension TTL "up to 300 seconds, default 300": not rechecked.

## Doubts / facts not verified on a fetched page

- q3: that event source mappings use the execution role and need no resource-based policy statement is standard Lambda behavior, but neither fetched page states it explicitly (the ESM page only contrasts push triggers with polling mappings).
- q7 distractor d: that destinations are written with the execution role, not a service principal, is inferred from the page's "required permissions" section and the general Lambda model.
- q8: that a message filtered out by one mapping is lost for the other mapping on the same queue is a consequence of the documented deletion of non-matching SQS messages, not an explicit statement.
- q10 distractor d: provisioned concurrency allocation limits for functions without reserved concurrency (unreserved minus 100) are from memory; the fetched page only says both count toward the account limit.
- q1 distractor d: layer order vs version numbers is general knowledge.
