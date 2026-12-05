# QZ-dva-c03-42-observability

Quiz: `content/dva-c03/quizzes/42-observability.yaml` (10 questions; 4.2.1 x2, 4.2.2 x2, 4.2.3 x2, 4.2.4 x2, 4.2.5 x2; multi at positions 8 and 10). Check: 0 problem(s), 0 warning(s).

## Facts verified (pages fetched 2026-12-05)
- Lambda JSON/plain text log formats (JSON without levels -> INFO for both; plain text Python default WARN); X-Ray default sampling (1/s reservoir + 5 %); alarms invoke actions only on state change (Auto Scaling exception); metrics concepts (each dimension combination is a separate metric, 30 dimensions); PutMetricData page (percentiles need raw data; statistic sets only if SampleCount = 1 or Min = Max; OpenTelemetry recommended for new implementations); ALB health check defaults (30 s / 5 s / 5 / 2, interval 5-300 s, fail open); CloudWatch Logs masking (only events ingested after the policy are masked; Standard and Essentials classes); EventBridge CloudTrail events (trail with logging required; ENABLED_WITH_ALL_CLOUDTRAIL_MANAGEMENT_EVENTS only for read-only events); X-Ray migration (stop the daemon before the CloudWatch agent/collector to avoid port conflicts; maintenance mode February 25, 2026); EKS best practices on probes.

## Doubts / not verified
- Q4: the cost of custom metrics per dimension combination is inferred (pricing page not fetched); the explanation only says each combination is a separate metric.
- Q9: the exact agent error text is generic on purpose; the page does not name UDP 2000 for the daemon.

## Chapter issues
- Health section says a readiness check "may test the dependencies the instance needs". The EKS best-practices guide says to avoid readiness probes that depend on resources external to the pod (such as a database), like liveness probes. Consider aligning.
- Log class name: AWS now writes "Essentials (formerly Infrequent Access)" for the log class; the chapter does not mention log classes, but mock questions mentioning "Standard log class" remain fine.
- The X-Ray migration page does not give the end-of-support date (February 25, 2027) itself; it links to a support timeline page (not fetched).
- No mock-exam question found wrong.
