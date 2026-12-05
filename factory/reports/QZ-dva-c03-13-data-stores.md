# QZ-dva-c03-13-data-stores

File: `content/dva-c03/quizzes/13-data-stores.yaml` (10 questions, 3 multi). `npx tsx factory/check-quiz.ts dva-c03 13-data-stores`: 0 problem(s), 0 warning(s).

Objectives: 1.3.4 (q1, q4, q8, q9, q10), 1.3.1 (q2, q7), 1.3.2 (q3), 1.3.3 (q5, q6).

## Pages fetched (2026-12-05)

Improving data access with secondary indexes in DynamoDB; Using time to live (TTL) in DynamoDB; What is Amazon ElastiCache?; Common ElastiCache Use Cases and How ElastiCache Can Help; DynamoDB provisioned capacity mode; DAX and DynamoDB consistency models; Locking objects with Object Lock; Querying tables in DynamoDB; Filter expressions for the Query operation in DynamoDB; Amazon DynamoDB Transactions: How it works.

## Chapter points checked

Consistent with the fetched pages: GSI/LSI table (creation time, consistency, 20/5 quotas, 10 GB per partition key value with an LSI), TTL (Number in epoch seconds, deletion within a few days without write throughput, service deletions in Streams), RCU/WCU definitions, DAX write-through and pass-through of strongly consistent reads, query cache not invalidated by writes, transactions (100 actions, 4 MB, no two actions on one item, ClientRequestToken 10 minutes), Object Lock modes.

## Chapter points that are incomplete

- The chapter doesn't say that a filter expression **cannot contain partition or sort key attributes**, nor that the 1 MB page limit applies **before** the filter (both on the Filter expressions page; q8 uses them). Worth adding to the Query/Scan table.
- The chapter doesn't say that writes made directly to DynamoDB, bypassing DAX, leave the DAX item cache stale until the item TTL expires (q6). The DAX page doesn't give a default item TTL; the chapter doesn't claim one.
- The chapter doesn't mention governance-mode bypass (`s3:BypassGovernanceRetention` + `x-amz-bypass-governance-retention:true`) for Object Lock (q7).

## Doubts / facts not verified on a fetched page

- q3: DynamoDB "single-digit millisecond" latency and S3/EFS latencies used in the distractor explanations are not on a fetched page (the ElastiCache use-cases page only gives "submillisecond" for in-memory key-value stores). Sessions are not named on that page; the question relies on its in-memory key-value description.
- q7 distractor e (MFA delete behavior) is from general S3 knowledge, not the fetched Object Lock page.
- q10 distractor a: that a strongly consistent query on a GSI is rejected follows from "Queries on global secondary indexes support eventual consistency only".
- q4: per-item rounding is shown on the capacity page only through worked examples, not as a general rule.
