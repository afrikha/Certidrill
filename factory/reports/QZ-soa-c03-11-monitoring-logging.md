# QZ-soa-c03-11-monitoring-logging — report

Quiz: `content/soa-c03/quizzes/11-monitoring-logging.yaml` (10 questions; objectives 1.1.1 ×3, 1.1.2 ×2, 1.1.3 ×2, 1.1.4 ×1, 1.1.5 ×2; multi at positions 7, 8, 10). Check: 0 problem(s), 0 warning(s).

Pages fetched on 2026-12-05 (docs.aws.amazon.com): CloudWatch Logs metric filters, Metrics concepts, Create a composite alarm, PutCompositeAlarm API, agent configuration file, CloudWatch interface VPC endpoints, cross-account observability, Alarm events and EventBridge, Lambda log-level filtering, Install the agent with Systems Manager, EC2 state change events, SNS encryption keys, KMS keys concepts.

## Chapter issues (chapter not edited)

1. **`AT_LEAST(M, state, (alarms))` unverified.** The chapter documents it and uses it in the `put-composite-alarm` example. Neither the PutCompositeAlarm API reference nor "Create a composite alarm" (both fetched 2026-12-05) mention `AT_LEAST`: the API lists only `ALARM()`, `OK()`, `INSUFFICIENT_DATA()`, `TRUE`, `FALSE` with `AND`/`OR`/`NOT`. Verify on another page or remove it from the chapter. No quiz question uses it.
2. **Actions table wrong for investigations.** The chapter says a composite alarm can't "Start a CloudWatch investigation". "Create a composite alarm" lists an Investigation action, and PutCompositeAlarm accepts `arn:aws:aiops:...:investigation-group:...` in `AlarmActions`. The mock question `soac03-1a-composite-actions` already says composite alarms can start investigations, so the chapter and the bank disagree.
3. Minor: the agent-configuration page says `append_dimensions` also stops the agent from publishing the host name as a dimension. This is useful for the "alarm stays INSUFFICIENT_DATA" troubleshooting table, which doesn't mention it.

## Facts not verified on a fetched page

- Q8: "S3 event notifications support standard SNS topics only" (distractor explanation). It comes from the chapter and the mock question `soac03-1a-s3-sns-standard-region`, not from a page fetched for this quiz.
- Q4: "a stopped instance doesn't publish status check data" (distractor explanation). This is general knowledge.
- Q6: "An OpsItem lets an operator start the associated runbook; it doesn't run it automatically" (distractor explanation). It matches the chapter and the mock `soac03-1b-opscenter-runbook`, but I didn't fetch an OpsCenter page.

## Doubts

- Q7 assumes the agent configuration appends only `InstanceId`, so no `ec2` endpoint is needed (the agent reads the instance ID from instance metadata). The stem says this.
- Q3 names the `CloudWatchAgentAdminPolicy` managed policy. The fetched page names the role `CloudWatchAgentAdminRole` and says only the instance that saves to Parameter Store needs it.
