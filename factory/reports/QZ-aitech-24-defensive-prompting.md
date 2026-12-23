# QZ-aitech-24-defensive-prompting — quiz report (2026-12-23)

`content/aitech/quizzes/24-defensive-prompting.yaml`: 10 questions, objective 2.4.1, English only, all draft.

- Types: single 5 (01, 02, 03, 08, 09), multi 3 (04, 07, 10), dragdrop 2 (05, 06). Difficulty 1, 1, 2, 2, 2, then 3.
- Right answers of the `single` questions: d, b, a, c, b; never the only longest option.
- Check: `npx tsx factory/check-quiz.ts aitech 24-defensive-prompting` → 0 problem, 0 warning.

## Figures recomputed
- 07: 2 + 19 = 21 attacks that still succeed; 4 of 200 = 2 %, 26 of 200 = 13 %, 22 more refusals.

## Sources read
- OWASP LLM01, LLM03, LLM08, LLM10 (2026) and the prompt injection cheat sheet, with `curl`.
- `https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ai-security-reference-architecture.html`, WebFetch extracts.

## Doubts
- 02: no page gives a sentence such as "the rules stay the same"; the OWASP page only advises to constrain the role in the system prompt. The exhibit shows the attempt, and the explanation gives no guarantee.
- 08: the cause (the subject line above the start marker) is visible in the exhibit; the test results are in the stem.
- 09 and 10: decided by the description of the tool and of the controls. The stem of 10 says that these controls work as described.
- Three first ideas were dropped because the bank already tests them: payslips (`6a-des-payslip-tool`), approval of a changed action (`6c-hitl-corrected-invoice`), removal of one of the three abilities (`6c-hitl-tenant-emails`).
- Near neighbors, with another decision: `def-dd-outside-controls` (which control to add) and 06 (how each control was defeated); `def-key-in-prompt` and 03 (data that the task doesn't need); `def-version-table` and 07.

## Chapter to complete / correct
None.

## Access and rules
- www.cisco.com: WebFetch calls, each alone in its message. No refusal on the other sites.
- No instruction addressed to the reader's AI was found or followed in the pages.
- No git command, no sub-agent. Pages and scripts are in the private scratch folder.
