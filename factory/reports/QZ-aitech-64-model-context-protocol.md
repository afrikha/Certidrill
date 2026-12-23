# QZ-aitech-64-model-context-protocol — report (2026-12-23)

`content/aitech/quizzes/64-model-context-protocol.yaml`: 10 questions, all 6.3.1. `check-quiz`: 0 problem, 0 warning.

- Types: single 5, multi 3, dragdrop 1, ordering 1. Difficulty 1, 1, 2, 2, 2, then 3 five times.
- Answers of the `single`: c, a, d, b, c. The right option is strictly the longest in none of them.

| Position | Decision |
|---|---|
| 01 | role of the program placed in front of a system |
| 02 | a function that only reads, called by the model |
| 03 | two tools with the same description |
| 04 | a server on the same machine as the application |
| 05 | what an elicitation window must show |
| 06 | new tool of a supplier's server held back until its review |
| 07 | which part was at fault in an incident |
| 08 | path of a call in which the server asks for a missing value |
| 09 | wrong types in the plan of a server |
| 10 | which data reached the outside server and the model provider |

## Sources read
- MCP revision 2026-07-28 (`curl`, passages by keyword): specification home, architecture, server overview, tools, resources, prompts, client elicitation; documentation "Architecture overview" and "Understanding MCP servers".
- https://genai.owasp.org/llm2026/llm032026-excessive-agency/ (text): minimum of tools, authorization in logic.

## Doubts
- 06: the pages say that the client obtains the list, that the application gives it to the model, and that the tools offered should be the minimum necessary. A reviewed list held by the application is a design that follows from this; no page describes it word for word. The stem gives the requirements that exclude the other options.
- 07: each fault is described so that the other parts did their work. The case of the user (t4) says who typed the wrong date.
- 08: the revision 2026-07-28 carries the answer of the user in a new request of the client. The question says only "the client passes the time to the server".
- 10: the stem says that the outside model receives the whole context. That a server doesn't see the conversation is a design principle of the architecture page; the exhibit shows the arguments that were sent.

## Neighbors in the bank
- 02 / `mcp-price-list-in-each-conversation`: there, a resource to replace; here, "only reads" doesn't exclude a tool.
- 05 / `mcp-window-closed-without-choice`: there, what the server does with a closed window; here, what the client displays.
- 08 / `mcp-order-call-with-approval`: there, a confirmation before the call; here, a missing value and elicitation after it.
- 09 / `mcp-match-need-feature`: there, needs to match; here, faults to find in a plan.
- 10 / `mcp-personal-data-in-a-search`: there, how to stop the data; here, who received what.

## Chapter to complete / correct
None wrong. Optional addition to `64-model-context-protocol`, section `host-client-server`: a server receives only what it needs, not the whole conversation, and can't see into other servers (https://modelcontextprotocol.io/specification/2026-07-28/architecture). The chapter only implies it with the path of a call.

## Access and rules
No refusal. The MCP pages carry a line that points readers to an `llms.txt` index: ignored. No git command, no sub-agent. Pages kept in the private scratch folder only.
