# QZ-aif-c01-32-prompt-engineering — report

File: `content/aif-c01/quizzes/32-prompt-engineering.yaml` (10 questions, aifc01-qz-32-01 to -10). Check: `npx tsx factory/check-quiz.ts aif-c01 32-prompt-engineering` → 0 problem(s), 0 warning(s).

Objectives: 3.2.1 (q1), 3.2.2 (q2, q6), 3.2.3 (q3, q9), 3.2.4 (q4, q8, q10), 3.2.5 (q5, q7). Types 6–10: single, ordering, multi, single, single.

## Pages fetched (2026-12-05)
- bedrock/latest/userguide/prompt-engineering-guidelines.html (components, zero/few-shot, templates, no memory between requests)
- nova/latest/userguide/prompting-chain-of-thought.html (CoT raises accuracy, latency and output tokens)
- nova/latest/userguide/prompting-examples.html (diverse, unbiased examples; dynamic selection of shots with RAG)
- bedrock/latest/userguide/prompt-management.html, prompt-management-deploy.html (variables, variants, draft, versions, prompt node in a flow)
- bedrock/latest/userguide/prompt-injection.html, guardrails-prompt-attack.html (jailbreak, prompt injection, prompt leakage definitions)

## Doubts and unverified facts
- q5 assumes Amazon Bedrock Flows is still open to new customers; the Prompt Management page fetched today still documents "Add a prompt node to a flow". Not checked on a Flows page.
- q7: that a prompt version cannot be edited in place is implied by "a version is a snapshot"; the subpage on creating versions was not fetched.
- q9 (prompt chaining) follows the chapter's best-practice table; the fetched AWS pages do not name "prompt chaining".
- q4 classifies a planted forum post in a web-crawled knowledge base as poisoning, as the chapter does ("documents used for retrieval"). Some sources call this indirect prompt injection when the text contains instructions; the stem keeps it to false facts, not instructions, to avoid the overlap.
- q10 relies on the Guardrails definitions: jailbreak = bypass native safety to get harmful content; prompt injection = override developer instructions.

## Chapter / mock-exam remarks
- The guardrails prompt attack filter now has a third category, prompt leakage (Standard tier only), which matches the chapter's "exposure"; the chapter could mention it with the mitigations.
- No error found in the chapter for these objectives.
