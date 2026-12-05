# QZ-dop-c02-14-deployment-strategies — report

Quiz: `content/dop-c02/quizzes/14-deployment-strategies.yaml` (10 questions, check: 0 problem(s), 0 warning(s)).

Objectives: 1.4.1 (q1, q9), 1.4.2 (q4), 1.4.3 (q2), 1.4.4 (q3), 1.4.5 (q6), 1.4.6 (q5), 1.4.7 (q7, q10), 1.4.8 (q8). Multi at positions 6, 7, 9.

## Facts verified (pages fetched 2026-12-05)
- Instance refresh defaults (min healthy 90, max 100, checkpoint delay 3,600 s, AutoRollback off in CLI/SDK, alarm fails the refresh); final checkpoint must be 100 or the refresh stops; maintenance policy ranges (min 0–100, max 100–200).
- ECS EBS volumes: one new volume per task, configuredAtLaunch, infrastructure role, deleted when service tasks stop, ECS controller only.
- ECR replication: registry-level rules, only content pushed after configuration (backfill otherwise), 25 destinations.
- EKS pulls with the node IAM role (Fargate: pod execution role); Fargate 1.4.0+ needs ecr.api, ecr.dkr and the S3 gateway endpoint (logs endpoint only with awslogs).
- ECS native blue/green lifecycle stages and which accept hooks; test traffic reaches green at TEST_TRAFFIC_SHIFT.
- AWSCodeDeployRoleForLambda allows lambda:InvokeFunction only on `function:CodeDeployHook_*` (q10).
- Elastic Beanstalk immutable updates: temporary Auto Scaling group, rollback = terminate it, capacity doubles.

## Doubts / not verified
- q5: the default cluster name when ECS_CLUSTER is unset ("default") is not stated on the two ECS pages fetched; the stem gives it as an observation, so the answer doesn't depend on it.
- q4: the Fargate ephemeral storage maximum (200 GiB) comes from the chapter and the mock question dopc02-1c-fargate-ephemeral-storage; not re-fetched.
- q8: that a FAILED Lambda hook at POST_TEST_TRAFFIC_SHIFT rolls the deployment back is inferred from the workflow page (rollback on detected issues) and the chapter; the hook status values page was not fetched.

## Chapter / mock-exam remarks
- Chapter `14-deployment-strategies.en.md`, section deployment-agents, Exam tip: "restart the agent after fixing the profile" could not be found on the CodeDeploy troubleshooting pages fetched (Troubleshoot instance issues, General troubleshooting issues). Not wrong as such, but unsourced; not used in the quiz.
- Chapter traffic-shifting section speaks of a "test listener rule": the ECS workflow page describes test traffic as listener rules on the production listener (for example matching a header). Consistent, but the chapter could say so.
- No mock-exam question found wrong in what was checked.
