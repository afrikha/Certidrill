# QZ-dop-c02-12-automated-testing — report

File: `content/dop-c02/quizzes/12-automated-testing.yaml` (10 questions; multi at positions 6, 8 and 9; objectives 1.2.1–1.2.7 all covered). Check: `npx tsx factory/check-quiz.ts dop-c02 12-automated-testing` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)

CodePipeline Commands action and InspectorScan action references; CodeBuild WebhookFilter API, webhook events (console), code coverage reports, buildspec reference; ECS HealthCheck API; Amazon Inspector Code Security page and Inspector FAQs; Distributed Load Testing on AWS overview; CodeDeploy redeploy and rollback, AppSpec hooks; FIS "What is".

## Doubts and unverified facts

- Q10: CodeBuild build timeout range (up to 36 hours), Lambda 15-minute maximum and Step Functions Express 5-minute maximum are from memory, not from a page fetched in this run. They are well established; the deciding fact (Commands action 55-minute timeout) was verified.
- Q10: the buildspec page says `on-failure` is not supported with Lambda compute or reserved capacity (EC2 compute images provided by CodeBuild only); the stem does not use either, so the answer holds.
- Q9: that a non-zero exit code (or timeout) of an EC2 hook script fails the lifecycle event and the deployment is not stated on the two fetched CodeDeploy pages (the rollback page covers "roll back when a deployment fails"). It is standard CodeDeploy behaviour and is taught in the chapter.
- Q7: the Inspector Code Security user-guide page does not list GitHub.com nor say when scans run; the Inspector FAQs do (GitHub and GitLab; pull request, merge request, push, on-demand, weekly/monthly schedule). Neither page says "preview"; it is treated as generally available.
- Q8: the InspectorScan page describes `SourceCodeScan` as scanning "open source code" with an SBOM output; it does not say explicitly that it is SCA only (no SAST). The question only relies on it detecting dependency vulnerabilities.

## Chapter remarks (not edited)

- Section "Invoking AWS services in a pipeline for testing", Commands row: the chapter does not mention that the Commands action supports a VPC configuration (VpcId, Subnets, SecurityGroupIds) and cross-account use (`actionRoleArn`), both documented. Add them so that learners don't eliminate Commands for VPC reasons; the real limit is the 55-minute timeout and single-line commands. The page also warns that users who can edit the pipeline can read SECRETS_MANAGER values by modifying the commands.
- Section "Types of tests": Amazon Inspector Code Security (SAST + SCA + IaC on GitHub/GitLab pull requests and pushes) is the current managed answer to "scan code without changing pipelines"; the chapter only says "Amazon Inspector code security" in the table. A row or an exam tip could make the distinction with the `InspectorScan` action (pipeline-bound, open source code, SBOM) explicit.
- Section "Automating unit tests and code coverage": the code coverage page lists LCOV INFO among supported formats, consistent with the chapter. The 30-day report expiry and the five-report-group limit were not on the coverage page (the five-group limit is on the buildspec reference page).
- Distributed Load Testing on AWS: the overview page confirms JMeter, k6, Locust, Fargate, multi-Region and recurring schedules; it does not mention EventBridge Scheduler, S3/DynamoDB result storage or a CLI (chapter statements not verified here).
