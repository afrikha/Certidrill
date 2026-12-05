# QZ-dva-c03-21-auth — report

File: `content/dva-c03/quizzes/21-auth.yaml` (10 questions, 7 single + 3 multi; positions 8, 9, 10 multi). `npx tsx factory/check-quiz.ts dva-c03 21-auth`: 0 problem(s), 0 warning(s).

Objectives: 2.1.1 (Q2, Q9), 2.1.2 (Q4, Q10), 2.1.3 (Q1), 2.1.4 (Q3, Q8), 2.1.5 (Q7), 2.1.6 (Q6), 2.1.7 (Q5). Decisions chosen to avoid the 70 mock-exam questions of 2.1.x (no PassRole, basic-flow duration, REQUEST authorizer with two identity sources, cross-account API Gateway resource policy plus redeploy, role max session duration, or signer-side KMS permission question exists in the bank).

## Verified (pages fetched 2026-12-05)
- Cognito identity pools authentication flow: enhanced credentials last 1 hour; basic flow (GetId, GetOpenIdToken, AssumeRoleWithWebIdentity) allows a custom session duration; basic flow not supported with role mappings.
- S3 presigned URLs: 7 days max with IAM user + SigV4; console 1 min–12 h; URL limited by signer's permissions. SSE-KMS download needs kms:Decrypt (S3 SSE-KMS page).
- STS AssumeRole: DurationSeconds 900–43200, capped by the role's maximum session duration (1–12 h), default 3600; fails above the maximum; chaining 1 h.
- iam:PassRole page; API Gateway authorization flow (cross-account needs both IAM and resource policy) and resource policy page (redeploy required); Lambda authorizer page (REQUEST identity sources form cache key, 401 when missing); EC2 instance metadata credentials (rotated automatically, SDK gets them); IAM Identity Center what-is; `get-caller-identity` CLI reference.

## Doubts / not verified
- Q5: the `aws iam update-role --max-session-duration` command is cited only in the explanation, from knowledge (the AssumeRole page confirms the 1–12 h role setting).
- Q6: the PassRole page describes `iam:PassedToService` but gives no example policy with it.
- Q9: the page does not name the `AllowClassicFlow` parameter; the option says "activate basic (classic) authentication" as the page does.
- Q1 reference title includes the CLI version shown on the page ("AWS CLI 2.43.2 Command Reference"); it will drift with CLI releases.

## Chapter / mock-exam issues
- None found wrong in `21-auth.en.md` on the points checked. The chapter's "Off by default for new pools" for the basic flow matches the page's best practice wording (not a hard default stated on the page).
