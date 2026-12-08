# QZ-ccna-auto-31-sdks-devnet-resources — report

File: `content/ccna-auto/quizzes/31-sdks-devnet-resources.yaml` (10 questions, English only). `npx tsx factory/check-quiz.ts ccna-auto 31-sdks-devnet-resources` → 0 problem(s), 0 warning(s).

## Coverage

| Pos. | Objective | Type | Difficulty | Point tested |
|---|---|---|---|---|
| 1 | 3.1.1 | single | 1 | Meraki asynchronous client (`meraki.aio.AsyncDashboardAPI`) |
| 2 | 3.7.1 | single | 1 | Code Exchange for curated MCP server projects |
| 3 | 3.1.1 | multi (2 of 5) | 2 | What an SDK costs (dependency, missing methods for newer operations) |
| 4 | 3.1.1 | single | 2 | Doc extract → `dashboard.wireless.updateNetworkWirelessSsid(net_id, "3", ...)` (scope = tag, not path start) |
| 5 | 3.7.1 | multi (2 of 5) | 2 | API documentation + on-demand sandbox (vs always-on) |
| 6 | 3.1.1 | dragdrop | 3 | `DashboardAPI` arguments: `output_log`, `suppress_logging`, `wait_on_rate_limit`, `api_key` |
| 7 | 3.7.1 | single | 3 | AI assistant plan: which step is wrong (always-on sandbox for a held 4-day test) |
| 8 | 3.1.1 | single | 3 | Missing key → `APIKeyError` in the constructor, not caught by `except meraki.APIError` |
| 9 | 3.1.1 | multi (2 of 5) | 3 | Code review: `err.status_code` (should be `err.status`) and attribute access on dicts |
| 10 | 3.1.1 | single | 3 | Unknown keyword silently dropped by the generated method (`body_params` filter, `validate_kwargs` off) |

Mock-exam questions of 3.1.1 and 3.7.1 (37 files) were read; the quiz avoids their decisions where possible. 3.7.1 is heavily covered by the bank (every resource is already the answer of at least one question), so the three 3.7.1 items use other angles (MCP projects, docs + reserved sandbox pair, evaluating an assistant's plan); some overlap of underlying facts (always-on vs reserved) is unavoidable.

## Sources fetched

- github.com/meraki/dashboard-api-python (README), `meraki/config.py`, `meraki/__init__.py`, `meraki/exceptions.py`, `meraki/api/wireless.py` (also read raw: `meraki/session/base.py`, `sync.py`, `api/organizations.py`).
- documentation.meraki.com "How to Use the Cisco Meraki Dashboard API".
- developer.cisco.com home page, `/site/sandbox/`, `/codeexchange/`.
- cisco.com tech note "Use Catalyst Center APIs with Python".

## Doubts, unverified facts, problems found

1. **Webex SDK and Catalyst Center SDK left out of the quiz.** `webexpythonsdk.readthedocs.io` returns 404 (root and quickstart), and the chapter's own source (webexcommunity.github.io, catalystcentersdk.readthedocs.io) is not an accepted reference host. The quiz therefore tests the SDK objective on the Meraki library only. Suggest adding `webexcommunity.github.io` and `catalystcentersdk.readthedocs.io` to `lib/vendors.ts` (cisco).
2. **Mock-exam references that do not support their facts.** The cisco.com tech note "Use Catalyst Center APIs with Python" (`222190-use-catalyst-center-apis-with-python.html`) covers only raw `requests` calls: it does not mention the Python SDK, `CatalystCenterAPI`, `verify=`, `custom_caller`, environment variables, token renewal by the SDK or `.response`. The questions `ccnaauto-3a-sdk-cc-verify`, `-cc-custom-caller`, `-cc-env-multi`, `-cc-token-renewal`, `-cc-response` and `-credentials-dd` cite it for SDK facts. Likewise "How to Use the Cisco Meraki Dashboard API" (documentation.meraki.com) does not mention the Python library or pagination, but it is the only reference of nine Meraki SDK questions (`-meraki-*`, `-sdk-vs-requests-multi`). Better reference: github.com/meraki/dashboard-api-python (accepted host path).
3. **Meraki API reference URLs are dead.** `https://developer.cisco.com/meraki/api-v1/get-organization-networks/` (used 3 times in the repository) and other `/meraki/api-v1/...` pages return 404 today.
4. **DevNet support page redirects.** `developer.cisco.com/site/support/` now answers 301 to `community.cisco.com/t5/devnet/...` (the Cisco Community DevNet area). The chapter's "case-based developer support for listed APIs, business hours" and the mock questions `ccnaauto-3c-dn-support-case` and `-forums-unlisted-api` could not be verified on a fetched page and may be out of date. The quiz does not test support.
5. **Sandbox facts.** The Sandbox page confirms: always-on open right away (no wait, no setup); on-demand reserved "for yourself" for the hours or days needed, up to seven days, extendable, can be ended early; every sandbox provisioned with credentials and APIs; "Free, in your browser". It does not say that always-on sandboxes are shared or read-only, nor that reservations need a VPN with Cisco Secure Client (chapter claims from search results). "In your browser" suggests VPN access may no longer be the norm; the quiz avoids both points and words the always-on vs reserved distinction as "held for yourself".
6. **Meraki library scope rule.** Mock explanations (`-meraki-all-networks`, `-meraki-query-kwargs`) say a method's scope is where the path starts. In the library, the scope follows the operation's tag: `updateNetworkWirelessSsid` (`PUT /networks/{networkId}/wireless/ssids/{number}`) is in `wireless`, not `networks`. Those two answers stay correct, but the stated rule is misleading; the chapter does not state it.
7. **Library changes worth adding to the chapter.** The current library uses `httpx` and adds "smart flow" (proactive per-organization throttling at 9 requests per second, on by default), `validate_kwargs` (off by default; unknown keywords are silently dropped otherwise) and `simulate` (POST/PUT/DELETE not sent). Regional base URLs exist (`api.meraki.ca`, `api.meraki.cn`, `api.meraki.in`, `api.gov-meraki.com`). `use_iterator_for_get_pages` exists. Only `validate_kwargs` behaviour is used (Q10, shown in the exhibit).
8. **Q9/Q10 response fields.** That SSID objects contain `number` and `name`, and that the SSID update returns the updated SSID JSON, come from the API's known behaviour; the official Meraki API reference pages could not be fetched (404).
