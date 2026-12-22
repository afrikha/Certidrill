# Q-enauto-5b — question report (2026-12-22)

50 standalone questions in `content/enauto/questions/ai/enauto-5b-*.yaml`, English only, draft: 5.3.1 (25, ids `sr-*`) and 5.4.1 (25, ids `fm-*`).
Types: single 37, multi 8, dragdrop 3, ordering 2. Difficulty: 12 easy, 26 medium, 12 hard. 24 questions have exhibits.
`CERT=enauto npx tsx factory/validate.ts --prefix enauto-5b-` and `content:validate`: 0 problem(s).

## Checks

- Run in memory with FastMCP 4.2.11: input schema with `Context`, `Field` limits, list under `result`, merge and order of combined lifespans, failure in a lifespan, route maps on the five operations of the exhibit, `mount()` with and without namespace, `create_proxy()`, result of `ResponseLimitingMiddleware`, masked `TypeError`, `async def` with a blocking call compared with `def`. `re.match`, `re.search` and `re.fullmatch` were run on the value of the exhibit.
- The other exhibits were not run as complete programs. Nothing was sent to a controller or a device.
- Read as full pages: OWASP (excessive agency, prompt injection, output handling, information disclosure, supply chain, misinformation, consumption), MCP security best practices and tools, FastMCP pages, ThousandEyes MCP server. Read with WebFetch, which extracts passages: Meraki, Catalyst Center, ISE, SD-WAN Manager roles, RFC 7951, RFC 8040, catalystcentersdk quickstart.

## Doubts

- **`perPage` maximum of 1,000** (`fm-meraki-all-pages`): from the docstring of the Meraki Python library; the API page of the operation did not load.
- **401 with an error body** (`fm-unauthorized-empty-list`): from RFC 8040, not observed on IOS XE.
- **Shared secret of Meraki webhooks** (`sr-webhook-starts-agent`): the page says that the secret is optional and can be checked by the receiver. The question assumes that it is configured.
- **ThousandEyes tools** (`sr-instant-tests-units`): the page says that instant tests consume units, but not in which group (read-only or write/delete) the tool is. The question doesn't name the group.
- **OWASP references** are the 2025 pages; the questions use risk names without numbers.
- FastMCP and MCP pages change quickly; titles and behavior are those of 2026-12-22.

## Remark on chapter 53

The table says that `timeout=30.0` "stops the wait of the client" for a synchronous tool. The FastMCP Tools page says that FastMCP waits for the worker thread to finish before it returns the timeout error. The sentence should be corrected; no question depends on it.

## Avoided

IOS XE privilege levels and NACM for agent accounts (doubt 7 of `C-enauto-6`), Catalyst Center `trustCert`, the SD-WAN Manager webhook body, the approval step of the Meraki AI Assistant, and the decisions already tested in `autocor-4b` and `autocor-4c` as far as possible (some themes, such as token passthrough and approval, exist in both banks with different situations).
