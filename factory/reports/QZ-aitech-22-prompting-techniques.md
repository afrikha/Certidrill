# QZ-aitech-22-prompting-techniques — report (2026-12-23)

`content/aitech/quizzes/22-prompting-techniques.yaml`: 10 questions, all 2.2.1. `check-quiz`: 0 problem, 0 warning.

- Types: single 7, multi 2, dragdrop 1. Difficulty 1, 1, 2, 2, 2, then 3 five times.
- Answers of the `single`: b, a, c, d, c, a, b. The right option is never strictly the longest.

| Position | Decision |
|---|---|
| 01 | nothing to correct: keep the short prompt |
| 02 | examples act only in the prompt that contains them |
| 03 | an example with a wrong label |
| 04 | gather the corrections in one saved prompt |
| 05 | one change at a time, say what to keep |
| 06 | a wrong time that survives four refinements |
| 07 | four faults of the examples, four corrections |
| 08 | prompts of a chain that can be merged without losing a check |
| 09 | effect of the order of the examples, measured |
| 10 | chain or single prompt, by time and omissions |

## Sources read
- arXiv abstracts: 2005.14165, 2102.09690, 2110.01691, 2505.06120, 2406.06608 (cited); 2201.11903 (read, not cited).
- https://genai.owasp.org/llm2026/llm072026-misinformation/ (text): claims checked against a source, ambiguous or fluent answers taken as true.
- `ai-security-reference-architecture.html` of cisco.com: WebFetch extracts, one call for the group (test and iterate, few-shot examples).

## Figures (invented, recomputed)
- 09: 24 + 23 + 43 = 90 and 31 + 29 + 30 = 90; 22 + 21 + 29 = 72; 27 + 26 + 28 = 81; no label has more correct answers than answers given.
- 10: 300 x 14 = 4,200 s (70 min); 800 x 14 = 11,200 s; 800 x 4 = 3,200 s; 20 x 14 = 280 s.
- 06: the draft has 30 words, under the limit of 40; 14 September 2027 is a Tuesday.

## Doubts
- 04: gathering the requirements in one prompt is the course's advice. The paper cited measures the loss over several turns, not this practice. The stem gives the deciding fact: a colleague who hasn't seen the conversation, each month.
- 05: "one change at a time" and "say what to keep" are advice of the course, without a page that measures them. The stem describes the two problems that they answer.
- 07, 09: the effects of balance and order were measured on older models. The stems show measured results, and the explanations speak of tendencies.
- 08: the rule on the checks and the limit of four calls are in the stem. The explanation says that the merged prompt must be tested.
- 06: the explanation says that a model *can* confirm its own error, not that it always does.

## Neighbors in the bank and the other quizzes
- 07 / `claims-imbalance` and `one-case-misfiled`: here, four faults to tell apart, two of them new (label name, extra sentence).
- 10 / `chain-under-time-limit`: there, a design for one limit; here, the uses for which the chain suits.
- 08 / `reasons-to-split`: there, why to split; here, what can be merged when the number of calls is limited.
- A first draft on the weakest step of a chain was replaced: `aitech-qz-53-09` tests the same decision.
- 04 / `restart-conversation`: there, leave a bad conversation; here, reuse of a good result.

## Chapter to complete / correct
None. No sentence of the chapter or question of the bank was found wrong.

## Access and rules
No refusal. No instruction addressed to an AI was noticed in the parts read. No git command, no sub-agent. Pages kept in the private scratch folder only.
