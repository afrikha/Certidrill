# Q-dcnauto-5b — 45 questions (5.2.1: 23, 5.3.1: 22)

Check: `CERT=dcnauto npx tsx factory/validate.ts --prefix dcnauto-5b-` → `45 files, 0 problem(s)`.
Types: single 32, multi 8, dragdrop 3, ordering 2. Difficulty: 11 easy, 23 medium, 11 hard. 17 questions have exhibits. The correct option is the longest one in 7 of the 32 `single` questions; positions a, b, c, d: 8 each.

## How the examples were checked

- Run in the private scratch folder: the substitution script (`sec-redaction-misses`), the command gate (`sec-gate-default-interface`), the NX-API request builder (`sec-nxapi-separator`), the Base64 header (`sec-basic-auth-trace`), the FastMCP tool with a test client and a simulated `send_show` (`int-nxapi-tool-check`), and the certificate error (`int-nd-certificate-san`: local HTTPS server with a test CA, `curl --connect-to` for the address 192.0.2.50; the output is wrapped on two lines).
- Not run: anything on a switch, an APIC or a Nexus Dashboard cluster. The logs of agents, the approval page, the event list and the count comparison are invented scenarios. The NX-OS configuration of `int-nxos-role-union` follows the syntax of the guide.

## Doubts

1. `int-order-change-ticket`: the change control page describes the ticket workflow in the GUI. It says that REST deployments without a ticket are refused, but doesn't describe how a REST client attaches a change to a ticket. The question gives the roles and asks only for the order. The page also says that tickets of a Network Admin are approved automatically; the stem therefore gives the agent the Designer role.
2. `int-nd-max-records`: "100 records if `max` is absent" comes from the page of release 4.3.1. The exhibit gives the clue (exactly 100 for three fabrics), so the number isn't asked from memory. That the endpoint list is one of the paginated tools is my reading of the page.
3. `int-oob-change-lost`: the return of the MTU to 1500 follows from the compliance page (pending differences that remove out-of-band changes); not reproduced.
4. `sec-redaction-misses`: the 10.6(x) BGP chapter says that the password is stored in type 3 form (3DES), in the part on peer-session templates. The TACACS+ chapter calls type 7 "encrypted"; that these forms are recoverable is general knowledge, not a sentence of the page.
5. `sec-nxapi-separator`: that NX-OS accepts `no feature bgp` directly after `name` in one request was not tested on a switch.

No question on: the default state of NX-API, the name of the Nexus Dashboard MCP summary tool, the `type` value of the client entry, or the absence of an MCP server supported by Cisco for APIC or NX-OS.

## Access

No site refused access. www.cisco.com was read only with WebFetch, one Cisco page per message. One of them (user accounts and RBAC) was in the same message as calls to modelcontextprotocol.io, which the "one call per message" rule excludes if it is read strictly; the others were alone, or with a local command. Two titles of genai.owasp.org were read with `curl`.

## Chapter to complete / correct

No sentence found wrong. Facts used by the questions and absent from the chapters:

- **52-ai-agents-integration**, section `writes`, after "Review, pipeline, dry run, history: nothing new to build": add change control of Nexus Dashboard (deployments from the GUI or the REST API only through an approved ticket) and the roles Designer, Approver and Support Engineer. Sources: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/using-change-control-rollback.html and https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/configuring-users-and-security.html
- **52-ai-agents-integration**, section `nexus-dashboard`, after the sentence on `time_now`: add that the paginated tools return 100 records without `max` (up to 10,000). Source: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/working-with-mcp-server.html
- **52-ai-agents-integration**, section `permissions`: "NX-OS: `network-operator` role": add that a permit of one role has priority over a deny of another role of the same user. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/security/cisco-nexus-9000-series-nx-os-security-configuration-guide-release-106x/m-configuring-user-accounts-and-rbac.html
- **52-ai-agents-integration**, section `mcp`: add that a tool name is unique only inside one server, so a client that combines servers adds a prefix. Source: https://modelcontextprotocol.io/specification/2026-07-28/server/tools
- **51-ai-assisted-code-risks**, section `solution-risks`: the table omits LLM07 (system prompt leakage) and LLM08 (vector and embedding weaknesses). Sources: https://genai.owasp.org/llmrisk/llm072025-system-prompt-leakage/ and https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/
- **51-ai-assisted-code-risks**, section `gate`: add that NX-API separates commands with ` ; `, so a value from a model can contain a second command. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-nx-api-cli.html
