# QZ-dcnauto-52-ai-agents-integration — 10 questions (5.3.1), 2026-12-22

Check: `npx tsx factory/check-quiz.ts dcnauto 52-ai-agents-integration` → 0 problem(s), 0 warning(s).
Types: single 6, multi 2, dragdrop 1, ordering 1. Difficulty: 1, 1, 2, 2, 2, then 3 five times. The correct option is the longest in 2 of 6 `single` questions (52-03, 52-09 by tie).

## How the facts were checked

- 52-09: both versions of the server were run with FastMCP, a test client and a simulated `send_config`. With the tools of the exhibit, a list different from the prepared one is sent. With an identifier of a stored change, the call is refused before the approval, and then sends the stored commands. No switch was used.
- Pages opened today: MCP specification 2026-07-28 (tools, transports, authorization) and security best practices; Nexus Dashboard 4.3.1, MCP server page and users and security page (www.cisco.com); OWASP LLM06.

## Doubts

- 52-05: the page on users calls `observer` "primarily a read-only user". The part of the page that was read doesn't describe API keys; the MCP page says that the rights are those of the user who owns the key. The question doesn't mention the audit log.
- 52-06: the exhibit omits the `type` entry on purpose (unsettled point of the pipeline). `rejectUnauthorized` comes from Cisco's sample, and the page asks not to disable the validation in production.
- 52-07: the three designs for changes come from the chapter. They are a recommendation of the course, not a Cisco classification; the stem gives the criterion.
- 52-08: the page recommends the summary, then the details, and describes `time_now` as the tool for relative periods. The complete order also rests on the message flow of the MCP specification. The conversation was not run against Nexus Dashboard.
- 52-10: the roles `read-all` and `network-operator` come from the chapter and from the mock-exam questions; their Cisco pages were not reopened today.

No question on the unsettled points of the pipeline (name of the summary tool, `type` value, MCP server supported by Cisco for APIC or NX-OS). In 52-08, the tool names are given by the options. No site refused access.

## Chapter to complete / correct

No error found in the chapter or in the mock-exam questions of 5.3.1. Possible additions to `52-ai-agents-integration.en.md`:

- Section `writes`, table row "**Execute after approval** | A tool prepares the change and shows the exact difference; a person approves; a second tool applies **that** change": add that the second tool must receive only the identifier of the stored and approved change, never the commands again. https://modelcontextprotocol.io/specification/2026-07-28/server/tools (part "Stateful Tools")
- Section `nexus-dashboard`, table "Question of the operator | Tool": add the sequence `time_now`, summary, then `get_nd_anomaly_details` with the identifier of the anomaly. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/working-with-mcp-server.html
