# QZ-sap-c03-24-compliance-architectures — report

File: `content/sap-c03/quizzes/24-compliance-architectures.yaml` (10 questions, `single` x8, `multi` x2 at positions 8 and 10). Check: `npx tsx factory/check-quiz.ts sap-c03 24-compliance-architectures` → 0 problem(s), 0 warning(s).

Objectives: 2.4.1 (q1, q6), 2.4.2 (q4, q10), 2.4.3 (q5, q8), 2.4.4 (q7), 2.4.5 (q2, q9), 2.4.6 (q3).

## Pages fetched (2026-12-05)
- CloudTrail: Validating CloudTrail log file integrity with the AWS CLI (files must stay in the original S3 location).
- AWS Audit Manager: What is AWS Audit Manager? ("no longer open to new customers").
- AWS Config: Querying the Current Configuration State of AWS Resources (advanced query = current state, aggregators supported, no deleted resources).
- Whitepaper: Design approach - Overview of the AWS European Sovereign Cloud (separate partition, separate accounts, billing and identity; global accounts can't access ESC).
- Organizations: Resource control policies (RCPs) (no effect on resources outside the organization or in the management account; service-linked roles exempt).
- Bedrock: Monitor model invocation using CloudWatch Logs and Amazon S3 (same account and Region destinations only; KMS key policy for bedrock.amazonaws.com).
- Well-Architected: SEC01-BP07 (four questions, STRIDE, Threat Composer, high risk).
- IAM: "AWS: Denies access to AWS based on the requested Region".
- Also read but not referenced: KMS "Control access to multi-Region keys".

## Doubts / unverified facts
- q7 relies on CloudFront requiring ACM certificates in us-east-1 (well established, not re-fetched) and on `aws:PrincipalARN` exceptions in SCPs (common pattern; the fetched IAM example page has no role exception).
- q10: IAM Identity Center availability in the ESC Region was seen only in a What's New headline (March 2026), not on a fetched doc page; that Organizations/SCPs exist in the ESC partition is inferred from the whitepaper ("own account and identity systems") and not verified on an ESC page (ESC docs live on docs.aws.eu, a non-AWS-docs host for the checker).
- q9 assumes Security Hub CSPM still offers the CIS AWS Foundations Benchmark standard (chapter and profile say so; not re-fetched).

## Chapter issues
- Audit Manager trap: the chapter says "maintenance mode" and "can't be set up in new accounts since April 30, 2026". The current What-is page only says "no longer open to new customers" and gives no date; the date and "maintenance mode" wording were not verified.
- Data residency table: the chapter says multi-Region KMS keys are "requested in the source Region" so a Region-deny SCP doesn't block them. The KMS page states that `kms:CreateKey` must be allowed by an IAM policy effective in the replica Region, which suggests the replica Region is evaluated too; the chapter statement (and mock question `sapc03-2c-kms-single-region-keys`, which says the SCP did not block the call) should be re-checked. The same applies to Aurora global databases: adding a secondary Region is a `CreateDBCluster` call in the secondary Region, not only `rds:CreateGlobalCluster` in the source Region.
- Bedrock invocation logging only captures calls through the `bedrock-runtime` endpoint (not `bedrock-mantle`); the chapter doesn't mention it (minor).
