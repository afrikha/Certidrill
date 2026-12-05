# QZ-aif-c01-42-transparency-explainability — report

File: `content/aif-c01/quizzes/42-transparency-explainability.yaml` (10 questions, aifc01-qz-42-01 to -10). Check: `npx tsx factory/check-quiz.ts aif-c01 42-transparency-explainability` → 0 problem(s), 0 warning(s).

Objectives: 4.2.1 (q1, q5, q9), 4.2.2 (q2, q6, q8), 4.2.3 (q3, q7), 4.2.4 (q4, q10). Types 6–10: dragdrop, single, ordering, multi, single.

## Pages fetched (2026-12-05)
- sagemaker/latest/dg/model-cards.html (risk rating unknown/low/medium/high, immutable versions except approval status, JSON evaluation report via S3 URI, PDF export)
- prescriptive-guidance/latest/ml-model-interpretability/welcome.html and overview.html (interpretability, linear coefficients, global vs local feature importance, SHAP)
- wellarchitected/latest/responsible-ai-lens/rairc04-bp02.html (trade-offs such as privacy vs transparency / explainability)
- wellarchitected/latest/responsible-ai-lens/raiuc04-bp01.html (user journey; transparency, confidence indicators, feedback to challenge outputs)
- bedrock/latest/userguide/guardrails.html (configurable blocked messages), bedrock/.../model-evaluation-tasks.html, nova/.../responsible-use.html

## Doubts and unverified facts
- q2: the model card risk rating values come from the fetched page; distractor d ("Draft, Pending, Approved, Archived") resembles the real approval statuses (the page does not list them), which is intended and explained as "approval states".
- q8: the order "create card → add evaluation → update approval status → export PDF" is logical; evaluation details can also be entered at creation, which is why step 1 is limited to overview, intended uses and risk rating.
- q3, q7: "too much transparency helps attackers" follows the chapter; rairc04-bp02 only gives the privacy-vs-transparency example.
- q9: "decision trees are interpretable" is from the chapter; the fetched interpretability pages only mention linear regression.

## Chapter / mock-exam remarks
- The whitepaper page `docs.aws.amazon.com/whitepapers/latest/ml-best-practices-healthcare-life-sciences/model-interpretability.html`, cited by about 11 mock-exam questions of 4.2.x, now returns a 302 redirect to a marketing page (aws.amazon.com/health/healthcare/solutions/analytics-ml/). These references should be replaced (for example by the prescriptive guidance ml-model-interpretability pages).
- Chapter 42 is consistent with the fetched pages. The Model Cards page also mentions integration with SageMaker Model Registry, not covered by the chapter (not needed for the exam).
