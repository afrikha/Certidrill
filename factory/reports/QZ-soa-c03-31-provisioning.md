# QZ-soa-c03-31-provisioning — report

File: `content/soa-c03/quizzes/31-provisioning.yaml` (10 questions, 3.1.1–3.1.6 all covered; multi at positions 6, 7, 10). Check: 0 problem(s), 0 warning(s).

## Facts verified (pages fetched)
- ECR tag immutability, `ImageTagAlreadyExistsException`, setting on existing repositories (image-tag-mutability).
- CDK L1/L2/L3 (constructs).
- `CAPABILITY_NAMED_IAM` required for custom-named IAM resources (control-access-with-iam).
- StackSets automatic deployment, retain stacks on account removal (stacksets-orgs-manage-auto-deployment).
- CodeConnections: connection ARN used by CodeBuild/CodePipeline/CodeDeploy without stored secrets (dtconsole welcome-connections).
- ECS circuit breaker (rolling `ECS` controller only, rollback to last COMPLETED), min/max percent semantics.
- `ROLLBACK_COMPLETE` = only delete possible (view-stack-events); troubleshooting page: disable rollback or the instance is deleted.
- Aurora cross-account cloning via AWS RAM, customer managed key required, not the default RDS key.
- ECR cross-account replication: destination-only registry policy with `ecr:ReplicateImage` and `ecr:CreateRepository`.
- Drift detection: nested stacks not covered by the parent's detection; only explicitly set properties compared.

## Doubts / not verified
- Q8: the Aurora cross-account page says invitations are sent to accounts in a *different* organization; same-organization sharing is assumed to need no invitation (not stated on the fetched page, consistent with the chapter's RAM section). The stem avoids relying on it.
- Q9: the statement that the source account needs no policy is from the fetched ECR page.

## Chapter issues (31-provisioning.en.md)
- ECR replication: the chapter says replication "copies only images pushed after the rule exists". The current ECR page adds **replication backfill** to copy existing images; the chapter should mention it.
- ECR tag immutability: the current page documents `IMMUTABLE_WITH_EXCLUSION` (exclusion filters with wildcards); the chapter presents immutability as all-or-nothing.
- `ROLLBACK_COMPLETE` row: correct. The chapter could add the newer `rollback-stack` command for stacks in `CREATE_FAILED`/`UPDATE_FAILED` and the express mode (rollback disabled by default) described on the stack-failure-options page.
- No mock-exam question tests `ROLLBACK_COMPLETE`, `CAPABILITY_NAMED_IAM`, Aurora cross-account cloning, ECR replication or drift on nested stacks/default properties; the quiz covers them without overlap.
