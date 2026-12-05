# QZ-soa-c03-32-automation — report

File: `content/soa-c03/quizzes/32-automation.yaml` (10 questions, 3.2.1 and 3.2.2 covered; multi at positions 7, 9, 10). Check: 0 problem(s), 0 warning(s).

## Facts verified (pages fetched)
- S3 Event Notifications: SQS FIFO not a direct destination (use EventBridge); execution-loop warning (two buckets or prefix).
- `AWS-RunPatchBaseline`: `Scan` installs nothing and doesn't reboot.
- Session Manager logging to S3/CloudWatch Logs; **logging isn't available for port forwarding or SSH sessions**.
- Port forwarding to a remote host (`AWS-StartPortForwardingSessionToRemoteHost`, host/portNumber/localPortNumber; remote host need not be managed; SSM Agent 3.1.1374.0+).
- EventBridge comparison operators: arrays = OR, duplicate key = last one wins, wildcard (event bus rules only).
- Maintenance windows: time zone schedule, four task types.
- EventBridge cross-account: receiver bus resource policy (account or organization ID), sender rule with IAM role (required for targets created after March 2, 2023), receiver rule.
- AWS DevOps Agent FAQ (automatic investigations on alerts, CloudWatch integration, Agent Spaces); DevOps Guru stops accepting new customers on October 29, 2026 (welcome page).

## Doubts / not verified
- **Possible rename**: the AWS DevOps Agent user guide (docs.aws.amazon.com/devopsagent/latest/userguide/) now has the title "AWS Ops Agent (formerly DevOps Agent)"; the page body didn't render, so the date and scope of the rename are unknown. The FAQ page still says "AWS DevOps Agent", as does the exam guide. The quiz uses "AWS DevOps Agent". Check the chapter, the profile and the 3 mock questions (`soac03-3c-devops-agent-events`, `soac03-3c-devops-agent-webhook-hmac`, `soac03-1b-devops-agent-servicenow`) once the name is confirmed.
- Q32-08: that `*` in a wildcard filter matches `/` (any depth) is implied by the doc's examples (`*/lib/*`), not stated explicitly.
- Q32-09: maintenance window task priority was not verified, so the question doesn't rely on it. The `AWS-CreateImage` input name (InstanceId) is from memory; the option is worded generically.
- Q32-02: "FIFO queues subscribe only to FIFO SNS topics" (explanation of distractor c) is from memory.
- Q32-10: EventBridge also supports direct cross-account targets (Lambda, SQS...) since 2025 (from memory, not fetched); the stem requires a central bus so that this alternative doesn't compete.

## Chapter issues (32-automation.en.md)
- Session Manager section: add that session logging isn't available for port forwarding and SSH sessions (only shell sessions are logged).
- AI operations section: possible product rename to "AWS Ops Agent" (see above).
- EventBridge section: the chapter could note that several filters in one array are alternatives (OR) and that a duplicated key keeps only the last one — classic pattern traps.
