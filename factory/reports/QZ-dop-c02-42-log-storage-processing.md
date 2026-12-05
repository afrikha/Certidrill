# QZ-dop-c02-42-log-storage-processing — report

File: `content/dop-c02/quizzes/42-log-storage-processing.yaml` (10 questions; objectives 4.1.3 ×2, 4.1.4 ×2, 4.1.6, 4.1.10, 4.1.11, 4.1.12 ×2, 4.1.13; multi at positions 7 and 9 (choose two) and 10 (choose three)). Check: `npx tsx factory/check-quiz.ts dop-c02 42-log-storage-processing` → 0 problem(s), 0 warning(s).

The 28 mock-exam questions of these objectives were read; the quiz tests other decisions (default retention, `?` filter operator, Kinesis vs Firehose fan-out, associate-kms-key outside the console, aws:SecureTransport, Lambda subscription payload decoding, Object Lock governance with bypass restricted, Logs Insights dedup and @duration unit, KMS permissions on an encrypted Kinesis stream, Lambda logging configuration).

## Pages fetched (2026-12-05)

Working with log groups and log streams; Filter pattern syntax; Log classes; Encrypt log data in CloudWatch Logs using AWS KMS; Log group-level subscription filters; Kinesis Data Streams terminology and concepts; Permissions to use user-generated KMS keys (Kinesis); Locking objects with Object Lock; Security best practices for Amazon S3; Sample queries (Logs Insights); AWS::Lambda::Function LoggingConfig. The Lambda Developer Guide pages on advanced logging controls returned only front matter to WebFetch.

## Doubts and unverified facts

- Q3: the Kinesis concepts page confirms multiple independent, concurrent consumers; the SQS and Firehose distractor explanations rely on general behaviour (competing consumers, buffered delivery), not on fetched pages.
- Q9: that CloudWatch Logs writes to the stream with the subscription role (so that role needs `kms:GenerateDataKey`) follows from the producer rule on the Kinesis page; no CloudWatch Logs page about encrypted streams was fetched.
- Q10: the requirement that log-level filtering needs `LogFormat: JSON` could not be verified (Lambda guide pages unreadable), so the question makes JSON an explicit requirement instead of relying on it. The supported-library condition is stated in the stem. `SystemLogLevel` values (DEBUG, INFO, WARN) and "Lambda only sends application logs at the selected level and lower" are from the CloudFormation LoggingConfig page.
- Q4: the KMS page says the service principal must be in the key's Region; it does not say in words that the log group must be in the same Region (the stem keeps both in eu-west-1).

## Chapter remarks (not edited)

- Section "Managing log storage lifecycles": the Working-with-log-groups page now documents **account-level retention policies** (values 30 to 3,653 days or NEVER_EXPIRE, override a log group's own setting even when longer, take effect 24 hours after creation). The chapter only lists templates, AWS Config and an EventBridge/Lambda remediation; it should add this feature (a mock question, `dopc02-4a-account-retention-policy`, already tests it). It should also say that expired events are deleted within about 72 hours.
- Section "Processing log data with CloudWatch Logs subscriptions": the limit "up to 5 per log group" is not on the subscription page fetched (quota page not fetched).
- Section "Encrypting CloudWatch Logs with AWS KMS": consistent with the page (symmetric only, no console association for existing groups, five minutes, unreadable data if the key is disabled or deleted).
- Mock-exam questions read: none found wrong or out of date.
