# QZ-dop-c02-61-iam-at-scale — report

File: `content/dop-c02/quizzes/61-iam-at-scale.yaml` (10 questions, 6.1.1–6.1.8 covered; positions 9–10 `multi`). `npx tsx factory/check-quiz.ts dop-c02 61-iam-at-scale` → 0 problem(s), 0 warning(s).

## Pages fetched (all references come from these)
IAM identity-based vs resource-based policies; Organizations SCPs, SCP syntax, SCP evaluation; Secrets Manager Lambda rotation functions; IAM job-function managed policies; STS AssumeRole API; IAM PassRole; Identity Center Microsoft AD directory; IAM permissions boundaries; IAM policies and permissions (session policies). EC2 "Configure instance metadata options for new instances" was fetched but not used.

## Facts not verified on a fetched page
- q06: the explanation's description of `aws:CalledVia` (requests a service makes on the principal's behalf) is from general IAM knowledge; the PassRole page documents only `iam:PassedToService`.
- q07: "AWS Managed Microsoft AD runs additional domain controllers" is general knowledge; the Identity Center page confirms AD Connector support, pass-through authentication, no password sync and the management/delegated-administrator account requirement.

## Chapter / mock-exam remarks
- Chapter 61 (SCP section) is consistent with the SCP syntax page: Allow statements can only use `"Resource": "*"`. The syntax page also states that `Condition` is supported in Allow and Deny statements; the chapter does not say otherwise, but it could say so explicitly (useful for the conditional-Allow trap of `dopc02-6a-scp-allow-with-condition-trap`, whose explanation is correct).
- Chapter 61 (IMDS): the EC2 page now documents an account-level `httpTokensEnforced` setting (instances can launch only if they require IMDSv2) next to `httpTokens = required`; the chapter mentions declarative policies and `ec2:MetadataHttpTokens` but not this enforcement flag. Possible addition.
- Chapter 61 (job functions): the job-function list now also contains `AWSMcpServiceActionsFullAccess`; not relevant to the exam.
- No mock-exam question found wrong.
