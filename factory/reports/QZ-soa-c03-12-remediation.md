# QZ-soa-c03-12-remediation — report

Quiz: `content/soa-c03/quizzes/12-remediation.yaml` (10 questions; objectives 1.2.1 ×3, 1.2.2 ×5, 1.2.3 ×2; multi at positions 7 and 10). Check: 0 problem(s), 0 warning(s).

Pages fetched on 2026-12-05: Contributor Insights, EventBridge quotas, EventBridge dead-letter queues, EventBridge event bus (default and Classic), EventBridge cross-account, EventBridge Pipes, Automation actions reference, Running automations in multiple Regions and accounts, AWS Config auto remediation.

## Chapter issues (chapter not edited)

1. The Automation actions reference (fetched) doesn't state limits for `aws:executeScript`. These chapter claims remain unverified by me: 600 seconds maximum, Python 3.10–3.12 or PowerShell 7.4, 100 KB output, no automatic retry of throttled calls.
2. The DLQ page doesn't give the default retry policy (24 hours, 185 attempts). It is on the "Retrying event delivery" page, which I didn't fetch, so the chapter's figure is unverified by me.
3. Add to the chapter, from the Config auto-remediation page: automatic remediation relies on a compliance snapshot captured periodically, so it can run on a resource that is already compliant (quiz Q8). Retries occur only when a remediation fails. Neither point is in the chapter.
4. Add to the chapter, from the cross-account page: since March 2, 2023, every new cross-account event bus target needs an IAM role, and the CLI doesn't create it (quiz Q7). The chapter mentions only the bus policy.
5. The Pipes page (fetched) confirms only API destinations as an enrichment. The chapter's other enrichment types (Lambda, Step Functions Express, API Gateway) are on another page, not verified here.

## Facts not verified on a fetched page

- Q6: "AWS-owned runbooks are available in every account". This is general knowledge; the fetched page only says custom runbooks must be shared.
- Q7: the bus-policy action name `events:PutEvents` appears only in the option text about the IAM role. The cross-account page describes the bus policy without naming the action.
- Q10: "the console adds the queue policy, put-targets doesn't" comes from the DLQ page. "Step Functions targets need an IAM role" comes from the chapter.

## Doubts

- Q2's correct option says to create the rule on the default bus. Forwarding events from the default bus to `ops-bus` would also work; the explanation says so, and no option offers it as a competing answer.
