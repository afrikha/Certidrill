# QZ-scs-c03-53-secrets-keys — report

File: `content/scs-c03/quizzes/53-secrets-keys.yaml` (10 questions, EN only). Check: `npx tsx factory/check-quiz.ts scs-c03 53-secrets-keys` → 0 problem(s), 0 warning(s).

Objectives: 5.3.1 (Q1, Q7), 5.3.2 (Q3, Q6), 5.3.3 (Q2, Q10), 5.3.4 (Q4, Q8), 5.3.5 (Q5, Q9). Positions 6–10: dragdrop, multi ×2, single ×2.

## Verified (pages fetched 2026-12-05)
- Secrets Manager rotation forms (managed, managed external, Lambda): rotating-secrets.html.
- Imported material: supported key types, no custom key stores, no decryption of KMS ciphertext outside KMS, expiration/reimport: kms importing-keys.html.
- CloudHSM key store: AES symmetric only; no HMAC, asymmetric, imported, multi-Region, automatic rotation; two HSMs in different AZs: keystore-cloudhsm.html.
- External key store: symmetric only, no imported material, no multi-Region, double encryption: keystore-external.html.
- CloudWatch Logs masking at all egress points incl. subscription filters; logs:Unmask; ingestion only; account + log-group policies: mask-sensitive-log-data.html.
- SNS message data protection closed to new customers on April 30, 2026; recommended Lambda + Bedrock Guardrails two-topic architecture: sns-message-data-protection-availability-change.html.
- ACM: imported certificates not eligible for managed renewal; reimport with the ARN keeps service associations.
- Multi-Region keys: a single-Region key cannot be converted; re-encrypt with new MRK.
- IAM Roles Anywhere: trust anchor, role trust with aws:SourceArn, profile, credential helper.
- S3 client-side encryption with the Amazon S3 Encryption Client.

## Doubts / not verified
- Q10: the S3 Encryption Client page fetched does not describe raw (customer-held) wrapping keys; I relied on the client supporting raw AES/RSA keyrings (S3 Encryption Client v3). The stem states the bank keeps an offline copy of the encrypted objects so decryption without AWS is possible. Reviewer may want to confirm on the S3 Encryption Client developer guide (keyrings page).
- Q7 distractor e (Identity Center not designed for unattended jobs) is reasoning, not a quoted fact.
- Q6 distractor awsm: "AWS managed key policy cannot be edited" taken from the chapter (and general KMS knowledge), not re-fetched.

## Chapter / mock-exam issues
- None found wrong. The chapter's claim that Parameter Store has no rotation and the rotation frequency ("as often as every four hours") were not re-verified (not used in the quiz).
