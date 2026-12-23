# QZ-aitech-61-generative-agentic-autonomy — quiz report (2026-12-23)

10 questions, English only, `draft`. Check: `npx tsx factory/check-quiz.ts aitech 61-generative-agentic-autonomy` → 0 problem, 0 warning.

- Objectives: 6.1.1 = 5 (01, 03, 05, 09, 10), 6.2.2 = 5 (02, 04, 06, 07, 08).
- Types: single 7, multi 1, dragdrop 1, ordering 1. Right answers of the singles: a 2, b 2, c 2, d 1. The right option is the strictly longest in 0 of 7.
- Calculations redone: 09 (85 + 0.90 x 15 = 98.5 %; 3 and 9 calls of 1.5 s = 4.5 and 13.5 s), 10 (0.97^3 = 0.913; 0.985^8 = 0.886; 0.96^5 = 0.815).

## Sources read today

- www.cisco.com, WebFetch, each call alone in its message: `what-is-an-ai-agent.html`, `what-is-agentic-ai.html`, `ai-security-reference-architecture.html` (not cited here), `agent-tokenomics.html`. The tool returns extracts, not the full pages.
- With curl, no refusal: OWASP LLM03, LLM06 and LLM07 (2026), OWASP AI Agent Security Cheat Sheet (most of it), abstracts of arXiv 2210.03629 and 2512.08296.

## Doubts

- All companies, traces, prices and test results are invented.
- **61-04**: no page read describes the comparison of proposals with the staff's decisions. The stem decides: real requests, no effect on a customer, the dispatchers' decisions are the reference.
- **61-07**: "list the dependencies", "save each request" and "start again on the saved case" are reasoning from the failures described. Only planning, feedback and false reports of success are in the cited pages.
- **61-09**: every time and share is in the exhibit. The cited pages only support that an agent works in several iterations whose number varies, and over longer periods.
- **61-10**: the stem says that the steps are independent, that all must succeed and that nothing corrects a failure.
- No question asks for the name of a degree of autonomy.

## Close to the mock-exam bank

- 61-10 and `aitech-6b-auto-steps-and-success-rate` use the same multiplication. The bank asks which design reaches the target; here, the choice is what to change, and the answer is to give fixed steps to code.
- 61-05 and `aitech-6a-ga-demonstration-evidence` both look for adaptation. Here, a replacement written in advance and a price limit are the traps.
- 61-09 and `aitech-6a-ga-claims-by-group` both combine two designs. The bank separates two groups known in advance; here, the time of the call and the result of the first design decide.
- 61-06 and `aitech-6b-auto-forty-pages-updated` both compare a report with a trace. The bank asks for the correction, the quiz for the statements that are supported.

## Chapter to complete / correct

None. No sentence of chapter 61 and no mock-exam question of 6.1.1 and 6.2.2 was found wrong.

## Access and rules

No git command, no sub-agent, no refusal, no instruction found in the pages that was followed. Pages kept in the private scratch folder.
