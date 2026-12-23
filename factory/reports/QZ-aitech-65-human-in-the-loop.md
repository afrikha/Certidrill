# QZ-aitech-65-human-in-the-loop — report (2026-12-23)

`content/aitech/quizzes/65-human-in-the-loop.yaml`: 10 questions, all 6.4.1. `check-quiz`: 0 problem, 0 warning.

- Types: single 6, multi 2, dragdrop 1, ordering 1. Difficulty 1, 1, 2, 2, 2, then 3 five times.
- Answers of the `single`: b, d, a, c, d, b. The right option is strictly the longest in 1 of 6 (06).

| Position | Decision |
|---|---|
| 01 | what a person who supervises does |
| 02 | which action can run alone under a stated rule |
| 03 | same payment reworded after a refusal |
| 04 | evidence missing from an approval request |
| 05 | supervision that can really prevent an action |
| 06 | group the conforming cases, examine the exceptions |
| 07 | form of participation for each situation |
| 08 | expired request, late answer, new price |
| 09 | figures of three reviewers: a control on paper |
| 10 | approval placed on the wrong action of a chain |

## Sources read
- `what-is-agentic-ai.html` of www.cisco.com (WebFetch extracts, one call for the group of quizzes): in the loop, on the loop.
- https://genai.owasp.org/llm2026/llm032026-excessive-agency/ (text) and https://genai.owasp.org/llm2026/llm012026-prompt-injection/ (passages by keyword): approval of high-impact actions, exact action shown, approval fatigue, authorization in logic.
- https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html (passages by keyword): approval bound to the exact action, with an expiry, checked by the component that executes.
- https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14 (passages by keyword): automation bias, override, stop.

## Figures (invented, recomputed)
- 06: 288 x 10 / 100 = 28.8 min; 12 x 1.5 = 18 min; total 46.8 of 50. Others: 450, 30 and 18 min.
- 08: alert at 09:30, expiry at 11:00, answer at 12:10.
- 09: 400 x 95 s = 38,000 s = 10 h 33 min.

## Doubts
- 02, 03, 06, 07 (t4) and 08: the rule or policy is the company's and is in the stem or the exhibit, because no official page states it.
- 05: Article 14 concerns high-risk systems. The question uses only the idea (time to see, means to stop) and names no law. The explanation doesn't say that a greenhouse is subject to it.
- 07: the situations come from the chapter's own grouping. No name, number or order of patterns is asked: each option says what the person does.

## Neighbors in the bank
- 03 / `hitl-dd-correct-control` and `hitl-corrected-invoice`: there, a changed value; here, an unchanged payment in other words.
- 04 / `def-approval-screen` (2b): there, a screen that differs from the call; here, an exact action on out-of-date data.
- 05 / `hitl-five-minute-cancel`: there, a delay to calculate; here, which facts prove a means of prevention.
- 06 / `hitl-hundred-minutes`: there, which rows to approve; here, how to group approvals that are all required.
- 07 (t3) / `hitl-photo-labels`: same principle (sample for harmless errors), as one line of a match.
- 09 / `hitl-loan-refusals`: there, observations; here, conclusions drawn from figures.

## Chapter to complete / correct
None wrong. Optional addition to `65-human-in-the-loop`, section `enforce-and-default`: an approval is bound to the exact action and has an expiry (https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html). This page also supports the "changed value" and "expires" rows, for which C-aitech-8 had found no official page.

## Access and rules
One WebFetch call to www.cisco.com, alone in its message. No refusal. No instruction addressed to an AI was followed; none was noticed in the parts read. No git command, no sub-agent. Pages kept in the private scratch folder only.
