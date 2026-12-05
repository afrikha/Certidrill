# QZ-sap-c03-52-cicd-devsecops — report

File: `content/sap-c03/quizzes/52-cicd-devsecops.yaml` (10 questions, two per objective 5.2.1–5.2.5; multi at positions 6, 7, 9, 10). Check: 0 problem(s), 0 warning(s).

The 38 mock-exam questions of 5.2.x were read; the quiz tests other decisions (SUPERSEDED mode, circuit breaker threshold, ECR basic vs enhanced scanning, cross-account replication permissions, automatic evaluation jobs, PARALLEL-mode rollback limitation, Jenkins SBOM gate + Lambda standard scanning, KMS alias across accounts, circuit breaker + deployment alarms, BYO RAG evaluation + ApplyGuardrail).

## Chapter issues (against docs.aws.amazon.com, fetched 2026-12-05)

- **ECR replication of existing images.** The chapter says "only images pushed after the rule is created are replicated". The ECR replication page now documents **replication backfill** to copy pre-existing content. The chapter (and any mock question built on "you must push again") should mention backfill.
- **ECR enhanced scanning and Security Hub.** The ECR image-scanning page fetched mentions EventBridge events from Inspector but not Security Hub; the chapter's Security Hub claim was not re-verified (not used in the quiz).
- **Lambda code signing scope.** The Lambda page says code signing applies to functions deployed as .zip archives ("Lambda Event Functions") and is not used by "Lambda Web Functions" or "Lambda MicroVMs" — new function kinds that the chapter does not mention. Worth a check by the course owner.

## Doubts / not verified

- Q7: the fetched CI/CD page doesn't state that the Jenkins plugin can fail a build on a severity threshold (the chapter implies it). The option says "fail the job on a critical finding", which the plugin's own page (not fetched) should confirm.
- Q10: Amazon Bedrock AgentCore Evaluations was deliberately not used as a correct answer: the fetched overview page doesn't say whether it is generally available. The RAG evaluation metric names (faithfulness, citation...) were not confirmed on a fetched page, so the quiz doesn't name them.
- Q5: assumes the judge-based job adds the judge model's inference cost (general pricing knowledge, not re-fetched).
