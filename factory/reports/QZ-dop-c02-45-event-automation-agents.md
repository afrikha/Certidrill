# QZ-dop-c02-45-event-automation-agents — report

File: `content/dop-c02/quizzes/45-event-automation-agents.yaml` (10 questions; multi at positions 6 (choose two) and 9 (choose three); objectives 4.3.1 (Q3), 4.3.3 (Q2, Q10), 4.3.6 (Q4), 4.3.7 (Q6), 4.3.8 (Q5, Q8), 4.3.9 (Q1, Q9), 4.3.10 (Q7)). Check: `npx tsx factory/check-quiz.ts dop-c02 45-event-automation-agents` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)

Lambda "Capturing records of Lambda asynchronous invocations"; CloudWatch "Composite alarms", "Create a CloudWatch alarm based on a metric math expression", "Alarm evaluation", "Collect metrics, logs, and traces using the CloudWatch agent"; Config "Managing Conformance Packs for AWS Config Across all Accounts in Your Organization"; Systems Manager "Default Host Management Configuration" and "VPC endpoints for Systems Manager"; EventBridge "Comparison operators for use in event patterns" and "Troubleshooting Amazon EventBridge"; S3 "Event notification types and destinations"; EC2 "Automatic instance recovery".

## Doubts and unverified facts

- Q5: that the key policy of the AWS managed key `aws/sns` can't be edited is general KMS behaviour (and the chapter's trap); the troubleshooting page only gives the key policy statement for events.amazonaws.com.
- Q6: Lambda SQS event source mapping "maximum concurrency" and the queue redrive policy are from general Lambda/SQS knowledge; only the S3 destinations page (FIFO and SNS FIFO not supported) was fetched.
- Q8: the operators page shows `numeric` with `>`, `<`, `<=`, `=` but no `>=` example; `>=` is a documented operator in EventBridge but not shown on the fetched page. GuardDuty `detail.type` / `detail.severity` field names are not verified on a GuardDuty page in this run.
- Q10: metric math `AND`/comparison operators are not shown on the fetched alarm page; the option is phrased generically ("breaches only when both conditions hold"). The fact that several target tracking policies scale out when any one asks is from the chapter (chapter 46), not a fetched page.

## Chapter remarks (not edited)

- Section "Custom metrics, metric filters, alarms and notifications": high-resolution alarm periods are now 10, 20 or 30 seconds (Alarm evaluation page), not "10 or 30 seconds".
- Section "Alarm notifications and automatic actions": composite alarm actions are SNS, Lambda, OpsItems and Incident Manager incidents only; the chapter's "Not available on composite alarms" for Auto Scaling is right, and EC2 actions are not available either. Incident Manager is closed to new customers (profile), so it should not be offered as a target.
- Section "Installing and configuring agents on EC2 instances": with DHMC, an instance profile that allows `ssm:UpdateInstanceInformation` takes precedence over the DHMC role; worth one line. The Systems Manager endpoints page now says agents 3.3.40.0+ use `ssmmessages` instead of `ec2messages` when available (chapter wording "plus ec2messages for older agent versions" is consistent).
- Section "Alarm notifications": the recovery page says instance store data is lost only for CloudWatch-action recovery and that simplified recovery excludes metal sizes (chapter consistent).
- Mock-exam questions of these objectives read: none found wrong or out of date.
