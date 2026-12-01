# Q-gcp-paa-4a — questions, gcp-paa, domain evaluation (4.1.1–4.1.3)

Result: 60 questions in `content/gcp-paa/questions/evaluation/gcppaa-4a-*.yaml` (4.1.1: 20, 4.1.2: 20, 4.1.3: 20). Types single 54 / multi 6 (5 options, "Choose two.", no scoring NOTE: `blueprint.scoring.multi` is all_or_nothing). Difficulty 12 / 30 / 18. English only.
Checks: `CERT=gcp-paa npx tsx factory/validate.ts --prefix gcppaa-4a-` → `60 files, 0 problem(s)`; `npm run content:validate -- --cert gcp-paa --prefix gcppaa-4a-` → 0 problem(s), 3 warning(s) (see below).
Overlap check: I grepped the existing gcp-paa stems that touch evaluation (2b `acli-eval-fail-under`, `acli-eval-grade-traces`, `acli-eval-rag-metrics-multi`, 3a `eval-smallest-model`, 3b `cli-skill-eval`, 1a `cxas-test-voice-branch`). This batch tests other decisions: Agents CLI questions here use `eval compare` and `eval run --url`, not `--fail-under`, `grade` or the RAG metrics.

## Sources fetched (2026-12-01)
- adk.dev: `/evaluate/`, `/evaluate/criteria/`, `/evaluate/user-sim/`.
- docs.cloud.google.com, gemini-enterprise-agent-platform: optimize/evaluation/evaluate-agents, evaluate-online, evaluate-offline, evaluate-simulated, manage-metrics; models/evaluation-overview; models/evaluate-judge-model.
- google.github.io/agents-cli/guide/evaluation/.
- developers.googleblog.com, "Agent and Model Evaluations in Gemini Enterprise Agent Platform are now GA" (31 July 2026).
- `curl` to adk.dev was refused by the proxy, so every page was read through WebFetch summaries, not raw HTML.

## Doubts
- **3 validator warnings (blog host).** `environment-simulator`, `no-model-cost-multi` and `server-side-audit` cite only the Google Developers Blog GA post, because no docs page I fetched covers these points: the environment simulator (forced errors, latency), "code-based and computation metrics add no cost", and server-side runs that store artifacts in Cloud Storage. The "Simulate agent behavior" docs page doesn't mention the environment simulator. Replace these references with a docs page if one exists, or drop the questions.
- **Reference titles for adk.dev pages** are the page headings ("Why evaluate agents", "Evaluation Criteria", "User simulation"), because the HTML title is the generic "Agent Development Kit (ADK)". I couldn't check the exact capitalization of the headings.
- **`max-turn`**: default 5 and the name `max_turn` come from the Agent Platform page. ADK's own simulator uses `max_allowed_invocations` (default 20). The question is about Agent Platform only.
- **`sim-case-elements-multi`**: the claims that a generated case has no reference response or per-turn trajectory are inferred. The page describes cases as a starting prompt plus a conversation plan.
- **`monitor-prereq-multi` / `production-no-reference`**: the online-monitor page doesn't say whether its metrics are reference-free. I inferred it because live traffic has no references. `FINAL_RESPONSE_QUALITY` (adaptive) and `HALLUCINATION` (static rubric) come from the manage-metrics page.
- **`drift-alert`**: the online-monitor page says scores are exported to Cloud Monitoring, and the blog says drift alerts are sent by email or Slack. The "Configure quality alerts" page wasn't fetched.
- **`safety-credentials`**: the criteria page says `safety_v1` requires `GOOGLE_CLOUD_PROJECT`/`GOOGLE_CLOUD_LOCATION`. The claim that an API key alone isn't enough is inferred from that.
- **`offline-criteria`**: the claim that `tool_trajectory_avg_score` and `response_match_score` need no credentials rests on the criteria table (no LLM judge). The page doesn't say so explicitly.
- **`calibrate-autorater`**: the judge-model page documents calibration with `EvalTask`/`evaluate_autorater` in `vertexai.preview.evaluation`, a legacy module marked preview. The question tests the method (human ratings vs. balanced accuracy), not that API.
- **Launch stages**: no Agent Platform evaluation page showed a Preview banner, and the blog says agent and model evaluations are GA. Agents CLI `eval dataset synthesize`, `analyze`, `optimize` and `submit` are marked experimental on its page and are never correct answers. `generate_loss_clusters` (used in `failure-clusters`) appears on the "Evaluate your agents" page with no stage label.
- The ADK user-sim page's audio example uses `tool_trajectory_avg_score` with simulation, while the criteria page says it isn't supported with user simulation. `user-sim-criteria-multi` follows the criteria page.
- Course chapter 41 says the environment simulator can inject "HTTP 503 errors". The fetched sources only say "force an error", so the questions don't mention 503.
