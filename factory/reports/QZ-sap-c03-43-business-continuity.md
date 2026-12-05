# QZ-sap-c03-43-business-continuity — report

File: `content/sap-c03/quizzes/43-business-continuity.yaml` (10 questions, EN only). `npx tsx factory/check-quiz.ts sap-c03 43-business-continuity`: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
- AWS Backup "AWS Backup Vault Lock", "Logically air-gapped vault", "Managing AWS Backup resources across multiple AWS accounts"; FIS "Scenarios reference", "AZ Availability: Power Interruption", "Targets for AWS FIS"; S3 "Locking objects with Object Lock"; ECS "How the Amazon ECS deployment circuit breaker detects failures"; Well-Architected REL11-BP05 (static stability); Route 53 health check values page (from task 42).

## Doubts / unverified
- Q4: Route 53 default failure threshold of 3 is not on the fetched page; the stem states the values explicitly so the question does not depend on the default.
- Q10 option c: that cross-account copies are encrypted with the destination vault's key is general AWS Backup behavior, not re-fetched; the option only says to encrypt the central vault with a backup-account key.
- Q8: Aurora Replicas are read-only (well established, not fetched).

## Chapter remarks (not edited)
- AZ Availability: Power Interruption: the FIS page says the scenario ships with an empty stop-condition placeholder (you must add your own) and is single-account ("accountTargeting": "single-account"). The chapter's exam tip could say so. The page itself is inconsistent: its text describes an ARC zonal autoshift action 5 minutes in, but the scenario JSON contains no autoshift action, and tag names differ between text and JSON. The chapter repeats the "autoshift five minutes in" text.
- Vault Lock: the doc adds that recovery points already in the vault before the lock are not affected by the retention bounds, and that a closed account's vault contents are deleted after the 90-day post-closure period even under a compliance lock. Could be added.
- Logically air-gapped vault: AWS recommends AWS owned keys; recipient accounts can restore but not create copies; invitations must be accepted within 12 hours. Chapter is consistent.
- Mock questions for 4.3.x (34 files) reviewed by stem/answer: no error spotted.
