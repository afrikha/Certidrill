# C-gcp-paa-3 — course chapter 52-secure-behavior (gcp-paa)

File (English only): `content/gcp-paa/course/chapters/52-secure-behavior.en.md` — sections safety-layers, model-armor-gateway, human-in-the-loop (5.2.1); identity-propagation, auth-manager-registry (5.2.2); key-points. About 2,100 prose words (2,381 by `wc -w` including tables and code).
Checks: `npx tsx factory/check-cert.ts gcp-paa 52-secure-behavior` → 0 problems for this chapter (20 remaining = other chapters not yet written); `npm run content:validate -- --cert gcp-paa --course --chapters 52-secure-behavior` → 0 problem(s).

## Sources fetched (2026-12-01)
docs.cloud.google.com: Agent Gateway overview; Govern your agents; Agent Registry overview; Agent Platform safety page; Identity delegation architecture; Delegate authorization (Agent Gateway); IAM 3-legged OAuth with Agent Identity auth manager (auth-with-3lo-v2); Semantic governance overview; Model Armor overview; Agent Identity overview. adk.dev: Tool confirmation.

## Doubts and choices
- **Semantic governance policies are Preview** (page banner): presented as Preview, never as a decisive answer. Question writers must not make them a correct answer.
- **ADK tool confirmation** does not support `DatabaseSessionService` or `VertexAiSessionService` (adk.dev limitation). This conflicts with deploying on Agent Runtime with Agent Platform Sessions; stated as documented. Experimental in TypeScript/Go/Kotlin, not labelled in Python/Java.
- **gcloud `--location` flag** on `gcloud agent-identity auth-providers create` is inferred from the regional resource name (the page lists the `--three-legged-oauth-*` flags but the summary did not show `--location`). Verify before using in a question.
- **`LoopAgent` `max_iterations`** stated from ADK knowledge, not re-fetched. A per-run model-call cap (`RunConfig.max_llm_calls`) was left out (not verified).
- **Agent Identity launch stage**: no stage shown on the overview page; IAM Connectors API is Preview and "will not be generally available" (3LO page).
- **Ingress mode name** `CLIENT_TO_AGENT` is from the identity delegation page; egress name used as "Agent-to-Anywhere" (gateway overview), enum not verified.
- **`get_mcp_toolset` resolving the auth provider from the MCP server's "outbound binding"** is from the 3LO page; the binding resource itself was not documented further.
- Scope split with chapter 51 (not yet written by its task): this chapter stays on combining guardrails and identity flow; deployment details of Agent Gateway, PAB and Model Armor templates belong to 51. Minor overlap on Model Armor filters and gateway policy profiles is possible.
- Model Armor: "single turn, no history" and "Base64/hex not decoded" are documented limitations, used as a teaching point for layered defense.
