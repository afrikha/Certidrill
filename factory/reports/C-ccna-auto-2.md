# C-ccna-auto-2 — CCNA Automation course, chapters 21, 22, 23, 31 (English only)

Written (all `status: draft` via course.yaml, untouched):

| Chapter | Objectives | Prose words (code excluded) |
|---|---|---|
| `content/ccna-auto/course/chapters/21-rest-requests-responses.en.md` | 2.1.1, 2.6.1, 2.8.1 | ~1,900 |
| `content/ccna-auto/course/chapters/22-response-codes-authentication.en.md` | 2.4.1, 2.5.1, 2.7.1 | ~1,720 |
| `content/ccna-auto/course/chapters/23-python-requests-webhooks.en.md` | 2.2.1, 2.3.1, 2.9.1 | ~1,390 |
| `content/ccna-auto/course/chapters/31-sdks-devnet-resources.en.md` | 3.1.1, 3.7.1 | ~1,420 |

Checks: `npx tsx factory/check-cert.ts ccna-auto 21-… 22-… 23-… 31-…` gives 0 problems for these chapters; `npm run content:validate -- --cert ccna-auto --course --chapters …` gives `0 problem(s)`. No links in the chapters (no references added; course.yaml was not edited).

## Sources checked (2026-12-08)

- requests Quickstart (requests.readthedocs.io): `params`, `json=` sets `Content-Type` and `data=json.dumps()` does not, `r.json()` raising `requests.exceptions.JSONDecodeError`, `raise_for_status()`, case-insensitive headers, no default timeout, exception classes, `auth=` overriding an `Authorization` header.
- documentation.meraki.com "Cisco Meraki Dashboard API": enabled by default, where keys are generated, `Authorization: Bearer`, base URL, ten calls per second per organization, `429` + `Retry-After`.
- Meraki pagination (developer.cisco.com/meraki/api-v1/pagination/, through search results: the page answers 404 to the fetch tool): RFC 5988 `Link` header with first/prev/next/last, `perPage`, `startingAfter`, `endingBefore`.
- Meraki Python library: GitHub README and `meraki/config.py` (defaults: `MERAKI_DASHBOARD_API_KEY`, `WAIT_ON_RATE_LIMIT = True`, `OUTPUT_LOG = True`, base URL), `meraki/exceptions.py` (`APIError` with `status`, `reason`, `message`); `total_pages="all"` or `-1`, default one page (from search results quoting the SDK docstring).
- Catalyst Center: cisco.com tech note 222190 "Use Catalyst Center APIs with Python" (token endpoint, Basic auth, `{"Token": ...}`, `X-Auth-Token`, valid one hour); Platform User Guide 2.3.7 "Developer Toolkit" (`202` body includes a task ID and URL; all PUT, POST and DELETE requests have a task-based response); DevNet search results (`executionId`, `executionStatusUrl` in 3.1.x; expired token gives `401`).
- catalystcentersdk documentation (readthedocs): `from catalystcentersdk import api`, `CatalystCenterAPI(username, password, base_url, version, verify)`, environment variables, automatic token regeneration, `devices.get_device_list(family=...)`, `.response`.
- WebexPythonSDK quickstart (webexcommunity.github.io): `WebexAPI()`, `WEBEX_ACCESS_TOKEN`, `rooms.list()` paging generator, `memberships.create(roomId=, personId=)`, `ApiError` attributes, `RateLimitError.retry_after`; old `webexteamssdk` used `WEBEX_TEAMS_ACCESS_TOKEN` (search results).
- Webex webhooks: developer.webex.com pages render with JavaScript only, so facts come from search results quoting them: `X-Spark-Signature` = HMAC-SHA1 of the raw body when a secret is set, `X-Webex-Signature` SHA-256/512 for supported types, message payload without text (fetch `GET /messages/{id}`), filters `roomId`, `roomType`, `personId`, `mentionedPeople`.
- NX-API JSON-RPC (Nexus programmability guides, through search results): `/ins`, `application/json-rpc`, `jsonrpc: "2.0"`, method `cli`, `params` with `cmd` and `version`.
- DevNet: developer.cisco.com home page (resources), Sandbox page (free, always-on vs on-demand, up to seven days, extendable), DevNet Sandbox docs via search (always-on shared, some read-only; reservations private with full admin access, VPN with Cisco Secure Client), DevNet Support docs via search (case-based support only for listed APIs, business hours; all APIs supported through the forums). `developer.cisco.com/site/support/` now redirects to the Cisco Community DevNet area.

## Doubts and choices

- **Webex signature encoding**: the chapter's Python check compares a hex HMAC-SHA1 digest (`hexdigest()`) with `X-Spark-Signature`. The hex encoding is how Webex examples do it, but the official pages could not be fetched (JavaScript only).
- **Webex details left out (not verified)**: firehose webhooks (`resource`/`event` = `all`), automatic disabling of webhooks after delivery failures, personal access token lifetime (12 hours in my memory). `POST /v1/messages` returning `200` (not `201`) is stated from memory of the API reference.
- **Meraki**: `meraki.APIError` used at package level (the class is defined in `meraki/exceptions.py`; the top-level re-export is from memory of the README examples). The library's `MAXIMUM_RETRIES` default (5 in current `config.py`) is version-dependent, so the chapter gives no number. The Meraki create-network example shows `201` without a `Location` header (whether Meraki sends `Location` was not verified). A general per-IP rate limit (100/s) was not confirmed on the pages fetched; left out.
- **Catalyst Center SDK**: the older `dnacentersdk`/`DNACenterAPI` package is not mentioned (not confirmed on the pages fetched). The token-response example of an asynchronous call uses the classic `{"response": {"taskId", "url"}, "version": "1.0"}` shape; newer releases use `executionId`/`executionStatusUrl`, which the chapter also mentions. The device-list pagination by `offset`/`limit` and Webex paging by `max` + `Link` are from memory.
- **Status codes**: definitions follow RFC 9110 (422 named "Unprocessable Content") and RFC 6585 (429); written from knowledge of the RFCs, not fetched this session.
- **REST constraints**: Fielding's six constraints (code on demand optional) written from knowledge; the dissertation's host is not an accepted reference host, and no chapter cites it.
- The profile's "Out of scope: Python language trivia" was respected: Python appears only as API-client code.
