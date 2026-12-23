# QZ-aitech-25-errors-hallucinations — quiz report (2026-12-23)

`content/aitech/quizzes/25-errors-hallucinations.yaml`: 10 questions, objective 2.4.2, English only, all draft.

- Types: single 6 (01, 02, 03, 05, 08, 10), multi 2 (07, 09), dragdrop 1 (04), ordering 1 (06). Difficulty 1, 1, 2, 2, 2, then 3.
- Right answers of the `single` questions: a, c, d, b, a, c; the longest option in 2 of 6 (by 1 and 3 characters).
- Check: `npx tsx factory/check-quiz.ts aitech 25-errors-hallucinations` → 0 problem, 0 warning.

## Figures recomputed
- 07: 51 + 9 + 0 = 60 and 48 + 3 + 9 = 60; 4 + 16 = 20 and 18 + 2 = 20; false or invented 25 and 5, so 20 fewer.
- 08: 920 + 80 = 1,000; 80 + 20 = 100 checks.
- 09: 20 + 15 = 35 minutes.

## Sources read
- OWASP LLM07 (2026) and NIST AI 600-1 (section 2.2 and MS-2.5-003), with `curl`.
- arXiv, abstract pages only: 2310.01798, 2203.11171, 2509.04664.

## Doubts
- 04: "a program counts the days" has no source page that says it in these words (doubt 10 of C-aitech-3). The target gives the wrong number, the right one, and says that the dates are right.
- 05: the paper is about reasoning tasks without outside feedback. The question doesn't say that a model can't improve its text: the stem states that the assistant has no access to the rules, and the rule book decides.
- 08: the stem gives the two aims; agreement is called neither a proof nor useless, as the review notes ask.
- 10: the design (the model returns a number, the application displays the stored text) is reasoning from the two conditions of the stem. No source page describes it in these words.
- 03: "ask which model is meant" follows from OWASP's cause "ambiguous prompts"; the exhibit shows both manuals and the right product.
- Near neighbors, with another decision: `err-order-refund-check` and 06; `err-cost-of-errors` and 07; `err-five-runs` and 08; `err-multi-outside-evidence` and 09.

## Chapter to complete / correct
None.

## Access and rules
- No question of this quiz cites www.cisco.com. No refusal on the sites read.
- No instruction addressed to the reader's AI was found or followed in the pages.
- No git command, no sub-agent. Pages and scripts are in the private scratch folder.
