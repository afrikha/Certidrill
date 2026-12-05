# QZ-dop-c02-22-multi-account-automation — report

Quiz: `content/dop-c02/quizzes/22-multi-account-automation.yaml` (10 questions, check: 0 problem(s), 0 warning(s)).

Objectives: 2.2.1 (q1, q7), 2.2.2 (q4, q6), 2.2.3 (q2, q9), 2.2.4 (q3, q10), 2.2.5 (q5, q8). Multi at positions 8 and 10.

## Facts verified (pages fetched 2026-12-05)
- SCPs: don't affect the management account or service-linked roles, apply to delegated administrators, grant nothing; an allow is needed at every level from root to account (SCP evaluation page).
- Consolidated billing benefits (one bill, shared volume, RI and Savings Plans discounts, no extra cost).
- CreateAccount is asynchronous; DescribeCreateAccountStatus with the request ID; default role OrganizationAccountAccessRole.
- Security Hub CSPM automation rules: administrator account only, apply to member findings, Region-specific.
- CfCT: templates, SCPs and RCPs; lifecycle-event integration; target OUs need AWSControlTowerBaseline.
- VPC subnet sharing within the organization; participants can't see or change others' resources.
- Organization Config rules: Region-specific deployment, recording must be on, 7-hour retry for accounts without a recorder, not modifiable by members.
- Control Tower drift SCP_UPDATED: re-register the OU (up to 1,000 accounts) or update the landing zone; don't fix by hand.
- Permissions boundaries: iam:PermissionsBoundary condition key, deny edits of the boundary policy and boundary removal.

## Doubts / not verified
- q7: the VPC sharing page fetched doesn't name AWS RAM or the prerequisite of enabling sharing with AWS Organizations in RAM (on the linked prerequisites page, not fetched); the option relies on the well-known RAM mechanism, also used in the mock question dopc02-2b-tgw-ram-share.
- q10: role actions (iam:DeleteRolePermissionsBoundary, iam:PutRolePermissionsBoundary) are not shown on the boundaries page, which uses the user actions; the role equivalents exist in IAM but the service authorization reference was not fetched.
- q2: the Control Tower controls page fetched doesn't define proactive controls as CloudFormation Hooks; no quiz question depends on that.

## Chapter / mock-exam remarks
- Chapter section organizations-control-tower says drift is "repaired by re-registering the OU or updating the landing zone": correct, but the 1,000-account limit of Re-register OU (above it, update the landing zone or each account) is missing.
- Chapter section governance-at-scale doesn't say that organization Config rules need a configuration recorder in every account (7-hour retry for new accounts) — a classic trap worth adding.
- No mock-exam question found wrong in what was checked.
