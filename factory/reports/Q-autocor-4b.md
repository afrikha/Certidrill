# Q-autocor-4b — 44 questions, objective 4.2.1 (AUTOCOR, English only)

Date: 2026-12-22. Files: `content/autocor/questions/ai/autocor-4b-*.yaml` (44, all `status: draft`). The run was cut off by a usage limit after 25 singles; it resumed, kept those 25 as they were and wrote the other 19.

- Types: single 32, multi 7 (6 "Choose two.", 1 "Choose three."), dragdrop 3, ordering 2. Difficulty: 11 easy / 22 medium / 11 hard. Positions of single answers: a 8, b 7, c 9, d 8.
- Exhibits: 14 of 44 (FastMCP code, agent loop, request building, validation code, an app configuration, a shell profile, an MCP `tools/call` request, an assistant log). Every Python exhibit was parsed with `ast` in the scratch folder (fragments with `await` wrapped in an `async def`).
- Checks: `CERT=autocor npx tsx factory/validate.ts --prefix autocor-4b-` → 44 files, 0 problem(s); `npm run content:validate -- --cert autocor --prefix autocor-4b-` → 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-22)

OWASP genai.owasp.org: LLM01 Prompt Injection, LLM02 Sensitive Information Disclosure, LLM05 Improper Output Handling, LLM06 Excessive Agency, LLM07 System Prompt Leakage, LLM10 Unbounded Consumption (page titles read from the HTML `<title>`). MCP: docs/tutorials/security/security_best_practices, docs/tutorials/security/local-server-security, specification 2026-07-28 server/tools and basic/transports/streamable-http (same security text as 2025-11-25). FastMCP: servers/auth/authentication, servers/tools, servers/context (`get_http_request` from `fastmcp.server.dependencies`), clients/transports. Cisco: developer.cisco.com/meraki/api-v1/mcp-server/ (read-only key advice). Python: docs.python.org subprocess (security considerations).

## Doubts and decisions

1. **Overlap with other batches.** `autocor-4b-readonly-hint-autoapprove` (annotation trusted by a client that auto-approves read-only tools) is close to `autocor-4c-readonly-hint-patch`, and `autocor-4b-loop-no-cap` (OWASP risk of a loop without a cap) to `autocor-4d-loop-turn-limit`. Mine test the risk interpretation (which risk, which control), not the FastMCP API or the loop code; the FIX pass should check that the two pairs do not test the same decision with the same answer. A planned `mask_error_details` question was dropped because `autocor-4c-masked-keyerror` covers it.
2. **Loopback.** The Streamable HTTP specification says local servers should bind to 127.0.0.1, and the local server guide adds that 127.0.0.1 is not an authentication boundary. `bind-localhost` and `loopback-not-auth` use both statements and agree with chapter 42; chapter 42 could add the second one in a FIX pass.
3. **Environment inheritance.** The MCP guide says a local server "may inherit" the environment, while FastMCP's stdio transport passes only a small allowlist (chapter 44). `per-server-secrets` states in the stem that the host passes the full environment, so the answer does not depend on which client is used.
4. **MCP revision.** Only stable security text is used (tools security considerations, annotations untrusted, Origin/403, localhost binding, token passthrough, scope step-up). The step-up ordering question follows the 2026-07-28 security best practices (union of scopes, precise challenges); it does not name an HTTP status code.
5. **OWASP numbering.** Risk names only, no LLM0x numbers in stems or answers (the 2026 list renumbers them), as chapter 42 does; references point to the 2025 risk pages.
6. **Defensive content.** No injection string appears anywhere: injected text is always described ("text phrased as instructions"), and tool descriptions that steer the agent are described, not quoted. The API key in `sysprompt-api-key` is an obvious placeholder.
7. **Catalyst Center role names** are not used (not found on a Cisco page, see C-autocor-6); stems say "full administrative rights" or "read-only rights".
