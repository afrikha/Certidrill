# QZ-gcp-pmle-61-ai-risks-monitoring — report

File: `content/gcp-pmle/quizzes/61-ai-risks-monitoring.yaml` (10 questions, 8 single + 2 multi, English only). `npx tsx factory/check-quiz.ts gcp-pmle 61-ai-risks-monitoring` → 0 problem(s), 0 warning(s).

Coverage: 6.1.1 (q1, q10), 6.1.2 (q2), 6.1.3 (q7), 6.2.1 (q3, q6), 6.2.2 (q4, q8), 6.2.3 (q5, q9). The bank (55+ questions on 6.1/6.2) already covers most chapter decisions, so the quiz targets decisions it does not test: PSC private endpoint, model card, skew + drift in one v1 job, v1 vs v2/batch stages for a GKE-served model, `ML.EXPLAIN_PREDICT` per-row attributions, point-in-time leakage as skew, `GROUNDING` + custom function for RAG, custom service account + VPC-SC for training jobs.

## Facts verified (pages fetched 2026-12-01)

- Model Monitoring overview: v1 GA on endpoints, v2 Preview; skew and drift can be enabled together; default threshold 0.3; L-infinity / Jensen-Shannon.
- Model Monitoring for batch inferences (v1): **Preview**, skew only, tabular AutoML and custom models, added only at batch-job creation.
- PSC dedicated private endpoints: traffic stays on the private network; projectAllowlist; tuned Gemini models not supported; **Vertex Explainable AI not supported** on PSC endpoints.
- Custom service account: training runs as the Custom Code Service Agent by default; `CustomJob.jobSpec.serviceAccount`; `iam.serviceAccounts.actAs` needed; batch inference still uses the Agent Platform service agent for BigQuery/Cloud Storage.
- `ML.EXPLAIN_PREDICT`: per-row attributions, `top_k_features` default 5, ranked by absolute value.
- Define your evaluation metrics: adaptive (`GENERAL_QUALITY` recommended start), static (`GROUNDING` needs source text, `SAFETY`, `FLUENCY`), computation-based need ground truth, custom functions (local or remote).

## Doubts / unverified

- VPC Service Controls page: only its title and description ("mitigate the risk of data exfiltration") were read (body beyond the fetch window); q10 relies on the standard perimeter behavior also stated in the chapter.
- `ML.FEATURE_IMPORTANCE` / `ML.GLOBAL_EXPLAIN` behavior (q7 distractors) is from the chapter and BigQuery ML function names in the navigation, not from a fetched body.
- Model card reference is the Google Research blog (no Google Cloud docs page on model cards found).
- Naming: the evaluation overview page still calls the product "Gen AI evaluation service" (part of Gemini Enterprise Agent Platform); the profile and bank use "Evals". Quiz uses "Evals", as the bank does.

## Chapter issues (not edited)

- Chapter section 6.2.1 does not say Model Monitoring for batch inferences (v1) exists and is Preview; worth one line, since "batch" is a frequent trap.
- Chapter's PSC row could note that Explainable AI is not supported on PSC private endpoints (and tuned Gemini models cannot be deployed there).
- Chapter says "Evals (formerly the Gen AI evaluation service)", but the current overview page still uses "Gen AI evaluation service" as the product name; check which name is current.
