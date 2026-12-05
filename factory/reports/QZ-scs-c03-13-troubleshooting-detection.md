# QZ-scs-c03-13-troubleshooting-detection — report

File: `content/scs-c03/quizzes/13-troubleshooting-detection.yaml` (10 questions; 1.3.1 ×4, 1.3.2 ×6). `check-quiz` → 0 problem(s), 0 warning(s).

## Verified (WebFetch, 2026-12-05)
- Route 53 health check types now include **private endpoint health checks** (health check source in the VPC; names resolved only through the VPC's Route 53 Resolver, not DHCP-option DNS servers; can't be referenced by calculated health checks).
- EventBridge: read-only management events need `ENABLED_WITH_ALL_CLOUDTRAIL_MANAGEMENT_EVENTS`, on both the forwarding rule and the destination-bus rule.
- CloudWatch agent troubleshooting (validation log, hop-limit error, state file, `/etc/hosts` override for i/o timeouts).
- API Gateway REST execution logging: **CloudWatch Logs delivery replaces the auto-managed log group** (both paths can't run together; update alarms/filters first); several destinations at once.
- CloudFront legacy logging SSE-KMS: customer managed key, principal `delivery.logs.amazonaws.com`, `kms:GenerateDataKey*` (+ `kms:Decrypt` with Bucket Key).
- ALB health check reason codes; CloudTrail global service events in us-east-1.

## Doubts / not verified
- Q10: cross-Region target from a us-east-1 default bus to an eu-west-1 central bus is assumed supported (not re-fetched).
- Q6 (CloudFront standard logging v2 for opt-in Region buckets) relies on the legacy page's statement that opt-in Regions need v2.

## Chapter issues (not edited)
- Table "Agent in a container gets 401 from instance metadata": the AWS page describes the symptom as a slow start and the error `Please increase hop limit to 2`, not a 401.
- "Log group in the Essentials class (no metric filters)": CloudWatch Logs classes are Standard, Infrequent Access and Delivery; "Essentials" could not be confirmed — check.
- The chapter says private endpoint health checks need "same account and Region as the source"; the page says same account, runs only from the source's Region, and adds the DNS-resolution limit (Resolver only) worth a line.
- Execution logs: chapter lists custom destinations but not that delivery **replaces** the managed log group (alarm/filter breakage) — worth an exam trap.

## Mock-exam issues
- `scsc03-1b-cwagent-private-subnet` (multi) contains "Each correct answer presents part of the solution.", which the AWS rules of the writing guide exclude.
