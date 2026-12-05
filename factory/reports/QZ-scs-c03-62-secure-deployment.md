# QZ-scs-c03-62-secure-deployment — report

File: `content/scs-c03/quizzes/62-secure-deployment.yaml` (10 questions, EN only). Check: `npx tsx factory/check-quiz.ts scs-c03 62-secure-deployment` → 0 problem(s), 0 warning(s).

Objectives: 6.2.1 (Q1, Q5, Q9, Q10), 6.2.2 (Q2, Q7), 6.2.3 (Q3, Q8), 6.2.4 (Q4, Q6). Positions 6–10: ordering, multi ×2, single ×2.

## Verified (pages fetched 2026-12-05)
- CloudFormation Guard formats (templates, change sets, JSON Terraform, Kubernetes, Config CIs); no syntax checks, no server-side enforcement.
- StackSets: service-managed stacks never deployed to the management account even inside a targeted OU; automatic deployment; operation preferences (max concurrent accounts, failure tolerance per Region, Region concurrency).
- Tag policies: untagged resources not evaluated; enforcement blocks noncompliant tagging operations only; org-wide compliance from the management account.
- Firewall Manager (FAQ): Config required in each member account; manual vs automatic remediation; new accounts/resources monitored; policies Regional.
- Service Catalog sharing: recipient cannot change products/constraints, can add local TagOptions and IAM principals, cannot re-share.
- AWS RAM: enable sharing from RAM in the management account; trusted access from the Organizations console does not create the RAM service-linked role; no invitations inside the organization.
- Terraform S3 backend (Prescriptive Guidance): encrypt + kms_key_id, versioning, use_lockfile (Terraform 1.11+), DynamoDB locking deprecated, read-only prod state for most users.

## Doubts / not verified
- Q6: AWS Private CA as a RAM-shareable resource and ACM private certificate requests from a shared CA were taken from the chapter (not re-fetched).
- Q7: the AWS Config `required-tags` managed rule and the SCP `Null` condition on `aws:RequestTag` were not re-fetched (well established).
- Q5: StackSets API constraint "MaxConcurrentCount is at most one more than FailureToleranceCount" was considered: the chosen values (3 / 2) respect it. Percent-based concurrency with tolerance 0 was avoided because of this uncertainty.
- The Firewall Manager pages in the AWS WAF developer guide returned only front matter when fetched; the FAQ was used as reference instead.

## Chapter / mock-exam issues
- Chapter (Service Catalog): "to override [a shared launch constraint], the recipient adds the product to a local portfolio with its own launch constraint" and "imports must be in the same Region" are not on the fetched "Sharing a Portfolio" page; not used in the quiz, worth a check.
- Chapter (StackSets): "up to five delegated administrators" not on the fetched StackSets concepts page; not used.
