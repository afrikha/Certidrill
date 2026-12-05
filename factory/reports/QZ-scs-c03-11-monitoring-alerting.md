# QZ-scs-c03-11-monitoring-alerting — report

Quiz: `content/scs-c03/quizzes/11-monitoring-alerting.yaml` (10 questions: 7 single, 2 multi, 1 dragdrop). Check: 0 problem(s), 0 warning(s).

Coverage: 1.1.1 (q1, q9), 1.1.2 (q2), 1.1.3 (q5, q8), 1.1.4 (q4, q6, q10), 1.1.5 (q3, q7). The 47 mock-exam questions of 1.1.x were read; the quiz avoids their decisions (no GuardDuty numeric pattern, update frequency, protection-plan selection, Route 53 calculated/private/metric-Region checks, org conformance pack procedure, State Manager, Insights, anomaly detection...).

## Pages fetched (2026-12-05)

GuardDuty foundational data sources; Suppression rules in GuardDuty; Filtering findings in GuardDuty; Managing GuardDuty accounts with AWS Organizations; IP address ranges of Amazon Route 53 servers; Evaluating Macie findings with AWS Security Hub CSPM; Conformance Packs for AWS Config; Working with the dashboard in Security Hub CSPM; Security Hub CSPM event types in EventBridge; Monitoring events in AWS Health with Amazon EventBridge; Enabling and configuring AWS Config for Security Hub CSPM; Sending and receiving events between AWS accounts in Amazon EventBridge; GuardDuty Extended Threat Detection.

## Chapter issues

- **Extended Threat Detection (section monitoring-requirements)**: correct as written; worth adding that without S3 Protection it detects an overly permissive bucket policy but not the exfiltration that follows, and that EKS sequences need EKS Protection or Runtime Monitoring (GuardDuty Extended Threat Detection page). q9 relies on the S3 Protection point.
- **Dashboards (section security-alerting)**: "Security Hub Summary dashboard, with a Trends view keeping up to one year of data" was not verified. The fetched Security Hub CSPM dashboard page shows a "New findings over time" widget covering the past 90 days; I did not find the new Security Hub dashboard page. Check the one-year Trends claim before keeping it.
- **Security Hub CSPM and AWS Config (section regular-assessments)**: the prerequisites page now says that Security Hub CSPM creates a service-linked configuration recorder in each account and Region where both Security Hub CSPM and the new Security Hub are enabled. The chapter only says "Config recording must be on"; worth a sentence (q7 states the new Security Hub is not enabled to avoid this case).
- **EventBridge cross-account (section event-aggregation)**: the chapter uses `aws:PrincipalOrgID` in the bus policy; the fetched page says permissions are granted to an account ID or an organization ID and doesn't name the key. Also worth adding: cross-account bus targets created after March 2, 2023 require an IAM role in the sender rule, and `"*"` in the `account` field of a pattern matches nothing.

## Unverified / from general knowledge

- q2: the AWS-managed prefix list for Route 53 health checks is mentioned only in the explanation, from the fetched page's general statement on AWS-managed prefix lists.
- q9 option c: Detective "finding groups" (Detective page not fetched; only used as a distractor).
- q6: the GuardDuty `detail-type` "GuardDuty Finding" and CloudTrail "AWS API Call via CloudTrail" (distractors, as in the chapter's table; GuardDuty EventBridge page not fetched).
- q10: account ID as a suppression criterion is inferred from the filter attribute table (`accountId` in the main property table, usable in filters saved as suppression rules); not stated explicitly.
