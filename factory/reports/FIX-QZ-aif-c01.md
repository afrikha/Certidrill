# FIX-QZ-aif-c01 — report

Inputs: `factory/reports/QZ-aif-c01-*.md` and the `aif` lines of `factory/qz-pipeline.md`. Lambda settled fact: no aif chapter, question or quiz states a Lambda duration limit (only "every 15 minutes" for smart-meter readings), so nothing to change.

Checks: `content:validate --cert aif-c01` 0 problem(s), 0 warning(s) (684 files, course 0, quizzes 0); `check-cert.ts aif-c01` 0 problems; `check-quiz.ts aif-c01` 0 problem(s), 0 warning(s).

## Changed files

### Chapters (EN and FR)
- `content/aif-c01/course/chapters/13-ml-lifecycle.en.md` / `.fr.md` — Monitoring row and Model Monitor paragraph: AWS's replacement is CloudWatch custom metrics with anomaly detection alarms plus the open-source SageMaker AI monitoring solutions built on SageMaker AI MLflow Apps and Evidently AI (not "managed MLflow" as a separate monitoring tool); concept drift row now says it shows in quality against confirmed outcomes, not in input distributions (quiz 13-10 relies on it). https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-availability-change.html
- `content/aif-c01/course/chapters/23-aws-genai-services.en.md` / `.fr.md` — Bedrock customization methods = supervised fine-tuning, reinforcement fine-tuning, distillation (continued pre-training removed): https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html ; AgentCore list completed with Harness, Payments, Optimization, Registry: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html ; on-demand custom model deployment kept (confirmed) with "supported models and Regions only": https://docs.aws.amazon.com/bedrock/latest/userguide/deploy-custom-model-on-demand.html
- `content/aif-c01/course/chapters/31-fm-design.en.md` / `.fr.md` — criteria table "Customization": Bedrock methods are supervised fine-tuning, reinforcement fine-tuning, distillation; continued pre-training done in SageMaker AI. https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html
- `content/aif-c01/course/chapters/33-fm-training.en.md` / `.fr.md` — reinforcement fine-tuning rewards: Lambda code or model-as-a-judge grader with built-in templates. https://docs.aws.amazon.com/bedrock/latest/userguide/reinforcement-fine-tuning.html
- `content/aif-c01/course/chapters/34-fm-evaluation.en.md` / `.fr.md` — automatic evaluation: one task type per job; text classification has accuracy and robustness only (no toxicity). https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-tasks.html
- `content/aif-c01/course/chapters/51-securing-ai.en.md` / `.fr.md` — Automated Reasoning checks "return findings with feedback that you can use to correct the response" instead of "can suggest corrections". https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-automated-reasoning-checks.html

### Mock-exam questions
Microsoft sentence "Each correct answer presents a complete solution / part of the solution" (and FR) removed from the stem (AWS rule 4 of `tools/questions/WRITING_GUIDE.md`):
- `content/aif-c01/questions/aiml/aifc01-1c-svc-train-custom-multi.yaml`
- `content/aif-c01/questions/foundation/aifc01-3d-user-satisfaction-methods.yaml`
- `content/aif-c01/questions/genai/aifc01-2b-agent-collab-communication.yaml`
- `content/aif-c01/questions/genai/aifc01-2b-agent-excessive-agency.yaml`
- `content/aif-c01/questions/genai/aifc01-2b-sel-multi-capabilities.yaml`
- `content/aif-c01/questions/genai/aifc01-2c-cost-multi-reduce.yaml`
- `content/aif-c01/questions/genai/aifc01-2c-svc-multi-memory-gateway.yaml`
- `content/aif-c01/questions/responsible/aifc01-4a-bv-multi-reduce-overfit.yaml`
- `content/aif-c01/questions/responsible/aifc01-4a-gr-multi-content-word.yaml`
- `content/aif-c01/questions/responsible/aifc01-4a-legal-multi-citations.yaml`
- `content/aif-c01/questions/responsible/aifc01-4a-rai-veracity-practices.yaml`
- `content/aif-c01/questions/responsible/aifc01-4a-sel-multi-sustainable-dev.yaml`
- `content/aif-c01/questions/responsible/aifc01-4b-truthfulness-tools.yaml`

French RAG term « génération augmentée par récupération » → « génération à enrichissement contextuel (RAG) » (AWS glossary, https://docs.aws.amazon.com/fr_fr/bedrock/latest/userguide/key-definitions.html):
- `content/aif-c01/questions/genai/aifc01-2b-agent-routing.yaml`
- `content/aif-c01/questions/foundation/aifc01-3c-train-dd-data.yaml`
- `content/aif-c01/questions/foundation/aifc01-3c-ft-jumpstart-methods.yaml` (third occurrence found by grep)

Dead reference `whitepapers/latest/ml-best-practices-healthcare-life-sciences/model-interpretability.html` (now redirects to a marketing page) replaced by, or reduced to, the prescriptive guidance page "Overview" https://docs.aws.amazon.com/prescriptive-guidance/latest/ml-model-interpretability/overview.html:
- `content/aif-c01/questions/responsible/aifc01-4b-black-box.yaml`
- `content/aif-c01/questions/responsible/aifc01-4b-decision-tree-rules.yaml`
- `content/aif-c01/questions/responsible/aifc01-4b-explanation-stability.yaml`
- `content/aif-c01/questions/responsible/aifc01-4b-high-cost-errors.yaml`
- `content/aif-c01/questions/responsible/aifc01-4b-linear-coefficients.yaml` (dead ref dropped, Overview kept)
- `content/aif-c01/questions/responsible/aifc01-4b-local-explanation.yaml` (dead ref dropped, Overview kept)
- `content/aif-c01/questions/responsible/aifc01-4b-match-transparency.yaml`
- `content/aif-c01/questions/responsible/aifc01-4b-shap-post-hoc.yaml` (dead ref dropped, Overview kept)
- `content/aif-c01/questions/responsible/aifc01-4b-simple-lower-accuracy.yaml`
- `content/aif-c01/questions/responsible/aifc01-4b-start-simple.yaml`
- `content/aif-c01/questions/responsible/aifc01-4b-transparent-still-biased.yaml` (dead ref dropped, welcome page kept)

Reference `whitepapers/latest/aws-caf-for-ai/security-perspective-compliance-and-assurance-of-aiml-systems.html` (now serves ML Lens content):
- `content/aif-c01/questions/foundation/aifc01-3b-risk-poisoning.yaml` — replaced by "Security" (Generative AI Lens, focus areas data poisoning, excessive agency) https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/security.html
- `content/aif-c01/questions/foundation/aifc01-3b-risk-agent-least-privilege.yaml` — same replacement (least privilege across agent workflows, excessive agency)
- `content/aif-c01/questions/foundation/aifc01-3b-risk-match-attacks.yaml` — dead ref dropped; guardrails prompt attack page kept
- `content/aif-c01/questions/governance/aifc01-5b-gp-acceptable-use-training.yaml` — dead ref dropped; "Layer 3: Security and governance..." kept
- `content/aif-c01/questions/governance/aifc01-5b-gp-multi-policy-content.yaml` — dead ref dropped; "Layer 3" kept

### Quizzes
No quiz file changed: the only quiz answer resting on something the chapter did not teach (13-10, concept drift seen against confirmed outcomes) was fixed by the chapter 13 sentence.

## Confirmed, no change
- Ch51 "prompts and completions are not used to improve base models nor shared with providers", "always encrypted in transit and at rest", Bedrock HIPAA eligible (quiz 52-10): https://aws.amazon.com/bedrock/faqs/
- `aifc01-2c-svc-order-customize` and ch23/ch33 "Provisioned Throughput or on-demand custom model deployment": correct (deploy-custom-model-on-demand.html; prov-throughput.html wording is older).
- SageMaker Model Monitor closed to new customers (quiz 41-06): confirmed on model-monitor.html.
- AgentCore Policy (quizzes 23-03, 51-07): listed without preview mark on the AgentCore overview.

## Not confirmed / left as is
- Closure date July 30, 2026 for Model Monitor (and the other closures in ch00/ch13/ch23): the availability-change pages give no date; no answer depends on the date.
- "Amazon Quick" vs "AWS Quick": the exam guide says Amazon Quick, the docs AWS Quick; chapters 00 and 23 already give both names; kept "Amazon Quick" in questions as the exam writes it.
- `objectives.yaml` 2.1.3 / 3.3.x FR "peaufinage / peaufiner": not editable under this task (BRIEF rule 1); many bank questions also use the verb « peaufiner » (the validator does not flag it) — for the owner to decide.
- Status (GA vs preview) of the new AgentCore services Harness, Payments, Optimization, Registry: not marked preview on the overview; no question relies on them.
- Mock 4.1.6 questions and quiz 41 citing `machine-learning/latest/dg/model-fit-underfitting-vs-overfitting.html` (legacy Amazon Machine Learning page, still online, concepts correct): left.
- ML Lens sustainability pages (sustainability-pillar-best-practices-2/-3): titles could not be read by the fetcher in the QZ run; left.
- Quiz 31-08 (Knowledge Bases do not support RDS for PostgreSQL): the chapter list of supported stores omits it, the docs do not state the exclusion explicitly; left.
- Quiz 32-05 (Bedrock Flows still open to new customers), quiz 34-03/10 (reports in S3, bring your own responses — taught in ch34), quiz 21-10 MCP resources/prompts, prompt chaining, task engineering: taught by the chapters, not re-fetched.
- Gaps not added (no quiz or mock question relies on them): contextual grounding Standard tier requires cross-Region inference; prompt leakage category of the prompt attack filter; prompt caching "static content first"; Comprehend custom classification accepting PDF/Word; Guardrails safeguard tiers; Dogwood policy language; "Security Scoping Matrix" possible rename to "AI Security Scoping Matrix".
- Kendra still presented in the vector-database prescriptive guidance page: no question was found leaning on it as a correct answer.
