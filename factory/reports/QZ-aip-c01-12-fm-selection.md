# QZ-aip-c01-12-fm-selection — report

File: `content/aip-c01/quizzes/12-fm-selection.yaml` (10 questions, 1.2.1 ×1, 1.2.2 ×2, 1.2.3 ×3, 1.2.4 ×4; multi at 8 and 10). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
- Cross-Region inference (pricing, Provisioned Throughput not supported by profiles, SCPs)
- Model lifecycle (Legacy/EOL rules for models launched on or after Sept 7, 2026)
- Understanding validators - AWS AppConfig (JSON Schema for free form, Lambda 15 s limit, up to two validators)
- Circuit breaker pattern - AWS Prescriptive Guidance
- Update the Approval Status of a Model - SageMaker AI (Approved → Rejected redeploys latest Approved)
- Use rolling deployments - SageMaker AI (batch 5–50 %, rollback batch size, baking period)

## Doubts / unverified
- Q2/Q10 follow the lifecycle policy for models launched on or after September 7, 2026; models launched before follow the "Model lifecycle (Legacy)" page, not fetched. Q10 option d (new on-demand custom model deployment allowed in Legacy) is quoted from the new page.
- Q3: the validators page doesn't say explicitly when a JSON Schema validator runs (only that AppConfig returns a validation error); the stem says "before they are deployed".
- Q9: that blue/green provisions a full new fleet is inferred from the rolling page ("reduced capacity requirements when compared to blue/green"), not quoted.
- Q8 option b: TTL deletion timing — the guidance page says TTL only cleans up and expiry is enforced by the timestamp comparison; the exact TTL delay wasn't fetched.

## Chapter issues (12-fm-selection.en.md)
- Circuit breaker paragraph: "DynamoDB TTL removes it so that calls resume (the half-open trial)" is misleading. In the AWS pattern, the query compares the ExpiryTimeStamp with the current time (an expired item = closed circuit); TTL only deletes expired items in the background. Suggest: "after the expiry timestamp passes, calls resume; DynamoDB TTL cleans up expired items."
- Missing facts the quiz uses: AppConfig Lambda validators are limited to 15 seconds (Q7); JSON Schema validators apply to free form configurations (Q3); rolling batch size 5–50 % and rollback batch size (Q9); in Legacy a new on-demand custom model deployment can still be created and existing PT/deployments keep working (Q10).
- Custom Model Import: add its Region list (eu-central-1, us-east-1, us-east-2, us-west-2) and the < 128K context limit.
- AppConfig "AI model invocation / AI prompt configurations since November 19, 2026": not verified in this task (no fetch); not used in the quiz.
- Mock questions: none found wrong.
