# QZ-aip-c01-21-agentic-ai — report

File: `content/aip-c01/quizzes/21-agentic-ai.yaml` (10 questions, 7 single / 3 multi; objectives 2.1.1–2.1.7 all covered). `npx tsx factory/check-quiz.ts aip-c01 21-agentic-ai`: 0 problem(s), 0 warning(s).

## Facts verified (pages fetched 2026-12-05)
- Converse `ToolChoice` (`any` / `auto` / `tool`; `tool` only Anthropic Claude 3 and Amazon Nova) and `ToolResultBlock.status` (`success|error`, Nova and Claude 3/4 only): Bedrock API reference.
- Step Functions: Express = request-response only, max 5 minutes; Standard up to 1 year; `.waitForTaskToken` Standard only; `HeartbeatSeconds`; retrier fields incl. `JitterStrategy` FULL and `MaxDelaySeconds`; optimized `bedrock:invokeModel` (Body up to 256 KiB, `Input`/`Output` S3Uri).
- AgentCore Memory: short-term events (`CreateEvent`), long-term memory generated asynchronously in the background.
- AgentCore Gateway: OpenAPI, Smithy and Lambda as tool input types; inbound and outbound auth (OAuth).
- Lambda function timeout: default 3 s, maximum 1,800 s (90 min for Lambda Managed Instances async/ESM). The chapter's "maximum 1,800 seconds" is correct.

## Doubts / not verified on a fetched page
- Q7: the Gateway page confirms Lambda targets but I did not fetch the page stating that a Lambda target needs a tool schema (inline or S3); this is from the chapter and the AgentCore developer guide as I know it.
- Q6: majority vote over several samples of one model with a non-zero temperature is general reasoning built on the chapter's "several models (or several samples)"; no AWS page states it explicitly. Reference is the Step Functions Bedrock integration page.
- Q3 (human-edits-the-draft pattern): no AWS page names the four patterns; the reference covers the callback implementation only.
- Strands swarm / Agent Squad: no docs.aws.amazon.com page found (only AWS blogs), so not used in the quiz.

## Chapter / mock-exam remarks
- No error found in the chapter for the facts checked. The chapter does not mention `JitterStrategy` (used in Q5 as an application of the retry section); consider adding it to the Step Functions retry table.
- Mock bank for 2.1.x is dense (56 questions); the quiz avoids its decisions (no repeat of memory strategies, session IDs, graph, A2A, circuit breaker, task-token refund, strict schema, Lambda/ECS MCP hosting).
