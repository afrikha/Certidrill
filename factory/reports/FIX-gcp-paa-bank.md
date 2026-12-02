# FIX-gcp-paa-bank — correction pass, gcp-paa question bank

Scope: `content/gcp-paa/questions/**` (no `content/gcp-paa/case-studies/` folder exists). Docs read on 2026-12-01 with WebFetch. Ids, objectives, types, difficulty and `status: draft` kept in every file.
Check: `npm run -s content:validate -- --cert gcp-paa` → 630 files, 0 problem(s), 0 warning(s) (3 warnings before). `CERT=gcp-paa npx tsx factory/validate.ts --prefix gcppaa-` → 630 files, 0 problem(s).

## Settled from the paa FIX notes and the batch reports

| Item | Docs | Bank result |
| --- | --- | --- |
| ADK `SequentialAgent`/`ParallelAgent`/`LoopAgent` deprecated | adk.dev/agents/workflow-agents/loop-agents/: H1 "Loop template workflow agent", "Deprecated: Use graph-based workflows" | The 2 questions that made them the answer (4b-loopagent-exit-multi, 4b-parallel-independent-tools) rewritten. They remain only as wrong options (3a-planreact-open-model, 3a-long-running-approval, 4b-tool-timeout-hang, 4b-cache-reference-data, 3c-template-deprecated) |
| Agent Gateway tracing Preview | (writer 5a, monitor page) | Already used only as a wrong option (5a-agw-dashboard-analytics, 5a-agw-locked-log-bucket). No change |
| Evals stage | evaluate-agents, evaluation-overview, manage-metrics, evaluate-offline, agent-evaluation pages: no launch-stage banner | GA answers stay; no Agent Platform Evals answer depends on the Preview GenAI-client SDK page |
| Semantic governance Preview | (C-gcp-paa-3 report, page banner) | Only wrong options (6 questions) and one sentence in an explanation of Google's setup order. No change |
| ADK tool confirmation vs `VertexAiSessionService` | adk.dev/tools-custom/confirmation/: known limitations, `DatabaseSessionService` and `VertexAiSessionService` not supported; experimental only in TypeScript, Go, Kotlin | 5b-hitl-session-limit already correct; no other question combines tool confirmation with Agent Runtime sessions. No change |
| 3 blog-only references (4a) | agent-evaluation page (environment simulation), evaluate-offline (Cloud Storage output path), manage-metrics | environment-simulator re-referenced; no-model-cost-multi and server-side-audit rewritten so nothing depends on blog-only facts |
| Gemini layout parsing (C-gcp-paa-1: Public Preview) | parse-chunk-documents: only Gemini layout parsing, bring-your-own parsed documents and bring-your-own chunks are Preview; layout parser, table/image annotation, OCR, chunking unlabeled | 1b layout/annotation answers (incl. "only GA features" in 1b-pdf-tables-charts-two-settings) stay |
| Preview/deprecated as correct answer (item 2) | grep of correct options + explanations | None left: Policy Controller only a wrong option; Agent Gateway Cloud Run / cross-cloud Limited Preview only wrong; Agents CLI extensions and `eval` experimental commands only wrong; A2A on Agent Runtime "(preview)" not an answer |
| Profile names (item 3) | profile last bullet | No old name outside "formerly"; "Gen AI evaluation service" kept where the objective and the docs page (title "Gen AI evaluation service overview") use it; Dialogflow CX kept as the flow source of CX Agent Studio flow-based agents (objective 1.1.1) |

## Changed files (one line each)

- `content/gcp-paa/questions/coding-agents/gcppaa-2a-binauthz-trusted-builds.yaml`: title "Implement shift-left security" → "Implement shift-left security | Cloud Architecture Center | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-find-xss-web-scanner.yaml`: title "Implement shift-left security" → "Implement shift-left security | Cloud Architecture Center | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-gke-agent-sandbox-untrusted.yaml`: title "About Agent Sandbox on GKE" → "About Agent Sandbox on GKE | GKE AI/ML | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-gke-controller-responsibility.yaml`: title "About Agent Sandbox on GKE" → "About Agent Sandbox on GKE | GKE AI/ML | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-gke-direct-sandbox-netpol.yaml`: title "About Agent Sandbox on GKE" → "About Agent Sandbox on GKE | GKE AI/ML | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-gke-kata-support.yaml`: title "About Agent Sandbox on GKE" → "About Agent Sandbox on GKE | GKE AI/ML | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-gke-python-sdk-claims.yaml`: title "About Agent Sandbox on GKE" → "About Agent Sandbox on GKE | GKE AI/ML | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-gke-runtime-without-gvisor.yaml`: title "About Agent Sandbox on GKE" → "About Agent Sandbox on GKE | GKE AI/ML | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-gke-sandbox-isolation-design.yaml`: title "About Agent Sandbox on GKE" → "About Agent Sandbox on GKE | GKE AI/ML | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-gke-sandbox-stateful.yaml`: title "About Agent Sandbox on GKE" → "About Agent Sandbox on GKE | GKE AI/ML | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-gke-suspend-state.yaml`: title "About Agent Sandbox on GKE" → "About Agent Sandbox on GKE | GKE AI/ML | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-gke-warm-pool-claim.yaml`: title "About Agent Sandbox on GKE" → "About Agent Sandbox on GKE | GKE AI/ML | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-mcp-eager-tools.yaml`: title "MCP" → "MCP | Google Antigravity Docs"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-mcp-enable-gcp-server.yaml`: title "Google Cloud MCP servers overview" → "Google Cloud MCP servers overview | Google Cloud MCP servers | Google Cloud Documentation"; title "Enable supported products" → "Enable supported products | Google Cloud MCP servers | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-mcp-enabled-tools.yaml`: title "MCP" → "MCP | Google Antigravity Docs"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-mcp-google-credentials.yaml`: title "MCP" → "MCP | Google Antigravity Docs"; title "Google Cloud MCP servers overview" → "Google Cloud MCP servers overview | Google Cloud MCP servers | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-mcp-iam-dataset-scope.yaml`: title "Google Cloud MCP servers overview" → "Google Cloud MCP servers overview | Google Cloud MCP servers | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-mcp-legacy-sse.yaml`: title "MCP" → "MCP | Google Antigravity Docs"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-mcp-model-armor.yaml`: title "Google Cloud MCP servers overview" → "Google Cloud MCP servers overview | Google Cloud MCP servers | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-mcp-oauth-dcr.yaml`: title "MCP" → "MCP | Google Antigravity Docs"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-mcp-permission-rule.yaml`: title "MCP" → "MCP | Google Antigravity Docs"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-mcp-tool-timeout.yaml`: title "MCP" → "MCP | Google Antigravity Docs"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-mcp-workspace-config.yaml`: title "MCP" → "MCP | Google Antigravity Docs"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-optimize-measure-baseline.yaml`: title "Artifacts" → "Artifacts | Google Antigravity Docs"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-optimize-trace-n-plus-one.yaml`: title "General development tips" → "General development tips | Cloud Run | Google Cloud Documentation"; title "Artifacts" → "Artifacts | Google Antigravity Docs"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-patch-evidence.yaml`: title "Implement shift-left security" → "Implement shift-left security | Cloud Architecture Center | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-patch-image-hygiene.yaml`: title "General development tips" → "General development tips | Cloud Run | Google Cloud Documentation"; title "Container scanning overview" → "Container scanning overview | Artifact Analysis | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-patch-no-direct-main.yaml`: title "Implement shift-left security" → "Implement shift-left security | Cloud Architecture Center | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-patch-rescan-new-digest.yaml`: title "Container scanning overview" → "Container scanning overview | Artifact Analysis | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-patch-sql-injection.yaml`: title "Implement shift-left security" → "Implement shift-left security | Cloud Architecture Center | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-patch-unsafe-deserialization.yaml`: title "Implement shift-left security" → "Implement shift-left security | Cloud Architecture Center | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-patch-xss-encoding.yaml`: title "Implement shift-left security" → "Implement shift-left security | Cloud Architecture Center | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-plan-review-before-edits.yaml`: title "Artifacts" → "Artifacts | Google Antigravity Docs"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-refactor-characterization-tests.yaml`: title "Artifacts" → "Artifacts | Google Antigravity Docs"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-refactor-small-steps.yaml`: title "Artifacts" → "Artifacts | Google Antigravity Docs"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-refactor-tests-modified.yaml`: title "Artifacts" → "Artifacts | Google Antigravity Docs"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-runtime-background-work.yaml`: title "General development tips" → "General development tips | Cloud Run | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-runtime-concurrency-load-test.yaml`: title "General development tips" → "General development tips | Cloud Run | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-runtime-global-client.yaml`: title "General development tips" → "General development tips | Cloud Run | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-runtime-image-size-trap.yaml`: title "General development tips" → "General development tips | Cloud Run | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-sandbox-cli-settings.yaml`: title "Terminal sandbox" → "Terminal sandbox | Google Antigravity Docs"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-sandbox-command-allow.yaml`: title "Terminal sandbox" → "Terminal sandbox | Google Antigravity Docs"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-sandbox-default-preset.yaml`: title "Terminal sandbox" → "Terminal sandbox | Google Antigravity Docs"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-sandbox-network-allowlist.yaml`: title "Terminal sandbox" → "Terminal sandbox | Google Antigravity Docs"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-sandbox-userns-unavailable.yaml`: title "Terminal sandbox" → "Terminal sandbox | Google Antigravity Docs"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-sandbox-write-deny.yaml`: title "Terminal sandbox" → "Terminal sandbox | Google Antigravity Docs"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-scan-on-demand-ci.yaml`: title "Container scanning overview" → "Container scanning overview | Artifact Analysis | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-scan-stale-metadata.yaml`: title "Container scanning overview" → "Container scanning overview | Artifact Analysis | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-skill-description.yaml`: title "Agent skills" → "Agent Skills | Google Antigravity Docs" (URL now https://antigravity.google/docs/skills/)
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-skill-location.yaml`: title "Agent skills" → "Agent Skills | Google Antigravity Docs" (URL now https://antigravity.google/docs/skills/)
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-skill-scripts-help.yaml`: title "Agent skills" → "Agent Skills | Google Antigravity Docs" (URL now https://antigravity.google/docs/skills/)
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-skill-vs-mcp-live-data.yaml`: title "MCP" → "MCP | Google Antigravity Docs"; title "Agent skills" → "Agent Skills | Google Antigravity Docs" (URL now https://antigravity.google/docs/skills/)
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-workstations-code-off-laptops.yaml`: title "Cloud Workstations overview" → "Cloud Workstations overview | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-workstations-custom-image.yaml`: title "Cloud Workstations overview" → "Cloud Workstations overview | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-workstations-disk-retain.yaml`: title "Create a workstation configuration" → "Create a workstation configuration | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-workstations-idle-timeout.yaml`: title "Create a workstation configuration" → "Create a workstation configuration | Google Cloud Documentation"; title "Cloud Workstations overview" → "Cloud Workstations overview | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-workstations-no-public-ip.yaml`: title "Create a workstation configuration" → "Create a workstation configuration | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2a-workstations-service-account.yaml`: title "Create a workstation configuration" → "Create a workstation configuration | Google Cloud Documentation"
- `content/gcp-paa/questions/coding-agents/gcppaa-2b-acli-eval-fail-under.yaml`: title "Evaluation · agents-cli" → "Evaluation guide · agents-cli"
- `content/gcp-paa/questions/coding-agents/gcppaa-2b-acli-eval-grade-traces.yaml`: title "Evaluation · agents-cli" → "Evaluation guide · agents-cli"
- `content/gcp-paa/questions/coding-agents/gcppaa-2b-acli-eval-rag-metrics-multi.yaml`: title "Evaluation · agents-cli" → "Evaluation guide · agents-cli"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-adk-web-local-test.yaml`: title "Memory: Long-term knowledge with MemoryService" → "Memory: Long-term knowledge with MemoryService - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-after-model-disclaimer.yaml`: title "Callbacks: Observe, Customize, and Control Agent Behavior" → "Callbacks: Observe, Customize, and Control Agent Behavior - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-agent-name-identifier.yaml`: title "Simple agents with LlmAgent" → "Simple agents with LlmAgent - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-apigee-llm-governance.yaml`: title "AI Models for ADK agents" → "AI Models for ADK agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-app-state-currency.yaml`: title "State: The Session's Scratchpad" → "State: The Session's Scratchpad - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-before-model-guardrail.yaml`: title "Callbacks: Observe, Customize, and Control Agent Behavior" → "Callbacks: Observe, Customize, and Control Agent Behavior - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-before-tool-refund-limit.yaml`: title "Callbacks: Observe, Customize, and Control Agent Behavior" → "Callbacks: Observe, Customize, and Control Agent Behavior - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-change-model-parameter.yaml`: title "AI Models for ADK agents" → "AI Models for ADK agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-claude-on-agent-platform.yaml`: title "AI Models for ADK agents" → "AI Models for ADK agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-database-session-service.yaml`: title "Session: Tracking individual conversations" → "Session: Tracking individual conversations - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-description-routing.yaml`: title "Simple agents with LlmAgent" → "Simple agents with LlmAgent - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-direct-session-state-edit.yaml`: title "State: The Session's Scratchpad" → "State: The Session's Scratchpad - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-eval-smallest-model.yaml`: title "AI Models for ADK agents" → "AI Models for ADK agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-generate-config-valueerror.yaml`: title "Simple agents with LlmAgent" → "Simple agents with LlmAgent - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-global-instruction-plugin.yaml`: title "Simple agents with LlmAgent" → "Simple agents with LlmAgent - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-include-contents-none.yaml`: title "Simple agents with LlmAgent" → "Simple agents with LlmAgent - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-inmemory-memory-limits.yaml`: title "Memory: Long-term knowledge with MemoryService" → "Memory: Long-term knowledge with MemoryService - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-input-schema-agenttool.yaml`: title "Simple agents with LlmAgent" → "Simple agents with LlmAgent - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-instruction-provider-braces.yaml`: title "State: The Session's Scratchpad" → "State: The Session's Scratchpad - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-instruction-state-template.yaml`: title "State: The Session's Scratchpad" → "State: The Session's Scratchpad - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-litellm-connector.yaml`: title "AI Models for ADK agents" → "AI Models for ADK agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-llm-trip-planner.yaml`: title "AI Models for ADK agents" → "AI Models for ADK agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-load-memory-on-demand.yaml`: title "Memory: Long-term knowledge with MemoryService" → "Memory: Long-term knowledge with MemoryService - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-local-memory-bank.yaml`: title "Memory: Long-term knowledge with MemoryService" → "Memory: Long-term knowledge with MemoryService - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-long-contract-context.yaml`: title "AI Models for ADK agents" → "AI Models for ADK agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-long-running-approval.yaml`: title "Function tools" → "Function tools - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-model-inheritance.yaml`: title "Simple agents with LlmAgent" → "Simple agents with LlmAgent - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-multimodal-damage-photos.yaml`: title "AI Models for ADK agents" → "AI Models for ADK agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-ollama-local-dev.yaml`: title "AI Models for ADK agents" → "AI Models for ADK agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-optional-parameter-default.yaml`: title "Function tools" → "Function tools - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-optional-template-key.yaml`: title "State: The Session's Scratchpad" → "State: The Session's Scratchpad - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-output-key-pipeline.yaml`: title "State: The Session's Scratchpad" → "State: The Session's Scratchpad - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-output-schema-json.yaml`: title "Simple agents with LlmAgent" → "Simple agents with LlmAgent - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-per-agent-model-choice.yaml`: title "AI Models for ADK agents" → "AI Models for ADK agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-persistent-session-restart.yaml`: title "Session: Tracking individual conversations" → "Session: Tracking individual conversations - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-planreact-open-model.yaml`: title "Simple agents with LlmAgent" → "Simple agents with LlmAgent - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-plugin-global-policy.yaml`: title "Callbacks: Observe, Customize, and Control Agent Behavior" → "Callbacks: Observe, Customize, and Control Agent Behavior - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-preload-memory-every-turn.yaml`: title "Memory: Long-term knowledge with MemoryService" → "Memory: Long-term knowledge with MemoryService - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-save-session-callback.yaml`: title "Memory: Long-term knowledge with MemoryService" → "Memory: Long-term knowledge with MemoryService - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-slm-candidates.yaml`: title "AI Models for ADK agents" → "AI Models for ADK agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-slm-ticket-triage.yaml`: title "AI Models for ADK agents" → "AI Models for ADK agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-state-delta-external-event.yaml`: title "State: The Session's Scratchpad" → "State: The Session's Scratchpad - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-temp-state-between-tools.yaml`: title "State: The Session's Scratchpad" → "State: The Session's Scratchpad - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-tool-context-state.yaml`: title "Function tools" → "Function tools - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-tool-docstring.yaml`: title "Function tools" → "Function tools - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-tool-policy-and-logging.yaml`: title "Callbacks: Observe, Customize, and Control Agent Behavior" → "Callbacks: Observe, Customize, and Control Agent Behavior - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-tool-selection-fixes.yaml`: title "Function tools" → "Function tools - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-user-state-language.yaml`: title "State: The Session's Scratchpad" → "State: The Session's Scratchpad - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-vertex-session-app-name.yaml`: title "Session: Tracking individual conversations" → "Session: Tracking individual conversations - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/custom-agents/gcppaa-3a-voice-faq-latency.yaml`: title "Simple agents with LlmAgent" → "Simple agents with LlmAgent - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-adaptive-rubrics.yaml`: title "Gen AI evaluation service overview" → "Gen AI evaluation service overview | Gemini Enterprise Agent Platform | Google Cloud Documentation"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-adk-generate-eval-cases.yaml`: title "User simulation" → "User simulation - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-adk-web-save-session.yaml`: title "Why evaluate agents" → "Why evaluate agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-calibrate-autorater.yaml`: title "Evaluate a judge model" → "Evaluate a judge model | Gemini Enterprise Agent Platform | Google Cloud Documentation"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-compare-before-promote.yaml`: title "Evaluation · agents-cli" → "Evaluation guide · agents-cli"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-compare-prompts-simulated.yaml`: title "Evaluate your agents" → "Evaluate your agents | Gemini Enterprise Agent Platform | Google Cloud Documentation"; title "Simulate agent behavior" → "Simulate agent behavior | Gemini Enterprise Agent Platform | Google Cloud Documentation"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-config-file-path.yaml`: title "Why evaluate agents" → "Why evaluate agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-coverage-multi.yaml`: title "Why evaluate agents" → "Why evaluate agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-define-criteria-first.yaml`: title "Why evaluate agents" → "Why evaluate agents - Agent Development Kit (ADK)"; title "Evaluation Criteria" → "Evaluation Criteria - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-drift-alert.yaml`: title "Continuous evaluation with online monitors" → "Continuous evaluation with online monitors | Gemini Enterprise Agent Platform | Google Cloud Documentation"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-environment-simulator.yaml`: Blog-only reference replaced by the docs page that describes environment simulation (intercept tool calls, inject mocked data, errors such as HTTP 503, latency); option and explanation reworded. https://docs.cloud.google.com/gemini-enterprise-agent-platform/optimize/evaluation/agent-evaluation
- `content/gcp-paa/questions/evaluation/gcppaa-4a-eval-deployed-url.yaml`: title "Evaluation · agents-cli" → "Evaluation guide · agents-cli"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-evaltask-legacy.yaml`: title "Gen AI evaluation service overview" → "Gen AI evaluation service overview | Gemini Enterprise Agent Platform | Google Cloud Documentation"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-evaluate-past-sessions.yaml`: title "Run offline evaluations" → "Run offline evaluations | Gemini Enterprise Agent Platform | Google Cloud Documentation"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-exact-match-routing.yaml`: title "Gen AI evaluation service overview" → "Gen AI evaluation service overview | Gemini Enterprise Agent Platform | Google Cloud Documentation"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-exact-match-strict.yaml`: title "Evaluation Criteria" → "Evaluation Criteria - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-expected-tool-order.yaml`: title "Why evaluate agents" → "Why evaluate agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-failure-clusters.yaml`: title "Evaluate your agents" → "Evaluate your agents | Gemini Enterprise Agent Platform | Google Cloud Documentation"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-generate-scenarios.yaml`: title "Simulate agent behavior" → "Simulate agent behavior | Gemini Enterprise Agent Platform | Google Cloud Documentation"; title "Evaluate your agents" → "Evaluate your agents | Gemini Enterprise Agent Platform | Google Cloud Documentation"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-held-out-set.yaml`: title "Why evaluate agents" → "Why evaluate agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-in-order-match.yaml`: title "Evaluation Criteria" → "Evaluation Criteria - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-incident-regression-case.yaml`: title "Why evaluate agents" → "Why evaluate agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-injection-in-documents.yaml`: title "Why evaluate agents" → "Why evaluate agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-intent-variations.yaml`: title "Why evaluate agents" → "Why evaluate agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-intermediate-responses.yaml`: title "Evaluation Criteria" → "Evaluation Criteria - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-json-code-metric.yaml`: title "Manage evaluation metrics" → "Manage evaluation metrics | Gemini Enterprise Agent Platform | Google Cloud Documentation"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-judge-num-samples.yaml`: title "Evaluation Criteria" → "Evaluation Criteria - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-max-turn.yaml`: title "Simulate agent behavior" → "Simulate agent behavior | Gemini Enterprise Agent Platform | Google Cloud Documentation"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-metric-registry.yaml`: title "Manage evaluation metrics" → "Manage evaluation metrics | Gemini Enterprise Agent Platform | Google Cloud Documentation"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-monitor-cost-sampling.yaml`: title "Continuous evaluation with online monitors" → "Continuous evaluation with online monitors | Gemini Enterprise Agent Platform | Google Cloud Documentation"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-monitor-filter-slow.yaml`: title "Continuous evaluation with online monitors" → "Continuous evaluation with online monitors | Gemini Enterprise Agent Platform | Google Cloud Documentation"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-monitor-first-failed.yaml`: title "Continuous evaluation with online monitors" → "Continuous evaluation with online monitors | Gemini Enterprise Agent Platform | Google Cloud Documentation"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-monitor-missing-telemetry.yaml`: title "Continuous evaluation with online monitors" → "Continuous evaluation with online monitors | Gemini Enterprise Agent Platform | Google Cloud Documentation"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-monitor-prereq-multi.yaml`: title "Continuous evaluation with online monitors" → "Continuous evaluation with online monitors | Gemini Enterprise Agent Platform | Google Cloud Documentation"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-multi-turn-change.yaml`: title "Why evaluate agents" → "Why evaluate agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-no-model-cost-multi.yaml`: Rewritten: no docs page states "no cost" for code/computation metrics; question now asks which metrics are scored without a judge model; distractor e changed to multi-turn autoraters. https://docs.cloud.google.com/gemini-enterprise-agent-platform/optimize/evaluation/manage-metrics , https://docs.cloud.google.com/gemini-enterprise-agent-platform/optimize/evaluation/agent-evaluation
- `content/gcp-paa/questions/evaluation/gcppaa-4a-novice-persona.yaml`: title "User simulation" → "User simulation - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-offline-criteria.yaml`: title "Evaluation Criteria" → "Evaluation Criteria - Agent Development Kit (ADK)"; title "Why evaluate agents" → "Why evaluate agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-policy-autorater.yaml`: title "Manage evaluation metrics" → "Manage evaluation metrics | Gemini Enterprise Agent Platform | Google Cloud Documentation"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-production-no-reference.yaml`: title "Manage evaluation metrics" → "Manage evaluation metrics | Gemini Enterprise Agent Platform | Google Cloud Documentation"; title "Gen AI evaluation service overview" → "Gen AI evaluation service overview | Gemini Enterprise Agent Platform | Google Cloud Documentation"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-pytest-ci-gate.yaml`: title "Why evaluate agents" → "Why evaluate agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-reference-free-tool-multi.yaml`: title "Evaluation Criteria" → "Evaluation Criteria - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-restrict-monitor-creation.yaml`: title "Continuous evaluation with online monitors" → "Continuous evaluation with online monitors | Gemini Enterprise Agent Platform | Google Cloud Documentation"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-rouge-open-ended.yaml`: title "Evaluation Criteria" → "Evaluation Criteria - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-rubric-open-answers.yaml`: title "Evaluation Criteria" → "Evaluation Criteria - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-rubric-tool-policy.yaml`: title "Evaluation Criteria" → "Evaluation Criteria - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-rubric-valueerror.yaml`: title "Evaluation Criteria" → "Evaluation Criteria - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-safety-credentials.yaml`: Stem/option/explanation: "an API key alone is not enough" contradicted by adk.dev/evaluate ("GOOGLE_API_KEY or Google Cloud project credentials"); now ADC + empty .env, fix = GOOGLE_CLOUD_PROJECT/LOCATION in .env (criteria page). https://adk.dev/evaluate/criteria/ , https://adk.dev/evaluate/; title "Evaluation Criteria" → "Evaluation Criteria - Agent Development Kit (ADK)"; title "Why evaluate agents" → "Why evaluate agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-scrub-production-logs.yaml`: title "Why evaluate agents" → "Why evaluate agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-server-side-audit.yaml`: Rewritten: "server-side runs store artifacts in the customer project" is blog-only; now offline evaluations with a Cloud Storage output path for results. https://docs.cloud.google.com/gemini-enterprise-agent-platform/optimize/evaluation/evaluate-offline
- `content/gcp-paa/questions/evaluation/gcppaa-4a-session-state-tier.yaml`: title "Why evaluate agents" → "Why evaluate agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-sim-case-elements-multi.yaml`: title "Simulate agent behavior" → "Simulate agent behavior | Gemini Enterprise Agent Platform | Google Cloud Documentation"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-simulator-fidelity.yaml`: title "Evaluation Criteria" → "Evaluation Criteria - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-start-small.yaml`: title "Why evaluate agents" → "Why evaluate agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-task-success.yaml`: title "Evaluation Criteria" → "Evaluation Criteria - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-token-gate.yaml`: title "Evaluation Criteria" → "Evaluation Criteria - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-tool-outage-cases.yaml`: title "Why evaluate agents" → "Why evaluate agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-trajectory-quality.yaml`: title "Evaluation Criteria" → "Evaluation Criteria - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-user-sim-criteria-multi.yaml`: title "Evaluation Criteria" → "Evaluation Criteria - Agent Development Kit (ADK)"; title "User simulation" → "User simulation - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4a-version-with-code.yaml`: title "Why evaluate agents" → "Why evaluate agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4b-adk-web-save-case.yaml`: Rewritten (duplicate of 4a-adk-web-save-session): now multi-turn rubric criterion marks turns 1..N-1 `NOT_EVALUATED`. https://adk.dev/evaluate/criteria/
- `content/gcp-paa/questions/evaluation/gcppaa-4b-cache-reference-data.yaml`: title "Callbacks: Observe, Customize, and Control Agent Behavior" → "Callbacks: Observe, Customize, and Control Agent Behavior - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4b-ci-judge-credentials.yaml`: Rewritten (duplicate of 4a-safety-credentials): now efficiency criteria always reported as `INFORMATIONAL`, no configuration. https://adk.dev/evaluate/criteria/
- `content/gcp-paa/questions/evaluation/gcppaa-4b-drift-new-requests.yaml`: title "Why evaluate agents" → "Why evaluate agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4b-evalset-multi-session.yaml`: title "Why evaluate agents" → "Why evaluate agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4b-generation-ungrounded.yaml`: title "Evaluation Criteria" → "Evaluation Criteria - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4b-golden-paraphrase-fails.yaml`: title "Evaluation Criteria" → "Evaluation Criteria - Agent Development Kit (ADK)"; title "Why evaluate agents" → "Why evaluate agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4b-hallucination-intermediate.yaml`: Rewritten (duplicate of 4a-intermediate-responses): now `hallucinations_v1` sentence labels, `not_applicable` counts toward accuracy. https://adk.dev/evaluate/criteria/
- `content/gcp-paa/questions/evaluation/gcppaa-4b-hallucination-trace-first.yaml`: title "Why evaluate agents" → "Why evaluate agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4b-judge-num-samples.yaml`: Rewritten (duplicate of 4a-judge-num-samples): now rubric score averaging per invocation then per case (0.875 < 0.9). https://adk.dev/evaluate/criteria/
- `content/gcp-paa/questions/evaluation/gcppaa-4b-llm-loop-tool-budget.yaml`: title "Callbacks: Observe, Customize, and Control Agent Behavior" → "Callbacks: Observe, Customize, and Control Agent Behavior - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4b-loopagent-exit-multi.yaml`: Rewritten: deprecated `LoopAgent` (`max_iterations`, `exit_loop`) no longer the answer; now `RunConfig.max_llm_calls` (default 500, 0 or less = unlimited) + explicit acceptance criteria. https://adk.dev/agents/workflow-agents/loop-agents/ (deprecated: use graph-based workflows), https://adk.dev/runtime/runconfig/
- `content/gcp-paa/questions/evaluation/gcppaa-4b-model-alias-drift-multi.yaml`: title "Evaluation Criteria" → "Evaluation Criteria - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4b-parallel-independent-tools.yaml`: Rewritten: deprecated `ParallelAgent` no longer the answer; now async tools so ADK Python (v1.10.0+) runs requested function calls in parallel. https://adk.dev/tools-custom/performance/
- `content/gcp-paa/questions/evaluation/gcppaa-4b-per-case-rubric-type.yaml`: title "Evaluation Criteria" → "Evaluation Criteria - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4b-pytest-ci.yaml`: Rewritten (duplicate of 4a-pytest-ci-gate): now **Edit case** in the adk web Eval tab. https://adk.dev/evaluate/
- `content/gcp-paa/questions/evaluation/gcppaa-4b-rag-retrieval-eval-multi.yaml`: title "Why evaluate agents" → "Why evaluate agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4b-reference-free-multi.yaml`: title "Evaluation Criteria" → "Evaluation Criteria - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4b-regression-after-release.yaml`: title "Why evaluate agents" → "Why evaluate agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4b-retrieval-missed-source.yaml`: title "Why evaluate agents" → "Why evaluate agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4b-rubric-empty-valueerror.yaml`: Rewritten (duplicate of 4a-rubric-valueerror): now per-case rubrics are added to criterion-level rubrics (union). https://adk.dev/evaluate/criteria/
- `content/gcp-paa/questions/evaluation/gcppaa-4b-rubric-no-reference.yaml`: title "Evaluation Criteria" → "Evaluation Criteria - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4b-run-selected-cases.yaml`: title "Why evaluate agents" → "Why evaluate agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4b-runtime-gke-network-policy.yaml`: title "Deploying Your Agent" → "Deploying Your Agent - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4b-runtime-gke-reasons-multi.yaml`: title "Deploying Your Agent" → "Deploying Your Agent - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4b-runtime-gke-steady-load.yaml`: title "Deploying Your Agent" → "Deploying Your Agent - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4b-runtime-offline-container.yaml`: title "Deploying Your Agent" → "Deploying Your Agent - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4b-session-state-input.yaml`: Rewritten (duplicate of 4a-session-state-tier): now `AgentEvaluator.migrate_eval_data_to_new_schema` for old test files. https://adk.dev/evaluate/
- `content/gcp-paa/questions/evaluation/gcppaa-4b-tool-timeout-hang.yaml`: title "Callbacks: Observe, Customize, and Control Agent Behavior" → "Callbacks: Observe, Customize, and Control Agent Behavior - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4b-trajectory-any-order.yaml`: title "Evaluation Criteria" → "Evaluation Criteria - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4b-trajectory-in-order.yaml`: Rewritten (duplicate of 4a-in-order-match): now `EXACT` compares arguments, outdated reference arguments must be updated. https://adk.dev/evaluate/criteria/
- `content/gcp-paa/questions/evaluation/gcppaa-4b-trajectory-low-response-high.yaml`: title "Why evaluate agents" → "Why evaluate agents - Agent Development Kit (ADK)"; title "Evaluation Criteria" → "Evaluation Criteria - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4b-user-sim-unsupported.yaml`: title "Evaluation Criteria" → "Evaluation Criteria - Agent Development Kit (ADK)"; title "Why evaluate agents" → "Why evaluate agents - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/evaluation/gcppaa-4b-vague-tool-error.yaml`: title "Callbacks: Observe, Customize, and Control Agent Behavior" → "Callbacks: Observe, Customize, and Control Agent Behavior - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/governance/gcppaa-5b-auth-provider-region.yaml`: Rewritten (duplicate of 5a-auth-provider-region): now VPC Service Controls perimeter with agentidentity / agentidentitycredentials APIs and restricted.googleapis.com. https://docs.cloud.google.com/iam/docs/agent-identity-overview
- `content/gcp-paa/questions/governance/gcppaa-5b-auth-setup-registration.yaml`: Rewritten (duplicate of 5a-auth-sdk-setup-registration): now `AuthenticatedFunctionTool` + `AuthConfig` for a non-MCP function tool. https://docs.cloud.google.com/iam/docs/auth-with-3lo-v2
- `content/gcp-paa/questions/governance/gcppaa-5b-hitl-advanced-payload.yaml`: title "Get action confirmation for ADK Tools" → "Get action confirmation for ADK Tools - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/governance/gcppaa-5b-hitl-remote-response.yaml`: title "Get action confirmation for ADK Tools" → "Get action confirmation for ADK Tools - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/governance/gcppaa-5b-hitl-session-limit.yaml`: title "Get action confirmation for ADK Tools" → "Get action confirmation for ADK Tools - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/governance/gcppaa-5b-hitl-threshold.yaml`: title "Get action confirmation for ADK Tools" → "Get action confirmation for ADK Tools - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/governance/gcppaa-5b-hitl-which-actions.yaml`: title "Get action confirmation for ADK Tools" → "Get action confirmation for ADK Tools - Agent Development Kit (ADK)"
- `content/gcp-paa/questions/governance/gcppaa-5b-registry-boundary-inventory.yaml`: title "Agent Registry overview | Google Cloud Documentation" → "Agent Registry overview | Agent Registry | Google Cloud Documentation"
- `content/gcp-paa/questions/governance/gcppaa-5b-registry-get-mcp-toolset.yaml`: title "Agent Registry overview | Google Cloud Documentation" → "Agent Registry overview | Agent Registry | Google Cloud Documentation"
- `content/gcp-paa/questions/governance/gcppaa-5b-registry-partner-mcp.yaml`: title "Agent Registry overview | Google Cloud Documentation" → "Agent Registry overview | Agent Registry | Google Cloud Documentation"
- `content/gcp-paa/questions/governance/gcppaa-5b-registry-per-agent-grant.yaml`: title "Agent Registry overview | Google Cloud Documentation" → "Agent Registry overview | Agent Registry | Google Cloud Documentation"
- `content/gcp-paa/questions/governance/gcppaa-5b-registry-remote-no-boundary.yaml`: title "Agent Registry overview | Google Cloud Documentation" → "Agent Registry overview | Agent Registry | Google Cloud Documentation"

Title sources: confirmed on the pages this pass — "Evaluate your agents", "Gen AI evaluation service overview", "Manage evaluation metrics", "Run offline evaluations", "Agent evaluation" (all "| Gemini Enterprise Agent Platform | Google Cloud Documentation"), "Implement shift-left security | Cloud Architecture Center | Google Cloud Documentation", "Cloud Workstations overview | Google Cloud Documentation" (no product segment), "Evaluation guide · agents-cli", "Authenticate using 3-legged OAuth with auth manager | Identity and Access Management (IAM) | Google Cloud Documentation", H1s "Loop template workflow agent", "Runtime Configuration", "Increase tool performance with parallel execution", "Get action confirmation for ADK Tools", "Parse and chunk documents". The others follow a variant already used in the bank for the same URL or the sibling pages' pattern (see below).

## Not confirmed

- **adk.dev titles**: the rendered `<title>` is not visible through WebFetch (front matter shows only "Agent Development Kit (ADK)"). All adk.dev references now use the bank's majority form "<H1> - Agent Development Kit (ADK)".
- **Product segments guessed from sibling pages, not read**: "Evaluate a judge model", "Simulate agent behavior", "Continuous evaluation with online monitors" (Gemini Enterprise Agent Platform); "General development tips | Cloud Run"; "Container scanning overview | Artifact Analysis"; "Enable supported products" and "Google Cloud MCP servers overview | Google Cloud MCP servers"; "Agent Registry overview | Agent Registry" (bank had two variants); "Create a workstation configuration | Google Cloud Documentation" (follows the overview page, which has no product segment). Antigravity titles "Artifacts | / MCP | / Terminal sandbox | / Agent Skills | Google Antigravity Docs" follow the confirmed "Hooks | Google Antigravity Docs"; the H1s are the writers'. `https://antigravity.google/docs/skills` and `.../skills/` unified to the slash form.
- **Docs inconsistency**: adk.dev/evaluate says criteria that need the Gen AI Evaluation Service work with "a `GOOGLE_API_KEY` or Google Cloud project credentials", while the criteria page says `safety_v1` and the multi-turn criteria require `GOOGLE_CLOUD_PROJECT` and `GOOGLE_CLOUD_LOCATION`. 4a-safety-credentials no longer depends on the API-key case.
- **4a-no-model-cost-multi**: that computation-based metrics (exact match) are computed without a model is not stated on manage-metrics (which doesn't list them); the agent-evaluation page names exact match as a reference-based metric. No cost claim is made any more.
- **4b-hallucination-intermediate**: the criteria page lists the `not_applicable` label and counts it as accurate; that courtesy sentences get this label is an inference.
- **4b-loopagent-exit-multi**: the runconfig page doesn't say what happens when `max_llm_calls` is exceeded (no error named); the question doesn't depend on it.
- **5b-auth-provider-region**: the page says the two Agent Identity APIs "can" be added to a perimeter with clients on `restricted.googleapis.com`; that `aiplatform.googleapis.com` doesn't cover them is inferred from their being separate services.

## Near-duplicates (item 4)

All cross-batch pairs are on different objectives (each batch owned its objectives); the ones that tested the same decision with the same answer were rewritten on the 4.1.4 and 5.2.2 side (10 files above). Same decision, kept because the stems differ only in context and no further docs could be fetched in this pass's budget — candidates for a later rewrite:
- 5a-auth-3lo-redirect-uri / 5b-auth-callback-uri (oauthcallback URI)
- 5a-auth-consent-resume / 5b-auth-consent-resume (`adk_request_credential` response)
- 5a-auth-registry-mcp-toolset / 5b-registry-get-mcp-toolset (`get_mcp_toolset`)
- 5a-auth-provider-agent-role / 5b-auth-provider-user-role / 5a-auth-3lo-deploy-multi (Agent Identity User on the provider)
- 3c-management-boundary / 5b-registry-boundary-inventory (management boundary on a folder)
- 5a-agw-dry-run / 5b-gov-iam-dry-run (`iamEnforcementMode` `DRY_RUN`)
- 4a-monitor-cost-sampling / 4c-monitor-sampling-cost (sampling percentage + max samples); 4a-drift-alert / 4c-online-monitor-drift (online monitor)
- 2b-acli-create-yes / 3b-cli-yes-noninteractive (`--yes`); 2b-acli-scaffold-enhance / 3b-cli-scaffold-enhance; 2b-acli-update-skills / 3b-cli-skills-install-refresh (partial)
- 2a-claude-prerequisites / 3a-claude-on-agent-platform and 2a-mcp-enable-gcp-server / 5a-auth-mcp-tool-user-role (partial overlap)
- 4a-rouge-open-ended / 4b-golden-paraphrase-fails (`final_response_match_v2` for paraphrases; 4b adds the default-criteria twist)
Same-objective pairs above 0.45 similarity inside batches were checked: different decisions or opposite answers that are each right for their stems (e.g. 1b sharepoint federation vs ingestion, 5a PAB pin vs raise enforcement version, 5a gateway regions).
