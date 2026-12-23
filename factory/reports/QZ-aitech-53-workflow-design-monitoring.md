# QZ-aitech-53-workflow-design-monitoring — quiz report (2026-12-23)

`content/aitech/quizzes/53-workflow-design-monitoring.yaml`: 10 questions, `npx tsx factory/check-quiz.ts aitech 53-workflow-design-monitoring` = 0 problem, 0 warning.

- Objectives: 5.3.1 = 1, 4, 6, 9; 5.3.2 = 2, 3, 5, 7, 8, 10. Types: 6 single, 2 multi, 1 dragdrop, 1 ordering.
- Correct positions of the `single`: a, d, b, c, c, b. The correct option is the longest in 2 of 6.
- `shuffle: false` on 9 (the actions follow the steps).

## Sources read
- `ai-stack.html` of www.cisco.com (WebFetch, extracts); NIST AI 100-1 (MEASURE 2.1, 2.3, 2.4; MANAGE 2.4, 4.1); OWASP LLM 2026, Misinformation; DORA page on test automation. All answered 200.

## Figures (invented, recomputed)
- 9: today 0.847; step 2 at 98 % = 0.922; others 0.882, 0.864, 0.882. The stem states independent errors and no later correction.
- 10: 892 and 834 of 1,000. 5: 72, 80, 168, 216 of 800. 7: 47/50 = 94 %, 28/50 = 56 %.

## Doubts
- 7: no page read gives a threshold for a model that judges answers. The 90 % rule is in the stem.
- 8: the order comes from the four rules of the stem, not from a published procedure.
- 5: the likely causes of a loss of quality are engineering practice (doubt 4 of C-aitech-6). The exhibit and the stem exclude the technical ones.

## Neighbors in the bank (another decision)
- 9 and `aitech-6b-auto-steps-and-success-rate`, `aitech-5a-wf-one-check` (here: which step limits the whole).
- 10 and `aitech-5b-mon-one-depot-falls` (there: one group gets worse; here: no group gets worse, a new one arrives).
- 8 and `aitech-5b-mon-stop-the-damage`, `aitech-5a-dep-order-five-percent`.

## Chapter to complete / correct
None.

## Access and rules
- The two www.cisco.com pages were read once for the quizzes 51 to 55, each alone in its message. No refusal. No git command, no sub-agent.
