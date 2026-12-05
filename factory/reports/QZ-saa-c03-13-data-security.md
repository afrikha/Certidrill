# QZ-saa-c03-13-data-security

File: `content/saa-c03/quizzes/13-data-security.yaml` (10 questions). `check-quiz` reports 0 problem(s) and 0 warning(s). Positions 6–10 have two `multi` questions (q6, q10).

## Coverage
- The chapter has 11 objectives and the quiz has 10 questions, so **1.3.1 is not tagged**. The coordinator's updated rule allows this. The mock bank already covers 1.3.1 heavily: presigned URLs, Object Ownership, Lake Formation, Access Grants, Block Public Access, access points.

## Facts checked on fetched pages
- DynamoDB is encrypted at rest by default with an AWS owned key at no charge (q1).
- Object Lock governance mode and s3:BypassGovernanceRetention; compliance mode applies even to the root user (q2).
- The CloudFront origin protocol policy HTTPS Only; self-signed certificates on the origin are not accepted (q3).
- AWS managed keys: no monthly fee, key policy can't be changed, use is auditable in CloudTrail (q4).
- Backup Audit Manager: frameworks of controls, a report every 24 hours to S3, requires AWS Config resource tracking (q5).
- AWS Backup continuous backups go back 35 days at most; snapshots can be kept for up to 100 years; RDS continuous backups can't be copied, so snapshots are copied instead (q6).
- The s3:x-amz-server-side-encryption-aws-kms-key-id condition key (q7). The page doesn't give a full Deny/StringNotEquals example, so the stem states that jobs always send a key ID to avoid the missing-header case.
- Who can schedule key deletion (q8). The KMS pages don't mention SCPs; the SCP answer comes from the chapter and from general SCP behavior. An RCP on KMS would also be valid, so no RCP option is offered.
- Imported key material (q9): no automatic rotation; on-demand rotation after importing new material; key ID kept.
- SSE-KMS replication (q10): opt-in through SourceSelectionCriteria, a replica key in the destination Region, kms:Decrypt and kms:Encrypt on the role.

## Chapter remarks and doubts
- The chapter's rotation table is correct. One precision to add: on-demand rotation of imported key material first requires importing the new material. The 90–2,560-day automatic rotation range was not on the fetched rotation page; only the 365-day default was.
- The chapter says DynamoDB encryption is "always" on. The fetched page says all data is encrypted at rest but does not literally say encryption "can't be disabled". The two are consistent.
- No mock-exam question was found to be wrong.
