# C-aitech-8 — course report (2026-12-23)

Chapters written, English only, in `content/aitech/course/chapters/`:

- `64-model-context-protocol.en.md` (6.3.1)
- `65-human-in-the-loop.en.md` (6.4.1)
- `66-data-mapping.en.md` (6.5.1)

Check: `npx tsx factory/check-cert.ts aitech 64-model-context-protocol 65-human-in-the-loop 66-data-mapping` → `course problems (your chapters): 0`. Each chapter is under 2,200 words (`wc -w`).

## Sources read

| Chapter | Point | Source |
|---|---|---|
| 64 | Three primitives and who controls each | https://modelcontextprotocol.io/specification/2026-07-28/server/index |
| 64 | Host, client, server; one client per server; local and remote; elicitation is a client feature; tool call path; database example | https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture |
| 64 | Protocol can't enforce its security principles; user consent; descriptions untrusted unless trusted server | https://modelcontextprotocol.io/specification/2026-07-28 |
| 64, 66 | Human able to refuse a call, inputs shown before the call, duties of server and client, input and output schemas, tool execution errors that let the model correct itself, name unique within one server | https://modelcontextprotocol.io/specification/2026-07-28/server/tools |
| 64 | Resources application-driven; prompts chosen by the user, content defined by the server | https://modelcontextprotocol.io/specification/2026-07-28/server/resources and https://modelcontextprotocol.io/specification/2026-07-28/server/prompts |
| 64 | Elicitation: accept, decline, cancel; no password, key or payment credentials in a form; web page mode | https://modelcontextprotocol.io/specification/2026-07-28/client/elicitation |
| 65 | In the loop, on the loop | https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/what-is-agentic-ai.html and https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/what-is-an-ai-agent.html (extracts returned by WebFetch) |
| 65 | Approval gates in a network workflow | https://blogs.cisco.com/learning/beyond-the-chatbot-how-agentic-frameworks-change-network-engineering |
| 65 | Approval of high-impact actions, automatic approval of reversible ones, control in logic and not in the model | https://genai.owasp.org/llm2026/llm032026-excessive-agency/ |
| 65, 66 | Exact action shown rather than a summary, approval fatigue, outside content + sensitive data + action, valid schema with harmful content | https://genai.owasp.org/llm2026/llm012026-prompt-injection/ |
| 65 | Automation bias; override, reverse, stop (high-risk systems) | https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14 |
| 66 | JSON value types (no date), no leading zeros, exact whole numbers up to 2^53 - 1 | https://datatracker.ietf.org/doc/html/rfc8259 |
| 66 | Local offset: 18:50:00-04:00 = 22:50:00Z; unqualified local time | https://datatracker.ietf.org/doc/html/rfc3339 |

Figures recomputed: 3 × 3 = 9 connectors; 400 × 1.5 = 600 min; 80 × 1.5 = 120 min; 5 % of 320 = 16, × 1.5 = 24 min; total 144 min; 12 × 24 = 288; 125,000 cents = 1,250 euros; 2 April 2027 is a Friday.

## Doubts (no question may depend on them)

- **6.5.1 has no official definition.** "Mapping" (which field feeds which) and "transformation" (how the value changes) are the chapter's working definitions. Don't ask for the difference between the two words: show a fault in the data.
- **Model or code (66).** The sharing of the work is design reasoning, not a sourced rule. The stem must give the deciding fact (fixed rule and volume, or free text; an observed variation).
- **The five layers of checks (66), the five patterns and the four sorting questions (65)** are the chapter's own grouping. Never ask for their number, name or order.
- **In / on the loop.** Cisco opposes them; other documents use "human-in-the-loop" for every form of oversight. The stem says what the person does and when.
- **Rule for an agent with outside content, sensitive data and actions.** OWASP asks for approval of each action in that case and quotes a private company's rule. Don't name the rule; describe the three abilities.
- **No answer means no action, a changed value needs a new approval, autonomy extended on evidence (65)**: sound design, no official page quoted. State the policy in the stem.
- **Who controls a primitive (64)** is the intended design: the protocol imposes no interface, and an application may even include resources from the model's selection. The stem must say who triggers the use.
- **Elicitation by web page (64)**: the specification says that this mode may change. Test only "no password in a form".
- **A tool that only reads (64)**: a file can be offered as a tool or as a resource. The stem must give the control clue.

## Chapter to complete / correct

None known. The chapters refer to 23, 25, 31, 32, 42, 43, 53, 54 and 62, written at the same time by other agents: the correction pass checks that each one treats the subject named.

## Access and rules

- www.cisco.com: two WebFetch calls, each alone in its message. Other sites read with `curl` and its own User-Agent, all answered 200.
- The MCP pages carry a line that points readers to an `llms.txt` index: ignored.
- No git command, no sub-agent, `course.yaml` not edited; pages kept in the private scratch folder only.
