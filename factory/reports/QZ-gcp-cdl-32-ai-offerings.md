# QZ-gcp-cdl-32-ai-offerings — report

File: `content/gcp-cdl/quizzes/32-ai-offerings.yaml` (10 questions, EN + FR). Check: `npx tsx factory/check-quiz.ts gcp-cdl 32-ai-offerings` → 0 problem(s), 0 warning(s).

Objectives: 3.2.1 (q3, q8), 3.2.2 (q10), 3.2.3 (q1), 3.2.4 (q7), 3.2.5 (q2, q5, q6), 3.2.6 (q4, q9). Hard positions: q6 and q8 are `multi`.

## Verified (docs fetched 2026-12-01)
- Agent Platform overview (components and pillars), Memory Bank page, inference overview (endpoints = online, batch = no endpoint, imported models via Model Registry), training-methods (AutoML codeless, BigQuery ML needs SQL, custom training needs code and data science), AutoML tabular accepts BigQuery tables or CSV, BigQuery ML introduction (matrix factorization, ARIMA_PLUS with multiple time series), AI Hypercomputer overview (three layers; Dynamic Workload Scheduler listed under consumption options), consumption options (flex-start: up to 7 days, not preempted, discount on A4/A3/A2/G4 only), Cloud TPU intro, Text-to-Speech basics, Model Garden overview.

## Doubts / not used
- Launch stage of Agent Registry, Agent Identity, Agent Gateway and Memory Bank could not be confirmed (no stage notice on their pages; release notes show Agent Gateway features in Preview). They are not correct answers in this quiz (only Agent Runtime appears, as a distractor). The chapter's Govern pillar presents Agent Registry, Agent Identity and Agent Gateway without a stage: worth a check, Agent Gateway features are Preview.
- BigQuery ML: `AI.FORECAST` with TimesFM is Preview; the chapter does not mention it (fine). The chapter does not say that BigQuery ML is unavailable in the Standard edition (out of CDL scope).
- Flex-start discount applies only to some GPU series; q5 states A3 VMs for that reason. The chapter's table says "flex-start VMs and Dynamic Workload Scheduler" in one cell; the AI Hypercomputer overview lists both as consumption options, consistent.
- Mock-exam overlap: the bank already covers almost every decision of these objectives; quiz decisions chosen to differ (Text-to-Speech, matrix factorization, ARIMA_PLUS multi-series, flex-start, AutoML on BigQuery data without SQL skills, layer classification, online endpoint vs batch vs Agent Runtime, reasons to leave a pre-trained API).
