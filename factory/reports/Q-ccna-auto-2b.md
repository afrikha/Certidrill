# Q-ccna-auto-2b — CCNA Automation questions, domain `apis` (2.3.1, 2.4.1)

50 standalone questions in `content/ccna-auto/questions/apis/`, prefix `ccnaauto-2b-`, English only, `status: draft`.

| Objective | Count | single | multi | dragdrop | ordering | easy / medium / hard |
|---|---|---|---|---|---|---|
| 2.3.1 | 25 | 18 | 4 | 1 | 2 | 7 / 13 / 5 |
| 2.4.1 | 25 | 19 | 4 | 2 | 0 | 8 / 12 / 5 |
| Total | 50 | 37 | 8 | 3 | 2 | 15 / 25 / 10 |

Exhibits (`text` blocks: HTTP exchanges, logs, Python, tracebacks, JSON) in 16 questions. Correct single positions: a 10, b 10, c 8, d 9. No NOTE sentence (all or nothing).

Check: `CERT=ccna-auto npx tsx factory/validate.ts --prefix ccnaauto-2b-` gives `50 files, 0 problem(s)`; `npm run content:validate -- --cert ccna-auto --prefix ccnaauto-2b-` gives 0 problems, 0 warnings.

## Sources fetched (2026-12-08)

- documentation.meraki.com "How to Use the Cisco Meraki Dashboard API" (the old General_Administration URL redirects to it): ten calls per second per organization (also across organizations), claim endpoints 10 requests per 5 minutes per IP with `429` + `Retry-After`, `Authorization: Bearer`, version in the URL, regional base URLs, 404 rather than 403 for a missing or incorrect key, 404 from database sync latency (retry after 2–3 minutes), opaque string identifiers, PUT idempotent / POST non-idempotent, redirects (302 for GET, 307/308 otherwise; store the URL after a GET on the organization), 201 / 204 examples, read-only admins get 403 on non-GET.
- developer.webex.com "REST API Basics" (`/messaging/docs/basics`): RFC 5988 `Link` pagination (only `rel="next"` guaranteed, `max` capped at the endpoint maximum, empty pages with a next link), 100 MB per attachment, anti-malware scanning (423 + Retry-After, 410 infected, 428 + `allow=unscannable`), around 300 requests per minute, limits shared per user, workload recommendations, response code table, partial failures as 200 with an `errors` object.
- RFC 9110 (status code classes and definitions, 471 example, Retry-After forms, Location, Allow, WWW-Authenticate, If-Match / 412, idempotent methods), RFC 6585 (428, 429, 431), RFC 8288 (obsoletes RFC 5988), RFC 8040 (POST 201 + Location / 409, PUT 201 / 204, DELETE 204, 406 / 415). Fetched as `.txt` from www.rfc-editor.org, referenced as the `.html` page.
- requests "Advanced Usage" (requests.readthedocs.io/en/latest): `r.links`, no default timeout, (connect, read) tuple, no retries by default and `Retry` + `HTTPAdapter`, `proxies` per scheme, `verify` and `REQUESTS_CA_BUNDLE`.

## Doubts and choices

- **Meraki 401 vs 404 for a bad key.** The same Meraki page says the API "returns 404 (rather than 403)" for a missing or incorrect API key, and its error table lists "401: Unauthorized — Invalid API key". No question depends on which one Meraki sends; `ccnaauto-2b-404-hides-existence` quotes only the 404 sentence as an illustration of RFC 9110's hiding rule.
- **Webex reference title.** The HTML `<title>` of the page is the generic "Webex Messaging | Webex for Developers"; the references use the page heading "REST API Basics". `developer.webex.com/docs/basics` redirects to `/meeting/docs/basics`; the messaging variant (same content) is used.
- **requests reference title** includes the version ("Advanced Usage — Requests 2.34.2 documentation") while the URL is `/en/latest/`: the title will drift with new releases.
- **developer.cisco.com Meraki pages** (rate-limit, pagination, getting-started) answer 404 to non-JavaScript fetches; nothing in the batch relies on them. Meraki pagination specifics (`perPage`, `startingAfter`) were therefore left out; the matching question uses a generic Link-header situation with RFC 8288 as reference.
- **Catalyst Center** left out: the tech note cited by the course report could not be located by URL, so no Catalyst Center token, task or pagination fact is used.
- **Exhibit details adapted.** `ccnaauto-2b-webex-follow-next-link` elides the next-link query string (`...`); `ccnaauto-2b-requests-links-next` shortens the documentation's example Link URL (the docs show `&before&after=...`). The 280-second Retry-After in `ccnaauto-2b-meraki-claim-rate-limit` and the ETag values are invented illustrations.
- **422 vs 400.** `ccnaauto-2b-422-semantic-error` asks for the RFC 9110 definition; its explanation notes that many APIs (Meraki included) answer 400 for such errors.
- **Overlap with batch 2a.** `ccnaauto-2a-meraki-region-base` (2.1.1, China base URL) and the Canada target of `ccnaauto-2b-constraint-client-practice` (2.3.1) touch the same Meraki regional-URL fact with different decisions; `ccnaauto-2a-meraki-delete-admin` builds the DELETE request, while `ccnaauto-2b-204-meraki-delete` interprets its 204.
