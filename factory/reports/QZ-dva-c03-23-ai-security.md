# QZ-dva-c03-23-ai-security — report

File: `content/dva-c03/quizzes/23-ai-security.yaml` (10 questions, 8 single + 2 multi at positions 8 and 9). `npx tsx factory/check-quiz.ts dva-c03 23-ai-security`: 0 problem(s), 0 warning(s).

Objectives: 2.3.1 (Q2, Q6, Q10), 2.3.2 (Q4, Q8), 2.3.3 (Q1, Q7), 2.3.4 (Q5), 2.3.5 (Q3, Q9).

## Verified (pages fetched 2026-12-05)
- Guardrails components (word filters for exact terms such as competitor names; denied topics for subjects).
- Converse with guardrails: toolResult, tool definitions and toolUse input are not evaluated; ApplyGuardrail page (any text, source INPUT/OUTPUT, GUARDRAIL_INTERVENED).
- Model invocation logging: off by default; binary and bodies over 100 KB go to S3 only; same account and Region; SSE-KMS key policy for bedrock.amazonaws.com kms:GenerateDataKey.
- Cross-Region inference: CloudTrail in the source Region with additionalEventData.inferenceRegion; SCPs must allow all destination Regions of a geographic profile; global profile = any commercial Region.
- Bedrock API keys permissions: bedrock:CallWithBearerToken, bedrock:bearerTokenType SHORT_TERM/LONG_TERM; generation of short-term keys can't be prevented.
- AgentCore Gateway inbound auth: CUSTOM_JWT, IAM (SigV4 + bedrock-agentcore:InvokeGateway), AUTHENTICATE_ONLY (no authorization), NONE. AgentCore Runtime: InvokeAgentRuntime needs bedrock-agentcore:InvokeAgentRuntime.
- Bedrock VPC endpoint services (bedrock = control plane, bedrock-runtime = runtime, bedrock-mantle, bedrock-agent, bedrock-agent-runtime); general reference: control plane for managing models, runtime for inference.
- CloudWatch Logs masking and default retention (never expire).

## Doubts / not verified
- Q8: that ListFoundationModels uses the `bedrock` control-plane endpoint is inferred from the general reference (control plane = managing models) and the chapter; no page maps that operation explicitly.
- Q5: the enum value of the IAM inbound authorizer type is not shown on the page, so the option says "IAM authorization" without an enum.
- Q2: the IAM resource format for bedrock-agentcore:InvokeAgentRuntime is not shown on the fetched page.

## Chapter / mock-exam issues
- Chapter `23-ai-security.en.md`: "use a unique runtimeSessionId of at least 33 characters" — the fetched runtime page only recommends a UUID or other unique ID; the 33-character minimum was not confirmed.
- Chapter states Bedrock Agents is now "Bedrock Agents Classic, closed to new customers since July 30, 2026" (not verified here). If true, these mock questions make a Bedrock Agents (classic) feature the correct answer and should be reviewed: `dvac03-2d-require-confirmation`, `dvac03-2d-return-control`, `dvac03-2d-session-attributes`, `dvac03-2d-lambda-sourcearn`, `dvac03-2d-agent-private-endpoints` (InvokeAgent).
