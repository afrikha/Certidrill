# FIX-aitech-course-51-66 — correction pass, chapters 51 to 66 and their quizzes (2026-12-23)

Read in full: the 11 chapters, their 110 quiz questions, the reports C-aitech-6 to 8, Q-aitech-5*/6*, QZ-aitech-5*/6*, FIX-aitech-bank-workflow and FIX-aitech-bank-agents. No report names a false sentence in these chapters. 5 chapters and 1 quiz changed, all still `draft`, no bank question changed.

## Changed files

| File | Change | Source |
|---|---|---|
| `55-code-quality` | Cut first (two introductory sentences shortened), then: retry only the step that failed, not the payment made before it (used by `aitech-5b-err-order-sent-twice`); an overloaded service may also say how long to wait (used by `aitech-5b-err-match-reaction`) | https://www.rfc-editor.org/rfc/rfc9110.html (Idempotent Methods; 503 and Retry-After) |
| `62-agent-design`, tools | Several small calls can pass a limit together: the software checks the total for the case (orchestrator note; quiz 62-10) | https://genai.owasp.org/llm2026/llm032026-excessive-agency/ (thresholds on the cumulative value of a parameter) |
| `63-agent-orchestration`, rights-and-trust | A valid signature proves the sender, not the right to the action (orchestrator note; quiz 63-09) | https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html (Multi-Agent Security) |
| `63-agent-orchestration`, failures-and-limits | After a change to one agent, test the whole chain again (orchestrator note; `aitech-6b-orch-same-four-agents-every-time`) | same page, section 9: security tests after material changes. Applying it to quality is reasoning |
| `64-model-context-protocol`, host-client-server | The server receives the call, not the whole conversation (orchestrator note; quiz 64-10) | https://modelcontextprotocol.io/specification/2026-07-28/architecture |
| `64-model-context-protocol`, path of a call | The host can hold back tools that nobody has reviewed (quiz 64-06 rests on it) | https://genai.owasp.org/llm2026/llm032026-excessive-agency/ (offer only the necessary tools) ; architecture page (the host enforces the security boundaries) |
| `65-human-in-the-loop`, enforce-and-default and key points | An approval is valid only for the exact action or plan shown, once, for a limited time (orchestrator note; quizzes 65-03 and 65-08) | https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html (approval bound to the exact action, with an expiry, consumed once) |
| quiz `52-code-generation-prototypes`, question 7 | The stem said that the four functions run without an error message, but the server refuses the first one. Now: "run on the developer's computer" | stem only |

## Read and left unchanged

- Chapters 51, 52, 53, 54, 61 and 66: nothing to correct, and their references to other chapters lead to the subject named.
- Cisco statements read again (WebFetch extracts): 53 (uptime and drift quote, word for word; step limits; trace), 51 (templates and tool definitions under version control), 54 (history as the largest hidden cost, reasoning quality, cost per completed task), 61 to 63 and 65 (passive AI, think / act / learn, error that snowballs, orphaned agents, delegation without sensitive data, in and on the loop): confirmed.
- Quiz questions listed in the QZ reports as resting on a deduction: the rule, the measures or the facts that decide are already in the stem or the exhibit, or the chapter teaches the point.

## Not confirmed / left as is

- No official page lists what AI does in deployment (51), gives a rule for keeping or rebuilding a prototype (52), or defines data mapping (66). The chapters present these points as practice, and the questions give the deciding facts.
- The degrees of autonomy (61), the names of the patterns (63), the five patterns (65) and the layers of checks (66) are the course's own grouping.
- 65: approving a plan once is the course's practice. The page read binds an approval to an exact action.
- `course.yaml` still has `references: []` for these chapters. The C reports propose pages; the file is outside this task.

## Priority for the human review

- 64: elicitation by web page may change in a later MCP revision. Read the page again before publication.
- 65: the new sentence on the validity of an approval, next to "approve a plan once" in the section on fatigue.

## Checks and access

- `check-cert aitech`: 0 problem. `check-quiz aitech`: 0 problem, 0 warning. `content:validate -- --cert aitech`: 0 problem, 0 warning. The longest chapter has 2,186 words.
- www.cisco.com: 4 WebFetch calls, each alone in its message. Other sites with `curl`, all 200, no refusal. No git command, no sub-agent.
