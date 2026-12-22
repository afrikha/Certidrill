Topic 3.6 gives you a script, a request, a response or a log, and asks what is wrong. The general meaning of the status codes, retries with backoff and pagination loops are assumed knowledge. What decides the answer here is how **each controller** behaves: some report a failed login with HTTP 200, some accept a change that fails a minute later, some answer 404 for a missing permission. This chapter gives a method, then the specific traps of Catalyst Center, SD-WAN Manager, Meraki, ISE and ThousandEyes.

<!-- section: method | objectives: 3.6.1 -->
## Locate the layer first

| Symptom | Layer | First check |
| --- | --- | --- |
| `ConnectTimeout`, connection refused | Network or service | Address, port, firewall, service enabled on the server |
| `SSLError`, certificate verify failed | TLS trust | CA bundle, name in the certificate, clock; not `verify=False` |
| 401 | Authentication | Header name, scheme, token age |
| 403 | Authorization | Role, scope |
| 400, 415 | Request content | Body structure, types, `Content-Type`, parameters |
| 404 | Resource, or hidden permission | Path, version, ID, organization |
| 429 | Rate limit | Response headers, other applications |
| 5xx | Server or gateway | Controller health; read the state before repeating a write |
| 200, 201, 202 but no effect | **Asynchronous work** or logic | Task, job, batch, target |
| `JSONDecodeError` | Body is not JSON | Status, `Content-Type`, first characters of the body |

A useful log line contains the method, final URL, status, correlation or task ID and the start of the body, without the `Authorization` header or cookies:

```python
def explain(response):
    request = response.request
    kind = response.headers.get("Content-Type", "none")
    hops = [r.status_code for r in response.history]
    print(f"{request.method} {request.url} -> {response.status_code}")
    print(f"type={kind} redirects={hops} sent={sorted(request.headers)}")
    print(response.text[:300])
```

`request.url` and `request.headers` show what was **really sent**, after redirects. Log the header names only, and never use this function on a login call, whose reply contains the token.

> **Exam tip.** Reproduce the call with the same account in `curl` or the product's API page. If it works there, compare headers and body. If it fails there too, the script is not the problem.

<!-- section: catalyst-center | objectives: 3.6.1 -->
## Catalyst Center: tokens and tasks

| Observation | Cause | Correction |
| --- | --- | --- |
| 401 on the token request | Wrong credentials, or credentials in the JSON body | `POST /dna/system/api/v1/auth/token` with **Basic** authentication |
| 401 on the first call | Token sent as `Authorization: Bearer` | Header **`X-Auth-Token`** |
| 401 after an hour of work | Token lifetime of 60 minutes | On 401, get a new token **once**, repeat the call, then stop |
| 403 | The role does not allow this operation | Correct the role; a new token changes nothing |
| First device missing from a list | `offset=0` or a loop starting at the wrong index | `offset` starts at **1**, at most 500 devices per page |
| 404 on a task just created | Task not yet readable | Wait for `Retry-After`, then read again |

A write is accepted, then executed. The task holds the result:

```json
{
  "response": {
    "taskId": "018f6b1e-4c1a-7d52-9a3b-2f1f6c0f9d11",
    "url": "/api/v1/task/018f6b1e-4c1a-7d52-9a3b-2f1f6c0f9d11"
  },
  "version": "1.0"
}
```

| Step | Read |
| --- | --- |
| `GET /dna/intent/api/v1/tasks/{id}` | `status`: `PENDING`, `SUCCESS`, `FAILURE`; `resultLocation` |
| `GET /dna/intent/api/v1/tasks/{id}/detail` | `failureReason`, `errorCode`, `progress` |
| Older form: `GET /dna/intent/api/v1/task/{id}` | `isError` (true or false), `progress` and `failureReason` |

Mixing the two generations is a classic fault: code written for `isError` does not find a failure in the reply of the newer endpoint, which reports it in `status`.

> **Exam trap.** The task is a `SUCCESS` and the switch has not changed. Look at the target: a template deployed to a device that does not match its product family sends nothing, and the task still succeeds.

<!-- section: sdwan-manager | objectives: 3.6.1 -->
## SD-WAN Manager: sessions, XSRF and jobs

This exhibit is the most common one:

```text
POST https://manager.example.com/j_security_check -> 200
GET https://manager.example.com/dataservice/device -> 200
type=text/html;charset=UTF-8
<html> ... <title>Login</title> ...
requests.exceptions.JSONDecodeError: Expecting value: line 1 column 1 (char 0)
```

The login **failed** although its status is 200: a successful `/j_security_check` has an **empty body**, a failed one contains the HTML login page.

| Observation | Cause | Correction |
| --- | --- | --- |
| HTML where JSON is expected | Login failed or session expired | Test the login body; send `j_username` and `j_password` as **form** data (`data=`, not `json=`) |
| GET works, POST refused | `X-XSRF-TOKEN` missing, or obtained in an **earlier session** | `GET /dataservice/client/token` after each login, or the `csrf` value of the JWT login |
| JWT call returns 401 after 30 minutes | Default `duration` of 1800 seconds | `POST /jwt/refresh` with the **refresh** token in the body, or ask for a duration suited to the job |
| Other clients lose their session when scripts run | Sessions never closed: at the maximum, a new login ends the **least recently used** session | `POST /logout` in a `finally` block; one session per run |
| Attach returned 200, router unchanged | 200 only means the job was created | Follow `GET /dataservice/device/action/status/{id}` |
| Statistics incomplete | Large results are paged | Follow `scrollId` for statistics (it expires after **10 minutes**), `offset` and `limit` for configuration data |

> **Exam trap.** `raise_for_status()` does not detect the failed session login. The script crashes later, in `.json()`, far from the real fault.

<!-- section: meraki | objectives: 3.6.1 -->
## Meraki: keys, redirects, limits and batches

| Observation | Cause | Correction |
| --- | --- | --- |
| 401 with a valid key | Header missing or malformed, or lost in a redirect | `Authorization: Bearer`; client that keeps the header for the Meraki hosts |
| 403 on PUT, GET works | Key of a read-only administrator | Key of an account with write access |
| **404** on an existing network | The key cannot see this organization, or wrong ID | `GET /organizations` with the same key: is the organization listed? |
| A POST answers like a GET | The client followed a redirect and changed the method | Use the SDK, or the URL of the organization's own shard |
| 429 in one script only at certain hours | Limit of 10 requests per second is **per organization**, all applications together | `Retry-After`; then find the other consumer |
| Batch created, nothing changed | `confirmed` is false, or the batch failed | Read `status.completed`, `status.failed`, `status.errors` |
| Exactly one page of results | `Link` header ignored | Follow it, or `total_pages="all"` in the SDK |

`GET /organizations/{organizationId}/apiRequests` is the best tool here: it lists the calls received by the dashboard, with filters such as `responseCode`, `sourceIp`, `userAgent` and `adminId`. It shows which application consumes the quota, and proves whether a "lost" request ever arrived. A 502 or 504 usually means that it did not.

Errors have a JSON body to read before the code:

```json
{"errors": ["'vlan' must be an integer"]}
```

The text is often the whole answer. For example, "VLANs are not enabled for this network" means that a setting is missing, not that the path or the key is wrong.

An action batch is **atomic**: one invalid action and none is applied. Do not search for a "partially applied" batch, correct the action named in `status.errors` and submit a new one.

<!-- section: ise | objectives: 3.6.1 -->
## ISE: services, roles and validation

| Observation | Cause | Correction |
| --- | --- | --- |
| Timeout, while the GUI works | **ERS** disabled (the default, and again after an **upgrade**), or port 9060 filtered | Enable it in API Settings; test `https://{ise}:9060/ers/sdk` |
| GET works, POST refused with 403 | Account in **ERS Operator** | Group **ERS Admin** |
| GET works on a secondary node, ERS writes fail | The other nodes offer ERS for reading only | Use the address of the primary Policy Administration node |
| 415 | `Accept` or `Content-Type` missing or unsupported | `application/json` in both |
| 400, schema validation | Missing mandatory field or wrong root object | `{"Sgt": {...}}`, not the bare fields |
| 400, query validation | Bad filter or page size over **100** | `size=100`, then `page=2` |
| Every write fails after a hardening change | CSRF check enabled for ERS | Fetch the token with a GET, send `X-CSRF-Token` |
| 503 on a bulk request | Another bulk operation is running | Wait for its end; one at a time |
| `JSONDecodeError` after a 201 | A creation has no body | Read the `Location` header |

ISE supports about **20 concurrent** API requests in total. A script with 100 threads creates its own 5xx errors: reduce the parallelism or use bulk requests of at most 500 resources. On the server, set the `ers` component to DEBUG in Operations > Troubleshoot > Debug Wizard > Debug Log Configuration, reproduce, then download the logs.

<!-- section: thousandeyes | objectives: 3.6.1 -->
## ThousandEyes: account group, time and quota

The API v7 uses `Authorization: Bearer` at `https://api.thousandeyes.com/v7`.

| Observation | Cause | Correction |
| --- | --- | --- |
| 200, but tests are missing | Another **account group**: an API key uses the group chosen at its creation | Add `aid=` with the right ID, from `GET /v7/account-groups` |
| 400 on test results | `window` together with `startDate` or `endDate`, or `endDate` without `startDate` (the general guide calls them `from` and `to`) | One method only; times in UTC, ISO 8601 |
| Almost no data | Wrong unit: `window=12m` is 12 **minutes** | Always give the unit: `window=12h` |
| 301 | API version that does not exist | `/v7/` in the path |
| 403 on POST | Role without this permission | Role of the user who owns the token |
| Only the first results | Paged answer | Follow `_links.next.href` as given |
| 429 | 240 requests per minute and per **organization** | Wait until `X-Organization-Rate-Limit-Reset` |
| 429 although few valid calls were made | More than 120 replies **401** in an hour from one address | Stop the script, correct the token |

```text
HTTP/1.1 429 Too Many Requests
X-Organization-Rate-Limit-Limit: 240
X-Organization-Rate-Limit-Remaining: 0
X-Organization-Rate-Limit-Reset: 1798020060
```

`Reset` is an **epoch time**, not a number of seconds to wait: `time.sleep(1798020060)` stops the script for decades. Compute the difference with the current time. Instant tests have their own, lower limit with separate headers.

<!-- section: read-the-code | objectives: 3.6.1 -->
## Finding the fault in a script

```python
def wait(api, task_id):
    while True:
        try:
            task = api.get(f"/dna/intent/api/v1/tasks/{task_id}")["response"]
            if task["status"] == "SUCCESS":
                return True
        except Exception:
            pass
```

Four faults: `FAILURE` is never handled, so a failed task loops forever; there is no deadline; there is no pause, so the script exhausts the rate limit; `except Exception: pass` hides a 401 when the token expires. Corrected:

```python
import time

def wait(api, task_id, timeout=600):
    base = f"/dna/intent/api/v1/tasks/{task_id}"
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        status = api.get(base)["response"]["status"]
        if status == "SUCCESS":
            return
        if status == "FAILURE":
            detail = api.get(f"{base}/detail")["response"]
            raise RuntimeError(detail.get("failureReason"))
        time.sleep(3)
    raise TimeoutError(task_id)
```

> **Exam trap.** After a timeout on a POST, the change may exist. Read the state first; repeating the POST can create a duplicate or launch a second deployment.

<!-- section: key-points -->
## Key points

- Classify first: connection, TLS, 401, 403, request content, asynchronous result.
- Catalyst Center: Basic, then `X-Auth-Token`, 60 minutes; follow the task to `failureReason`; success with an unsuitable target sends nothing.
- SD-WAN Manager: an HTML body is a failed login even with 200; POST refused while GET works is the XSRF token; 200 on attach is a job.
- Meraki: 404 can hide a permission; the limit is per organization; `apiRequests` shows who calls; batches are atomic.
- ISE: ERS disabled, ERS Operator, wrong node, root object, empty 201.
- ThousandEyes: `aid`, `window` with a unit, reset header as an epoch time.
