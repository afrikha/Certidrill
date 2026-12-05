# QZ-dea-c01-44-audit-logs — report

Quiz: `content/dea-c01/quizzes/44-audit-logs.yaml` (10 questions; 4.4.1 ×2, 4.4.2 ×3, 4.4.3 ×1, 4.4.4 ×2, 4.4.5 ×2; multi at positions 7, 9, 10). `npx tsx factory/check-quiz.ts dea-c01 44-audit-logs`: 0 problem(s), 0 warning(s).

## Verified on pages fetched on 2026-12-05
- CloudTrail log file integrity validation (SHA-256, hourly RSA-signed chained digests; detects, does not prevent deletion).
- CloudWatch Logs: default retention Never Expire, deletion up to 72 h after expiry; log classes Standard / Essentials (formerly Infrequent Access), class fixed at creation, Essentials lacks subscription filters, metric filters, field indexing, Live Tail; only ingestion price differs.
- Logs Insights field indexes (equality / IN filters, not retroactive, JSON and service logs).
- CloudTrail Lake query federation (Glue Data Catalog `aws:cloudtrail`, Lake Formation, Athena; no CloudTrail charge); Lake closed to new customers May 31, 2026.
- Logging options for S3 (server access logs include authentication failures and lifecycle actions; CloudTrail does not).
- Redshift audit logging (Serverless: CloudWatch only; S3 delivery SSE-S3 only, Object Lock off).
- Account-level subscription filters (selection criteria NOT IN, recursion warning). Firehose S3 backup "all data" vs "failed data only", SSE-KMS on backup.
- S3 Object Lock compliance vs governance mode.

## Not verified / doubts
- Q7: that CloudTrail delivers to a bucket with Object Lock default retention is stated in the chapter but not on a fetched page (the Object Lock page does not mention CloudTrail). Widely documented practice; worth a check.
- Q6: Firehose writing to a bucket in another account (log archive) relies on general Firehose behavior, not a fetched page.
- Q10: whether an account-level subscription filter policy applies to Essentials log groups is not stated on the page; the stem says all groups are Standard to avoid the issue.

## Chapter remarks (44-audit-logs.en.md)
- The chapter says "Infrequent Access (renamed Essentials)"; the log classes page also lists field indexing, facets and Container/Lambda Insights ingestion as unsupported in Essentials, and supported features (export to S3, data protection masking). The table's "Not available" column could add field indexing.
- The chapter claims "up to five subscription filters per log group, plus one account-level subscription filter per Region"; the fetched account-level page does not give the per-Region count (not checked against the quotas page).
- No error found in the mock-exam questions of 4.4.x that were read.
