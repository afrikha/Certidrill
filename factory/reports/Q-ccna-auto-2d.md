# Q-ccna-auto-2d — CCNA Automation questions, domain `apis`, objectives 2.7.1, 2.8.1, 2.9.1

72 standalone questions, English only, `status: draft`, in `content/ccna-auto/questions/apis/ccnaauto-2d-*.yaml`.

| Objective | Count | single | multi | dragdrop | ordering | easy / medium / hard |
|---|---|---|---|---|---|---|
| 2.7.1 Authentication (Basic, custom token, API keys) | 24 | 17 | 4 | 2 | 1 | 6 / 12 / 6 |
| 2.8.1 API styles (REST, RPC, sync, async) | 24 | 17 | 4 | 2 | 1 | 8 / 12 / 4 |
| 2.9.1 Python requests | 24 | 18 | 4 | 1 | 1 | 8 / 12 / 4 |
| Total | 72 | 52 | 12 | 5 | 3 | 22 / 36 / 14 (30 / 50 / 20 %) |

Single answers spread evenly (13 each on a, b, c, d). 23 questions carry an exhibit (curl or HTTP exchange, Python, JSON, NETCONF XML).

Check: `CERT=ccna-auto npx tsx factory/validate.ts --prefix ccnaauto-2d-` gives `72 files, 0 problem(s)`; `npm run content:validate -- --cert ccna-auto --prefix ccnaauto-2d-` gives `0 problem(s), 0 warning(s)`.

Before writing I read the 2b questions on objective 2.3.1, which were in the folder when I started (timeouts, timeout tuple, Link/`r.links`, Retry-After, retry adapter, Meraki rate limit and sync-latency 404). None of my questions tests those decisions.

## Sources fetched (2026-12-08)

- requests: Quickstart, Authentication and Advanced Usage pages (requests.readthedocs.io). Facts used: `params` drops `None` and repeats list keys; `data=` string vs `json=`; `json()` raises `JSONDecodeError` on 204; `raise_for_status()`; case-insensitive headers; `ConnectionError`/`HTTPError`/`Timeout`, all subclasses of `RequestException`; `auth=` overrides `Authorization` set in `headers=`; Session header merging, pooling, method-level values not persisted; `verify` with a CA bundle path; `cert=` for client certificates; blocking I/O; AuthBase `__call__`. The URL encoding, exception classes, `r.ok` and the `TypeError` message were also checked by running requests 2.34.2 locally, without network access.
- RFC 7617 (Basic), RFC 6750 (Bearer: definition, `invalid_token` 401, `insufficient_scope` 403, `invalid_request` 400, TLS), RFC 9110 (202, 201, 204), RFC 6241 (NETCONF RPC model, `message-id`, connection-oriented, SSH mandatory), RFC 8040 (RESTCONF methods vs NETCONF operations, POST = create or invoke operation, media types).
- documentation.meraki.com "How to Use the Cisco Meraki Dashboard API": `Authorization: Bearer`, key shown once, inherits admin permissions, read-only admins GET only (403 otherwise), two keys per profile, keys do not expire, API enabled by default, **404 rather than 403 for a missing or incorrect key**.
- cisco.com tech note 222190 "Use Catalyst Center APIs with Python": token API, `{"Token": ...}`, `X-Auth-Token`, one-hour validity, `{"response": [...]}` list shape.
- Nexus 9000 NX-OS Programmability Guide 10.6(x), NX-API CLI: POST to `/ins`, `application/json-rpc`, method `cli`, Basic credentials in the header, `nxapi_auth` cookie that expires after 600 seconds.
- IOS XE 17.12 Programmability Configuration Guide, RESTCONF: stateless, method table (POST "Create or Operations"), media types, AAA privilege 15, PUT/PATCH answered with 204 and POST with 201 in the examples.
- OWASP REST Security Cheat Sheet: no keys in URLs, 401 vs 403 for keys.

## Doubts and choices

- **Catalyst Center asynchronous tasks** (`async-cc-task-poll`, `async-202-failed-task`, partly `async-indicators-multi`): the fetch tool gets 404 from developer.cisco.com. The facts come from search results that quote the Catalyst Center "Asynchronous Operations" and API Quickstart pages: a 202 carries a task ID and a URL, a task can fail after a 202, and PUT/POST/DELETE are task-based. The exact field names `taskId` and `url` and the path `/api/v1/task/{id}` in the exhibit match the course chapter 21, but I could not open the official page to check them. These questions cite RFC 9110 (202 semantics), not a Catalyst Center page. The discovery path `/dna/intent/api/v1/discovery` is from memory → FIX: check it on developer.cisco.com.
- **Meraki missing key = 404**: the Meraki page says the API "returns 404 (rather than 403)" for a missing or incorrect key. Course chapter 22 gives `401` as the usual code for a missing or wrong key, which is right in general but not for Meraki → FIX course: add the Meraki exception to chapter 22. The page documents `Retry-After` only for the stricter claim endpoints, so no 2d question depends on Meraki sending `Retry-After`.
- **REST constraints** (`rest-constraints-match`, `rest-stateless`, `stateless-scaling`, `rest-vs-rpc-caching`): Fielding's dissertation is not on an accepted host. The questions cite the IOS XE RESTCONF page (which says RESTCONF is stateless) and RFC 9110, and neither describes the six constraints. Better reference wanted if a host is added.
- **JSON-RPC error object** (`rpc-200-error-body`): the exhibit is a fictional internal service, so the question claims no Cisco HTTP behaviour. The code `-32601 Method not found` is the JSON-RPC 2.0 spec value, from memory, because jsonrpc.org is not an accepted host. The reference is the NX-API page, which shows JSON-RPC requests and an error object (`-32004`), but does not cover this exact case.
- **Webex**: `py-webex-bearer-missing` relies on `Authorization: Bearer <token>` and the `text` field of `POST /v1/messages`, which I know well but could not open (developer.webex.com only renders with JavaScript). It cites RFC 6750.
- **Catalyst Center token path**: the tech note's text gives `POST /dna/system/api/v1/auth/token`, but its code sample uses the older `/api/system/v1/auth/token`. The questions use the `/dna/system/...` path. A distractor in `nxapi-session-cookie` mentions the older path as a Catalyst Center path.
- **Meraki URL**: the questions cite the canonical URL that the 2b batch also uses. I fetched the older `General_Administration/...` URL, which serves the same page ("How to Use the Cisco Meraki Dashboard API").
- **RESTCONF authentication**: the IOS XE page requires AAA authentication and shows `curl -u` but does not name "HTTP Basic". The questions say "user name and password of an AAA account, which curl -u sends as Basic".
