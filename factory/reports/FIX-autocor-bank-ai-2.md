# FIX-autocor-bank-ai-2 — batches 4b, 4c, 4d (132 questions, domain `ai`)

Date: 2026-12-22. All 132 questions were read against chapters 42, 43 and 44. Every file stays `status: draft`; ids, objectives, types and difficulties are unchanged. `npm run -s content:validate -- --cert autocor` → 0 problem(s), 0 warning(s).

Behaviour was reproduced with FastMCP 4.2.10 / MCP SDK 2.4.0 in a scratch venv. Every Python exhibit was parsed with `ast`; logs, configuration extracts and exhibits that mix code with output were read by eye.

## Points to settle first

- **readonly-hint pair**: same decision (the annotation enforces nothing). `autocor-4c-readonly-hint-patch` is rewritten; 4b is unchanged.
- **loop pair**: same decision (cap the tool turns). `autocor-4d-loop-turn-limit` is rewritten; 4b is unchanged.
- **Unknown-tool error**: both MCP revisions list it as a protocol error; FastMCP 4.2.10 returned `isError: true` with "Unknown tool". Only `autocor-4d-dd-error-types` uses the case, and its stem says "According to the MCP specification". Its explanation now says that a library can deviate.
- **MCP revisions**: the tools page is the same in 2025-11-25 and 2026-07-28 for everything the questions use (error types, client and server obligations, untrusted annotations). The 4d references now point to 2026-07-28, like 4b and 4c.
- **`Client("file.py")`**: deprecated in FastMCP 4. It no longer appears as an option; `autocor-4d-untrusted-transport` says that the behaviour is deprecated but still active, and its answer does not depend on it.
- **Chapter 44 sentence**: wrong as written, see the last section. The questions were already right.

## Questions rewritten (same decision tested twice)

| File | Duplicate of | New decision | Source |
|---|---|---|---|
| autocor-4c-readonly-hint-patch | 4b-readonly-hint-autoapprove | Which hint is false for a tool that PATCHes a description (`readOnlyHint`, not `idempotentHint`) | https://modelcontextprotocol.io/specification/2026-07-28/schema |
| autocor-4d-loop-turn-limit | 4b-loop-no-cap | Why the function returns `None` when the limit is reached | https://modelcontextprotocol.io/docs/develop/build-client |
| autocor-4b-jwt-audience | 4c-jwt-audience | A valid token does not protect against an authorized agent steered by injected text | https://gofastmcp.com/docs/servers/auth/authentication, https://genai.owasp.org/llmrisk/llm062025-excessive-agency/ |
| autocor-4b-ping-shell | 4a-code-shell-true | Shell already removed; the target still has to be validated against the allowed network | https://genai.owasp.org/llmrisk/llm052025-improper-output-handling/, https://docs.python.org/3/library/subprocess.html |
| autocor-4c-local-http-hardening | 4b-bind-localhost, 4b-origin-403 | What changes when a stdio server is moved to HTTP | https://gofastmcp.com/docs/deployment/running-server |
| autocor-4c-raise-on-error | 4d-raise-on-error | A test that passes although the tool fails (remove `raise_on_error=False`) | https://gofastmcp.com/docs/clients/tools |
| autocor-4c-order-tool-call-flow | 4d-ord-loop | Order of events on the server side of a tool call | https://gofastmcp.com/docs/servers/tools |
| autocor-4c-schema-sources | 4c-required-params | `Literal` and `Enum` list the allowed values in the schema (schemas printed and compared) | https://gofastmcp.com/docs/servers/tools |
| autocor-4d-transport-local-stdio | 4b-stdio-local | HTTP client against a server started with `run()` (error text reproduced) | https://gofastmcp.com/docs/deployment/running-server |

## Questions corrected

- autocor-4b-multi-consumption: option a was the turn cap, already in 4b-loop-no-cap; now an input size limit. https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/
- autocor-4b-origin-403: explanation limited to the 400 case common to both revisions. https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http
- autocor-4b-multi-harden-server, autocor-4b-token-passthrough: exhibits shortened (20 and 17 lines before; 15 at most in the profile).
- autocor-4b-multi-redact, autocor-4c-dict-result-content, autocor-4c-prompt-single-message: a switch port or VLAN was shown on router R1; now SW1.
- autocor-4c-client-in-memory: option a uses `Client(Path(...))`. https://gofastmcp.com/docs/clients/transports
- autocor-4c-order-build-test: the distractor "point the Inspector at the URL" is a documented way to test an HTTP server, so it was defensible; replaced by a hand-written schema. https://gofastmcp.com/docs/cli/running
- autocor-4c-primitive-wrapped: "structured content must be a JSON object" is not true in the 2026-07-28 revision; the explanation now describes FastMCP's wrapping only. https://modelcontextprotocol.io/specification/2026-07-28/server/tools
- autocor-4c-put-replaces-entry: explanation mentions the mandatory `type` leaf (`mandatory true` in the module). https://www.rfc-editor.org/rfc/rfc8343.txt
- autocor-4d-model-switch-multi: option a repeated 4d-model-config; now a neutral message format, next to the single adapter.
- autocor-4d-loop-result-dropped: log lines cut at 40 characters, as `output[:40]` does.
- autocor-4d-first-call-only, autocor-4d-history-reset, autocor-4d-tool-call-id: `GigabitEthernet1` was asked on switch SW1; now router R2.
- autocor-4d-dd-error-types, autocor-4d-untrusted-transport: explanations completed (see above).
- 4d references: full page titles, read from the HTML `<title>`; 4d multi stems end with "(Choose two.)" / "(Choose three.)" like 4b and 4c.

## Not confirmed / left as is

- autocor-4c-client-in-memory, autocor-4d-test-stub and autocor-4d-stdio-env all mention the in-memory client, for different decisions: kept.
- autocor-4b-scope-minimization and autocor-4b-order-scope-stepup use the same guidance, one for the choice and one for the sequence: kept.
- autocor-4c-put-replaces-entry and autocor-4e-restconf-put-replace both test PUT against PATCH, on different targets (one entry, whole container) and objectives: kept.
- The "Choose two." form varies between the other AUTOCOR batches, with or without parentheses; not harmonised outside this scope.
- FastMCP 4 refuses, with HTTP 421, a proxied `Host` header on a loopback server unless `allowed_hosts` is set (reproduced, and the setting is documented). No question uses it, because it is specific to a version.

## For FIX-autocor-course

1. Chapter 44, "Read it step by step", item 1: "the model cannot request a tool it was never shown, and the loop refuses one anyway if it does." → "the model is unlikely to request a tool it was never shown, but its reply is untrusted text, so the loop checks the name and refuses any tool outside the allowlist." Source: https://genai.owasp.org/llmrisk/llm052025-improper-output-handling/
2. Chapter 43, "Testing the server": "connects to a server object in memory, a script over stdio or a URL over HTTP" → add that the script is passed as a `Path`; a bare string path is deprecated in FastMCP 4 (chapter 44 already says so). Source: https://gofastmcp.com/docs/clients/transports
3. Chapter 43, "Errors": "protocol errors (JSON-RPC errors, such as an unknown tool name)" → add that this is the specification's classification, and that FastMCP 4 returns an unknown tool as a result with `isError: true` (observed on 4.2.10). Source: https://modelcontextprotocol.io/specification/2026-07-28/server/tools
4. Chapter 42, MCP risks table, row `host="0.0.0.0"`: add that 127.0.0.1 is not an authentication boundary (other local processes and, through the browser, websites can reach the port), which autocor-4b-loopback-not-auth tests. Source: https://modelcontextprotocol.io/docs/tutorials/security/local-server-security
