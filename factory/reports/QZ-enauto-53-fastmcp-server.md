# QZ-enauto-53-fastmcp-server — quiz report (2026-12-22)

10 questions, all 5.4.1. Difficulty 1, 1, 2, 2, 2, then 3 for positions 6 to 10. Types: single 5 (01–03, 05, 06), multi 3 (04 and 09 with two answers, 10 with three), ordering 1 (07), dragdrop 1 (08, explanations reusable). `check-quiz.ts`: 0 problem(s), 0 warning(s).

## Sources

- gofastmcp.com and modelcontextprotocol.io (specification 2026-07-28): the cited pages were downloaded as Markdown and searched for the relevant passages, not read from start to end. The Catalyst Center "Authentication" and Meraki "Get Organization Devices Availabilities" pages were read with WebFetch, which gives extracts.
- Paths of question 08: from the package `catalystcentersdk` 3.2.3.0.5, not from the API pages.

## Checked by running (FastMCP 4.2.11, in memory unless stated)

- 03: `ConnectTimeout` and `RuntimeError` masked, text of `ToolError` sent. Option c (`str(exc)`) follows from this, it was not run.
- 05: an `httpx2.Auth` object that renews `X-Auth-Token` after a 401, with a simulated API. The token expiry was not observed on a controller.
- 06 to 10: the exhibits were extracted from the quiz file and run with stub clients. For 08, each rule was added in turn to see which one decides.
- 10: the shared value was also observed with a simplified server and two clients over Streamable HTTP (default and stateless), and the separate values over stdio. `async def` was run with one client only.
- Nothing was sent to a device, to Catalyst Center or to Meraki.

## Doubts

- 04: the FastMCP page recommends authentication for remote servers and puts TLS in the reverse proxy; the 20 users are the scenario's.
- 07: how an application lets the model ask for a resource depends on the application, so the stem states it.
- 09: whether a client skips the confirmation depends on the client; the option says "can".
- FastMCP and MCP pages change quickly: titles and behavior are those of 2026-12-22.

Avoided: `timeout=` on a synchronous tool (known error in the chapter), IOS XE privilege and NACM for the agent account, the results of the Catalyst Center issues API.

## Chapter 53, for the course task

- `controller-tools`: `issues.issues()` calls `GET /dna/intent/api/v1/issues`. The docstring of `catalystcentersdk` 3.2.3.0.5 says that it is deprecated since Catalyst Center 3.2.1, with `GET /dna/data/api/v1/assuranceIssues` and `POST /dna/data/api/v1/assuranceIssues/query` as alternatives. It also says that, without a site ID, the API returns the global issues of the site Global, so "List active Catalyst Center Assurance issues of one priority" may promise too much. Several mock-exam questions use the same call. To be checked on DevNet.
- `composition`: `mask_error_details=True` on a parent server doesn't cover a mounted server. When run, the parent logged a warning and the client received the text of the child's exception. Each mounted server needs the option. Worth one sentence.
- `test`: `test_all_tools_read_only` "detects a write tool that somebody adds without review" only if the tool has no `readOnlyHint` or an honest one. Question 09 uses this limit. A comparison with a list of approved names is stronger.
- `iosxe-tool`, `timeout=30.0`: already reported in `FIX-enauto-bank-ai.md`, not used.

## Mock-exam questions

The 25 questions of 5.4.1 were read, no wrong answer found. Closest pairs, with different decisions: 02 and `fm-dd-symptom-cause` (safe statement; cause of the symptom), 03 and `fm-unauthorized-empty-list` (which exception and which text; hidden 401), 07 and `fm-order-start-to-request` (recovery after a refusal; start of the server), 08 and `fm-openapi-default-rule` (order of four rules; missing exclusion), 10 and `fm-client-per-call` (what must not be in the lifespan; what must).

## Incident

A `pip download fastmcp` was run by mistake from the repository root and wrote 61 `.whl` files there at 11:17:39. They were moved within a minute to the task's scratch directory after a check that no other `.whl` file was present. Another agent's `git status` at that moment could have shown them. No other file was touched.
