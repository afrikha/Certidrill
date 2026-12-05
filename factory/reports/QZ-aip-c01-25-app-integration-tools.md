# QZ-aip-c01-25-app-integration-tools — report

File: `content/aip-c01/quizzes/25-app-integration-tools.yaml` (10 questions, 7 single / 3 multi; objectives 2.5.1–2.5.6 covered). `npx tsx factory/check-quiz.ts aip-c01 25-app-integration-tools`: 0 problem(s), 0 warning(s).

## Facts verified (pages fetched 2026-12-05)
- Converse `stopReason` values include `model_context_window_exceeded`; `requestMetadata` max 16 entries; prompt version ARN excludes `inferenceConfig`, `system`, `toolConfig`, `additionalModelRequestFields`; `bedrock:RenderPrompt` required.
- Model invocation logging: disabled by default, per account and Region, destinations in the same account and Region, bodies over 100 KB to S3, only `bedrock-runtime` calls (including the OpenAI-compatible APIs on it), not `bedrock-mantle`.
- Step Functions: Standard up to one year, Express five minutes; Express doesn't support `.sync` or `.waitForTaskToken`; Map state runs steps per item in parallel (Inline up to 40 concurrent, Distributed up to 10,000).
- OpenAPI import update: merge (default) keeps items absent from the file; overwrite deletes them and resets configurations not in the body.
- CountTokens: no charge; supports InvokeModel and Converse inputs.
- Amazon Q Developer: new subscriptions blocked May 15, 2026, end of support April 30, 2027; successor Kiro with specs, hooks (file save, commit, other events), steering, custom subagents, Powers, MCP, IDE and CLI.
- Lambda with SQS: batches, deletion on success, retry after visibility timeout, idempotency, partial batch response.
- Evaluator / reflect-refine loop pattern (prescriptive guidance).

## Doubts / not verified in this session
- Q2 option d: that CloudTrail does not record prompt and response bodies is from general knowledge.
- Q4: that changes reach users only after a new deployment is general API Gateway knowledge (the import page doesn't mention deployments); the stem states the stage was deployed.
- Q8 option a: that a Step Functions Retrier reacts only to errors (not to a normal low-score result) was not checked on a fetched page.
- Q9 option c: Lambda Insights contents from general knowledge.
- Kiro capabilities are referenced through the AWS blog (kiro.dev pages would raise a reference-host warning).

## Chapter / mock-exam remarks
- **CountTokens caveats missing in the chapter**: some Anthropic Claude models (those launched with cross-Region inference only) are not supported by CountTokens on `bedrock-runtime`; for them Anthropic's `count_tokens` on the `bedrock-mantle` endpoint must be used (IAM `bedrock-mantle:CountTokens`, no SDK method). The page also lists IAM `bedrock:CountTokens` plus `bedrock:InvokeModel`. The chapter (and chapter 24) say only "free".
- The chapter says `a.generation` supports guests, groups and a public API key: not verified (the AWS blog shows only `allow.authenticated()`; docs.amplify.aws not fetched).
- The chapter's "botocore default read timeout is 60 seconds" could not be confirmed on an AWS documentation page. The structured-output page recommends a client read timeout of at least 120 seconds because the first request with a new schema can take up to about 90 seconds to compile — worth adding to the timeout row.
- The Q Developer blog lists Kiro custom subagents and Powers, which the chapter's Kiro table doesn't mention.
