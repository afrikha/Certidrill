SCOR topic 1.10 asks you to **interpret** scripts that call security appliance APIs, in a language such as Python. You will not write programs on the exam; you read a short script and say what it does, which credential it uses, why a call fails, what a line prints, or which line must change. This chapter covers the REST patterns of the Cisco security products you are most likely to see (Secure Firewall Threat Defense, Firewall Management Center, Secure Endpoint, ISE, Secure Access), the Python `requests` calls that drive them, and the errors they return. Every endpoint, header and limit below comes from the product's API documentation.

<!-- section: rest-patterns | objectives: 1.10.1 -->
## REST patterns and authentication styles

A security API call is an HTTPS request: a **method** (GET reads, POST creates, PUT replaces or modifies, DELETE removes), a **URL** that names the resource, **headers** (credentials, `Content-Type`, `Accept`), an optional **JSON body**, then a **status code** and usually a JSON response.

| Product API | How the script authenticates | What it then sends |
| --- | --- | --- |
| Firewall Threat Defense, device manager API | POST `/api/fdm/latest/fdm/token` with a JSON body `grant_type: password`, username, password | `Authorization: Bearer <access_token>`; the token is valid `expires_in` seconds (1800 in Cisco's example), the refresh token 2400 |
| Firewall Management Center | POST `/api/fmc_platform/v1/auth/generatetoken` with HTTP Basic authentication and an empty body | Response **headers** `X-auth-access-token`, `X-auth-refresh-token` and the domain UUID; then `X-auth-access-token` on each call; valid 30 minutes, refreshable 3 times |
| Secure Endpoint (v0 and v1 APIs) | HTTP Basic with the API client ID and API key (Bearer tokens also accepted) | Regional hosts: `api.amp.cisco.com`, `api.eu.amp.cisco.com`, `api.apjc.amp.cisco.com` |
| Cisco ISE (ERS and Open API) | HTTP Basic with an admin account | ERS Admin can create, read, update and delete; ERS Operator is read-only (GET); Since ISE 3.1, ERS and Open API calls go through the API gateway: ERS on 443 or 9060, Open API on 443 |
| Cisco Secure Access | OAuth 2.0 client credentials: API key and secret sent with Basic authentication to `https://api.sse.cisco.com/auth/v2/token` | `Authorization: Bearer <token>`; Cisco's example token has `expires_in` 3600 |

The `requests` library maps these directly: `auth=("id", "secret")` is the shorthand for `HTTPBasicAuth("id", "secret")`; `headers={...}` adds headers; `json=payload` encodes the dictionary and sets `Content-Type: application/json` (`data=json.dumps(payload)` does **not** set it); `params={...}` builds the query string; `timeout=10` stops waiting after 10 seconds without data (without it, a request can hang indefinitely).

> **Exam trap.** The FMC returns its token in **response headers**, not in a JSON body: a script that calls `r.json()["access_token"]` on the FMC token response is wrong. The device manager (FDM) API is the opposite: its token is in the JSON body (`r.json()["access_token"]`).

<!-- section: fdm-script | objectives: 1.10.1 -->
## Reading a Firewall Threat Defense API script

The script below logs in to FTD1, managed locally with the device manager, and lists user-defined host objects.

```python
import os
import requests

FTD = "https://ftd1.example.com/api/fdm/latest"
CA = "/etc/ssl/certs/example-ca.pem"

body = {"grant_type": "password", "username": "admin",
        "password": os.environ["FTD_PASSWORD"]}
r = requests.post(f"{FTD}/fdm/token", json=body, verify=CA, timeout=10)
r.raise_for_status()
token = r.json()["access_token"]

headers = {"Authorization": f"Bearer {token}", "Accept": "application/json"}
r = requests.get(f"{FTD}/object/networks", headers=headers,
                 params={"limit": 100}, verify=CA, timeout=10)
r.raise_for_status()
data = r.json()
for obj in data["items"]:
    if obj["subType"] == "HOST" and not obj["isSystemDefined"]:
        print(obj["name"], obj["value"])
print("Objects:", data["paging"]["count"])
```

Excerpt of the response to the GET, in the layout of Cisco's FTD REST API guide:

```json
{
  "items": [
    {"name": "any-ipv4", "subType": "NETWORK", "value": "0.0.0.0/0",
     "isSystemDefined": true, "type": "networkobject"},
    {"name": "SRV-WEB", "subType": "HOST", "value": "192.0.2.10",
     "isSystemDefined": false, "type": "networkobject"}
  ],
  "paging": {"prev": [], "next": [], "limit": 100, "offset": 0, "count": 2, "pages": 0}
}
```

Output:

```text
SRV-WEB 192.0.2.10
Objects: 2
```

How to read it:

| Line | Meaning |
| --- | --- |
| `os.environ["FTD_PASSWORD"]` | The password comes from an environment variable instead of being written in the script; a missing variable raises `KeyError` |
| `verify=CA` | The server certificate is checked against the organization's CA bundle (the default, `verify=True`, uses the CA bundle that `requests` ships with) |
| `raise_for_status()` | Raises `HTTPError` on a 4xx or 5xx answer, so the script stops instead of parsing an error body |
| `params={"limit": 100}` | Adds `?limit=100`: the FTD API returns 10 objects by default, 1000 at most |
| `data["items"]`, `data["paging"]` | A GET on a collection returns a list under `items` and a `paging` section (`next` holds the URL of the next page, `count` the total) |
| `subType`, `isSystemDefined` | Fields of each network object; `any-ipv4` is system-defined, so it is skipped |

> **Exam tip.** To predict the output, walk through `items` one by one and apply the `if` to each; then check what is printed outside the loop. Here only one object passes both conditions, but `count` is the total of all objects, system-defined ones included.

<!-- section: fmc-script | objectives: 1.10.1 -->
## Reading a Firewall Management Center API script

A SOC analyst wants to add a host object for an address seen in an incident, so that a block rule can reference it.

```python
import os
import requests

FMC = "https://fmc1.example.com"
CA = "/etc/ssl/certs/example-ca.pem"
auth = ("api-soc", os.environ["FMC_PASSWORD"])

r = requests.post(f"{FMC}/api/fmc_platform/v1/auth/generatetoken",
                  auth=auth, verify=CA, timeout=10)
r.raise_for_status()
token = r.headers["X-auth-access-token"]
domain = r.headers["DOMAIN_UUID"]

host = {"name": "IOC-198.51.100.23", "type": "Host",
        "value": "198.51.100.23", "description": "Incident 2026-118"}
url = f"{FMC}/api/fmc_config/v1/domain/{domain}/object/hosts"
r = requests.post(url, json=host, headers={"X-auth-access-token": token},
                  verify=CA, timeout=10)
print(r.status_code)
```

The URL structure is `https://<management center>/api/fmc_config/v1/domain/{domain_UUID}/<object URL>`, on HTTPS port 443; most URIs need the domain UUID that comes with the token. A successful POST returns **201 Created** (the Cisco bulk-import example also accepts 202 Accepted).

| FMC API rule (Quick Start Guide) | Consequence for a script |
| --- | --- |
| Token valid 30 minutes, refreshable up to 3 times with POST `/api/fmc_platform/v1/auth/refreshtoken` (both token headers) | Long jobs must refresh or generate a new token; an expired token gives **401** |
| A per-minute request limit per IP address (the 7.6 guide states 300 GET requests per minute in its Rate Limiting section but 120 requests per minute in its 429 description), at most 10 concurrent connections, one PUT, POST or DELETE at a time | A tight loop of calls or parallel writes fails with **429**: add delays, write sequentially |
| Bulk rule posting: `accessrules?bulk=true` adds up to 1,000 access rules in one POST (body is a JSON list of objects of the same type); the guide states this bulk insert is only available for access rules | Faster than posting rules one at a time |
| Payload limit 2,048,000 bytes | Larger bodies return **422** |
| GET returns 25 results per page; `limit` raises it up to 1,000, `offset` pages, `expanded=true` returns full objects instead of references | A script that reads only the first page misses objects |
| PATCH is not supported; POST creates, PUT modifies, DELETE removes | Use PUT with the full object to modify it |

Creating an object does not change traffic on the firewalls: the access rule must reference it and the change must be **deployed** (the deployment API has its own resource, `deployment/deploymentrequests`).

> **Exam trap.** `domain` is not optional decoration. Without the domain UUID in the path, an FMC configuration URL is incomplete; with the UUID of another domain, the object lands in the wrong domain of a multidomain management center.

<!-- section: endpoint-script | objectives: 1.10.1 -->
## Reading a Secure Endpoint API script

Containing a compromised laptop is a typical automation: an analyst isolates it from the network with one API call.

```python
import os
import requests

BASE = "https://api.eu.amp.cisco.com/v1/computers"
auth = (os.environ["SE_CLIENT_ID"], os.environ["SE_API_KEY"])
guid = "6c3c2005-4c74-4ba7-8dbb-c4d5b6bafe03"

r = requests.put(f"{BASE}/{guid}/isolation", auth=auth, timeout=10)
r.raise_for_status()
print("Isolation requested for", guid)
print("Calls left this hour:", r.headers.get("X-RateLimit-Remaining"))
```

| Element | Meaning |
| --- | --- |
| `api.eu.amp.cisco.com` | The European cloud: the host must match the region of the organization (North America `api.amp.cisco.com`, Asia Pacific, Japan and China `api.apjc.amp.cisco.com`) |
| `auth=(client_id, api_key)` | Basic authentication with the API credentials, which must be protected like a username and password. A credential is created with a **read only** or a **read and write** scope, and only read and write can make changes such as isolation; the key is shown once, at creation |
| `PUT .../{connector_guid}/isolation` | Starts isolation of that computer; `DELETE` on the same URL stops it |
| `X-RateLimit-Remaining` | API clients have a limited number of requests per hour; `X-RateLimit-Limit` and `X-RateLimit-Reset` complete the picture, and an overrun returns **429** |

Secure Endpoint v1 responses wrap results in `version`, `metadata`, `data` and `errors`; long lists are paged with an `offset` parameter, and the pagination links (such as `next`) are in `metadata`. The OAuth 2.0 method used by the v3 API starts from an API client generated in Cisco XDR or Secure Client Cloud Management, then works in two steps: a client credentials token from the regional `visibility` host (for example `https://visibility.eu.amp.cisco.com/iroh/oauth2/token` for Europe), exchanged for a Secure Endpoint token at the regional `/v3/access_tokens` endpoint, which is then sent as a Bearer token.

<!-- section: errors-and-safety | objectives: 1.10.1 -->
## Status codes, errors and safe scripting

| What the script reports | Most likely cause |
| --- | --- |
| `401` | Missing, wrong or expired credentials or token (FMC: invalid session after 30 minutes without refresh) |
| `403` | Authenticated, but not authorized for that action: check the role of the API account |
| `404` | Wrong URL or object ID, or a resource that does not exist |
| `405` | Method not allowed on that resource (for example a POST on a read-only resource) |
| `422` | Body rejected: invalid field, wrong value format, payload too large |
| `429` | Rate limit exceeded: slow down, use bulk calls, retry later |
| `requests.exceptions.SSLError` | The certificate cannot be verified against the trusted CAs |
| `requests.exceptions.JSONDecodeError` | `r.json()` on a body that is not JSON, for example a 204 No Content answer |
| `KeyError: 'X-auth-access-token'` | Token request failed and the header is absent: check the status code first |

`r.json()` succeeding does not prove success: many APIs return a JSON error object with a 4xx or 5xx code, which is why `raise_for_status()` or an explicit `status_code` test comes first.

Security rules the exam expects you to recognize in a script:

- **Never** hardcode passwords, API keys or secrets; read them from the environment or a secrets vault, and keep them out of version control.
- `verify=False` makes `requests` "accept any TLS certificate presented by the server", which exposes the script to man-in-the-middle attacks; use a CA bundle path instead.
- Give the API account the least privilege that works: a reporting script uses a read-only role (ISE ERS Operator), not Super Admin.
- Set a `timeout`, handle 429 with a delay, and log which objects were changed.

> **Exam trap.** A script that "works in the lab" with `verify=False` and a password in the source code is not acceptable in production even though every call returns 200. When the question asks what to change for security, those two lines are the answer.

<!-- section: key-points -->
## Key points

- Methods: GET reads, POST creates, PUT modifies, DELETE removes; `json=` sets `Content-Type: application/json`, `auth=(id, secret)` is Basic authentication, `params=` builds the query string, `timeout=` prevents hanging.
- FDM API: POST `/fdm/token` with `grant_type: password`, token in the JSON body, `Authorization: Bearer`; GET lists in `items` with a `paging` section, 10 objects by default, 1000 maximum.
- FMC API: Basic authentication to `generatetoken`, token and domain UUID in response headers, `X-auth-access-token` on each call; 30 minutes, 3 refreshes; rate limits per IP address and one write at a time, 429 beyond; 25 results per page by default; bulk insert of up to 1,000 access rules; changes need deployment.
- Secure Endpoint v1: Basic with client ID and API key, regional host, PUT or DELETE `/v1/computers/{guid}/isolation`, hourly rate limit headers.
- ISE: Basic authentication, ERS Admin read-write, ERS Operator read-only. Secure Access: OAuth 2.0 client credentials at `api.sse.cisco.com/auth/v2/token`, Bearer token.
- Read status codes first; never hardcode secrets; never ship `verify=False`.
