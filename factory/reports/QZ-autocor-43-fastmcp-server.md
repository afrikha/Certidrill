# QZ-autocor-43-fastmcp-server — end-of-chapter quiz, AUTOCOR chapter 43

`content/autocor/quizzes/43-fastmcp-server.yaml`: 10 questions, `draft`, English only, all for objective 4.3.1. `npx tsx factory/check-quiz.ts autocor 43-fastmcp-server` → 0 problem(s), 0 warning(s).

Types: 1–5 single ×4, multi ×1 (difficulty 1, 1, 2, 2, 2); 6 dragdrop, 7 single, 8 multi (two), 9 ordering, 10 multi (three), all difficulty 3.

## Decisions tested, compared with the mock-exam batch 4c

- New: role of the host (1), `fastmcp list` against `run`, `call` and the Inspector (4), an interface name that the pattern refuses (5), defects that an in-memory test cannot reveal (8), order of the lines printed by a test script (9), a `ToolError` that leaks the device URL in spite of masking (10).
- Closest pairs, to compare in review:
  - 2 and `autocor-4c-dd-primitive-fit` / `autocor-4c-template-param-mismatch` (2 asks which function serves a URI);
  - 3 and `autocor-4c-required-params` / `autocor-4c-tool-name-override` (3 is about parameter descriptions and constraints in the schema);
  - 6 and `autocor-4c-masked-keyerror` / `autocor-4c-toolerror-unknown-device` (6 classifies five failing calls by the stage that stops them);
  - 7 and `autocor-4c-fastmcp-run-main`: same fact (the CLI ignores the `__main__` block), different consequence (a lost visibility control, not the transport);
  - 8 and `autocor-4c-stdio-print` / `autocor-4c-jwt-audience` (8 asks what the test method can see).

## Verified

- Pages of gofastmcp.com, modelcontextprotocol.io and requests.readthedocs.io fetched on 2026-12-22; titles come from the HTML `<title>`.
- The Python exhibits of questions 2, 3, 5, 6, 9 and 10 were extracted from the quiz file and run with FastMCP 4.2.10; device answers were simulated. Every outcome matches the answer key, including the five printed lines of question 9.
- Question 7: an equivalent file was started both ways over HTTP. `python` hides the write tool, `fastmcp run` lists it. With the call at the top level, `fastmcp run` hides the write tool too.
- Question 4: `list`, `call` and `run` were run; the Inspector was not started.
- Question 8: an in-memory call succeeded without a token on a server with a `JWTVerifier`, and a tool that prints did not disturb the session.

## Points to know

- Question 3 depends on docstring parameter descriptions (FastMCP 3.2.4 and later), so its stem says "FastMCP 4".
- Question 6, disabled tool: FastMCP returns "Unknown tool" as a result with `isError: true`, while the specification lists it as a protocol error. The outcome is worded so that no answer depends on this difference.
- Question 10, last option: no waiting test was run. The absence of a default timeout is documented by both FastMCP and Requests. The text of the `HTTPError` is given in the stem, because the page cited does not show the URL part.

## Chapter

- Section "Constrained parameters": the pattern `^[A-Za-z]+[0-9/.]+$` refuses `Port-channel10`, a valid IOS XE name (question 5 uses this). Either say so in the chapter, or allow the hyphen (`^[A-Za-z-]+[0-9/.]+$`) and then change the exhibit of question 5 at the same time.
- Section "Transports, running": add the consequence of the ignored `__main__` block: visibility rules placed in it are lost with `fastmcp run` (https://gofastmcp.com/docs/cli/running).
- Section "Errors": input validation messages are also sent when masking is on (https://gofastmcp.com/docs/servers/tools). The chapter names only `ToolError`.
- The points already listed in `FIX-autocor-bank-ai-2.md` (script passed as a `Path`, unknown tool name) are unchanged; no answer depends on them.

No error found in the 4c mock-exam questions.
