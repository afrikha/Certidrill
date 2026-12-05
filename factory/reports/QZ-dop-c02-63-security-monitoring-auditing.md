# QZ-dop-c02-63-security-monitoring-auditing — report

File: `content/dop-c02/quizzes/63-security-monitoring-auditing.yaml` (10 questions, 6.3.1–6.3.7 covered; positions 6, 7, 9, 10 `multi`). `npx tsx factory/check-quiz.ts dop-c02 63-security-monitoring-auditing` → 0 problem(s), 0 warning(s).

## Pages fetched (all references come from these)
What Is AWS Config; What is Amazon Inspector; Lambda JSON and plain text log formats; S3 bucket policy condition key examples (`s3:TlsVersion`); Access Analyzer with EventBridge; Access Analyzer getting started; CloudTrail log file integrity validation; S3 Object Lock; VPC flow log limitations; flow log record examples; CloudTrail sending events to CloudWatch Logs. (Lambda advanced logging page URL `monitoring-cloudwatchlogs-advanced.html` returned only front matter; not used.)

## Facts not verified on a fetched page
- q05: a Security Hub CSPM custom action runs only when an analyst selects findings (general knowledge).
- q06: MFA delete leaves the bucket owner able to delete versions with MFA (general knowledge); Object Lock compliance/governance behavior is verified.
- q10: that the delegated administrator account can own analyzers with the organization as zone of trust is stated in the chapter; the getting-started page confirms delegated administrators and that external/internal access analysis is enabled per Region.

## Chapter / mock-exam remarks
- Chapter 63 (VPC Flow Logs "not logged" list): the limitations page also lists traffic between an endpoint network interface and a Network Load Balancer interface, mirrored source traffic, and traffic on a short-lived regional NAT gateway. The chapter list is partial, not wrong.
- Chapter 63 (alerting table): Access Analyzer EventBridge detail types now include `Internal Access Finding` and `Unused Access Finding for IAM entities` besides `Access Analyzer Finding`; events arrive "within about an hour". The chapter could mention the delay.
- Chapter 63 (logging table): when a CloudWatch Logs role is reused for an organization trail, its policy must be updated by hand for the organization-ID log streams, and the log group must be in the trail's account and Region (q09). The chapter does not say this; possible addition.
- No mock-exam question found wrong.
