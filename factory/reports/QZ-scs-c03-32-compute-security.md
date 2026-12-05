# QZ-scs-c03-32-compute-security — report

File: `content/scs-c03/quizzes/32-compute-security.yaml` (10 questions; `check-quiz` 0 problem(s), 0 warning(s)).

## Coverage

| # | Objective | Type | Difficulty | Decision tested |
| --- | --- | --- | --- | --- |
| 1 | 3.2.5 | single | 1 | EC2 Instance Connect key lifetime (60 s) |
| 2 | 3.2.3 | single | 1 | GuardDuty Runtime Monitoring does not support EKS on Fargate |
| 3 | 3.2.1 | single | 2 | ECR `IMMUTABLE_WITH_EXCLUSION` (version tags frozen, `latest` moves) |
| 4 | 3.2.4 | single | 2 | Quick Setup patch policy for the organization, daily scan / weekly install |
| 5 | 3.2.6 | single | 2 | Inspector SBOM Generator + Scan API in a non-AWS CI before push |
| 6 | 3.2.7 | single | 3 | `ApplyGuardrail` for a model hosted on SageMaker AI |
| 7 | 3.2.5 | single | 3 | Session Manager Run As with `SSMSessionRunAs` tags on IAM roles |
| 8 | 3.2.4 | multi | 3 | Immutable fleet: Image Builder launch template update + instance refresh |
| 9 | 3.2.1 | ordering | 3 | Allowed AMIs rollout: audit mode, Config rule, templates, enabled |
| 10 | 3.2.2 | dragdrop | 3 | Task execution role vs task role, Lambda execution role vs resource policy, instance profile |

None reuses a mock-exam decision of 3.2.x (bank read: allowed-AMIs declarative policy, STIG recipe, ECS roles multi, EICE, SSM endpoints, CodeGuru replacement, Jenkins plugin, guardrail IAM condition, etc.).

## Verified (pages fetched 2026-12-05)

Allowed AMIs (states, audit mode, `none` provider, Config rule only evaluates in audit/enabled, owned AMIs always allowed); GuardDuty Runtime Monitoring (EKS on Fargate unsupported); EC2 Instance Connect (60 s); Session Manager Run As (tag on IAM user/role, preferences user applies to the whole account, OS user must exist); patch policies (recommended, org/OU/Region targeting, separate scan and install schedules, Patch now limited to one account-Region pair); Inspector SBOM Generator (CycloneDX, `--scan-sbom`, Scan API); `ApplyGuardrail` (no model invocation, INPUT/OUTPUT); ECS task execution role (private registry credentials, secrets, logs); ECR tag mutability (IMMUTABLE, MUTABLE with mutable tag exclusion, IMMUTABLE_WITH_EXCLUSION); Image Builder launch template distribution (new version, `setDefaultVersion` default true, no instance refresh).

## Not fetched (well-established facts, flagged for review)

- Q8: Auto Scaling instance refresh and its minimum healthy percentage; maximum instance lifetime replaces instances only at the configured age.
- Q10: Lambda resource-based policy for cross-account API Gateway invocation; instance profile role for SDK calls on EC2; service-linked role permissions not editable.
- Q6: "account-level guardrail enforcement applies to Amazon Bedrock invocations only" and "the `bedrock:GuardrailIdentifier` key has no effect on SageMaker AI" are inferences from the chapter and the API scope; the ApplyGuardrail page says the API is decoupled from foundation models but does not name SageMaker explicitly.
- Q4: patch policies are available in 16 listed Regions only; the stem uses four Regions that the page lists (us-east-1, us-west-2, eu-west-1, ap-northeast-1).

## Chapter remarks (not edited)

- Hardened images section: ECR tag immutability is mentioned without its current modes (`IMMUTABLE_WITH_EXCLUSION`, mutable tag exclusions); worth one line.
- Allowed AMIs: the chapter could add that `ScanResultCondition` blocks unscanned AMIs, that the provider `none` keeps only the account's own AMIs, and that the Config rule evaluates only in audit mode or enabled (it justifies the audit-first order).
- Patching section: patch policies are not available in every Region (16 listed), and compliance is reported per account-Region pair; not stated in the chapter.
- No error found in the chapter against the pages fetched.
