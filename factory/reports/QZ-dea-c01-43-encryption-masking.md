# QZ-dea-c01-43-encryption-masking — report

File: `content/dea-c01/quizzes/43-encryption-masking.yaml` (10 questions, 7 single + 3 multi at positions 6, 8 and 10). Objectives: 4.3.1 (Q1, Q4, Q9), 4.3.2 (Q2, Q6), 4.3.3 (Q5, Q8), 4.3.4 (Q3, Q7, Q10). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
Rotate AWS KMS keys; Performing automated sensitive data discovery (Macie, not referenced); Allowing users in other accounts to use a KMS key; Reducing the cost of SSE-KMS with Amazon S3 Bucket Keys; What is the AWS Database Encryption SDK?; Using server-side encryption with AWS KMS keys (SSE-KMS); Help protect sensitive log data with masking; Using SSL with a PostgreSQL DB instance; Security best practices for Amazon S3; Detect and process sensitive data (Glue); Personally identifiable information (PII) recipe steps (DataBrew); ENCRYPT (DataBrew).

## Mock-exam overlap avoided
The 16 mock questions of 4.3.x cover EMRFS CSE-KMS, Redshift KMS encryption, Glue security configurations, Kinesis SSE permissions, Athena result override, cross-account replication, EMR in-transit, DataBrew DETERMINISTIC_ENCRYPT, Redshift dynamic data masking (priority, partial), `aws/s3` cross-account, cross-account SSE-KMS read, Glue hash action, MSK TLS, RDS snapshot sharing, Redshift `require_ssl`. The quiz tests: Glue "detect fields" sampling mode, KMS rotation eligibility and custom period, `aws:SecureTransport`, CloudWatch Logs data protection with `logs:Unmask`, alias/key ID resolved in the caller's account, Bucket Keys plus copy-in-place of existing objects, AWS Database Encryption SDK, cross-account SSE-KMS writes (key policy + IAM policy), DataBrew ENCRYPT decryptable outside DataBrew, `rds.force_ssl` + `sslmode=verify-full`.

## Chapter remarks (not edited)
- Section "Encrypting and decrypting with AWS KMS": "Optional automatic (365 days by default, 90 to 2,560 days)". The fetched KMS page confirms the 365-day default and custom periods but did not show the 90–2,560 range in the extract; not contradicted, not confirmed. Q2 uses 180 days only. The page also says keys with imported material support on-demand (not automatic) rotation, and asymmetric, HMAC and custom key store keys are not eligible — worth adding to the chapter table.
- Same section, S3 Bucket Keys: the S3 page warns that Bucket Keys use the **bucket ARN** as encryption context, so IAM or key policies that match the object ARN must be updated before enabling them, and CloudTrail logs the bucket ARN. Not in the chapter; a good exam trap.
- Same section: the chapter says to copy existing objects "S3 Batch Operations for many"; the Bucket Keys page says CopyObject and does not mention Batch Operations (not contradicted).
- Section "Encryption in transit": `rds.force_ssl` defaults to 1 on RDS for PostgreSQL 15 and later and 0 on 14 and earlier; the chapter does not give the default. The S3 best-practices page mentions `aws:SecureTransport` but not `s3:TlsVersion` (the chapter's mention of `s3:TlsVersion` was not verified).
- Section "Data masking and anonymization": CloudWatch Logs data protection masks only events ingested after the policy is set, and an account-level policy applies to existing and future log groups; the chapter could add both points.
- SSE-KMS page: the AWS managed key `aws/s3` can be used across accounts only when the uploading and the accessing principals are in the same account; the chapter's "Not possible: re-encrypt with a customer managed key" is right for the usual case.

## Doubts / unverified
- Q9 option b explanation ("DETERMINISTIC_ENCRYPT uses a Secrets Manager secret, not a KMS key") comes from the chapter and the mock question; the DETERMINISTIC_ENCRYPT page was not fetched.
- Q7: the AWS Database Encryption SDK overview page did not say how key attributes are handled (sign-only); the question avoids that detail.
- Q8: whether Firehose uses multipart uploads to S3 was not checked; both correct options include `kms:Decrypt` as well as `kms:GenerateDataKey`, which covers either case.
- Q6 option e and Q2 option a explanations restate fetched facts (default encryption and Bucket Keys do not change existing objects; AWS managed keys rotate yearly).
- No mock-exam question of 4.3.x found wrong or out of date against the pages fetched.
