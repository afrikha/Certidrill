# QZ-aif-c01-22-genai-capabilities — report

File: `content/aif-c01/quizzes/22-genai-capabilities.yaml` (10 questions). `npx tsx factory/check-quiz.ts aif-c01 22-genai-capabilities` → 0 problem(s), 0 warning(s).

Objectives: 2.2.1 (q2, q9), 2.2.2 (q1, q5, q8, q10), 2.2.3 (q3, q7), 2.2.4 (q4, q6). Positions 6–10: dragdrop, single, ordering, multi, single.

## Pages fetched (2026-12-05)
- bedrock/latest/userguide/model-evaluation-tasks-general-text.html, guardrails-contextual-grounding-check.html, inference-parameters.html, cross-region-inference.html, kb-how-it-works.html; prescriptive-guidance/.../gen-ai-lifecycle-operational-excellence/dev-architecting.html; aws.amazon.com/bedrock/faqs/; bedrock-agentcore overview.

## Doubts and unverified facts
- q7 uses fictional candidate models P–S with stated attributes. It does not depend on real model data.
- q5 (calculation tool) cites the AgentCore overview (Code Interpreter). No Bedrock tool-use page was fetched.
- q4 and q6 (business metrics): the fetched AWS page (dev-architecting) covers OGSM, unit economics and latency/cost/quality thresholds. It does not define conversion rate, CLV or A/B testing. These definitions come from the chapter.
- q8: the contextual grounding page says checks run only on the output, scores grounding and relevance, and treats a response below a threshold as a hallucination. With the BLOCK action, the response is replaced by the blocked message.

## Chapter / bank remarks
- Chapter 22 (2.2.3) says "choose the smallest model that meets the quality bar". The AWS PoC guidance (dev-architecting) instead recommends starting with higher-performance models and then evaluating lower-cost ones. The two are compatible, but the chapter could add this nuance.
- Contextual grounding page: the **Standard** tier requires cross-Region inference, and the **Classic** tier does not support conversational use cases. The chapter does not mention this. It matters for data residency scenarios that combine grounding checks with "single Region only".
- Terminology: the courses use « garde-fou » for Bedrock guardrails, while the AWS glossary prefers « barrière de protection » (its note acknowledges the courses). The quiz follows the course.
