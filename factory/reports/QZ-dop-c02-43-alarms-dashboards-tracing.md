# QZ-dop-c02-43-alarms-dashboards-tracing — report

File: `content/dop-c02/quizzes/43-alarms-dashboards-tracing.yaml` (10 questions; objectives 4.2.1, 4.2.2 ×2, 4.2.6 ×2, 4.2.7 ×2, 4.2.8 ×3; multi (choose two) at positions 7 and 10). Check: `npx tsx factory/check-quiz.ts dop-c02 43-alarms-dashboards-tracing` → 0 problem(s), 0 warning(s).

The 17 mock-exam questions of these objectives were read; the quiz tests other decisions (recover action metric, annotations vs metadata, band width, notBreaching for sparse metrics, dashboard as CloudFormation resource, ALB 502 keep-alive mismatch, HTTP API without X-Ray, tag-based Metrics Insights alarm, Athena + Quick Sight on CloudTrail history, sampling rule priorities).

## Pages fetched (2026-12-05)

Create alarms that stop, terminate, reboot, or recover an instance; AWS X-Ray concepts; Configuring sampling rules; Using CloudWatch anomaly detection; Configuring how CloudWatch alarms treat missing data; Using Amazon CloudWatch alarms; AWS::CloudWatch::Dashboard; Troubleshoot your Application Load Balancers; Trace user requests to REST APIs using X-Ray in API Gateway; Choose between REST APIs and HTTP APIs; Alarms on CloudWatch Metrics Insights queries; Query AWS CloudTrail logs (Athena); Creating a dataset using Amazon Athena data (AWS Quick).

## Doubts and unverified facts

- Q1: StatusCheckFailed_AttachedEBS is used as a distractor; its meaning is from the chapter, the EC2 page only confirms that recover works only with StatusCheckFailed_System.
- Q8: the Metrics Insights alarm page confirms that new instances are evaluated automatically and that tag-based queries need "Enable resource tags on telemetry"; it does not explain how MAX is aggregated in the alarm (the stem relies on the page's own example query).
- Q9: Quick Sight SPICE refresh is not claimed (the fetched page does not cover it). CloudTrail Lake was deliberately not used as a distractor: the Athena page still recommends it, while the profile lists it as closed to new customers since May 31, 2026.
- Q10: the "1% with reservoir 0" sampling is approximate; the page says X-Ray applies rules on a best-effort basis (the stem says "about 1%").

## Chapter remarks (not edited)

- Section "Common CloudWatch metrics": the ALB troubleshooting page lists more 502 causes than "bad target response", notably the keep-alive shorter than the idle timeout, deregistration delay elapsed, Lambda target errors or timeouts and TLS handshake errors; the exam trap could name the keep-alive case.
- Section "Associating CloudWatch alarms": "Alarm on a Metrics Insights query" should mention that tag filters (`tag.Application = '...'`) require "Enable resource tags on telemetry" in CloudWatch settings.
- Section "Configuring AWS X-Ray": consistent with the pages (REST only, `AWS::APIGateway::Stage`, `api-name/stage`, parent-based sampling). Sampling rule rate is 0–100 in the console but 0–1 in JSON documents; worth a note.
- The Athena CloudTrail page still suggests CloudTrail Lake for SQL queries; the profile says it closed to new customers on May 31, 2026. The chapter does not use it — fine.
- Mock-exam questions read: none found wrong or out of date.
