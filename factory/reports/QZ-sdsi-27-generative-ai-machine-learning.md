# QZ-sdsi-27-generative-ai-machine-learning — end-of-chapter quiz (2026-12-23)

`content/sdsi/quizzes/27-generative-ai-machine-learning.yaml`: 10 questions (5 single, 3 multi, 1 dragdrop, 1 ordering), all on 2.3.1. Check: 0 problem, 0 warning. Single answers: b d a c d; the right option is the longest in 1 of 5.

## Sources

Read with curl and searched by keyword: NIST AI 100-1 (AI RMF 1.0), NIST AI 100-2e2025, OWASP LLM01, LLM02, LLM03, LLM06, LLM07 and LLM08 (2025). No `www.cisco.com` page was needed and no Cisco function decides an answer. No refusal, no instruction addressed to an AI was followed.

## Doubts

- 04: that a firewall doesn't stop a prompt injection is a deduction. The stem gives the allowed request, as the pipeline notes ask.
- 06: separate indexes follow the advice of LLM08 on partitioning. The stem gives the deciding fact (an error in the application must not mix the documents).
- 07: "never" excludes a filter and an instruction, in line with LLM01 and LLM07. No question says that a filter stops every prompt injection.
- 08: approval out of habit and the figures are invented. LLM06 describes human approval and checks in the downstream system.
- 09: the order follows from the three rules of the stem, not from a page.

## Chapter to complete / correct

- Chapter 27, no sentence found wrong. The points of `Q-sdsi-2d.md` stay open (hidden behavior after fine-tuning, contingency for third-party AI, separate agents).
- To complete, chapter 27, section `prompt-injection`, sentence "OWASP states that it is neither a secret nor a security control.": add the consequence, no password or key in the system prompt. Source: https://genai.owasp.org/llmrisk/llm072025-system-prompt-leakage/
