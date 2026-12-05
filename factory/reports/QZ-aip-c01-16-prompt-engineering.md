# QZ-aip-c01-16-prompt-engineering — notes

`content/aip-c01/quizzes/16-prompt-engineering.yaml`: 10 questions, `draft`, English only. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 1.6.1 (q1, q6), 1.6.2 (q4, q9), 1.6.3 (q2, q7), 1.6.4 (q10), 1.6.5 (q5), 1.6.6 (q3, q8). Positions 6–10: single ×3, multi ×2 (q7, q9).

Pages fetched (2026-12-05): `prompt-management.html`, `prompt-management-deploy.html`, `API_runtime_Converse.html`, `flows-nodes.html`, `model-invocation-logging.html`, Step Functions `state-map-inline.html`, Comprehend `how-languages.html`.

## Chapter vs current AWS documentation (fix in the chapter, not done here)

- **Prompt versions "immutable"**: `prompt-management-deploy.html` says a version is "a snapshot of your prompt that you create at a point in time" but does not use the word immutable. The chapter (and q2, q6 here) rely on the snapshot behavior only.
- **"Up to 3 variants"** and the `TEXT`/`CHAT` template types: not on `prompt-management.html` (no maximum is given there). Not re-verified.
- **Iterator node**: confirmed that items are processed "one by one and not in parallel". **Inline code node**: confirmed preview, Python only, no internet access, limits (5 inputs per node, 5 nodes per flow, 25 running per account, 5 MB). The chapter only says "(preview)".
- **Lex node**: the page adds "Currently, the Lex node doesn't support multi-turn conversations. One Lex node can only process one utterance." Worth adding to the chapter table.
- **Agent node**: the page still documents it without any mention of Agents Classic or AgentCore. The closure of Bedrock Agents (Classic) to new customers since July 30, 2026 comes from the exam profile, not from a page fetched in this task. The page also says an agent node can pause the flow to ask the user for more information (multi-turn), which the chapter does not mention.
- **Converse with a prompt ARN**: confirmed that `additionalModelRequestFields`, `inferenceConfig`, `system` and `toolConfig` cannot be included, `messages` can be appended, and `bedrock:RenderPrompt` is needed on the prompt. `requestMetadata`: up to 16 entries, confirmed.
- **Inline Map**: up to 40 concurrent iterations; `MaxConcurrency` 0 (default) means no limit; a retrier on the Inline Map state applies to all iterations, not only failed ones. The chapter's Map example sets `MaxConcurrency: 10` but does not mention the retrier trap or the 40 limit; both would be useful exam traps.
- Model invocation logging: disabled by default; Converse, ConverseStream, InvokeModel and InvokeModelWithResponseStream; destinations CloudWatch Logs and S3 in the same account and Region. Consistent with the chapter.

## Not verified on a fetched page

- q1: the `{{variable}}` syntax is taken from the `{{genre}}` example on the Converse API page; `prompt-management.html` does not show the syntax.
- q4, q9: that Converse keeps no conversation state is inferred from the request format (each call carries its `messages`); the Converse page does not state it explicitly.
- q7: CloudTrail recording Prompt Management API calls (such as CreatePromptVersion) as management events, and not recording prompt content, comes from the chapter; no CloudTrail page was fetched in this task.
- q8: that a Lambda node can invoke an agent on AgentCore Runtime is general (Lambda can call any AWS API); no AgentCore page was fetched.
- q10: the retry is placed on the task inside the item processor; the Inline Map page documents only the Map-level retrier behavior, not task-level Retry syntax.

## Design notes

Mock-exam decisions were avoided (structured outputs, additionalProperties, organization guardrail policy, denied topics, prompt ARN for locked settings, PII + prompt attack, prompt caching, ApplyGuardrail; TTL, item size, AgentCore Memory, Lex slots, sentiment, task tokens, summaries; requestMetadata cost attribution, pipeline-only versioning, S3 template repository, EventBridge alerts, invocation logs retention, log masking, rollback, AppConfig deployment; EMF anomaly alarms, Distributed Map harness, Lambda rules, max_tokens, judge-based gate, self-correction, Synthetics canary, run variance; long-context layout, CoT removal, prefill, few-shot, feedback loop, prompt optimization, thinking tags, delimiters; flows with condition, DoWhile, RenderPrompt permission, trace, Lambda pre/post, alias rollback, condition order, Distributed Map scale). New decisions: variable syntax, draft vs version, Lex node, stateless Converse history, variants comparison, prompt ARN forbidding inferenceConfig, CloudTrail + invocation logging combination, Agent node replaced by AgentCore through Lambda, DetectDominantLanguage + DynamoDB, Inline Map concurrency and task-level retry.
