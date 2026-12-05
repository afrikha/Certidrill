# QZ-dop-c02-51-event-sources — report

File: `content/dop-c02/quizzes/51-event-sources.yaml` (10 questions; 5.1.1 ×2, 5.1.2 ×2, 5.1.3 ×3, 5.1.4 ×3; positions 9–10 `multi`). Check: 0 problem(s), 0 warning(s).

## Chapter out of date or to review
- **EventBridge buses renamed/split (2026).** The current page "Amazon EventBridge event bus (default and Classic)" calls the existing custom buses "Custom Event Bus - Classic" and says "For new applications, start with the Custom Event Bus", a different, newer feature. The chapter (table row "Amazon EventBridge": "custom buses for your applications") and the mock questions that say "custom event bus" don't reflect this. Not verified further (details of the new Custom Event Bus not fetched); quiz avoids the custom vs default bus decision for this reason (Q2 only uses a custom bus as a distractor).
- Chapter, 5.1.3: "A rule can also target a bus in another Region (in the supported destination Regions)". Confirmed, and the cross-account page now says cross-account **and** cross-Region in one hop is allowed when the destination Region is supported (used in Q10).

## Doubts / unverified
- Q3: the statement that the AWS Config delivery channel SNS topic receives all AWS Config notifications (option b) comes from knowledge, not from a fetched page. The `ConfigurationItemsRecorded` metric name (option d) not re-verified.
- Q7: Lambda concurrency for FIFO = min(number of message group IDs, maximum concurrency) is verified on the SQS scaling page; the stem relies on it.
- Q10 overlaps the topic of mock `dopc02-5a-central-bus-org-forwarding` (bus policy with aws:PrincipalOrgID + StackSet rule) but adds cross-Region targeting, a separate IAM role option, service events without a trail, and the no-chaining trap. Reviewer may prefer replacing it if the overlap is judged too close.
- Q4: SaaS partner integration — the fetched page doesn't mention a partner-side Region setting; the correct option says "account ID and Region" (the console setup is per Region). Minor.
