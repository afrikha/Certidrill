# QZ-aitech-54-tokens-cost-latency-quality — quiz report (2026-12-23)

`content/aitech/quizzes/54-tokens-cost-latency-quality.yaml`: 10 questions, `npx tsx factory/check-quiz.ts aitech 54-tokens-cost-latency-quality` = 0 problem, 0 warning.

- Objectives: 5.4.1 = 1, 2, 4, 5, 7, 8; 5.4.2 = 3, 6, 9, 10. Types: 7 single, 2 multi, 1 dragdrop.
- Correct positions of the `single`: b, d, a, a, c, d, c. The correct option is the longest in none of the 7.
- `shuffle: false` on 4 and 10 (lines of an exhibit, versions).

## Sources read
- `agent-tokenomics.html` and `ai-stack.html` of www.cisco.com (WebFetch, extracts); docs.nvidia.com, metrics page (first token, longer prompts, queue, total time); arXiv 2307.03172 (abstract only). All answered 200.

## Figures (invented, recomputed by script)
- 4: 2.4, 0.05, 1 and 0.9 credits saved. 6: 2,600 today; 3,200, 4,400, 2,750 tokens. 7: totals 5,300, 7,000, 8,000, 3,500 credits. 9: 8,700 tokens in all, 4,800 after the two removals. 10: 20, 15, 12, 6 credits and 5.8, 11.2, 5.2, 4.8 s.

## Doubts
- 5: the caching rule and its price are given in the stem. They describe the service of the case, not every service.
- 3 and 9: the measures of the exhibit decide. The paper supports only the tendency about the position in a long input.
- 9: the effect of the two removals together isn't measured; the stem says that a last test will confirm it.
- 7: the "unsolved" cost of 20 credits is a given figure, and the form tells the two kinds of requests apart.

## Neighbors in the bank (another decision)
- 1 and `aitech-5b-tok-realistic-cost-test`, `aitech-5b-tok-input-of-turn-six` (here: the cause of the rise).
- 5 and `aitech-5b-tok-cached-instructions` (there: a calculation; here: what caching doesn't change).
- 9 and `aitech-5b-ctx-what-can-be-removed` (there: a version among tested ones; here: two parts, with a limit and a quality to hold).
- 7 and the model choices of 1.4: to compare at the correction pass.

## Chapter to complete / correct
None.

## Access and rules
- The two www.cisco.com pages were read once for the quizzes 51 to 55, each alone in its message. No refusal.
- The NVIDIA page is known to carry a line for AI agents (index `llms.txt`): ignored. No git command, no sub-agent.
