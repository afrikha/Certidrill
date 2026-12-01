# QZ-gcp-paa-42-deploy-operate — report

File: `content/gcp-paa/quizzes/42-deploy-operate.yaml` (10 questions, English only, 8 single + 2 multi). Check: `npx tsx factory/check-quiz.ts gcp-paa 42-deploy-operate` → 0 problem(s), 0 warning(s).

Coverage: 4.2.1 (q5, q7), 4.2.2 (q2, q3, q6, q10), 4.2.3 (q1, q4, q8, q9). Multi at q7, q9.

## Sources fetched (2026-12-01)
- docs.cloud.google.com/.../build/runtime (Agent Runtime): frameworks, managed services (Sessions, Memory Bank, Sandbox, Agent Identity, Agent Gateway…), container image or Dockerfile, VPC-SC, CMEK, PSC interfaces; A2A labelled preview; `ReasoningEngine` API name; SDK 2.0.1 client-based design.
- docs.cloud.google.com/.../scale/runtime/agent-identity: new principal on each redeployment, grants not inherited, principalSet survives re-creation, individual bindings for sensitive data, post-deployment re-grant step, `spec.effectiveIdentity`.
- docs.cloud.google.com/.../models/deploy/error-code-429: PayGo remedies (global endpoint, truncated exponential backoff, smoothing) vs Provisioned Throughput overage (default no header → spillover to on-demand; more GSUs).
- docs.cloud.google.com/.../scale/runtime/optimize-and-scale; adk.dev/deploy/; adk.dev/sessions/session/; adk.dev/agents/llm-agents/ (`include_contents`, per-agent `model`); adk.dev/agents/workflow-agents/; google.github.io/agents-cli/guide/observability/ and /deployment/.

## Chapter issues (42-deploy-operate.en.md)
- **Template workflow agents are deprecated.** adk.dev/agents/workflow-agents/ marks sequential/parallel/loop template workflows "Deprecated: Use graph-based workflows" (ADK Python, TypeScript, Go, Kotlin). The chapter still recommends `ParallelAgent`, `max_iterations` on `LoopAgent` and "deterministic workflow agents" (troubleshooting table, loop-control trap, optimization table). Not used as answers in the quiz. Should be updated (same finding as Q-gcp-paa-3c / 4c reports).
- **Agent Identity on Cloud Run.** The Agents CLI deployment guide now says new Cloud Run projects run the service as its own Agent Identity principal (`--service-account` ignored; opt out with `--cloud-run-identity-default service_account`; can't be turned off without deleting the service). The chapter's runtime table implies Agent Identity is an Agent Runtime built-in only, and its decision row "Agent Identity with the least setup → Agent Runtime" is now weaker.
- **ADK deploy commands.** The chapter lists `adk deploy agent_engine|cloud_run|gke`; the adk.dev deploy overview page no longer shows these commands (only targets). Not verified; not used.
- **Least-privilege note.** The Agent Identity page says not to grant project-level `roles/aiplatform.user` / `aiplatform.expressUser` to agent identities (default roles `roles/aiplatform.agentDefaultAccess`, `roles/aiplatform.agentContextEditor`). Mock-exam question `gcppaa-4b-permission-predict` (4.2.2) answers "grant Agent Platform User (`roles/aiplatform.user`) to the agent's identity": worth reviewing against this guidance (not edited).

## Doubts
- q10: the PT-only header is described generically ("a header that restricts them to Provisioned Throughput"); its name (`X-Vertex-AI-LLM-Request-Type: dedicated`) is from knowledge, not from the fetched page, so it's not named.
- q8: the global endpoint is stated as the next step because backoff is already in place and commitments are refused; "smoothing traffic" is an equally documented PayGo remedy but is not among the options.
- q9: Flash-Lite routing for a five-label choice assumes quality is preserved (stated as a constraint the chosen option meets); no Gemini model page fetched.
- q2: overlaps the topic of bank question `gcppaa-3a-persistent-session-restart` (3.1.3, Cloud Run); different runtime, distractors and objective.
