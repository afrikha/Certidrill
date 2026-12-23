# QZ-aitech-62-agent-design — quiz report (2026-12-23)

10 questions, English only, `draft`. Check: `npx tsx factory/check-quiz.ts aitech 62-agent-design` → 0 problem, 0 warning.

- Objective: 6.2.1 = 10.
- Types: single 6, multi 2, dragdrop 1, ordering 1. Right answers of the singles: a 1, b 2, c 1, d 2. The right option is the strictly longest in 0 of 6.
- Calculations redone: 04 (84 + 21 + 15 = 120); 06 (third identical call after 10 s; 4 x 1.50 = 6 euros in 2 min 40 s; 20 x 6 s = 2 min and 20 x 0.02 = 0.40 euro); 09 (178 / 200 = 89 %, 224 / 250 = 89.6 %; 88 to 90 %, 85 to 86 %, 95 to 90 %, 90 to 95 %); 10 (90 + 85 = 175; 175 + 70 = 245).

## Sources read today

- www.cisco.com, WebFetch, each call alone in its message: `what-is-an-ai-agent.html`, `ai-security-reference-architecture.html` (extracts, not the full pages).
- With curl, no refusal: OWASP LLM03, LLM06 and LLM07 (2026), OWASP AI Agent Security Cheat Sheet (most of it), abstract of arXiv 2210.03629.

## Doubts

- All companies, traces, prices and test results are invented.
- **62-01**: no page read says that a clear error message changes the agent's choice. The cited pages support that the result of an action guides the next one; the stem shows the repeated call.
- **62-02**: the cited pages support short-term memory and the danger of summaries that omit facts, not the wording of a good summary. The stem says that the agent starts from the summary alone.
- **62-05, 62-08, 62-09**: the rule that decides (what may enter the memory, how to undo, when to release) is in the stem or the exhibit. The cheat sheet supports the general idea: control of what is stored, undoing actions, tests repeated after a change of the prompt.
- **62-06**: the stem says that the limits are checked continuously, even during a call.

## Close to the mock-exam bank and to other quizzes

- 62-06 and `aitech-6a-des-exit-for-expensive-case`: the bank asks for one missing exit, the quiz for the limit that acts first in four cases.
- 62-03 and quiz question 24-09 both narrow a tool that is too open. There the address becomes a choice; here the whole tool is replaced.
- 62-08 and `aitech-6a-des-slot-lost-between-steps`: the bank changes the order of two calls, the quiz follows a planned return to the old state.

## Chapter to complete / correct

- Nothing wrong in chapter 62 or in the mock-exam questions of 6.2.1.
- Optional addition, section `least-privilege`: a limit on each call doesn't limit the total. The sentence "A correct type isn't enough: `amount: 900000` is a valid number and perhaps an absurd refund" (section `tools`) could be followed by "Several small calls can also pass the limit together: check the total for the case." OWASP gives thresholds based on the cumulative value of a parameter: https://genai.owasp.org/llm2026/llm032026-excessive-agency/

## Access and rules

No git command, no sub-agent, no refusal, no instruction found in the pages that was followed. Pages kept in the private scratch folder.
