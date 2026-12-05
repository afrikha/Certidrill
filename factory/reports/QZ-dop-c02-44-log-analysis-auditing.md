# QZ-dop-c02-44-log-analysis-auditing — report

File: `content/dop-c02/quizzes/44-log-analysis-auditing.yaml` (10 questions; multi at positions 8, 9 (choose two) and 10 (choose two); objectives 4.2.3 (Q1, Q7), 4.2.4 (Q3, Q6), 4.2.5 (Q2, Q10), 4.2.9 (Q5, Q9), 4.2.10 (Q4, Q8)). Check: `npx tsx factory/check-quiz.ts dop-c02 44-log-analysis-auditing` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)

EventBridge "AWS service events delivered via AWS CloudTrail"; Config "Components of an AWS Config Rule"; Inspector "Integrating Amazon Inspector scans into your CI/CD pipeline" and "What is Amazon Inspector?"; Athena "Encryption at rest" and "Query Application Load Balancer logs"; CloudWatch Logs "Real-time processing of log data with subscriptions", "Cross-account cross-Region subscriptions", "Cross-account cross-Region log data sharing using Amazon Kinesis Data Streams"; CloudTrail "Validating CloudTrail log file integrity".

## Doubts and unverified facts

- Q3: `StartResourceEvaluation` is the API name from the chapter; the fetched Config page describes proactive mode and says proactive rules don't block or remediate, but doesn't name the API.
- Q5: Kinesis default retention of 24 hours and independent consumer positions are from the chapter and general Kinesis knowledge, not from a page fetched in this run.
- Q7: the fetched CI/CD page names the "SBOM Generator" and "Scan API" (not `inspector-sbomgen` / `ScanSbom`); the quiz uses the page's names. It lists CodePipeline actions among integrations.
- Q8: the Athena page states that `kms:Decrypt` is granted through the key policy; that cross-account S3 access also needs the bucket policy is standard IAM cross-account evaluation, not quoted from a fetched page.
- Q10: whether EventBridge delivers read-only management events when the trail logs only write events is not stated on the fetched page; the stem says the trail logs read and write management events to avoid that ambiguity.

## Chapter remarks (not edited)

- Section "Analyzing real-time log streams": add that a log group and the CloudWatch Logs destination must be in the same Region, while the stream behind the destination can be in another Region (stated on the cross-account page; tested in Q9).
- Section "AWS CloudTrail log events": the EventBridge page now calls custom buses "Custom Event Bus - Classic" and says CloudTrail events reach a custom bus only through a forwarding rule on the default bus, where both rules need `ENABLED_WITH_ALL_CLOUDTRAIL_MANAGEMENT_EVENTS` for read-only events. Worth one line.
- Section "AWS CloudTrail log events": integrity validation detects but doesn't prevent deletion; the page recommends MFA Delete on the digest files. Chapter is consistent.
- Mock-exam questions of 4.2.3/4.2.4/4.2.5/4.2.9/4.2.10 read: none found wrong or out of date.
