# QZ-gcp-paa-41-agent-evaluation — report

File: `content/gcp-paa/quizzes/41-agent-evaluation.yaml` (10 questions, English only, 8 single + 2 multi). Check: `npx tsx factory/check-quiz.ts gcp-paa 41-agent-evaluation` → 0 problem(s), 0 warning(s).

Coverage: 4.1.1 (q1, q6), 4.1.2 (q3, q8), 4.1.3 (q5, q7), 4.1.4 (q2, q4, q9, q10). Multi at q7, q8.

## Sources fetched (2026-12-01)
- adk.dev/evaluate/ ("Why evaluate agents"): default criteria (trajectory 1.0, response_match 0.8), test file vs evalset, run modes.
- adk.dev/evaluate/criteria/ ("Evaluation Criteria"): match types (EXACT default, IN_ORDER, ANY_ORDER), hallucinations_v1 accuracy score, efficiency criteria never pass/fail and "supplying a threshold is an error".
- docs.cloud.google.com/.../optimize/evaluation/evaluate-agents: SDK flow generate_conversation_scenarios → run_inference → evaluate → generate_loss_clusters → optimizer.optimize.
- docs.cloud.google.com/.../models/evaluation-overview: computation-based, adaptive rubrics (recommended), static rubrics ("very specific dimension"), custom function metrics.
- docs.cloud.google.com/.../optimize/evaluation/evaluate-simulated: user simulator only.

## Chapter issues (41-agent-evaluation.en.md)
- **Environment simulator**: the chapter says Agent Platform Evals' environment simulator injects "HTTP 503 errors or latency". The "Simulate agent behavior" docs page doesn't mention an environment simulator at all (only the user simulator, Max Turn default 5); the only source found earlier by the bank agents is the GA blog post. Not used in the quiz.
- **`create_evaluation_run()`**: the chapter names `client.evals.run_inference()` then `create_evaluation_run()`. The current "Evaluate your agents" page shows `run_inference` then `client.evals.evaluate(...)`; `create_evaluation_run` isn't on it. q5 uses `run_inference`/`evaluate` only. Chapter worth re-checking.
- **Default thresholds**: the criteria page now says its thresholds are examples, not defaults; only the "Why evaluate agents" page gives the defaults (1.0 / 0.8). Consistent with the chapter.
- **Metric families table**: the overview page doesn't name "exact match" among computation-based metrics (only ROUGE, BLEU); q7 uses a custom function metric for the deterministic check instead.

## Doubts
- q8: `hallucinations_v1` at threshold 1.0 is strict; judge noise may make some legitimate cases flaky (sentences rated not_applicable count as passing). The question only asks which criteria encode the rules.
- q3: assumes the team uses a test double for `charge_card` in ADK evals (stated in the stem); ADK has no built-in tool-failure injection documented on the pages fetched.
- q1, q6: the ADK pages fetched cover cases, trajectories and rubrics, not the notion of "out-of-scope" or "ambiguous" cases explicitly; these follow the chapter's coverage table.
