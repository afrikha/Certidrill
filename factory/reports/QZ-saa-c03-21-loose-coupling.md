# QZ-saa-c03-21-loose-coupling

File: `content/saa-c03/quizzes/21-loose-coupling.yaml` (10 questions; 7 single, 3 multi; positions 6, 8, 10 are multi). Check: `npx tsx factory/check-quiz.ts saa-c03 21-loose-coupling` → 0 problem(s), 0 warning(s).

## Verified (pages fetched 2026-12-05)
- Step Functions: Express doesn't support `.sync` / `.waitForTaskToken`; workflow type can't be updated after creation; Standard 1 year, Express 5 minutes; sync Express at-most-once.
- EventBridge archives (event pattern filter, retention) and replays (time window, optional specific rules, replay to the source bus only).
- SNS FIFO topics: ordered delivery per message group, deduplication, SQS FIFO subscriptions (FAQ + FIFO page).
- NLB with an `alb`-type target group (TCP listener only) for static IPs in front of an ALB.
- API Gateway: API keys must not be used for authentication/authorization (usage plans page).
- ELB: targets don't need public IPs for internet-facing or internal load balancers.
- API Gateway → Step Functions StartExecution AWS service integration returns the execution ARN.

## Not verified on a fetched page (general knowledge, kept in explanations only)
- Global Accelerator accepts an ALB as an endpoint (q6, also stated in chapter 22); SQS maximum retention 14 days (q7); Kinesis producer retries can create duplicate records (q8); Elastic IPs can't be associated with an ALB (the ALB page only says its addresses are service-managed and can't be modified).
- The SNS pages fetched don't say explicitly whether SNS standard topics can deliver to SQS FIFO queues, so no option relies on it.

## Notes
- q2 references "REL05-BP06 Make systems stateless where possible"; the page now says it is kept for historical reference and will be deprecated. Replace the reference if it disappears.
- No error found in the chapter against the pages fetched. Mock-exam questions of the chapter's objectives were read to avoid overlap; none was checked in depth.
