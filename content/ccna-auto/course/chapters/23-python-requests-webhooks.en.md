Most exam exhibits in the API domain are short Python scripts built on the `requests` library: you must complete a missing line, predict what the script prints, or spot why it fails. A working script must also live with the constraints of the API it consumes (rate limits, pagination, token expiry, timeouts), and some tasks are better solved by letting the platform call you, with a webhook, than by polling. This chapter covers the three together.

<!-- section: requests-library | objectives: 2.9.1 -->
## Calling a REST API with requests

`requests` is a third-party library (`pip install requests`) with one function per HTTP method. Each returns a `Response` object.

```python
import os
import requests

BASE_URL = "https://api.meraki.com/api/v1"
HEADERS = {
    "Authorization": f"Bearer {os.environ['MERAKI_DASHBOARD_API_KEY']}",
    "Accept": "application/json",
}

response = requests.get(f"{BASE_URL}/organizations", headers=HEADERS, timeout=30)
response.raise_for_status()          # raises requests.exceptions.HTTPError on 4xx or 5xx
for org in response.json():          # Meraki returns a JSON array
    print(org["id"], org["name"])
```

| Argument | Purpose | Note |
| --- | --- | --- |
| `params={"perPage": 10}` | Query string | Encoded and appended after `?`; keys whose value is `None` are dropped |
| `headers={...}` | Request headers | A dictionary |
| `json={...}` | JSON body | Serializes the dictionary and sets `Content-Type: application/json` |
| `data={...}` | Form body | Form-encoded; `data=json.dumps(payload)` sends JSON text but does **not** set `Content-Type` |
| `auth=("user", "pass")` | Basic authentication | Builds the `Authorization: Basic` header; overrides an `Authorization` set in `headers` |
| `timeout=30` | Seconds to wait for the server | Without it, requests never time out and a script can hang indefinitely |
| `verify=False` | Skip TLS certificate checks | Lab devices with self-signed certificates only; default is `True` |

| `Response` attribute or method | Returns |
| --- | --- |
| `status_code` | The code as an integer: `200`, `404` |
| `ok` | `True` if the code is below 400 |
| `headers` | A dictionary of response headers, **case-insensitive** keys |
| `text` / `content` | Body as a string / as bytes |
| `json()` | Body parsed into Python objects (dict or list) |
| `links` | The parsed `Link` header, for pagination |
| `raise_for_status()` | Raises `HTTPError` for a 4xx or 5xx code, does nothing otherwise |

The complete Catalyst Center pattern (token, then a call with the custom header):

```python
import os
import requests
from requests.auth import HTTPBasicAuth

BASE = "https://catalyst-center.example.com"

def get_token(user, password):
    r = requests.post(f"{BASE}/dna/system/api/v1/auth/token",
                      auth=HTTPBasicAuth(user, password), timeout=30)
    r.raise_for_status()
    return r.json()["Token"]

token = get_token("netops", os.environ["CC_PASSWORD"])
r = requests.get(f"{BASE}/dna/intent/api/v1/network-device",
                 headers={"X-Auth-Token": token, "Accept": "application/json"},
                 params={"family": "Switches and Hubs"}, timeout=30)
r.raise_for_status()
for device in r.json()["response"]:
    print(device["hostname"], device["managementIpAddress"])
```

Sending data, here a Webex message:

```python
r = requests.post("https://webexapis.com/v1/messages",
                  headers={"Authorization": f"Bearer {os.environ['WEBEX_TOKEN']}"},
                  json={"roomId": room_id, "markdown": "Change **CHG0042** completed"},
                  timeout=30)
print(r.status_code)                 # 200 with the created message in the body
print(r.json()["id"])
```

> **Exam trap.** `json=payload` and `data=json.dumps(payload)` send the same characters, but only `json=` adds `Content-Type: application/json`. An API that checks the header answers `415` or `400` to the second form unless the script sets the header itself.

> **Exam trap.** `response.json` without parentheses is the method itself, not the data; `response.json()["response"]` indexes the parsed dictionary. `json.loads(response.text)` gives the same result as `response.json()`.

<!-- section: requests-errors | objectives: 2.9.1 -->
## Errors, exceptions and sessions

A failed call does **not** raise an exception by itself: `requests.get()` returns a `Response` with `status_code` 404 or 500 and the script continues unless it checks. Exceptions come only from the network or from explicit checks:

| Exception | Raised when |
| --- | --- |
| `requests.exceptions.ConnectionError` | DNS failure, connection refused, network unreachable |
| `requests.exceptions.Timeout` | No data received within `timeout` seconds |
| `requests.exceptions.HTTPError` | `raise_for_status()` was called on a 4xx or 5xx response |
| `requests.exceptions.JSONDecodeError` | `json()` on a body that is not JSON (for example a `204` or an HTML error page) |
| `requests.exceptions.TooManyRedirects` | The redirect limit was exceeded |
| `requests.exceptions.RequestException` | Base class of all of the above |

```python
try:
    r = requests.get(url, headers=headers, timeout=10)
    r.raise_for_status()
    devices = r.json()["response"]
except requests.exceptions.HTTPError:
    print("API error", r.status_code, r.text)
except requests.exceptions.RequestException as err:
    print("Network problem:", err)
```

A successful `json()` does not prove success either: many APIs send a JSON error body with a 4xx or 5xx code. Check the code first.

A `requests.Session()` keeps headers, authentication and the TCP connection across calls, which suits scripts that make many calls to the same API:

```python
session = requests.Session()
session.headers.update({"X-Auth-Token": token, "Accept": "application/json"})
devices = session.get(f"{BASE}/dna/intent/api/v1/network-device", timeout=30).json()
```

<!-- section: api-constraints | objectives: 2.3.1 -->
## Constraints when consuming APIs

| Constraint | What happens | How the client copes |
| --- | --- | --- |
| Rate limit | Above a number of calls per period, the API answers `429` | Throttle; on `429`, wait `Retry-After` seconds and retry |
| Pagination | A list call returns one page, not the whole collection | Follow the next-page link or cursor until there is none |
| Token expiry | Tokens stop working after their lifetime | Catch `401`, request a new token, retry |
| Timeouts | Long operations exceed client or proxy timeouts | Set `timeout`; use the asynchronous task pattern (`202` then poll) |
| Payload limits | Maximum body size or items per request | Split the work into several calls or use bulk/batch operations the API offers |
| API versions | Paths include a version (`/api/v1`); old versions get deprecated | Pin the version and follow deprecation notices |
| Permissions and scope | A key or token only reaches what its account can | Use a dedicated account with the least privilege needed |
| Network path | Proxies, firewalls, NAT and TLS inspection between script and API | Configure the proxy, allow the destination, trust the right certificates |

**Rate limits.** The Meraki Dashboard API allows ten calls per second per organization. Above that it returns `429` with a `Retry-After` header giving the number of seconds to wait:

```python
import time

def get_with_retry(url, headers, max_attempts=5):
    for _ in range(max_attempts):
        r = requests.get(url, headers=headers, timeout=30)
        if r.status_code != 429:
            return r
        time.sleep(int(r.headers.get("Retry-After", 1)))
    r.raise_for_status()
```

**Pagination.** Meraki follows RFC 5988 web linking: list operations accept `perPage` with `startingAfter` or `endingBefore`, and the response carries a `Link` header with up to four URLs, `first`, `prev`, `next` and `last`. The documentation says to take `startingAfter` from these links rather than build it yourself. `requests` parses the header into `response.links`:

```python
url = f"{BASE_URL}/organizations/{org_id}/devices"
params = {"perPage": 1000}
devices = []
while url:
    r = requests.get(url, headers=HEADERS, params=params, timeout=30)
    r.raise_for_status()
    devices.extend(r.json())
    url = r.links.get("next", {}).get("url")   # None on the last page ends the loop
    params = None                              # the next URL already holds the query string
```

Other APIs paginate with `offset` and `limit` query parameters (Catalyst Center device list) or a `max` parameter and a `Link` header (Webex). Read each operation's documentation: page sizes and defaults vary per endpoint.

> **Exam trap.** A script that returns exactly 1000 (or another round number of) items when the inventory is larger is not broken by a filter: it read only the first page. And a `429` loop that retries immediately, without waiting, keeps hitting the limit.

<!-- section: webhooks | objectives: 2.2.1 -->
## Webhooks: let the platform call you

A **webhook** reverses the direction of an API call: the client registers a URL, and the platform sends an HTTP `POST` with a JSON payload to that URL when an event happens. It replaces **polling** (asking "anything new?" every few seconds).

| | Polling | Webhook |
| --- | --- | --- |
| Who starts the HTTP request | The client, on a timer | The platform, when the event happens |
| Delay | Up to one polling interval | Near real time |
| API calls used | Many, mostly with no news; consumes the rate limit | One per event |
| Client requirement | Outbound access to the API | A **reachable HTTPS endpoint** that accepts inbound `POST` requests |
| Works behind NAT or a firewall without changes | Yes | No: the receiver must be reachable from the platform |

Common usage patterns:

- **Chat bots and ChatOps**: Webex sends a webhook when a message mentions the bot; the bot reads the command and replies with the Messages API.
- **Alerting and ticketing**: a network platform (Meraki dashboard alerts, Catalyst Center events) posts an event; the receiver opens an ITSM ticket or posts in a Webex space.
- **Event-driven automation**: an event (device down, configuration change) triggers a script or a CI/CD pipeline.
- **Completion callbacks**: the platform notifies the end of a long asynchronous job instead of being polled.

Registering a Webex webhook is itself a REST call:

```bash
curl -s -X POST https://webexapis.com/v1/webhooks \
  -H "Authorization: Bearer $WEBEX_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name": "netbot-mentions",
       "targetUrl": "https://bot.example.com/webex/events",
       "resource": "messages",
       "event": "created",
       "filter": "mentionedPeople=me",
       "secret": "use-a-long-random-value"}'
```

| Field | Role |
| --- | --- |
| `targetUrl` | Where Webex sends the `POST` |
| `resource` / `event` | What to watch: `messages` + `created`, `memberships` + `created`, `rooms` + `updated`… |
| `filter` | Narrows the events, for example `roomId=...`, `roomType=direct`, `mentionedPeople=me` |
| `secret` | Optional; when set, every notification is signed |

What the receiver gets for a new message is a notification, **not the message text**: Webex treats message content as sensitive, so the payload holds the message ID in `data.id`, and the receiver calls `GET /v1/messages/{id}` with its token to read the text.

```json
{
  "name": "netbot-mentions",
  "resource": "messages",
  "event": "created",
  "data": {
    "id": "Y2lzY29zcGFyazovL3VzL01FU1NBR0UvOTk",
    "roomId": "Y2lzY29zcGFyazovL3VzL1JPT00vMTIz",
    "personEmail": "operator@example.com"
  }
}
```

Receiver duties:

- **Verify the sender.** With a secret, Webex adds the `X-Spark-Signature` header: an HMAC-SHA1 of the raw request body keyed with the secret. Compute it on the unmodified body and compare in constant time; reject the request if it differs. For the webhook types that support it, Webex also sends `X-Webex-Signature`, which holds comma-separated pairs such as `SHA-256=<hex>, SHA-512=<hex>` (HMAC-SHA256 and HMAC-SHA512, lowercase hexadecimal): compare your digest with the matching pair, not with the whole header.
- **Acknowledge only what is safe.** Webex asks the receiver to return a 2xx code only after processing has completed or durable storage (a persistent queue, a database) has accepted the event for a worker. Answer fast by storing the verified event and letting a worker do the slow work; do not answer 2xx first and keep the event only in memory.
- **Expect duplicates and out-of-order events**: process them idempotently.
- **Be reachable over HTTPS** from the internet; a development laptop behind NAT needs a public relay or tunnel for tests.

```python
import hashlib
import hmac

def is_from_webex(raw_body: bytes, signature: str, secret: str) -> bool:
    expected = hmac.new(secret.encode(), raw_body, hashlib.sha1).hexdigest()
    return hmac.compare_digest(expected, signature)
```

> **Exam trap.** The webhook secret is never sent in the notification: Webex sends a signature computed with it. Code that compares the `X-Spark-Signature` header with the secret itself, or recomputes the HMAC on re-serialized JSON instead of the raw body, rejects every valid event.

> **Exam tip.** "The script must react within seconds to new messages without consuming the rate limit" points to a webhook. "The script runs on a laptop that cannot receive inbound connections" points to polling.

<!-- section: key-points -->
## Key points

- `requests.get/post/put/patch/delete(url, params=, headers=, json=, auth=, timeout=)`; read `status_code`, `headers`, `json()`.
- `json=` sets `Content-Type: application/json`; `data=json.dumps(...)` does not.
- An HTTP error code does not raise an exception unless you call `raise_for_status()`; always set `timeout`.
- Constraints: rate limits (`429`, `Retry-After`; Meraki ten calls per second per organization), pagination (`Link` header, `perPage`, `startingAfter`), token expiry, timeouts, payload limits, versions, permissions, network path.
- Webhook = the platform `POST`s to your HTTPS URL on an event; it saves polling but needs an inbound-reachable receiver.
- Webex webhook: `targetUrl`, `resource`, `event`, `filter`, `secret`; the payload has IDs, not message text; verify `X-Spark-Signature` (HMAC-SHA1 of the raw body); return 2xx only once the event is processed or durably stored.
