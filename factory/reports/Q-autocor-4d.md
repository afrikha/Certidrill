# Q-autocor-4d — AUTOCOR 4.4.1 (conversational agent), 44 questions

Date: 2026-12-22. Files: `content/autocor/questions/ai/autocor-4d-*.yaml` (44, all `status: draft`, English only). The run was cut off by the usage limit after 18 singles and resumed. Those 18 files were kept as written, and the other 26 were added.

- Types: single 32, multi 7 (6 "Choose two.", 1 "Choose three."), dragdrop 3, ordering 2. Difficulty: 11 / 22 / 11 (25 / 50 / 25 %). Exhibits in 14 questions: Python agent code, a tool result, a traceback, an adapter log and a client configuration.
- Checks: `CERT=autocor npx tsx factory/validate.ts --prefix autocor-4d-` → 44 files, 0 problem(s). `npm run content:validate -- --cert autocor --prefix autocor-4d-` → 0 problem(s), 0 warning(s). Every Python exhibit parses (`ast.parse`, run in the scratch folder). No retired product names and no model names in the files. LLM code reads `os.environ["LLM_MODEL"]` through a provider-neutral `chat_completion` adapter.
- Behaviour checked against FastMCP 4.2.10 / MCP SDK 2.4.0 in a scratch venv:
  - the tool-name prefix of a multi-server client (`devices_get_interfaces`);
  - `call_tool(..., raise_on_error=False)` returns `is_error` with the `ToolError` text, and without it the call raises `ToolError`;
  - the masked message `Error calling tool '<name>'`;
  - the default stdio environment allowlist (`HOME`, `LOGNAME`, `PATH`, `SHELL`, `TERM`, `USER`);
  - `call_tool` takes `timeout` in seconds;
  - the `RuntimeError` "Client is not connected. Use the 'async with client:' context manager first."
- References fetched in this session:
  - gofastmcp.com: Client Transports, Calling Tools, The FastMCP Client, Bearer Token Authentication;
  - modelcontextprotocol.io: Build an MCP client, Architecture overview, Client Best Practices (2026-07-28), Tools (spec 2025-11-25);
  - genai.owasp.org: LLM01, LLM06, LLM09, LLM10;
  - developer.cisco.com: the Meraki MCP Server page;
  - docs.python.org: Coroutines and Tasks;
  - rfc-editor.org: RFC 6585.

## Doubts and decisions

1. **Overlap with Q-autocor-4b, written at the same time.**
   - `autocor-4d-loop-turn-limit` ("which control stops endless tool calls": a turn cap) is close to `autocor-4b-loop-no-cap` (risk plus fix on the same situation). Mine also covers the difference between a turn cap and a timeout, and `autocor-4d-call-timeout` covers the opposite case. The FIX pass should check that the two do not test the same decision.
   - Planned questions dropped because 4b or 4c already covered them: Meraki read-only key, the indirect-injection measures, one MCP client per server (`autocor-4c-clients-per-server`) and where to redact secrets (near `autocor-4b-config-to-hosted-llm`).
2. **The chapter and the MCP tutorial differ on memory.** The MCP client tutorial starts a new conversation for each query. Chapter 44 keeps one `history` per session. My questions follow the chapter and state the design in the stem ("reused for every question of a session", "an API that processes only the messages included in each request"). None of them claims that every LLM API is stateless.
3. **A chapter sentence to soften in the FIX pass.** Chapter 44 says "the model cannot request a tool it was never shown, and the loop refuses one anyway". `autocor-4d-execute-allowlist` treats model output as untrusted: filtering the definitions makes such a call unlikely, but only the check when the call is executed guarantees it. The FIX pass could soften the chapter's sentence to "is unlikely to".
4. **Version-sensitive details avoided.** No answer depends on:
   - `input_schema` vs `inputSchema`;
   - the deprecation of string paths;
   - whether an unknown tool is reported as a protocol error or as `is_error`. FastMCP 4.2.10 returns `is_error` with "Unknown tool", while the spec calls it a protocol error. `autocor-4d-dd-error-types` says "According to the MCP specification".
   - which exception a timeout raises;
   - the 2026-07-28 statelessness changes.

   `autocor-4d-many-tools-context` relies on the 2026-07-28 Client Best Practices page (progressive discovery). Its answer is the stable principle: offer only the tools a task needs.
5. **RAG source.** The only fetched source for RAG is OWASP LLM09. No Cisco page on agent RAG was found on the accepted hosts.
