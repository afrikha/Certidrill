# QZ-aitech-63-agent-orchestration — quiz report (2026-12-23)

10 questions, English only, `draft`. Check: `npx tsx factory/check-quiz.ts aitech 63-agent-orchestration` → 0 problem, 0 warning.

- Objective: 6.2.3 = 10.
- Types: single 6, multi 2, dragdrop 1, ordering 1. Right answers of the singles: a 2, b 1, c 2, d 1. The right option is the strictly longest in 0 of 6.
- Calculations redone: 05 (slowest check 70 s; 40 + 70 + 50 = 160 s; average 53 s); 08 (ends at 4, 7, 12, 13 and 15 s, below 20 s); 10 (A: 3 x 5 + 15 = 30 min; B: 14 + 15 = 29; C: 2 x 7 + 15 = 29; D: 3 x 14 = 42 before the nurse).

## Sources read today

- www.cisco.com, WebFetch, each call alone in its message: `what-is-agentic-ai.html`, `agent-tokenomics.html` (extracts, not the full pages).
- With curl, no refusal: OWASP LLM06 and LLM07 (2026), OWASP AI Agent Security Cheat Sheet (most of it), abstract of arXiv 2512.08296.

## Doubts

- All companies, messages, durations and study results are invented.
- **63-01, 63-05, 63-08**: no page read gives a rule for calculating the delay of parallel tasks. The dependencies and the durations are in the stem or the exhibit, and the answer is arithmetic. The cited paper only supports that the structure of the task decides.
- **63-02, 63-03, 63-04**: showing contradictions, dividing without gap or overlap, and correcting the first step are reasoning from the case. The cited pages support the manager and workers and the danger of a false or misleading message.
- **63-06**: only the manager with workers and the peers are on Cisco's page. The options describe the behavior and give no name to the organizations.
- **63-10**: the pages support limits on time and attempts, not these values. All the values are in the exhibit.

## Close to the mock-exam bank and to other quizzes

- 63-08 and `aitech-6b-orch-gain-two-seconds`, `aitech-5b-tok-steps-side-by-side`: same kind of calculation. The bank asks for an improvement and for the shortest total; the quiz asks for the order in which the tasks finish.
- 63-10 and `aitech-5b-err-attempts-within-ten-seconds`: both choose a time limit and a number of attempts. Here, parallel or sequential calls and the work of the nurse also decide.
- 63-09 and `aitech-2b-def-address-change`: both check a claim in the source system. The new trap is the valid signature.
- 63-07 and `aitech-6b-orch-reviewer-sees-only-the-sheet`: both show an altered message. The bank asks what the reviewer needs, the quiz who changed the facts.

## Chapter to complete / correct

- Nothing wrong in chapter 63 or in the mock-exam questions of 6.2.3.
- Optional addition, section `rights-and-trust`, after "The receiver verifies who sends it and whether this sender may request the action.": "A valid signature proves the sender, not the right to the action." Source: https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html (section Multi-Agent Security).

## Access and rules

No git command, no sub-agent, no refusal, no instruction found in the pages that was followed. Pages kept in the private scratch folder.
