# QZ-aip-c01-51-evaluation-quality-gates — report

File: `content/aip-c01/quizzes/51-evaluation-quality-gates.yaml` (10 questions; 6–10: 1 single, 4 multi). Check: 0 problem(s), 0 warning(s).

Objectives: 5.1.1 (q1, q7), 5.1.2 (q2, q6), 5.1.4 (q4, q9), 5.1.8 (q3, q8), 5.1.9 (q5, q10). Mock-exam decisions avoided: judge correctness vs lexical, faithfulness/following-instructions/stereotyping metrics, BERTScore, shadow test, AppConfig split and bake time, cost per correct answer, BYO one model per job, CodeBuild gate, flaky gate, per-category gate, golden set from incidents, Quick RLS, Grafana, LegacyModelInvocations, grounding tier, semantic drift alone, Synthetics canary, SageMaker canary.

Pages fetched (2026-12-05): model-evaluation-tasks, evaluation-judge, model-evaluation-metrics, evaluation, model-evaluation-jobs-management-create-human (Bedrock); shadow-tests, deployment-guardrails (SageMaker AI); CloudWatch Synthetics canaries; CodePipeline approvals; structured-output.

## Doubts and unverified facts

- q1: the task-types page gives robustness only as delta metrics (deltaF1, deltaBERTScore, word error rate); "perturbed prompts" is not stated in prose on that page (it is on the per-task pages, not fetched). Wording kept general.
- q8: AWS Quick / Athena / custom-metric publishing details were not re-fetched; the reference is the judge page (results written to S3). The design (Lambda summary to S3, Athena table, Quick scheduled refresh) is standard but its pages were not fetched in this task.
- The 1,000-prompt limit of programmatic jobs (chapter table) was not verified here (verified only for human-based jobs).

## Chapter issues

- Chapter (5.1.2 table) and key points: "Human-based: up to two inference sources" is correct, but the human-job API page shows that a human-based job needs a SageMaker AI flow definition (`AwsManagedHumanLoopRequestSource: AWS/Bedrock/Evaluation`). With A2I closed to new customers (profile), check whether Bedrock human-based jobs remain available to new accounts; the chapter does not mention the dependency.
- Judge models: the current list includes newer models (Claude up to Opus 4.8, OpenAI GPT-5.4/5.5, Nova 2 Lite); the chapter rightly gives no list. Nothing wrong found.
- No mock-exam question found wrong.
