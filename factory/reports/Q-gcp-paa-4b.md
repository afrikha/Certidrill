# Q-gcp-paa-4b — report

60 standalone questions in `content/gcp-paa/questions/evaluation/`, prefix `gcppaa-4b-`.

- Objectives: 4.1.4 = 20, 4.2.1 = 20, 4.2.2 = 20.
- Types: single 54, multi 6 (2 per objective, 5 options, "Choose two.", no scoring NOTE because the blueprint scores multi all-or-nothing).
- Difficulty: 12 easy / 30 medium / 18 hard.
- Correct positions (single): a 12, b 13, c 15, d 14.
- Checks: `CERT=gcp-paa npx tsx factory/validate.ts --prefix gcppaa-4b-` → 0 problem(s); `npm run content:validate -- --cert gcp-paa --prefix gcppaa-4b-` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-11-30/12-01) and used as references

adk.dev/evaluate/, adk.dev/evaluate/criteria/, adk.dev/callbacks/, adk.dev/agents/workflow-agents/loop-agents/, adk.dev/deploy/, agents-cli guide/deployment and guide/evaluation, Agent Runtime overview (build/runtime), Agent Runtime optimize-and-scale, Agent Runtime troubleshooting (agent-usage), Cloud Run "Host AI agents", GKE Agent Sandbox concept page.

## Doubts and deviations

1. **LoopAgent deprecation.** The ADK loop-agents page says the page is deprecated in favor of graph-based workflows. `gcppaa-4b-loopagent-exit-multi` and the `LoopAgent` distractors rely on `max_iterations` (default `None` in Python) and `exit_loop`, which are still documented; revisit if ADK removes LoopAgent.
2. **Facts not fetched in this task** (taken from the course chapter or general product knowledge): `ParallelAgent` running sub-agents concurrently; Cloud Run Invoker role + identity token; Cloud Run `--ingress internal` semantics and IAP behavior (the agents-cli page only lists the flags); Cloud Run GPU services being GA (the Cloud Run agents page lists "GPU-enabled services" without a stage); online monitors in Agent Platform Evals (`gcppaa-4b-model-alias-drift-multi`, referenced only to the ADK criteria page).
3. **Agent Gateway stages** (`gcppaa-4b-runtime-agent-gateway-ga`) come from the exam profile (Agent Runtime and GKE available, Cloud Run Limited Preview), not re-fetched.
4. **`container_concurrency` default**: the optimize-and-scale page is inconsistent (sync agents one request at a time vs a cited default of 9). Questions avoid stating the default; they use only "multiple of 9, e.g. 36" for async agents and the OOM risk.
5. **`hallucinations_v1` context** and `safety_v1` env vars follow the criteria page; `gcppaa-4b-ci-judge-credentials` assumes ADC in CI with `GOOGLE_CLOUD_PROJECT`/`GOOGLE_CLOUD_LOCATION`.
6. **Reference titles** for adk.dev pages use the page H1 (the HTML `<title>` is the generic "Agent Development Kit (ADK)"), as other gcp-paa batches do. "Why evaluate agents" is the H1 of adk.dev/evaluate/.
7. **Possible overlap with Q-gcp-paa-4a/4c** (not yet written when this batch was made): 4.1.4 questions on `test_config.json`, rubric criteria and evalsets may touch 4.1.2/4.1.3 decisions; Cloud Trace questions were kept out of 4.2.2 to leave them to 4.2.3. Existing stems skipped: PSC network attachment, VPC-SC, scaffold enhance, Agent Identity new principal, persistent sessions after restart.
8. Some options are short flags (`gcppaa-4b-runtime-cloud-run-internal`), so the correct option is longer than the others there; all other questions keep correct/wrong length ratio ≤ 1.42.
