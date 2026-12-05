# QZ-sap-c03-51-infrastructure-as-code — report

File: `content/sap-c03/quizzes/51-infrastructure-as-code.yaml` (10 questions, 5.1.1 ×3, 5.1.2 ×2, 5.1.3 ×2, 5.1.4 ×3; multi at positions 7, 8, 10). Check: 0 problem(s), 0 warning(s).

The 32 mock-exam questions of 5.1.x were read; the quiz avoids their decisions (stack policy, refactor, Guard hook / Lambda hook, aspects, ManageMasterUserPassword, ssm-secure, DIFFERENCE filter, delegated admin, managed execution, rollout preferences, retain stacks...).

## Chapter issues (against docs.aws.amazon.com, fetched 2026-12-05)

- **Account filter `UNION`.** The chapter lists `UNION` ("the OUs plus extra accounts") with no caveat. The DeploymentTargets API reference says UNION is **not supported for `CreateStackInstances`**, and that it is the default value when `AccountFilterType` isn't provided. The chapter should add this; a mock question that uses UNION on create would be wrong (none found among 5.1.4 questions; one dop-c02 quiz uses it as a distractor).
- **CDK construct levels.** The chapter's table implies only L1 is one-to-one with CloudFormation; the CDK guide says L2 constructs also map to a single CloudFormation resource (with defaults and helper methods). Minor wording point.
- **StackSets and global resources.** Not covered by the chapter: the StackSets best-practices page warns that global resources (IAM roles, S3 bucket names) must not conflict when a template is deployed to several Regions of an account. Q9 tests it; the chapter could add one line.

## Doubts / not verified

- Q8: the default `DeletionPolicy` of a standalone `AWS::RDS::DBInstance` is believed to be `Snapshot` already (not re-verified); the option "Set DeletionPolicy to Snapshot" stays correct as an explicit setting.
- Q4: the stem states that Control Tower provides a control for log group retention as a given; no specific control identifier is named or verified.
- Q7: no managed rule or Automation runbook name is cited on purpose (names not verified).
- Q3: no AWS page fetched states that SecureString parameters can't be replicated across Regions (general knowledge, used only in a distractor explanation).
