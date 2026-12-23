A SOAR action, an enrichment script and a SIEM connector are all clients of a REST API. Four topics look at the same HTTP exchange from different sides: the limits a client must respect (4.6), the code it receives (4.7), the parts of the response (4.8) and the way it proves its identity (4.9). Exam items show an exchange or a few log lines and ask what happened, who must act, and what the client should do next.

<!-- section: http-exchange | objectives: 4.8.1 -->
## Reading an HTTP exchange

```text
POST /v1/blocklist HTTP/1.1
Host: fw-api.example.net
Authorization: Bearer eyJhbGciO...
Content-Type: application/json
Accept: application/json

{"address": "198.51.100.23", "expires_in_hours": 72}

HTTP/1.1 201 Created
Date: Mon, 14 Dec 2026 02:31:07 GMT
Content-Type: application/json
Location: /v1/blocklist/8812
X-Request-ID: 5f0c2b7e

{"id": 8812, "address": "198.51.100.23", "state": "pending_deployment"}
```

| Part | Role | Read it for |
| --- | --- | --- |
| Status line | Version, **response code**, reason phrase | The general result. Programs use the code; the phrase is only for people, and HTTP/2 doesn't send it |
| Headers | Metadata, one `Name: value` per line; names aren't case-sensitive | Format, length, limits, location, authentication, trace identifier |
| Empty line | End of the headers | Everything after it is the body |
| Body | The data, or the explanation of the error | The object's real state; may be absent |

Headers worth knowing:

| Response header | Meaning |
| --- | --- |
| `Content-Type` | Format of the body: parse JSON only if it says so. `application/problem+json` is an error whose `type` identifies the problem |
| `Content-Length` | Size of the body. Fewer bytes received = incomplete response |
| `Age`, `Cache-Control` | Seconds since a cached response was generated; what a cache may keep |
| `ETag` | Version of the object. Send it back in `If-Match` to change only this version |
| `Location` | URL of the created resource (201), or where to go (3xx) |
| `Retry-After` | How long to wait: a number of **seconds**, or an HTTP **date** |
| `WWW-Authenticate` | Authentication scheme expected, sent with a 401 |
| `Allow` | Methods the resource supports, sent with a 405 |
| `Link` | Often the next page of a list (`rel="next"`) |
| `X-RateLimit-...` | Quota information; names and units depend on the vendor |

In the exchange above, 201 **proves** that the API created entry 8812. It **doesn't prove** that traffic is blocked: the body says `pending_deployment`. The next step is to read `/v1/blocklist/8812` until its state changes, and to keep `X-Request-ID` for a possible support case. Compare the fields with the request too: some APIs ignore an unknown field and apply a default value.

> **Exam trap.** The code, the headers and the body can seem to disagree. A 200 whose body contains `"status": "failed"` means that the HTTP request worked and the action didn't. A 200 with `Content-Type: text/html` is probably a login page. An HTML error can come from a proxy or gateway that answered in place of the API: the text and the `Server` header often show who answered. Check the three parts, in this order.

<!-- section: response-codes | objectives: 4.7.1 -->
## Response codes: what they mean and who acts

| Code | Meaning | What the client does |
| --- | --- | --- |
| 200 OK | Success, usually with a body | Read the body |
| 201 Created | A resource was created | Keep its identifier |
| 202 Accepted | Accepted, **not finished**, might still fail | Poll the task or status URL |
| 204 No Content | Success, no body | Don't parse JSON |
| 301, 302, 307, 308 | Another URL | Follow `Location`; correct the configured URL. After a 301 or 302, a client may change `POST` into `GET`; 307 and 308 forbid it |
| 304 Not Modified | The cached copy is still good | Use the cache |
| 400 Bad Request | Malformed request or parameter | Correct it; don't resend it as it is |
| 401 Unauthorized | Credentials missing, invalid or expired | Get a new token, retry **once** |
| 403 Forbidden | Understood and refused, usually insufficient rights | Change the role or scope, not the password |
| 404 Not Found | No such resource, or the server won't say that it exists | Check the path, the version, the identifier, then the rights |
| 405 Method Not Allowed | Resource exists, wrong method | Read `Allow` |
| 407 Proxy Authentication Required | The **proxy** wants credentials, not the API | Send `Proxy-Authorization` |
| 408 Request Timeout | The server didn't receive the complete request in time | Send it again |
| 409 Conflict | Conflicts with the current state, for example already exists | Read the current state, then decide |
| 412 Precondition Failed | The object changed since you read it (`If-Match`) | Read it again, then redo the change |
| 413 Content Too Large | The body exceeds the server's limit | Send smaller batches |
| 415 Unsupported Media Type | Format of the body not accepted | Correct `Content-Type` |
| 422 Unprocessable Content | Correct syntax, unusable content | Correct the values |
| 429 Too Many Requests | Rate limit exceeded | Wait (`Retry-After`), then slow down |
| 500 Internal Server Error | Unexpected failure of the server | Retry later with care; report it |
| 502 Bad Gateway | A gateway received an **invalid** answer from the server behind it | Retry with backoff |
| 503 Service Unavailable | Overload or maintenance | Wait (`Retry-After` if present) |
| 504 Gateway Timeout | A gateway received **no answer in time** | Check whether the action happened, then retry |

A client treats a code that it doesn't know like the x00 code of its class: 471 like 400. RFC 9110 lets a server answer 404 instead of 403 to hide a resource. So a 404 on an object that a colleague can open may be a permission problem.

Vendors also have their own logic. The Splunk HTTP Event Collector, which receives events for the SIEM, answers 401 with `Invalid authorization`, but **403** with `Invalid token` or `Token disabled`: here a 403 is about the token itself. The product documentation wins over the general table.

> **Exam trap.** 401 is about **identity**, 403 about **permission**. Renewing the token fixes an expired session, never a missing role. And RFC 9110 says that a client should not automatically repeat a refused request with the same credentials.

> **Exam trap.** No code at all (DNS failure, connection refused, TLS error, client timeout) isn't a 5xx. The request may never have reached the API: check the network path, the proxy and the certificate.

<!-- section: constraints | objectives: 4.6.1 -->
## Constraints: rate, time and size

Read three limits in the API documentation before you design an integration.

**Rate limits.** The server counts requests per period, per client, per token, per address or per organization. The Meraki Dashboard API, for example, allows 10 requests per second per organization, with a short burst, and 100 per second per source address. Above that, it answers 429 with `Retry-After`. RFC 6585 says that a 429 response **may** include this header, so your client needs a rule for when it is absent. An API can also limit the requests that run **at the same time**, often with the same 429: read the body to know which limit you reached.

**Timeouts.** A client waits for the connection, then for the answer, and gives up. The read timeout of `requests` measures the time **without data**, not the total duration: a server that sends a few bytes regularly never reaches it. Two consequences:

- With no timeout, one silent server blocks the whole playbook.
- When the client gives up on a `POST`, the server may have done the work. **Unknown** isn't **failed**.

**Payload.** The body has a maximum size, a required format and mandatory fields. In the other direction, long lists are cut into **pages**. An unread second page causes no error, only missing alerts.

| Symptom | Cause | Correction |
| --- | --- | --- |
| 429 every hour, when all playbooks start | Requests grouped in time | Spread the schedules, cache the answers, use a shared queue |
| 429 while enriching 5,000 addresses one by one | One call per item | Bulk endpoint, cache, remove duplicates first |
| 413 on an upload of indicators | Body too large | Split into batches |
| Exactly 100 alerts every day | First page only | Follow the pages to the end |
| Client timeout on a large search | The result takes too long | Asynchronous job (202 and polling), shorter time range |
| Duplicate tickets after an outage | `POST` repeated after a timeout | Search first, or use the API's idempotency key if it has one |

Pagination has several forms: page number and size, offset and limit, a cursor returned by the server, or a `Link` header. The Splunk SOAR API, for example, numbers pages from **0** and returns `count` (all records), `num_pages` and `data`. With `page_size=100`:

```json
{"count": 240, "num_pages": 3, "data": [{"id": 901, "name": "Suspicious logon", "severity": "high"}]}
```

A script that starts at page 1 loses the first 100 containers here. One that stops after page 1 loses the last 40. Another loss: a script that closes alerts while it pages through the **open** ones moves the rest up, so the next offset skips some. Read all the pages first, then act.

> **Exam trap.** Raising the timeout doesn't fix a 429, and slowing down doesn't fix a 413. Match the correction to the constraint: rate, time or size.

<!-- section: retry-logic | objectives: 4.6.1, 4.7.1 -->
## Deciding whether to retry

Two questions decide: can the same request succeed later, and is it safe to send it twice?

| Answer | Retry? |
| --- | --- |
| 429, 503 | Yes, after `Retry-After`, otherwise with exponential backoff |
| 500, 502, 504, client timeout | Yes for idempotent methods; check the state first for a `POST` |
| 401 | Once, with a new token |
| 400, 403, 404, 405, 407, 412, 413, 415, 422 | No: the same request gets the same answer |

RFC 9110 calls a method **idempotent** when several identical requests have the same intended effect as one: `GET`, `HEAD`, `OPTIONS`, `TRACE`, `PUT` and `DELETE`. `POST` isn't, unless the API guarantees it.

```python
def get_json(session, url, params=None, tries=5):
    for attempt in range(tries):
        r = session.get(url, params=params, timeout=(3.05, 30))
        if r.status_code not in (429, 500, 502, 503, 504):
            r.raise_for_status()
            return r.json()
        time.sleep(int(r.headers.get("Retry-After", 2 ** attempt)))
    raise RuntimeError(f"{url}: no answer after {tries} tries")
```

The function waits as long as the server asks, otherwise 1, 2, 4, 8 then 16 seconds, and gives up after five tries. `(3.05, 30)` sets 3.05 seconds to connect and 30 seconds without data. Limits an exam item could ask about: `int()` fails if `Retry-After` is a date, a connection error isn't caught, and `r.json()` fails on an empty body. `raise_for_status()` raises nothing for a 2xx code, so handle a 202 separately.

When many clients share a limit, add a small random delay (**jitter**), otherwise they all come back at the same second. Also set a ceiling: a containment playbook must alert a person if the block isn't confirmed after a few minutes.

> **Exam tip.** Immediate retries in a loop make an overload worse and can get the client blocked. The best answer combines waiting, a limited number of tries and an escalation.

<!-- section: authentication | objectives: 4.9.1 -->
## Authentication: Basic, custom tokens and API keys

```text
Authorization: Basic c29jLXJlYWRlcjpFeGFtcGxlLVBhc3Mx
Authorization: Splunk 12345678-1234-1234-1234-1234567890AB
ph-auth-token: 9kQ2...
X-API-Key: 7d1f...
Authorization: Bearer eyJhbGciO...
```

| Mechanism | How it works | Strengths and weaknesses |
| --- | --- | --- |
| **Basic** (RFC 7617) | `username:password` encoded in Base64, sent with **every** request | Simple. Anyone who reads the header has the password: the first line decodes to `soc-reader:Example-Pass1` |
| **Custom token** | A token created by the product, in the header and with the keyword that the product chose | Can be limited and revoked without changing a password. The format isn't portable |
| **API key** | A long random string that identifies an application or an account | No login step. Often long-lived: whoever holds it can use it until it is revoked. Creating a new key can leave the old one valid |
| **Bearer token** (RFC 6750) | An access token obtained first, often with OAuth 2.0, then sent as `Bearer` | Short life, limited scope. Usable by anyone who holds it until it expires |

Two real custom tokens: the Splunk HTTP Event Collector expects the keyword `Splunk` before its token, and Splunk SOAR its own `ph-auth-token` header. A SOAR automation token is accepted only from the address associated with it, so a token that works on one server and fails on another may be correct.

Cisco XDR shows the usual two-step exchange. The client ID and client password don't open the API; they only obtain a token:

```text
POST /iroh/oauth2/token HTTP/1.1
Host: visibility.amp.cisco.com
Authorization: Basic <Base64 of client_id:client_password>
Content-Type: application/x-www-form-urlencoded
Accept: application/json

grant_type=client_credentials
```

```json
{"access_token": "eyJhbGciO...", "token_type": "bearer", "expires_in": 600, "scope": "enrich:read casebook inspect:read"}
```

Two fields explain most later failures. `expires_in: 600` means that the token lasts 600 seconds, so a playbook that runs for 15 minutes with one token starts to receive 401. `scope` lists what the token may do, so an action outside it gives 403. With RFC 6750 bearer tokens, the `WWW-Authenticate` header says it plainly: `invalid_token` goes with 401, `insufficient_scope` with 403. In Cisco XDR, a new token can also have fewer scopes than its client, if the user behind the client has lost rights.

| Symptom | Cause | Correction |
| --- | --- | --- |
| 401 from the first call | Wrong header, missing keyword, wrong key | Copy the documented form exactly |
| 401 after a constant delay | Expired token | Renew it before `expires_in` ends |
| `GET` works, `POST` gives 403 | Read-only role or scope | Ask for the exact right, not an administrator |
| 401 only after a redirect | The client removed `Authorization` when it followed the redirect | Call the final URL directly |
| Works in the lab, refused in production | Source address restriction, other region or tenant | Check the allowed addresses and the base URL |

Protect all of them in the same way: HTTPS with certificate validation, a secrets manager, one credential per integration, least privilege, rotation, and immediate revocation after a leak. If the API accepts two valid keys, a planned rotation needs no interruption: create the new key, move the clients, check that nothing uses the old one, then revoke it. Never put a secret in the URL: URLs end up in proxy logs, server logs and histories.

> **Exam trap.** Base64 is an **encoding**, not encryption. Basic authentication is protected only by TLS. "The password is safe because it isn't readable in the capture" is wrong.

> **Exam trap.** An API key found in a public repository must be **revoked** first. Deleting the file, or making the repository private, leaves a working key in the history and in existing copies. Then read the API's logs for uses you can't explain.

<!-- section: key-points -->
## Key points

- A response has a status line, headers, an empty line and a body: check code, `Content-Type`, then content.
- 201 created, 202 not finished, 204 no body. 4xx: correct the request. 5xx: server side, retry with care.
- 401 = identity, 403 = permission, 404 may hide a 403, 409 = conflict with the state, 429 = too fast.
- Rate: wait, spread, cache, group. Time: set a timeout, and check the state after a timeout on a `POST`. Size: batches and pagination.
- `Retry-After` is seconds or a date, and may be absent: exponential backoff, jitter, a maximum number of tries.
- `GET`, `PUT` and `DELETE` are idempotent; `POST` isn't.
- Basic is encoding, not encryption. A custom token follows the vendor's header, an API key lives long, a bearer token has a duration and a scope.
- A leaked secret is revoked first, investigated next.
