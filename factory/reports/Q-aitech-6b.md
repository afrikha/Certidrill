# Q-aitech-6b — questions for 6.2.2, 6.2.3 and 6.3.1 (2026-12-23)

## Result
- 49 files in `content/aitech/questions/agents/`, prefix `aitech-6b-`: 6.2.2 = 13 (`auto-`), 6.2.3 = 16 (`orch-`), 6.3.1 = 20 (`mcp-`). All `draft`, English only.
- Types: single 36, multi 8, dragdrop 3, ordering 2. Difficulty: easy 15, medium 24, hard 10. Exhibits: 17 (35 %), 15 lines at most.
- Correct positions of the `single`: a 8, b 8, c 9, d 11. The correct option is strictly the longest in 1 of 36, strictly the shortest in 7.
- `shuffle: false` on 5 questions whose options have an order (steps, designs, numbers).
- `CERT=aitech npx tsx factory/validate.ts --prefix aitech-6b-`: 0 problem. `content:validate`: 0 problem, 0 warning.
- The work was interrupted once by a usage limit. All 49 files existed; three were then replaced (see "Overlap").

## Sources read
| Page | Read as | Used for |
|---|---|---|
| https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/what-is-an-ai-agent.html | WebFetch extracts | loop, re-planning, manager and workers, delegation without sensitive data, shortcut to a goal |
| https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/what-is-agentic-ai.html | WebFetch extracts | manager and workers, peers, errors that snowball, work resumed after an interruption |
| https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ai-security-reference-architecture.html | WebFetch extracts | task decomposition, reflection, short-term and long-term memory |
| MCP revision 2026-07-28: specification (home, server index, tools, resources, prompts, client elicitation), architecture, server concepts, client concepts | curl, main text (long pages in part) | all of 6.3.1 |
| OWASP LLM 2026: excessive agency, misinformation, unbounded consumption | curl | user context kept across agents, fabricated completion, trust between agents, limits for a run |
| OWASP LLM 2026: prompt injection | curl, passages by keyword | first reference of `mcp-order-hidden-in-a-public-form` |
| https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html | curl | memory by user, autonomy by risk, circuit breakers |
| https://arxiv.org/abs/2512.08296 | curl, abstract only | several agents: gain on divisible tasks, loss on sequential planning |
| https://www.rfc-editor.org/rfc/rfc9110.html | curl, passages on "lost update" | a save based on an old version |

## Figures (invented, recomputed)
- `auto-steps-and-success-rate`: 0.99^12 = 0.886; 0.96^3 = 0.885; 0.98^8 = 0.851; 0.98^5 = 0.904. The stem says independent steps, no correction.
- `orch-gain-two-seconds`: 2 + 9 + 5 = 16; with the route in 6 s, 2 + 7 + 5 = 14; reading in 1 s, 15.
- `orch-night-reports-budget`: 30 x 0.40 = 12 euros; 30 x 1.10 = 33 euros.
- `orch-steps-without-global-limit`: 4 x (8 + 8) + 10 = 74.
- `mcp-count-the-clients`: 2 + 3 = 5. `mcp-replace-twenty-connectors`: 4 x 5 = 20 connectors, 5 servers.

## Doubts
1. **Orchestration has few official pages.** Cisco names managers with workers, and peers. The fixed line, the routing step, the complete task message, the missing part and the transfer limit are design reasoning. The stem gives the deciding facts or rules, and no question asks for the name of a pattern. The Cisco reference is then only near the subject.
2. **Degrees of autonomy**: no level is named. The company's rule is in the stem (`auto-which-action-alone`, `auto-less-freedom-after-update`).
3. **Learning**: `auto-better-after-a-note` says that the model has not changed and shows the search in the notes. No general statement on how agents learn.
4. **Who controls an MCP element**: every stem says who starts the use (model, application, user), as the protocol imposes no interface.
5. **Elicitation by web page** (`mcp-bank-key-in-a-form`): the specification says that this mode may change. Read the page again before publication.
6. **`mcp-order-call-with-approval`**: the stem says that the application has just started and asks for a confirmation. With a list already in cache, the first step would not take place.
7. **`mcp-request-that-fits-the-schema`** tests the reading of a schema. The rules on required fields and lists of values come from JSON Schema, which the MCP page uses without explaining them.

## Overlap to watch
- Replaced: a calculation of the delay of parallel checks (same as `aitech-5b-tok-steps-side-by-side`) by `orch-gain-two-seconds`, which asks which task to speed up; a refused date (same case as `aitech-6c-map-rejected-date`) by `mcp-reply-kept-from-the-model`, which asks who must receive the error; the first false line of a trace (same decision as `aitech-3b-mis-parcel-trace`) by `orch-reviewer-sees-only-the-sheet`, which asks what a reviewing agent must receive.
- `orch-same-four-agents-every-time` is near `aitech-6a-ga-five-hundred-identical-runs`: fixed order conducted by software in both, here among several agents that skip a step.
- `auto-stock-answer-without-call` is near `aitech-6a-ga-room-booked-in-words`: there, no tool exists; here, the tool exists and was not called.
- `auto-two-runs-two-paths` is near `aitech-6a-des-test-result-and-path`: a forbidden path counts as a failure in both.
- `orch-bonus-of-a-colleague` is near `aitech-6a-des-payslip-tool`: one tool there, a chain of agents here.
- `auto-forty-pages-updated` and `aitech-6a-des-address-change-pending` both check the target system.
- Batches 6a and 6c were compared by their stems, the other domains by file name and keyword.

## Chapter to complete / correct
None. No sentence of chapters 61, 63 and 64 was found wrong.

## Access and rules
- Three WebFetch calls to www.cisco.com, each alone in its message. Other sites read with `curl` and its own User-Agent, no refusal.
- The MCP pages carry a line that points readers to an `llms.txt` index: ignored.
- Pages kept in the private scratch folder only. No git command, no sub-agent.
