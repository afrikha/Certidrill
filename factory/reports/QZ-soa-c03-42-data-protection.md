# QZ-soa-c03-42-data-protection

File: `content/soa-c03/quizzes/42-data-protection.yaml` (10 questions, 4.2.1-4.2.5 covered; multi at 8 and 9). Check: 0 problem(s), 0 warning(s).

## Pages fetched (all references point to them)
Macie what-is; KMS deleting keys; RDS + Secrets Manager password management; S3 security best practices; EBS encryption examples; Security Hub CSPM AWS Config prerequisites; ACM EventBridge events; Secrets Manager rotation strategies; S3 Bucket Keys.

## Chapter issues (42-data-protection.en.md)
- Security findings section: "Security Hub CSPM ... needs AWS Config recording for most controls" is now only true when Security Hub CSPM runs without the newer AWS Security Hub. When both are enabled, Security Hub CSPM creates and manages a service-linked configuration recorder itself (securityhub-setup-prereqs page). Worth one sentence in the chapter.
- ACM event defaults (30 days public, 45 days private and imported) and PutAccountConfiguration: confirmed. The setting applies per account and per Region (not said in the chapter).
- RDS-managed master passwords rotate every 7 days by default (not in the chapter, used in Q3 explanation).
- KMS: the actual waiting period can be up to 24 hours longer than scheduled (detail, not needed).

## Unverified facts (kept in explanations only, not deciding an answer)
- Q9 option d: DSSE-KMS doesn't support S3 Bucket Keys (from memory). Q9 option e mentions S3 Batch Operations for in-place copy; the Bucket Keys page names only CopyObject.
- Q7 option a: DaysToExpiry has one data stream per certificate (CertificateArn dimension, from the chapter, not fetched).
- Q8 option e: --manage-master-user-password applies only to the master user (inferred from the RDS page, which speaks only of the master user password).
- Q5 option b: ModifyVolume can't encrypt a volume (memory; the EBS page only gives the snapshot-copy route).

## Mock-exam overlap
Read all 4.2.x mock questions; quiz decisions differ (no Macie job/identifier, KMS cancel-deletion, EBS default key, SQS, ACM renewal eligibility, Security Hub aggregation/automation/custom action scenarios reused). No mock-exam question found wrong in this pass (not reviewed in depth).
