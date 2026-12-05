# QZ-aif-c01-31-fm-design — report

File: `content/aif-c01/quizzes/31-fm-design.yaml` (10 questions, aifc01-qz-31-01 to -10). Check: `npx tsx factory/check-quiz.ts aif-c01 31-fm-design` → 0 problem(s), 0 warning(s).

Objectives: 3.1.1 (q4, q9), 3.1.2 (q1, q6), 3.1.3 (q2), 3.1.4 (q3, q8), 3.1.5 (q7, q10), 3.1.6 (q5). Types 6–10: single, dragdrop, single, single, multi.

## Pages fetched (2026-12-05)
- bedrock/latest/userguide/inference-parameters.html (temperature, top K, top P, response length, stop sequences)
- bedrock/latest/userguide/kb-how-it-works.html (chunks, embeddings, vector index mapped to source documents)
- bedrock/latest/userguide/kb-test-retrieve-generate.html (citations, sessionId, guardrailAction, reranking)
- bedrock/latest/userguide/knowledge-base-setup.html (supported vector stores)
- prescriptive-guidance/.../vector-db-options.html (OpenSearch, Aurora/RDS pgvector, DocumentDB, MemoryDB, Neptune Analytics, S3 Vectors)
- bedrock/latest/userguide/prompt-caching.html (static prefix first, checkpoints, TTL, on-demand only)
- bedrock/latest/userguide/custom-models.html, model-distillation.html, prompt-engineering-guidelines.html
- bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html

## Doubts and unverified facts
- q8 relies on Bedrock Knowledge Bases not supporting Amazon RDS for PostgreSQL (non-Aurora). The setup page lists only Aurora PostgreSQL under "Amazon Aurora (RDS)"; it does not state the exclusion in so many words.
- q4: that maximum output tokens differ between models (and can be far below 40,000 words) is general model-card knowledge; the inference-parameters page only defines response length.
- q1: the page defines top K as "the number of most-likely candidates"; the effect of 250 → 10 follows from the definition.
- q9: the 1-hour TTL exists only for some models; the distractor is wrong whatever the TTL because the prefix changes on every request.

## Chapter / mock-exam remarks
- Chapter 31, criteria table ("Customization" row) cites continued pre-training as a Bedrock customization. The custom-models page fetched today lists only supervised fine-tuning, reinforcement fine-tuning and distillation. Continued pre-training may no longer be offered in Bedrock: worth verifying and adjusting (also chapter 33, which already lists only the three methods).
- Chapter 31 says Knowledge Bases "can filter results by document permissions and can query structured data": not covered by the pages fetched; not used in the quiz.
- Prompt caching: the doc now distinguishes implicit and explicit caching and states it is not supported with batch inference; the chapter could add the "static content first, dynamic content last" rule, which is the classic cause of cache misses.
- The prescriptive-guidance page on vector databases still presents Amazon Kendra as an option although Kendra is closed to new customers (profile); mock questions citing that page should not lean on its Kendra section.
