# QZ-dva-c03-22-encryption-secrets — report

File: `content/dva-c03/quizzes/22-encryption-secrets.yaml` (10 questions, 8 single + 2 multi at positions 8 and 10). `npx tsx factory/check-quiz.ts dva-c03 22-encryption-secrets`: 0 problem(s), 0 warning(s).

Objectives: 2.2.1 (Q2, Q7), 2.2.2 (Q5, Q9), 2.2.3 (Q4), 2.2.4 (Q1), 2.2.5 (Q3), 2.2.6 (Q8), 2.2.7 (Q6, Q10). The mock bank already covers LogEventsWithFindings alarms and masking-at-ingestion (2.3.5 questions), so the quiz avoids them.

## Verified (pages fetched 2026-12-05)
- SQS SSE: encrypts the body only (not message attributes, IDs, timestamps, queue metadata); data key reuse period 60 s–24 h, default 300 s.
- KMS GenerateDataKey: store CiphertextBlob, erase Plaintext.
- EC2 lost key: documented recovery = stop, move root volume to a temporary instance, replace authorized_keys (EBS-backed only).
- Lambda environment variables: encryption helpers encrypt client-side; function needs kms:Decrypt.
- ACM managed renewal eligibility (in use or exported; not imported, not IssueCertificate private certs, not expired); ARN unchanged.
- Secrets Manager rotation strategies (alternating users needs a superuser secret; lower denial risk).
- Lambda Parameters and Secrets extension: port 2773, X-Aws-Parameters-Secrets-Token header with the session token, SECRETS_MANAGER_TTL 0–300; Secrets Manager page: VPC functions need a VPC endpoint.
- ALB mutual TLS: passthrough vs verify; verify authenticates client certificates during TLS against the trust store's CAs.
- SNS message data protection: no longer available to new customers. Comprehend PII detection returns type and offsets in real time. CloudWatch Logs masking page.

## Doubts / not verified
- Q3: that `modify-instance-attribute` cannot change an instance's key pair is from knowledge (not stated on the fetched page).
- Q8: "Macie analyzes S3 objects, not log groups" is from knowledge and from the chapter; no Macie page fetched.
- Q10: "gateway endpoints exist only for S3 and DynamoDB" is from knowledge.
- Q9: the ALB page does not say explicitly that the trust store holds the CA bundle used in verify mode; the wording follows the page's description of CA bundles and trust stores.

## Chapter / mock-exam issues
- Chapter `22-encryption-secrets.en.md`, certificates table: "Validity of a public certificate 198 days" and "renewal starting 45 days before expiry" were not confirmed: the managed-renewal page fetched gives no number of days. Worth checking on the ACM pages.
- Chapter: "Lambda environment variables ... optional encryption helpers encrypt values client-side" matches the page.
- Mock questions: nothing found wrong on the points checked.
