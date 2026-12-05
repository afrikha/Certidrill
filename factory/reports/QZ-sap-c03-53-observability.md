# QZ-sap-c03-53-observability — report

File: `content/sap-c03/quizzes/53-observability.yaml` (10 questions; 5.3.1, 5.3.2, 5.3.5, 5.3.6 once; 5.3.3, 5.3.4, 5.3.7 twice; multi at positions 7, 9, 10). Check: 0 problem(s), 0 warning(s).

The 52 mock-exam questions of 5.3.x were read. 5.3.2 is almost exhausted by the bank (add-on, enhanced setting, FireLens, sidecar, control plane logs, performance events, stopped tasks, GPU); Q5 tests the `enabled` → `enhanced` upgrade as a diagnosis, close to `sapc03-5b-ecs-insights-all-clusters` in its answer but not in its decision.

## Chapter issues (against docs.aws.amazon.com, fetched 2026-12-05)

- **EstimatedTPMQuotaUsage.** The chapter lists it as usage "against the tokens-per-minute quota". The Bedrock runtime metrics page says it is an approximation that does **not** reflect the reservation-based consumption that drives throttling (input tokens plus `max_tokens` reserved up front) and must not be the sole indicator of quota use. The chapter's exam tip ("rising throttles = request a higher quota") should mention oversized `max_tokens` first. Q6 tests this point; strictly, it goes beyond what the chapter teaches.
- **Composite alarm actions.** The chapter's table is consistent with PutCompositeAlarm (SNS, Lambda, OpsItem, investigation; no Auto Scaling, no EC2). The API page still lists "create incidents in Incident Manager" for composite alarms; the chapter's note that Incident Manager is closed to new customers was not re-verified.
- **SLO burn-rate example.** The SLO page uses 5 % of a 30-day budget in 1 hour = 36 and 2 % of a 28-day budget = 13.44; the chapter's 14.4 (2 % of 30 days) is arithmetically consistent.
- **RUM.** The RUM overview page fetched mentions "client-side errors" and breakdowns by device, OS, geolocation and browser, but not Core Web Vitals or Cognito identity pools; the chapter's claims on these were not verified and the quiz avoids them.

## Doubts / not verified

- Q1: the CloudWatch agent page fetched doesn't name memory and disk metrics explicitly (well-known fact, used as the answer).
- Q10: the metric math expression with IF/AND is plausible metric math syntax but was not checked on a fetched page; the answer relies on the documented fact that metric-math alarms can perform Auto Scaling actions and composite alarms can't.
- Q9: CloudWatch Logs storage being far more expensive than S3 Glacier Deep Archive is general pricing knowledge (not fetched).
