# Q-autocor-1f — report (questions, 350-901 AUTOCOR v2.0, objective 1.6.1)

Date: 2026-12-22. 55 questions in `content/autocor/questions/automation/`, prefix `autocor-1f-`, all `status: draft`, English only.

- Types: single 40, multi 9 (8 "Choose two.", 1 "Choose three."), dragdrop 4, ordering 2.
- Difficulty: 14 easy, 27 medium, 14 hard. Single answers: 10 a, 10 b, 10 c, 10 d.
- 21 questions have an exhibit (Python code, HTTP responses, logs, tracebacks, a bulk API `pageInfo`).
- Check: `CERT=autocor npx tsx factory/validate.ts --prefix autocor-1f-` gives 55 files, 0 problem(s). `npm run -s content:validate -- --cert autocor --prefix autocor-1f-` gives 0 problems and 0 warnings.
- The questions follow chapter 16 (`16-rest-api-consumption.en.md`). Names: Catalyst Center, Catalyst SD-WAN Manager 26.2, Meraki Dashboard API v1. DNA Center appears once, only to say that `dnacentersdk` keeps the former name. No model name and no AI content.

## Sources fetched

- developer.cisco.com: Catalyst Center 3.1.6 `authentication/` and `get-device-list/`. SD-WAN Manager 26.2 `authentication/`, `bulk-api/` and `browsing-returned-results-sorting-results-filtering-results-and-rate-limits/`. Meraki `authorization/`, `pagination/` and `rate-limit/`.
- RFC 9110, 6585, 6749 and 6750: full text, read section by section.
- requests.readthedocs.io: Quickstart and Advanced Usage. urllib3.readthedocs.io: Utilities (`Retry` defaults). dnacentersdk.readthedocs.io: Quickstart. docs.python.org: errors tutorial and `email.utils`.
- github.com/meraki/dashboard-api-python: README, `meraki/config.py`, `meraki/__init__.py` and the `getOrganizationDevices` docstring in `meraki/api/organizations.py`.
- Behaviours I tested in a scratch folder with Requests 2.34.2:
  - credentials in `.netrc` replace an `Authorization` header set on the session;
  - headers passed to one request method are not kept by the session;
  - `int()` fails on an HTTP-date `Retry-After`, and `parsedate_to_datetime` parses it;
  - the exception class hierarchy.

## Overlap with other batches

Six of my first drafts tested the same decision, with the same answer, as questions already written by other batches. I replaced them with new questions:

| My draft | Same as | Replaced by |
| --- | --- | --- |
| Meraki SDK `total_pages` | `autocor-1d-mk-total-pages` | `method-headers-lost` |
| Catalyst Center 401 after 60 minutes | `autocor-3f-au-token-401` | `netrc-overrides-bearer` |
| Missing timeout | `autocor-1d-rc-timeout-hang` | `meraki-sdk-no-wait` |
| `verify` with a private CA | `autocor-1d-rc-verify-ca` and `autocor-3f-au-verify-false` | `sdwan-jwt-no-logout` |
| `raise_for_status` | `autocor-1d-rc-raise-for-status` | `meraki-action-batches` |
| Persistent authentication practices | `autocor-3f-au-practices` | `session-benefits` |

The dragdrop `dd-requests-exceptions` still has one element (`resp.json()` on 204) that `autocor-1d-rc-204-json` also tests, inside a different matching item.

## Doubts

1. **SD-WAN Manager concurrent sessions.** The authentication page gives a maximum of 100 concurrent sessions, with the least recently used session invalidated beyond it. The rate-limit page gives "250 concurrent sessions". `sdwan-login-per-call` relies only on the least-recently-used rule and gives no number.
2. **Status codes not documented.** The SD-WAN Manager pages don't give the status code for a missing `X-XSRF-TOKEN`, a rate-limit overrun or a failed session login. The stems say "rejected" or show the HTML body, and no answer depends on a status code. The same goes for the next `startId` of the bulk state API (the example adds 1 to `endId`): the dragdrop names only the mechanism (`startId` and `moreEntries`).
3. **Meraki switch port body.** `meraki-action-batches` uses `{"vlan": 30}` (an integer) in the PUT to `/devices/{serial}/switch/ports/{portId}`. I did not see the JSON type on a page I fetched. The question also assumes that port updates can go into action batches, which the rate-limit page recommends for provisioning without listing the operations. The FIX pass should check both.
4. **Meraki error body.** In `meraki-429-sleep`, the body `{"errors": ["API rate limit exceeded for organization."]}` follows the rate-limit page as WebFetch rendered it; the exact punctuation was not seen in the raw page.
5. **`.netrc` precedence.** It is documented in the Requests Quickstart ("Custom Headers") and I confirmed it locally. The Meraki page only describes the redirect case of the "Missing API key" error.
6. **urllib3 defaults.** I checked them on urllib3.readthedocs.io 2.8.1. That release adds `retry_after_max=21600`, which no question uses.
