# Q-gcp-paa-3a — questions, gcp-paa, domain custom-agents (3.1.1–3.1.3)

Result: 70 questions in `content/gcp-paa/questions/custom-agents/gcppaa-3a-*.yaml` (3.1.1: 24, 3.1.2: 23, 3.1.3: 23). Types single 63 / multi 7 (5 options, "Choose two.", no scoring NOTE because `blueprint.scoring.multi` is all_or_nothing). Difficulty 14 / 35 / 21. English only.
Checks: `CERT=gcp-paa npx tsx factory/validate.ts --prefix gcppaa-3a-` → `70 files, 0 problem(s)`; `npm run content:validate -- --cert gcp-paa --prefix gcppaa-3a-` → 0 problem(s), 0 warning(s).
No existing gcp-paa questions were present when the batch was written (no stem overlap to check).

## Sources fetched (2026-12-01) and used as references
- adk.dev: agents/llm-agents ("Simple agents with LlmAgent"), sessions/state, sessions/session, sessions/memory, callbacks, agents/models, tools-custom/function-tools (also read: workflows).
- docs.cloud.google.com: gemini-enterprise-agent-platform/scale/memory-bank; gemini-enterprise-agent-platform/models/model-garden/self-deployed-models.
- Not fetchable (client_error): the Model Garden overview and the Agent Platform data-governance page; nothing from them is used.
- Reference titles for adk.dev pages are the page headings (the HTML title is the generic "Agent Development Kit (ADK)").

## Doubts
- **3.1.1 has few fetched sources.** Several model-selection answers rest on general, widely documented principles not re-verified on a fetched page: Gemini weights can't be self-deployed (used in `eu-regional-endpoint`, `managed-model-boundary`, `strong-open-model-gke` distractors); Claude weights not released / Claude available as an Agent Platform partner model (`claude-on-agent-platform`); the global endpoint doesn't pin the processing location (`eu-regional-endpoint`, referenced to the Memory Bank page, which only says global Gemini endpoints are used when no regional endpoint exists); Gemini Pro long context (`long-contract-context`); steady high volume cheaper on self-run GKE + vLLM than per-token (`steady-volume-gke`, a judgement call stated as "most cost-effective" with existing GKE expertise). Reviewer should confirm.
- `apigee-llm-governance` and `ollama-local-dev`: ApigeeLlm and Ollama are listed as ADK model connectors on adk.dev/agents/models; launch stage of the Apigee connector not shown there.
- `eval-smallest-model`: names "Agent Platform Evals (formerly the Gen AI evaluation service)" per the profile; its reference is the ADK models page (no evaluation page fetched in this task).
- `partner-reservations`: page says self-deployed partner models are billed for model usage and infrastructure and can use existing Compute Engine reservations and committed use discounts; the managed-API distractor is argued on cost, not on availability.
- `managed-model-boundary`: VPC Service Controls with `aiplatform.googleapis.com` taken from the Memory Bank page (stated there for Memory Bank); generalized to model calls.
- ADK model-routing (router + failover) and agent routing were not used: agent routing is marked experimental and the stage of model routing wasn't shown.
- AgentTool vs `sub_agents` was not tested as a deciding point: the LlmAgent page now recommends `mode='single_turn'` with `sub_agents` over direct `AgentTool` in Python (ADK 2.x change); `input-schema-agenttool` relies only on the documented `input_schema` validation by AgentTool. The course chapter 31 still presents AgentTool as the "call and get result back" construct — worth aligning.
- Memory Bank: the page describes continuous event ingestion but doesn't name `IngestEvents` (chapter 31 does); no question uses that name. `CreateMemory` direct writes not tested.
- `vertex-session-app-name`: per adk.dev, in Python `app_name` should be the Reasoning Engine (Agent Runtime) ID or full resource name.
