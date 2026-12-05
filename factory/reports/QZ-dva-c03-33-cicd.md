# QZ-dva-c03-33-cicd — report

File: `content/dva-c03/quizzes/33-cicd.yaml` (10 questions, 7 single, 3 multi; positions 6–10 have 3 multi). Check: `npx tsx factory/check-quiz.ts dva-c03 33-cicd` → 0 problem(s), 0 warning(s).

Objectives: 3.3.1 (Q1), 3.3.2 (Q7), 3.3.3 (Q4), 3.3.4 (Q3, Q10), 3.3.5 (Q5), 3.3.6 (Q6), 3.3.7 (Q8), 3.3.8 (Q2), 3.3.9 (Q9). The 72 mock-exam questions of 3.3.x were read first; the quiz tests other decisions (five-layer quota, release branch, ValidateService, cdk bootstrap, 7-day approval timeout, Elastic Beanstalk blue/green for an incompatible platform, execution role vs task role with an AWS managed key, ROLLBACK_COMPLETE, ECS native blue/green hook stage, CodeDeploy Lambda hook callback).

## Facts verified (pages fetched on 2026-12-05)

- Lambda quotas: 5 layers; 250 MB unzipped including layers; 10 GB images.
- CodeCommit branches: separate work on a version without affecting other branches.
- CodeDeploy AppSpec hooks: ValidateService is the last event, used to verify the deployment; ApplicationStop uses the previous revision's scripts; Lambda hooks must call PutLifecycleEventHookExecutionStatus with the deployment ID and lifecycle event hook execution ID, otherwise the deployment fails after one hour; script default timeout 3,600 s.
- CDK bootstrapping: CDKToolkit stack with S3 bucket, ECR repository, IAM roles; each environment must be bootstrapped.
- CodePipeline manual approval: rejected or not answered within seven days → failed; SNS topic in the same Region.
- Elastic Beanstalk blue/green: clone or launch a new environment, deploy, test, swap environment URLs; required for an incompatible platform version; keep the old environment until DNS propagates.
- ECS task execution role: image pull, logs, `secretsmanager:GetSecretValue`, `ssm:GetParameters`, `kms:Decrypt` only for a customer managed key; credentials not available to containers (task role for application calls).
- CloudFormation: ROLLBACK_COMPLETE only after a failed creation, only delete possible; UPDATE_ROLLBACK_FAILED → continue rollback or delete.
- ECS native blue/green: stages PRE_SCALE_UP … POST_TEST_TRAFFIC_SHIFT, PRE_PRODUCTION_TRAFFIC_SHIFT, PRODUCTION_TRAFFIC_SHIFT, POST_PRODUCTION_TRAFFIC_SHIFT, BAKE_TIME (no hook), CLEAN_UP; Lambda hook returns hookStatus SUCCEEDED / FAILED / IN_PROGRESS; FAILED rolls back to the last successful service revision.
- CodePipeline CloudFormation action reference fetched too (not cited): REPLACE_ON_FAILURE is listed for stacks in ROLLBACK_FAILED, CREATE_FAILED, DELETE_FAILED, UPDATE_ROLLBACK_FAILED and recommended for testing only; ROLLBACK_COMPLETE is not in the list as fetched, so it was not used in a question.

## Doubts and unverified points

- Q10 (option c): the need for `codedeploy:PutLifecycleEventHookExecutionStatus` in the hook function's role is implied (the function calls the API) but not quoted from the fetched page. Option d's explanation contrasts with ECS hooks (verified on the ECS page).
- Q5 (option d): the statement that SUPERSEDED shows a replaced execution as "superseded" rather than failed comes from general knowledge of CodePipeline execution modes, not from the fetched approval page.
- Q3 (option c): BeforeAllowTraffic also exists for EC2 deployments behind a load balancer (blue/green); the scenario states no load balancer, and the explanation says it's a traffic hook.
- Q9: the model only summarizes; the deterministic threshold decides, in line with the chapter's rule on AI gates.

## Chapter `33-cicd.en.md` — remarks (not edited)

- CodeDeploy section: correct on hook order, default script timeout and the one-hour Lambda hook callback.
- Rollback table: "A first creation failed (ROLLBACK_COMPLETE) | Delete the stack and create it again" matches the CloudFormation page.
- ECS section mentions native blue/green lifecycle hooks and bake time but not the stage names; Q9 relies on POST_TEST_TRAFFIC_SHIFT being before production traffic. Suggest adding the stage list (at least TEST_TRAFFIC_SHIFT, POST_TEST_TRAFFIC_SHIFT, PRODUCTION_TRAFFIC_SHIFT, BAKE_TIME without hooks) and the hookStatus values.
- Elastic Beanstalk: the chapter lists blue/green by swapping environment URLs but doesn't say that it is required for an incompatible platform version (stated on the fetched page). Worth one line.
- `cdk bootstrap` section matches the bootstrapping page.
- "AWS DevOps Agent (generally available since March 31, 2026)" was not verified (no page fetched) and is not used in the quiz.
- No error found in the 3.3.x mock questions read (stems and answers only).
