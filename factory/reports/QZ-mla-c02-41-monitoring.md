# QZ-mla-c02-41-monitoring — report (2026-12-28)

`content/mla-c02/quizzes/41-monitoring.yaml`: 10 questions, `draft`. Eight `single`, two `multi` (questions 6 and 10). Difficulty 1, 1, 2, 2, 2, then 3. Check: 0 problem, 0 warning.

## Objective coverage

- 4.1.1 (questions 1, 7), 4.1.2 (5, 6), 4.1.3 (3, 8), 4.1.4 (9), 4.1.5 (2, 10), 4.1.6 (4).
- The task file contains no addendum.

## Doubts and deductions

- **Question 3**: the sampling percentage is documented. The effect of a sample of about 60 records on a drift score is general statistics, not an AWS statement.
- **Question 5**: AWS defines `Invocation4XXErrors` only as requests for which the model returned a 4xx code. The link with the request format is the usual meaning of 4xx. The stem asks what to examine *first*.
- **Question 8**: the reasoning (same inputs, different predictions, so check the serving path) and the replay of captured requests are general practice. The cited Well-Architected page only supports the monitoring of prediction patterns and the link between metrics and versions.
- **Question 9**: the unequal numbers of users as a sign of a biased test are general A/B testing knowledge. No AWS page read describes it. The behavior of `TargetVariant` is documented.
- **Question 10**: the metrics and the timeout practice are documented. No reference is given for the idempotency key: the reliability pillar page read (REL04-BP04) is marked as historical, and the address tried in the framework returned 404. AWS doesn't document a ready-made metric for repeated tool spans, so the option says "publish a metric".

## Chapter and mock exam to check

- `41-monitoring`, `EstimatedTPMQuotaUsage` presented as "how close you are to the TPM quota": to qualify. The AWS page says that it is an approximation, that it doesn't reflect the reservation (input + `max_tokens`) that causes throttling, and that it must not be the only indicator. Not tested. https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html
- No mock-exam question of 4.1 was found wrong.

## Access

- No site refused access. `step-functions/latest/dg/sfn-stuck-execution.html` returned another page, so it isn't cited.
