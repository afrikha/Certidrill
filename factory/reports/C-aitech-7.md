# C-aitech-7 — course report (2026-12-23)

## Files written

| Chapter | Objectives | Words (`wc -w`) |
|---|---|---|
| `content/aitech/course/chapters/55-code-quality.en.md` | 5.5.1, 5.5.2, 5.5.3 | 2,178 |
| `content/aitech/course/chapters/61-generative-agentic-autonomy.en.md` | 6.1.1, 6.2.2 | 2,144 |
| `content/aitech/course/chapters/62-agent-design.en.md` | 6.2.1 | 2,082 |
| `content/aitech/course/chapters/63-agent-orchestration.en.md` | 6.2.3 | 2,115 |

Check: `npx tsx factory/check-cert.ts aitech 55-… 61-… 62-… 63-…` → 0 problem for these chapters. 55 has only 22 words left before the limit of 2,200: the correction pass must cut before it adds.

## Sources

`CT/` = https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ (read with WebFetch, so as extracts: open the page before quoting it).

| Point | Chapter | Source |
|---|---|---|
| Debugging with execution results and an explanation of the code | 55 | https://arxiv.org/abs/2304.05128 (abstract) |
| Catch specific exceptions, let unexpected ones propagate | 55 | https://docs.python.org/3/tutorial/errors.html |
| General message to the user, details on the server | 55 | https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html |
| What must not be logged | 55 | https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html |
| Idempotent operations and automatic retry | 55 | https://www.rfc-editor.org/rfc/rfc9110.html (Idempotent Methods) |
| "Too many requests", waiting time given by the service | 55 | https://www.rfc-editor.org/rfc/rfc6585.html |
| Documenting old code first, reviewed by experts; a person approves each change | 55 | https://blogs.cisco.com/cisco-devnet/ai-first-sdlc-rebuilding-pubhub-part-2 (names commercial tools: not repeated) |
| Invented packages, wrong code, fabricated task completion (backup), identity "verified" by another agent | 55, 61, 63 | https://genai.owasp.org/llm2026/llm072026-misinformation/ |
| Passive and active AI, think / act / learn, manager and workers, shortcut to the goal, orphaned agents | 61, 62, 63 | `CT/what-is-an-ai-agent.html` |
| Manager and workers, peers as equals, an error that snowballs, cost of several steps | 61, 63 | `CT/what-is-agentic-ai.html` |
| Planning, memory (short, long), tools, authentication between agents, keys out of the model | 62, 63 | `CT/ai-security-reference-architecture.html` |
| More tokens for an agent, loops | 61, 62 | `CT/agent-tokenomics.html` |
| Functionality, permission, autonomy; user context kept across chained calls; logs and rate limits only reduce the damage | 62, 63 | https://genai.owasp.org/llm2026/llm032026-excessive-agency/ |
| Limits on steps, time and cost; detection of loops | 62, 63 | https://genai.owasp.org/llm2026/llm062026-unbounded-consumption/ |
| Memory separation and expiry, trust between agents, circuit breakers | 62, 63 | https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html |
| Several agents: better on a task that divides, worse on sequential planning; errors spread more without central checks | 63 | https://arxiv.org/abs/2512.08296 (abstract) |

Figures recomputed: 0.95 to the power 10 = 0.599; 4 + 6 + 5 + 3 = 18 s; 6 + 3 = 9 s; 5 agents × 10 steps = 50. The Python function of 55 was run: it gives the error shown (the file name and line layout of the trace are shortened).

## Doubts (no question may depend on them)

- **Degrees of autonomy (61)**: suggest / prepare / act within limits / act and report is a teaching scale of ours, said so in the text. No official page defines levels. Describe what the system does; never ask for the name of a degree.
- **Names of the patterns (63)**: only "manager and workers" and "peers as equals" are on Cisco's page. "Fixed order", "parallel" and "routing" are common descriptions, not Cisco terms. The case must describe the behavior. Weak points in that table are reasoning.
- **Orchestrator as ordinary software or as an agent (63)**: Cisco doesn't oppose the two. State in the stem that the order never changes, or that it varies.
- **Learning (61)**: Cisco says agents learn from past interactions without explaining how. The chapter's "using feedback isn't retraining" describes the loop. The stem must say what is kept (memory, note, correction).
- **One agent or several (63)**: the study is an abstract with controlled tests, not a rule. The case must give the independence of the parts, the separate rights or the measured result.
- **Debugging and documentation (55)**: no official page lists what to give to an assistant or says that code shows "what" and not "why". It is reasoning: the stem must show the missing evidence or the invented reason.
- **Growing wait between attempts**: not checked on an accepted page (the Meraki page needs JavaScript and was not opened in a browser). The chapter says only "a wait between attempts".
- **Independence of the steps**: the calculation 0.95 to the power 10 holds only if the stem states independent steps and no correction.
- **In / on the loop**: left to chapter 65.

## Chapter to complete / correct

None known. `references: []` in `course.yaml` is still empty for the four chapters: the table above gives candidates (file not edited).

## Access and rules

- www.cisco.com: four WebFetch calls, each alone in its message. No `curl` on that site.
- Other sites: `curl` with its own User-Agent, all answered 200, no refusal.
- No git command, no sub-agent. Pages kept in the private scratch folder only. Two helper files (a text converter and the small Python test) were created beside that folder, inside the session scratchpad, and deleted.
- A page of `modelcontextprotocol.io` (server/tools, downloaded but not used) carries a line that points AI agents to an `llms.txt` index: ignored.
