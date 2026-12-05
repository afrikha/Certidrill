# QZ-dop-c02-21-iac-reusable-components — report

Quiz: `content/dop-c02/quizzes/21-iac-reusable-components.yaml` (10 questions, check: 0 problem(s), 0 warning(s)).

Objectives: 2.1.1 (q1), 2.1.2 (q4, q9), 2.1.3 (q6), 2.1.4 (q2, q7), 2.1.5 (q5, q10), 2.1.6 (q3), 2.1.7 (q8). Multi at positions 7 and 10.

## Facts verified (pages fetched 2026-12-05)
- Cloud Control API CRUD-L operations; nested stacks (update from the root stack); Run Command max-concurrency / max-errors semantics (5 → stops at the sixth error); termination protection (off by default, cloudformation:UpdateTerminationProtection, delete fails and stack unchanged).
- StackSets best practice on global resource names across Regions of one account.
- AppConfig predefined strategies (AllAtOnce: immediate, 10-minute bake; Linear50PercentEvery30Seconds: 1-minute bake, testing only; Canary10Percent20Minutes: 20 minutes) and bake-time rollback.
- `aws cloudformation package` supports AWS::Lambda::Function Code and AWS::CloudFormation::Stack TemplateURL; CodePipeline CloudFormation action capabilities.
- Modules usable only where registered (account and Region); module type name format.
- Change sets for nested stacks: not enabled by default in the CLI, `--include-nested-stacks`, nested change sets executable only from the root.
- DeploymentTargets AccountFilterType: DIFFERENCE, INTERSECTION, UNION (not supported for CreateStackInstances), NONE.

## Doubts / not verified
- q8: the use of `AWS::CloudFormation::ModuleVersion` in a stack set to register a module in every account comes from the chapter and the mock question dopc02-2b-cfn-module-default-version; the modules-using page fetched only says a module must be registered in the account and Region where it is used.
- q7: reference title of the CLI page is written without its version number (page title is "package — AWS CLI <version> Command Reference").

## Chapter / mock-exam remarks
- Chapter section composing-templates doesn't mention `--include-nested-stacks` for change sets (CLI default excludes nested stacks): worth a line in change-management, since "review every change before execution" is a classic exam requirement.
- Chapter section stacksets doesn't mention AccountFilterType (DIFFERENCE / INTERSECTION) for excluding or picking accounts inside an OU; q10 relies on the chapter's deployment-targets content plus the API reference.
- No mock-exam question found wrong in what was checked.
