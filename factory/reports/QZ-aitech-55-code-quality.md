# QZ-aitech-55-code-quality — quiz report (2026-12-23)

`content/aitech/quizzes/55-code-quality.yaml`: 10 questions, `npx tsx factory/check-quiz.ts aitech 55-code-quality` = 0 problem, 0 warning.

- Objectives: 5.5.1 = 1, 4, 7; 5.5.2 = 3, 5, 6, 9, 10; 5.5.3 = 2, 8. Types: 6 single, 2 multi, 1 dragdrop, 1 ordering.
- Correct positions of the `single`: c, a, b, d, a, c. The correct option is the longest in 1 of 6.
- `shuffle: false` on 5 (lines of the exhibit).

## Sources read
- OWASP cheat sheets on error handling and logging; Python tutorial, errors; RFC 9110 (idempotent methods); DORA pages on test automation, small batches, monitoring, documentation quality; OWASP LLM 2026, Misinformation and Improper Output Handling; arXiv 2304.05128 (abstract only). All answered 200.

## Checked by a run
- 10: the function was run with small substitutes for its helpers. Weights 10, 20, unreadable, 40 give 30 and one report line; a missing file gives the alert and 0; an unexpected error reaches the caller.
- 6: 360 + 90 + 60 = 510, the answer shows 501.

## Doubts
- 7 and 8: no official page lists what evidence settles a hypothesis or a sentence of documentation (doubt of C-aitech-7). The stems show the missing evidence.
- 2: the DORA page on documentation is a general reference. The need of the reader is in the stem.
- 9: the lookup by number and the limit of two sendings are given in the stem. RFC 9110 supports only the principle of not repeating a request without knowing its effect.
- 10 asks the reader to read ten lines of Python; the comments name the two errors.

## Neighbors in the bank (another decision)
- 9 and `aitech-5b-err-order-sent-twice`, `aitech-5a-wf-two-pumps` (there: the same number at each attempt; here: ask before repeating, then stop).
- 5 and `aitech-5b-err-rate-of-one`; 10 and `aitech-5b-err-marked-as-sent` (other faults); 8 and `aitech-5b-doc-invented-reason`.
- 7 and `aitech-5b-dbg-hypotheses-and-facts` (there: the facts exist; here: they must be collected).

## Chapter to complete / correct
None.

## Access and rules
- The two www.cisco.com pages were read once for the quizzes 51 to 55, each alone in its message. No refusal. No git command, no sub-agent.
