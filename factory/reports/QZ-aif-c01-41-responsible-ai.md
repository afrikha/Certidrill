# QZ-aif-c01-41-responsible-ai — report

File: `content/aif-c01/quizzes/41-responsible-ai.yaml` (10 questions, aifc01-qz-41-01 to -10). Check: `npx tsx factory/check-quiz.ts aif-c01 41-responsible-ai` → 0 problem(s), 0 warning(s).

Objectives: 4.1.1 (q1), 4.1.2 (q3, q7), 4.1.3 (q8), 4.1.4 (q5, q9), 4.1.5 (q4), 4.1.6 (q2, q10), 4.1.7 (q6). Types 6–10: multi, dragdrop, multi, single, ordering.

## Pages fetched (2026-12-05)
- wellarchitected/latest/generative-ai-lens/responsible-ai.html (eight dimensions, definitions)
- bedrock/latest/userguide/guardrails.html (policies, image content filters, Prompt Attack, blocked messages, versions, ApplyGuardrail)
- machine-learning/latest/dg/model-fit-underfitting-vs-overfitting.html (note: page of the legacy Amazon Machine Learning service, which the page says is no longer updated or accepting new users; used for concepts only)
- wellarchitected/latest/sustainability-pillar/sus_sus_region_a2.html (Region choice; anti-pattern "Region based only on your own location")
- wellarchitected/latest/responsible-ai-lens/raidp02-bp01.html (representativeness)
- wellarchitected/latest/responsible-ai-lens/rairc03-bp02.html (subgroup and intersectional analysis)
- nova/latest/nova2-userguide/responsible-use.html (IP indemnity, human oversight for consequential decisions)
- bedrock/latest/userguide/knowledge-base-evaluation-metrics.html (Stereotyping metric definition)

## Doubts and unverified facts
- q6: closure of SageMaker Model Monitor to new customers (July 30, 2026) is taken from the exam profile and chapter; not re-fetched this session. The Stereotyping metric is cited from the RAG metrics page; the LLM-as-a-judge metrics page was not fetched (the chapter lists stereotyping among judge metrics).
- q8: "prefer the smallest model that meets the requirement" comes from the chapter; the ML Lens sustainability pages (sustainability-pillar-best-practices-2/-3) returned only front matter to the fetcher and could not be used. Only the Region guidance is referenced.
- q5: "check licenses and indemnity terms" follows the chapter table; the Nova page confirms uncapped IP indemnity for generally available Nova models.

## Chapter / mock-exam remarks
- Chapter 41 says content filters cover text and images: confirmed. The guardrails page also mentions Classic and Standard safeguard tiers (Standard extends content filters and denied topics to code elements); the chapter does not mention tiers.
- Several mock-exam questions (4.1.6) cite the Amazon Machine Learning model-fit page; the page itself states that the service no longer accepts new users. Concepts are still correct, but a current SageMaker AI or Well-Architected page would be a better reference.
- The ML Lens sustainability pages used as references by mock questions (sustainability-pillar-best-practices-2/-3) could not be read by the fetcher (front matter only); their titles could not be checked.
