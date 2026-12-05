# QZ-sap-c03-11-event-driven-serverless — report

File: `content/sap-c03/quizzes/11-event-driven-serverless.yaml` (10 questions, EN only). Check: `npx tsx factory/check-quiz.ts sap-c03 11-event-driven-serverless` → 0 problem(s), 0 warning(s).

Coverage: 1.1.1 (Q1, Q8), 1.1.12 (Q2, Q7), 1.1.2 (Q3, Q10), 1.1.3 (Q4), 1.1.4 (Q5, Q9), 1.1.5 (Q6). Multi: Q8, Q9. Decisions chosen to avoid the 36 mock-exam questions of these objectives (Kinesis replay by retention, `$default` route, Step Functions 256 KiB claim check, Athena per-query vs workgroup-wide limits, saga with Catch, consumer-owned bus-to-bus routing, WebSocket idle/duration quotas, constant FIFO group ID + idempotency, durable-function determinism and version pinning, ElastiCache rate-limit counters vs DynamoDB TTL).

## Verified (pages fetched 2026-12-05)
- Kinesis retention 24 h default, up to 8,760 h; extra charge above 24 h.
- WebSocket routes (`$default` for non-JSON or no match); quotas: 2 h duration and 10 min idle timeout not adjustable, 128 KB payload, 32 KB frames, 500 new connections/s adjustable.
- Step Functions 256 KiB input/output: hard quota.
- Athena: per-query limit cancels the query (10 MB minimum); workgroup-wide limits are CloudWatch alarms (SNS, Lambda, disable workgroup), queries not cancelled.
- Step Functions Catch/Retry semantics.
- EventBridge cross-account: receiver bus policy, IAM role for event bus targets created after 2 March 2023, sender charged, forwarding not transitive.
- Durable functions: replay from the top, code outside steps re-runs, wrap non-determinism in steps, invoke versions/aliases, Lambda does not retry failed durable executions.
- SQS FIFO: one-at-a-time per group, no further message of a group while in flight, 5-minute deduplication interval.
- DynamoDB TTL deletes "within a few days", no WCU consumed.

## Not verified / doubts
- Q6 distractor d: "an event bus is not a supported source for EventBridge Pipes" (well known, page not fetched). Q6 distractor c: SNS cannot deliver to a Step Functions state machine (not fetched).
- Q10: ElastiCache atomic increment with key expiry is general Valkey/Redis behaviour; no ElastiCache page fetched (reference is the DynamoDB TTL page only).
- Q3 explanation: the Step Functions quotas page gives the 256 KiB hard limit but does not itself recommend S3 pointers; the claim-check advice comes from the chapter.
- Reference titles for the EventBridge and SQS pages were taken as the fetch tool reported them (no " - Amazon ..." suffix); check the exact `<title>` if the validator ever compares titles.

## Chapter / mock-exam remarks
- Chapter: "Lambda ... current 30-minute maximum timeout" (durable-workflows trap) was not checked here; verify on the Lambda quotas page.
- Chapter section cross-account-events says direct cross-account targets work only in the same Region; the fetched EventBridge cross-account page does not list direct targets or that restriction (it is on another page). Mock `sapc03-1a-direct-cross-account-sqs` relies on it: not contradicted, just not confirmed here.
- Lambda documentation now calls standard functions "Event Functions" (page titles such as "Configuring reserved concurrency for an Event Function"); the chapter does not use this name. Terminology only.
