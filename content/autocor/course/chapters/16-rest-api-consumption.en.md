Topic 1.6 goes beyond a single `requests.get`: the automation must page through large collections, authenticate with token workflows and keep that authentication alive, respect rate limits, and react correctly to every kind of failure. The exam shows Python code, HTTP exchanges or API documentation excerpts and asks what is missing, why a script loses data or gets 429 or 401 responses, or which retry logic is safe. CCNA Automation basics (HTTP methods, status codes, basic auth, API keys) are assumed. Examples use the Catalyst Center API 3.1.6, the Cisco Catalyst SD-WAN Manager API 26.2 and the Meraki Dashboard API v1, with RFC 9110 (HTTP semantics), RFC 6585 (429) and RFC 6749 (OAuth 2.0).

<!-- section: robust-client | objectives: 1.6.1 -->
## Anatomy of a robust API client

| Concern | Implementation with `requests` |
| --- | --- |
| Connection reuse, shared headers and cookies | One `requests.Session` per API, reused for every call |
| A call that never returns | `timeout=(3.05, 30)` on every request: connect and read timeouts; Requests has **no default timeout** |
| Server identity | `verify=True` (default) or the path of the CA bundle; never `verify=False` outside a lab |
| HTTP errors | `resp.raise_for_status()` raises `requests.HTTPError` for 4xx and 5xx |
| Network errors | `requests.ConnectionError`, `requests.Timeout` (both subclasses of `requests.RequestException`) |
| Authentication that expires | A token manager that logs in, caches the token and renews it (next section) |
| Large collections | A pagination loop that follows the API's own mechanism |
| Throttling | Honour 429 and `Retry-After`, back off, and stay under the documented limit |
| Credentials | Read from the environment or a vault; never logged, never committed |

By default Requests does not retry failed connections; retries are added explicitly, either in your code or with an `HTTPAdapter` and `urllib3.util.Retry` mounted on the session.

<!-- section: auth-workflows | objectives: 1.6.1 -->
## Token workflows and persistent authentication

"Persistent authentication" means authenticating once, reusing the credential (token or session cookie) for many calls, and renewing it before or when it expires, instead of sending the password with every request or logging in again for each call.

| Platform | Login | Credential on later calls | Lifetime and renewal |
| --- | --- | --- | --- |
| Catalyst Center | `POST /dna/system/api/v1/auth/token` with HTTP Basic credentials; reply `{"Token": "..."}` | `X-Auth-Token: <token>` header | 60 minutes; an expired token returns 401, then authenticate again |
| Catalyst SD-WAN Manager (JWT, from 20.18.1) | `POST /jwt/login` with JSON `username`, `password`, optional `duration` | `Authorization: Bearer <token>`; POST also needs `X-XSRF-TOKEN` set to the `csrf` value of the login reply | Default 1,800 seconds (`duration` 1 to 604,800); `POST /jwt/refresh` with the `refresh` token returns a new access token, but the refresh token itself is not renewed: log in again when it expires; no logout endpoint |
| Catalyst SD-WAN Manager (session, kept for compatibility) | `POST /j_security_check`, form fields `j_username`, `j_password`; success sets the `JSESSIONID` cookie | Cookie, plus `X-XSRF-TOKEN` from `GET /dataservice/client/token` for POST | 30 minutes of inactivity, 24 hours maximum, limited number of concurrent sessions; `POST /logout` when done |
| Meraki Dashboard | API key generated in the dashboard | `Authorization: Bearer <key>` (the v0 `X-Cisco-Meraki-API-Key` header is the old form) | Key valid until revoked; OAuth 2.0 also offered for integrations |
| OAuth 2.0 client credentials (RFC 6749 section 4.4) | `POST` to the token endpoint, `grant_type=client_credentials`, client authenticated (HTTP Basic) | `Authorization: Bearer <access_token>` | `expires_in` seconds; request a new token (no refresh token SHOULD be issued for this grant) |

A failed SD-WAN Manager session login returns an HTML login page in the body instead of an empty body, so the client must check the reply for an `<html>` tag before assuming it holds a valid `JSESSIONID`.

A Catalyst Center client that keeps its token and renews it once on 401:

```python
import os

import requests
from requests.auth import HTTPBasicAuth


class CatalystCenter:
    def __init__(self, base_url):
        self.base_url = base_url
        self.session = requests.Session()
        self.session.headers.update({"Accept": "application/json",
                                     "Content-Type": "application/json"})
        self.login()

    def login(self):
        resp = self.session.post(
            f"{self.base_url}/dna/system/api/v1/auth/token",
            auth=HTTPBasicAuth(os.environ["CC_USER"], os.environ["CC_PASSWORD"]),
            timeout=(3.05, 30))
        resp.raise_for_status()
        self.session.headers["X-Auth-Token"] = resp.json()["Token"]

    def get(self, path, **params):
        url = f"{self.base_url}{path}"
        resp = self.session.get(url, params=params, timeout=(3.05, 30))
        if resp.status_code == 401:
            self.login()
            resp = self.session.get(url, params=params, timeout=(3.05, 30))
        resp.raise_for_status()
        return resp.json()
```

For OAuth 2.0, cache the access token with its expiry and request a new one shortly before it expires; when a refresh token exists (authorization code grant), renew with `grant_type=refresh_token` (RFC 6749 section 6). A 401 with `error="invalid_token"` in `WWW-Authenticate` (RFC 6750) means "get a new token", not "retry the same request".

> **Exam trap.** Logging in before every call works in a lab but fails at scale: each SD-WAN Manager session login opens a new session, and beyond the maximum number of concurrent sessions the least recently used one is invalidated, possibly another script's. Renew on expiry or on 401, once; a second 401 after renewal is a permission or credential problem and must not loop.

<!-- section: pagination | objectives: 1.6.1 -->
## Pagination

| Style | Request parameters | How the client knows there is more | Cisco example |
| --- | --- | --- | --- |
| Offset and limit | `offset`, `limit` | A page shorter than `limit`, or a separate count | Catalyst Center `GET /dna/intent/api/v1/network-device`: `offset` 1-based, `limit` 1 to 500 |
| Cursor with Link header (RFC 8288) | `perPage`, then server tokens `startingAfter` / `endingBefore` | `Link` header with `rel="next"` | Meraki: up to four links `first`, `prev`, `next`, `last` |

Meraki documents that `startingAfter` is set by the server: the client must not compute it but follow the URL of the `next` link. Requests parses the header into `resp.links`:

```python
def get_all(session, url, params=None):
    while url:
        resp = session.get(url, params=params, timeout=(3.05, 30))
        resp.raise_for_status()
        yield from resp.json()
        url = resp.links.get("next", {}).get("url")
        params = None


devices = list(get_all(session,
                       "https://api.meraki.com/api/v1/organizations/549236/devices",
                       params={"perPage": 1000}))
```

`params` is cleared after the first page because the `next` URL already carries the full query string. `perPage` has its own range per operation (3 to 5,000, default 1,000, for the organization devices list). The Meraki Python SDK does the same loop with `total_pages="all"` (or `-1`).

With offset pages, an object deleted during the run shifts the next ones: some are never read, even when the total matches the count. A cursor that continues after the last object received avoids this gap.

> **Exam trap.** A script that reads only the first response silently processes a partial inventory: 500 devices out of 2,400 in Catalyst Center, 1,000 by default in Meraki. Starting Catalyst Center at `offset=0`, adding `limit` to a 0-based counter, or rebuilding Meraki cursors by hand are typical wrong answers.

<!-- section: rate-limiting | objectives: 1.6.1 -->
## Rate limiting, 429 and Retry-After

RFC 6585 defines **429 Too Many Requests**: the client "has sent too many requests in a given amount of time", and the response MAY include `Retry-After`. RFC 9110 gives `Retry-After` two forms, a number of seconds (`Retry-After: 120`) or an HTTP date (`Retry-After: Fri, 31 Dec 1999 23:59:59 GMT`); it is also used with 503.

Meraki limits each organization to 10 requests per second (with a burst of 10 extra requests in the first second) and each source IP to 100 requests per second; a 429 carries `Retry-After`. Recommended handling: check every status code, wait for the `Retry-After` value, back off further when volume is high, and reduce calls (action batches, organization-wide endpoints, webhooks instead of polling). The Meraki SDK throttles proactively (9 requests per second per organization by default) and retries 429 responses itself; `dnacentersdk` waits on rate limits by default (`wait_on_rate_limit=True`).

```python
import random
import time
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime

import requests

IDEMPOTENT = {"GET", "HEAD", "OPTIONS", "PUT", "DELETE"}
TRANSIENT = {502, 503, 504}


def wait_time(resp, attempt):
    value = resp.headers.get("Retry-After") if resp is not None else None
    if value and value.isdigit():
        return int(value)
    if value:
        when = parsedate_to_datetime(value)
        return max(0.0, (when - datetime.now(timezone.utc)).total_seconds())
    return min(60, 2 ** attempt) + random.uniform(0, 1)


def call(session, method, url, attempts=5, **kwargs):
    for attempt in range(1, attempts + 1):
        resp = None
        try:
            resp = session.request(method, url, timeout=(3.05, 30), **kwargs)
            if resp.status_code == 429 or (resp.status_code in TRANSIENT
                                           and method in IDEMPOTENT):
                if attempt == attempts:
                    resp.raise_for_status()
                time.sleep(wait_time(resp, attempt))
                continue
            resp.raise_for_status()
            return resp
        except (requests.ConnectionError, requests.Timeout):
            if method not in IDEMPOTENT or attempt == attempts:
                raise
            time.sleep(wait_time(resp, attempt))
```

The same policy can be declared on the session:

```python
from requests import Session
from requests.adapters import HTTPAdapter
from urllib3.util import Retry

retries = Retry(total=5, backoff_factor=1,
                status_forcelist=[429, 502, 503, 504],
                allowed_methods={"GET", "PUT", "DELETE"},
                respect_retry_after_header=True)
session = Session()
session.mount("https://", HTTPAdapter(max_retries=retries))
```

In urllib3 2.x, `respect_retry_after_header` is already `True` and the default `allowed_methods` are `HEAD`, `GET`, `PUT`, `DELETE`, `OPTIONS` and `TRACE`: POST and PATCH are not retried unless you add them. With a `Retry-After` header, urllib3 also retries a 413, 429 or 503 that is not in `status_forcelist`; the list is needed for a 429 without this header. Never add 401 to the list: the retry would send the same expired token again.

> **Exam trap.** Retrying immediately in a tight loop after a 429 makes the throttling worse and can lock out every script sharing the organization's limit. The fix is to wait `Retry-After` (or an exponential backoff with jitter when it is absent) and to lower the request rate, not to add more retries.

<!-- section: error-handling | objectives: 1.6.1 -->
## Error handling and safe retries

RFC 9110: PUT, DELETE and the safe methods (GET, HEAD, OPTIONS, TRACE) are **idempotent**, so a client can repeat them after a connection failure; a client "SHOULD NOT automatically retry a request with a non-idempotent method" (POST, and PATCH) unless it can tell the request was never applied, for example by reading the resource first.

| Response | Meaning | Automation reaction |
| --- | --- | --- |
| 400 Bad Request, 422 | Payload or parameter invalid | Fix the request; log the error body; do not retry |
| 401 Unauthorized | No valid credentials (the server sends `WWW-Authenticate`) | Renew the token once, then fail |
| 403 Forbidden | Authenticated but not allowed (role, scope, read-only key) | Do not retry; fix the role or scope |
| 404 Not Found | Wrong path or object | Check the URI, the API version and IDs |
| 409 Conflict | State conflict (object exists, lock held) | Read current state, decide, then act |
| 429 Too Many Requests | Rate limit | Wait `Retry-After`, back off, slow down |
| 500 Internal Server Error | Server fault | Log with the request ID; retry only idempotent calls, a limited number of times |
| 502, 503, 504 | Transient upstream or overload | Exponential backoff with jitter for idempotent calls; 503 may carry `Retry-After` |
| Timeout, connection reset | Outcome unknown | Retry idempotent calls; for POST, check whether the object now exists before resending |

Good practice in the error path: log the method, URL, status code, the API's error message and any correlation or request ID, but never the `Authorization` or `X-Auth-Token` header; stop the whole run on errors that will repeat (401 after renewal, 403, 400), and isolate per-device failures so one device does not stop the rest.

> **Exam tip.** When two answers both "retry on failure", choose the one that retries only idempotent requests (or 429, after waiting), uses a bounded number of attempts with backoff, honours `Retry-After` and sets a timeout. Unbounded `while True` retries, retrying a POST after a read timeout, and catching every exception with `pass` are the distractors.

<!-- section: key-points -->
## Key points

- One `requests.Session` per API, a `timeout` on every call (Requests has none by default), `verify` on, `raise_for_status()`, and no automatic retries unless you add them.
- Catalyst Center: `POST /dna/system/api/v1/auth/token` with Basic auth, `X-Auth-Token` header, 60-minute token, 401 when expired.
- SD-WAN Manager: JWT `POST /jwt/login` (Bearer token, `csrf` value in `X-XSRF-TOKEN` for POST, 1,800 seconds by default, `POST /jwt/refresh`) or session `j_security_check` + `JSESSIONID` + `GET /dataservice/client/token`; log out sessions.
- Meraki: `Authorization: Bearer <key>`; 10 requests per second per organization, 100 per source IP; 429 with `Retry-After`; pagination with `perPage` and the `Link` header (`resp.links["next"]`), never hand-built cursors.
- Catalyst Center device list: `offset` from 1, `limit` up to 500.
- 429 (RFC 6585) and 503 may carry `Retry-After`, in seconds or as an HTTP date (RFC 9110); wait, back off with jitter, reduce the rate.
- Retry only idempotent methods (GET, HEAD, OPTIONS, PUT, DELETE) on transient errors; POST and PATCH need a state check first. 400 and 403 are not retried; 401 triggers one token renewal.
