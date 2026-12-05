# QZ-dea-c01-45-privacy-governance — report

Quiz: `content/dea-c01/quizzes/45-privacy-governance.yaml` (10 questions; 4.5.1 ×2, 4.5.2 ×2, 4.5.3 ×1, 4.5.4 ×1, 4.5.5 ×1, 4.5.6 ×2, 4.5.7 ×1; multi at positions 6 (choose three), 8, 9, 10). `npx tsx factory/check-quiz.ts dea-c01 45-privacy-governance`: 0 problem(s), 0 warning(s).

## Verified on pages fetched on 2026-12-05
- AWS Config rules overview; Redshift data sharing overview (live data, visibility to new transactions); CREATE DATABASE (WITH PERMISSIONS; one consumer database per datashare per consumer cluster).
- Macie automated sensitive data discovery (continual, sampling, all general purpose buckets incl. member accounts).
- SageMaker Unified Studio: re-publish after inventory changes; subscription approval required by default; managed Glue asset fulfillment prerequisites (table governed by Lake Formation, grantable DESCRIBE on database, grantable DESCRIBE and SELECT on table, provisioning role is LF administrator).
- AWS Data Privacy FAQs (no move or replication outside chosen Regions without agreement, two exceptions).
- SCPs (no effect on management account, never grant); IAM Region-deny example (NotAction for global services in us-east-1).
- CloudWatch Logs data protection (masking at ingestion and egress incl. Logs Insights and subscription filters, logs:Unmask, not retroactive, works in Standard and Essentials).
- Cross-account KMS key use (key policy + IAM policy, key ARN); S3 cross-account bucket walkthrough.

## Not verified / doubts
- Q7 option d: "a consumer cannot reshare shared objects" comes from the chapter; the fetched pages do not state it.
- Q6 option e: resource links pointing only to Data Catalog objects is from the chapter / Lake Formation knowledge, not a fetched page.
- European Sovereign Cloud facts in the chapter were not used (only blog pages found, no docs/FAQ page fetched).

## Chapter remarks (45-privacy-governance.en.md) — likely out of date
- Section "Managing data access through SageMaker Catalog projects", step 4: "Glue tables: ... no LF-TBAC, no cross-Region" and "Redshift tables and views: ... no cross-Region". The current page "Grant access to managed AWS Glue Data Catalog assets in Amazon SageMaker Unified Studio" says SageMaker Unified Studio supports Glue subscriptions across supported accounts and Regions (a January 2026 What's New also announced cross-Region subscriptions). The page no longer mentions an LF-TBAC limitation, and fulfillment now uses database resource links. The chapter should be rechecked; the Redshift cross-Region claim was not checked.
- No error found in the mock-exam questions of 4.5.x that were read.
