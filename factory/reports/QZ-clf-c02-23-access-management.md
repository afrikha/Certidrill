# QZ-clf-c02-23-access-management

Quiz: `content/clf-c02/quizzes/23-access-management.yaml` — 10 questions (7 single, 3 multi; positions 7, 9, 10 multi). Check: 0 problem(s), 0 warning(s).

Objectives: 2.3.1 (Q1), 2.3.2 (Q2), 2.3.3 (Q6), 2.3.4 (Q4), 2.3.5 (Q3), 2.3.6 (Q8), 2.3.7 (Q9), 2.3.8 (Q7), 2.3.9 (Q5), 2.3.10 (Q10).

The 64 mock-exam questions of 2.3.x were read; the quiz tests other decisions: resource-based policy type, why an unused root user still matters, zero-downtime access key rotation, Identity Center with its own directory (no external IdP), phishing-resistant MFA, SCP intersection with identity policies (SCP grants nothing), GovCloud / SQS deny-all root tasks vs account name and currency, CLI through Identity Center, union of group policies plus explicit deny, three identity types in one scenario.

Pages fetched (2026-12-05): IAM root user, root user best practices, IAM MFA, SCPs, policy evaluation logic, update access keys, IAM user groups, AWS CLI with IAM Identity Center, What is IAM Identity Center, What is Amazon Cognito.

## Chapter remarks (not edited)

- Chapter, root section: "IAM policies can't limit it". Not stated on the fetched root pages; true for a standalone account, but the root user best practices page says an SCP can restrict root actions in member accounts that keep root credentials. Consider adding "except SCPs in member accounts".
- Root user best practices now mention `aws login` with root credentials for temporary, auto-rotated programmatic access instead of root access keys. The chapter's "no root access keys" stays correct; the alternative is not mentioned (probably beyond CLF-C02 depth).
- The root user page lists more root-only tasks than the chapter: reopen a closed standalone account during the post-closure period, view certain tax invoices, request GovCloud root access keys, recover an unmanageable KMS key through Support. Account name, contact info, alternate contacts, payment currency and Regions explicitly do not require root (consistent with the mock question `clfc02-2c-root-task-email`).
- IAM Identity Center "What is" page now describes an "IAM account access manager" option alongside permission sets, and says permission sets are optional and available only for organization instances. The chapter presents permission sets as the way; still fine for the exam.
- The Identity Center page fetched does not name the "Identity Center directory" as default source or Active Directory explicitly (those are on linked pages, not fetched); Q4 relies only on "create and manage your users directly in IAM Identity Center", which the page states.

## Unverified / doubts

- Two access keys per IAM user: the update-access-keys page shows two active keys at once but does not state the quota; Q3 says "can have two access keys at the same time", which the page supports.
- Q10 "instance profile": not on a fetched page; standard EC2 mechanism for passing a role, kept as an option text only.
