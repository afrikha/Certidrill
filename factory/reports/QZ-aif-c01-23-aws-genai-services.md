# QZ-aif-c01-23-aws-genai-services — report

File: `content/aif-c01/quizzes/23-aws-genai-services.yaml` (10 questions). `npx tsx factory/check-quiz.ts aif-c01 23-aws-genai-services` → 0 problem(s), 0 warning(s).

Objectives: 2.3.1 (q3, q6, q8), 2.3.2 (q4), 2.3.3 (q1, q5, q10), 2.3.4 (q2, q7, q9). Positions 6–10: dragdrop, multi, ordering, single, multi.

## Pages fetched (2026-12-05)
- bedrock-agentcore overview, bedrock/latest/userguide/prov-throughput.html, cross-region-inference.html, data-protection.html, kb-how-it-works.html, guardrails-contextual-grounding-check.html; aws.amazon.com/bedrock/faqs/; aws.amazon.com/bedrock/pricing/.

## Doubts and unverified facts
- q3 (AgentCore Policy as the correct answer): the overview page lists Policy ("deterministic controls ... intercepting every tool call before execution", integrated with Gateway) without a preview mark. Its GA date was not checked on a dedicated page.
- q9 uses stated hypothetical prices. The commitment rules (no commitment: delete at any time; 1 or 6 months: can't delete before the end of the term; billed until deleted) come from prov-throughput.html.
- q6: the JumpStart, HyperPod, Kiro and Quick descriptions come from the chapter. No SageMaker, Kiro or Quick page was fetched (fetch budget). Only the AgentCore page (which names Strands Agents as a framework) and the Bedrock FAQ are cited.
- q10: "customer managed KMS key for the custom model" is supported by the FAQ ("encrypt using your own keys"). It is also covered by mock question aifc01-2c-sec-kms-custom-model. No KMS page was fetched.

## Chapter / bank remarks
- **AgentCore services out of date in chapter 23**: the overview page now also lists Harness, Payments, Optimization and Registry. The chapter lists Runtime, Memory, Gateway, Identity, Code Interpreter, Browser, Observability, Policy and Evaluations.
- **Custom model inference**: prov-throughput.html says "If you customized a model, you must purchase Provisioned Throughput to be able to use it". Chapter 23 (cost table) and mock question `aifc01-2c-svc-order-customize` also offer "on-demand custom model deployment". The pricing page mentions per-minute charges for Custom Model Import. The AWS pages disagree, so a reviewer should check the current on-demand deployment support for fine-tuned models.
- **Cross-Region inference**: chapter 23 says it gives "higher throughput and availability during peaks". The fetched cross-region-inference.html page does not state this benefit explicitly, though it does state no extra routing cost, source-Region pricing, about 10% savings for global, and traffic kept on the AWS network. The page also says inference profiles don't support Provisioned Throughput.
- data-protection.html does not itself state that prompts aren't used for training (the FAQ does). It states that model providers have no access to the deployment accounts, prompts or completions.
- Pricing page (for reference): batch inference costs 50% less than on-demand for select models; the Priority tier costs 75% more than Standard and Flex 50% less. These figures are consistent with the chapter.
