# QZ-aif-c01-21-genai-concepts — report

File: `content/aif-c01/quizzes/21-genai-concepts.yaml` (10 questions). `npx tsx factory/check-quiz.ts aif-c01 21-genai-concepts` → 0 problem(s), 0 warning(s).

Objectives: 2.1.1 (q1, q7), 2.1.2 (q2), 2.1.3 (q3, q8), 2.1.4 (q4, q9), 2.1.5 (q5), 2.1.6 (q6, q10). Positions 6–10: dragdrop, multi, ordering, single, multi.

## Pages fetched (2026-12-05)
- aws.amazon.com/bedrock/faqs/, aws.amazon.com/bedrock/pricing/, bedrock/latest/userguide/kb-how-it-works.html, inference-parameters.html, evaluation.html, bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html.

## Doubts and unverified facts
- q4 and q9 use stated hypothetical prices ("Assume ..."). The pricing page confirms that on-demand text is billed per input and per output token and that output is usually priced higher.
- q7: kb-how-it-works.html says the query is converted to a vector and compared with the chunk vectors. It does not explicitly say that the query must use the same embeddings model. The explanation relies on the general principle that vectors from different models are not comparable.
- q10: AWS pages fetched confirm MCP for tools (AgentCore Gateway) and that AgentCore Runtime supports MCP and A2A. The MCP primitives "resources" and "prompts" (option d) come from the chapter and the MCP specification. No AWS page fetched states them.
- q2 and q3 cite the Bedrock FAQ, a general reference. It does not state the translation use case or that providers do the pre-training word for word.
- The bank has no swarm/graph pattern question. A quiz question about them was dropped: no docs.aws.amazon.com page describing these patterns was found (only strandsagents.com and AWS blogs).

## Chapter / bank remarks
- `objectives.yaml` 2.1.3 (fr) keeps "peaufinage [fine-tuning]", but `content/_shared/glossary-aws.yaml` lists "peaufinage" under `avoid` (use « réglage précis »). The chapter correctly uses « réglage précis ».
- No chapter or mock-exam error found for 2.1.x.
