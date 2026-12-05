# QZ-scs-c03-52-data-at-rest — notes

`content/scs-c03/quizzes/52-data-at-rest.yaml`: 10 questions, `draft`, English only. Checker: `0 problem(s), 0 warning(s)`. The first q9 stem was too close to `scsc03-5a-private-access-match` (0.36), so I reworded it.
Objectives: 5.2.1 (q1, q3, q6, q7), 5.2.2 (q2, q9), 5.2.3 (q4, q8), 5.2.4 (q5, q10). Positions 6–10: single ×2, multi ×2, dragdrop.

## Chapter vs current AWS documentation (fix in the chapter, not done here)

- **Bucket policy requiring an approved KMS key.** The S3 example page ("Require SSE-KMS with a specific AWS KMS key…") uses `ArnNotEqualsIfExists` on `s3:x-amz-server-side-encryption-aws-kms-key-id` with the full key ARN. The chapter's example uses `StringNotEqualsIfExists`. It works with an ARN, but aligning it with AWS's example is safer.
- **DynamoDB.** The DynamoDB page says the key type of an existing table can be changed "at any time" (console or `update-table --sse-specification`). This is confirmed and tested in q3. It also says that a disabled or scheduled-for-deletion customer managed key makes the table Inaccessible, and that the table is archived after 7 days. That would be a good exam trap to add.
- **Data Lifecycle Manager default policies.** Retention is age-based only, **2 to 14 days**. Cross-Region copies of a default policy can't copy tags and keep the source retention. The chapter's table doesn't give the range.
- **Backup Vault Lock.** Vault Lock and vault access policies govern only actions through AWS Backup. EBS snapshot recovery points can still be shared (`ec2:ModifySnapshotAttribute`) or moved between tiers through EC2 APIs, which the page says to block with IAM policies or SCPs. This isn't in the chapter.
- **Recycle Bin.** Confirmed: volumes 1–7 days, snapshots and AMIs 1–365 days, Region-level rules with exclusion tags. Rule lock and unlock delay weren't verified, because the concepts page doesn't cover them.

## Not verified on a fetched page

- q1: that the AWS managed key `aws/s3` can't be disabled or edited is general knowledge, and so is the SSE-C explanation. The reference page (S3 example bucket policies) supports SSE-KMS usage only indirectly.
- q5: "EBS snapshots are not shared through AWS RAM" is general knowledge. The rest is on the DLM pages.
- q6: the Batch Operations page confirms copy-in-place to re-encrypt objects and the 5 GB limit. It doesn't name SSE-KMS or Bucket Keys explicitly, though it says every CopyObject option except SSE-C is supported. That default encryption doesn't change existing objects comes from the chapter.
- q7: the AWS Config managed rule name `encrypted-volumes` isn't on a fetched page.
- q9: MFA delete, Lambda code signing Warn and Enforce, S3 additional checksums and DataSync verification come from the chapter. The mock questions already cover them, and their pages weren't re-fetched. CloudTrail digests and Object Lock governance are verified.
- q10: that an SCP binds the administrators and the root user of a member account comes from the chapter and general knowledge.

## Design notes

- The new decisions are: SSE-KMS with a customer managed key for revocation and audit, a simple DELETE on a locked object, switching DynamoDB keys in place, the storage class chosen by minimum duration and AZ resilience, a DLM custom policy for cross-account sharing, Batch Operations re-encryption, EBS encryption across Regions plus migration plus a Config rule, a Region-level Recycle Bin rule with an exclusion tag, integrity mechanisms matching, and compliance Vault Lock plus an SCP on key deletion.
- Glacier Vault Lock (closed to new customers) isn't used anywhere.
