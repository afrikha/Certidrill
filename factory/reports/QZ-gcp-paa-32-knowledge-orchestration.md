# QZ-gcp-paa-32-knowledge-orchestration — report

Quiz: `content/gcp-paa/quizzes/32-knowledge-orchestration.yaml` (10 questions, English only). Check: `npx tsx factory/check-quiz.ts gcp-paa 32-knowledge-orchestration` → 0 problem(s), 0 warning(s).

Objectives: 3.2.1 (Q2, Q6), 3.2.2 (Q3, Q7), 3.2.3 (Q4, Q8), 3.3.1 (Q1, Q9), 3.3.2 (Q5, Q10). Multi: Q7, Q10.

## Chapter issues (against the docs fetched on 2026-11-30/12-01)

- **Workflow agents deprecated (main issue).** adk.dev "Workflow agents" marks the template workflow agents (`SequentialAgent`, `ParallelAgent`, `LoopAgent`) as deprecated: in ADK Python, TypeScript, Go and Kotlin they are superseded by graph-based and dynamic workflows. The chapter's multiagent section, its code sample and its key points present them as the main patterns with no deprecation note. The quiz uses graph workflows only (Q5, Q10). The chapter should be rewritten around graph workflows (`Workflow`, routes, `JoinNode`, `RequestInput`, `RetryConfig`), keeping the old agents as legacy.
- **Human input vs approvals.** adk.dev "Human input" says graph HITL nodes (`RequestInput`) collect input and are not tool-call confirmations; approvals inside LLM agents use tool confirmation (`require_confirmation=True`, `tool_context.request_confirmation`). The chapter's graph row ("human-in-the-loop checkpoints… with approvals") blurs the two. Q5 tests the distinction; the chapter doesn't describe `RequestInput`.
- **Graph retries and timeouts** (`@node(retry_config=RetryConfig(...), timeout=...)`, `max_attempts` default 5 counting the first attempt, per-attempt timeout, timeout retried only if the policy covers `NodeTimeoutError`, workflow fails after the last attempt) are not in the chapter; Q10 tests them. Worth adding.
- **Normalized embeddings.** "Get text embeddings" says the vectors are normalized so cosine, dot product and Euclidean distance rank the same, but doesn't say whether vectors shortened with `output_dimensionality` are re-normalized. The chapter states the equivalence without this caveat. The quiz avoids it.
- **Embedding request limits** not in the chapter: 250 input texts and 20,000 tokens per request; `gemini-embedding-001` over REST accepts a single input text per request.
- **A2A between agents on Agent Runtime.** The Agent Identity page's A2A section grants `roles/aiplatform.user` on the specific sub-agent's reasoning engine resource; the chapter recommends a custom role with `aiplatform.reasoningEngines.query` and `.get`. Both are resource-scoped; the chapter could mention Google's example.
- **Model Armor for Google MCP servers.** Verified: project floor setting, `--add-integrated-services=GOOGLE_MCP_SERVER`, `INSPECT_AND_BLOCK`; `tools/list`, `resources/*` and notifications are not sanitized. Could be added to the chapter.

## Unverified or partly verified

- Reference titles not read on the page: `adk.dev/graphs/human-input/`, `adk.dev/graphs/retry/` (titles written from the page subject). Contents were fetched.
- Launch stages of Agent Identity, Google Cloud MCP servers and the Model Armor MCP integration: not stated on the fetched pages.
- Q1 cites the MCP specification 2025-06-18 server overview; Google Cloud remote MCP servers support MCP version 2026-07-28 (the three primitives are unchanged there, not re-verified on the newer spec).
