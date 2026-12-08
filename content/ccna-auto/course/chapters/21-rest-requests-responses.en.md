A REST API call is an HTTP request built from five parts: a method, a URL, headers, an optional body and, coming back, a response with a status code, headers and a body. The exam gives you an extract of API documentation (Meraki, Catalyst Center, Webex) and asks which request accomplishes a task, what a response means, or whether an API is REST or RPC, synchronous or asynchronous. This chapter builds those requests from the documentation, reads the responses line by line and compares the API styles. Status codes in detail and authentication are in the next chapter; Python code is in the chapter after it.

<!-- section: request-anatomy | objectives: 2.1.1 -->
## The parts of a REST request

A REST API exposes **resources** (an organization, a network, a device, a message) identified by URLs. The client acts on a resource with an HTTP **method**.

```text
POST https://webexapis.com/v1/messages HTTP/1.1
Host: webexapis.com
Authorization: Bearer <access token>
Content-Type: application/json
Accept: application/json

{"roomId": "Y2lzY29zcGFyazovL3VzL1JPT00vMTIz", "markdown": "Backup of **R1** finished"}
```

| Part | In the example | Role |
| --- | --- | --- |
| Method | `POST` | The action on the resource |
| Base URL | `https://webexapis.com/v1` | Scheme, host and API version, the same for every call of the API |
| Resource path | `/messages` | The resource or collection |
| Headers | `Authorization`, `Content-Type`, `Accept` | Metadata: credentials, format of the body sent, format wanted back |
| Body | The JSON object | The data sent; usually empty on `GET` and `DELETE` |

A URL can carry data in two places, and the documentation says which one each parameter uses:

```text
https://api.meraki.com/api/v1/organizations/123456/devices?perPage=50
\___/   \____________/\_____/\__________________________/ \_________/
scheme       host     base         resource path          query string
                      path    (123456 = path parameter)
```

| Parameter kind | Where | Typical use | Documentation shows it as |
| --- | --- | --- | --- |
| Path parameter | Inside the path | Identifies one resource | `/organizations/{organizationId}/devices` |
| Query parameter | After `?`, pairs joined with `&` | Filter, sort, paginate, select fields | "Query parameters: perPage, startingAfter…" |
| Body parameter | In the request body (JSON) | The content of a resource to create or change | "Request body schema" or an example payload |
| Header | Request headers | Authentication, content negotiation | `Authorization`, `X-Auth-Token`, `Accept` |

Headers you must know on the request side:

| Header | Meaning | Example |
| --- | --- | --- |
| `Content-Type` | Media type of the body **sent** | `application/json`, `application/yang-data+json` (RESTCONF) |
| `Accept` | Media types the client **wants** in the response | `application/json`, `application/xml` |
| `Authorization` | Credentials | `Basic dXNlcjpwYXNz`, `Bearer eyJhbGci...` |
| `X-Auth-Token` | Custom token header (Catalyst Center) | The token returned by the authentication call |
| `User-Agent` | Identifies the client | `python-requests/2.32.3` |

> **Exam trap.** `Content-Type` describes what you send; `Accept` asks for what you want back. A `GET` has no body, so it needs `Accept`, not `Content-Type`; a `POST` with a JSON body needs `Content-Type: application/json`.

<!-- section: methods | objectives: 2.1.1 -->
## HTTP methods, CRUD and idempotence

| Method | CRUD action | Typical target | Body | Safe | Idempotent |
| --- | --- | --- | --- | --- | --- |
| `GET` | Read | A collection or one resource | No | Yes | Yes |
| `POST` | Create (or trigger an action) | A **collection** (`/networks`); the server chooses the ID | Yes | No | No |
| `PUT` | Replace (or create at a known URL) | One resource (`/networks/N_1`) | Yes, the full representation | No | Yes |
| `PATCH` | Partial update | One resource | Yes, only the changed fields | No | Not guaranteed |
| `DELETE` | Delete | One resource | Usually no | No | Yes |
| `HEAD` | Read headers only | Like `GET`, no body returned | No | Yes | Yes |
| `OPTIONS` | Discover the allowed methods | Any | No | Yes | Yes |

- **Safe** (RFC 9110): the method does not change the server state. **Idempotent**: sending the same request several times has the same effect on the server as sending it once. `DELETE` sent twice leaves the resource deleted (the second call may return `404`, but the state is the same); `POST` sent twice creates two resources.
- An idempotent request can be **retried** safely after a timeout; a `POST` cannot without checking whether the first one succeeded.
- Many Cisco APIs use `PUT` for updates where the documentation shows only some fields in the body (Meraki "Update Network" is a `PUT` with optional fields). Follow the documentation of the operation, not the textbook rule.

> **Exam trap.** "Idempotent" is not "safe". `PUT` and `DELETE` change the server but are idempotent; `POST` is neither safe nor idempotent. A stem that asks which method to retry automatically after a lost response wants an idempotent one.

<!-- section: from-documentation | objectives: 2.1.1 -->
## From API documentation to a request

API reference pages list, for each operation: the method and path template, the path, query and body parameters with their types and which are required, the authentication, and example responses. Turning them into a request is mechanical:

```text
Get Organization Networks
GET /organizations/{organizationId}/networks
Path parameters:  organizationId (string, required)
Query parameters: perPage (integer), startingAfter (string), tags (array)
Authorization:    Bearer <API key>
Base URI:         https://api.meraki.com/api/v1
```

Task: list the first 10 networks of organization `549236`.

```bash
curl -s "https://api.meraki.com/api/v1/organizations/549236/networks?perPage=10" \
  -H "Authorization: Bearer $MERAKI_DASHBOARD_API_KEY" \
  -H "Accept: application/json"
```

Steps to check in any answer option:

1. **Method** matches the task (read = `GET`, create = `POST` on the collection, update = `PUT`/`PATCH` on the item, delete = `DELETE` on the item).
2. **Base URL + path**, with every `{placeholder}` replaced by a value and no placeholder left in braces.
3. **Query parameters** after `?`, separated by `&`, spelled as documented (case matters: `perPage`, not `per_page`).
4. **Headers**: the authentication header the API documents, `Content-Type` when a body is sent.
5. **Body**: valid JSON with every required field, correct types (`"vlan": 10` is a number, `"10"` a string), sent only where the operation defines one.

The same with a body. Documentation: `POST /organizations/{organizationId}/networks`, body fields `name` (required), `productTypes` (required, array), `timeZone`, `tags`.

```bash
curl -s -X POST "https://api.meraki.com/api/v1/organizations/549236/networks" \
  -H "Authorization: Bearer $MERAKI_DASHBOARD_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "Branch-12", "productTypes": ["appliance", "switch"], "timeZone": "Europe/Paris"}'
```

| `curl` option | Meaning |
| --- | --- |
| `-X POST` | Method (default `GET`; `-d` alone switches to `POST`) |
| `-H "Name: value"` | Adds a request header |
| `-d '...'` | Request body |
| `-u user:password` | Basic authentication (builds the `Authorization: Basic` header) |
| `-i` | Shows the response status line and headers with the body |
| `-k` | Skips TLS certificate verification (labs with self-signed certificates only) |

> **Exam tip.** When two options differ only by one detail, check in this order: method, path (including the version segment such as `/api/v1` or `/dna/intent/api/v1`), parameter location (path versus query versus body), header name, JSON syntax (double quotes, no trailing comma).

<!-- section: response-parts | objectives: 2.6.1 -->
## Interpreting an HTTP response

A response has three parts: the **status line** (protocol version, status code, reason phrase), the **headers**, and the **body**.

```text
HTTP/1.1 201 Created
Content-Type: application/json
Date: Tue, 08 Dec 2026 09:14:02 GMT

{"id": "L_646829496481105433", "organizationId": "549236", "name": "Branch-12",
 "productTypes": ["appliance", "switch"], "timeZone": "Europe/Paris", "tags": []}
```

| Part | What to read | In the example |
| --- | --- | --- |
| Status code | Outcome class: 2xx success, 3xx redirection, 4xx client error, 5xx server error | `201`: the network was created |
| Headers | Metadata about the response | `Content-Type` says the body is JSON |
| Body | The data, in the format of `Content-Type` | The new network, with the ID the server assigned |

Response headers that exam exhibits use:

| Header | Tells you | Typical status |
| --- | --- | --- |
| `Content-Type` | Format of the body (`application/json`, `application/xml`) | Any |
| `Content-Length` | Size of the body in bytes | Any |
| `Location` | URL of the created resource, or the redirection target | `201`, `3xx` |
| `Retry-After` | Seconds to wait (or a date) before retrying | `429`, `503` |
| `Link` | URLs of the `first`, `prev`, `next`, `last` pages (pagination) | `200` |
| `WWW-Authenticate` | The authentication scheme the server expects | `401` |
| `Allow` | Methods the resource supports | `405` |
| `ETag`, `Cache-Control` | Version of the representation and caching rules | `200`, `304` |

Body shapes differ by API, and the exam checks that you index them correctly:

| API | Shape of a list response | Getting the first item's name in Python |
| --- | --- | --- |
| Meraki Dashboard | A bare JSON array `[ {...}, {...} ]` | `data[0]["name"]` |
| Catalyst Center | An object with a `response` key that holds the array, and a `version` key | `data["response"][0]["hostname"]` |
| Webex | An object with an `items` key that holds the array | `data["items"][0]["title"]` |

A Catalyst Center device list response, shortened:

```json
{
  "response": [
    {
      "hostname": "SW1.example.com",
      "managementIpAddress": "10.10.20.81",
      "platformId": "C9300-24U",
      "softwareVersion": "17.12.4",
      "reachabilityStatus": "Reachable"
    }
  ],
  "version": "1.0"
}
```

> **Exam trap.** A `2xx` code with an empty body is normal: `204 No Content` (typical after `DELETE` or some `PUT` calls) has no body at all, so code that parses JSON from it fails. Conversely, an error response often has a JSON body with details: read the status code first, then the body.

<!-- section: rest-vs-rpc | objectives: 2.8.1 -->
## REST versus RPC

**REST** (Representational State Transfer) is an architectural style. Its constraints:

| Constraint | Meaning |
| --- | --- |
| Client-server | User interface and data storage are separated and evolve independently |
| Stateless | Each request carries everything needed to process it (including credentials); the server keeps no session context between requests |
| Cacheable | Responses say whether they can be cached, so clients and intermediaries can reuse them |
| Uniform interface | Resources identified by URIs, manipulated through representations (JSON, XML) with standard methods; responses are self-descriptive |
| Layered system | The client cannot tell whether it talks to the server or to an intermediary (proxy, load balancer, gateway) |
| Code on demand (optional) | The server can send executable code to the client |

**RPC** (Remote Procedure Call) exposes **operations** rather than resources: the client calls a named procedure with parameters, usually always with `POST` to a single endpoint, and the procedure name is in the body.

```json
[
  {
    "jsonrpc": "2.0",
    "method": "cli",
    "params": {"cmd": "show version", "version": 1},
    "id": 1
  }
]
```

This is an NX-API CLI request in JSON-RPC 2.0: it is sent with `POST` to `/ins` on a Nexus switch, with `Content-Type: application/json-rpc`. The same pattern exists in XML-RPC, SOAP (XML envelopes, used by the Unified CM AXL API), NETCONF (`rpc` operations such as `get-config` over SSH) and gRPC (Protocol Buffers over HTTP/2).

| Aspect | REST | RPC |
| --- | --- | --- |
| What the URL names | A resource (noun): `/networks/N_1/devices` | An endpoint; the action (verb) is in the body: `"method": "cli"` |
| HTTP methods | `GET`, `POST`, `PUT`, `PATCH`, `DELETE` carry the meaning | Usually `POST` for everything |
| Payload format | JSON or XML representations | JSON-RPC, XML-RPC, SOAP XML, Protocol Buffers |
| Use of HTTP status codes | Meaningful (`201`, `404`, `409`…) | Often `200` with the error inside the body (`"error"` object) |
| Cisco examples | Meraki Dashboard, Catalyst Center, Webex, RESTCONF, Catalyst SD-WAN Manager | NX-API JSON-RPC, NETCONF, AXL (SOAP), gNMI/gRPC |

> **Exam trap.** Using HTTP and JSON does not make an API RESTful. A single `/ins` endpoint receiving `POST` requests whose body names the method is RPC. Statelessness is a REST constraint: an API that requires a server-side session for every call breaks it, while a token sent with **each** request keeps it.

<!-- section: sync-async | objectives: 2.8.1 -->
## Synchronous versus asynchronous APIs

In a **synchronous** API call, the server does the work before answering: the client waits and gets the result in the response (`200 OK` with the data, `201 Created`). Simple to code, but the client is blocked, and long operations hit timeouts.

In an **asynchronous** API call, the server accepts the request, answers at once with `202 Accepted` and a reference to the work, and does the work in the background. The client then gets the result by:

- **Polling** a status URL until the task finishes, or
- **Callback**: the server notifies a URL the client registered (a webhook).

Catalyst Center works this way. Its Platform User Guide (Developer Toolkit chapter) states that Catalyst Center APIs use a task-based response architecture, so all `PUT`, `POST` and `DELETE` requests have a task-based response: when the answer is `202 Accepted`, the body includes a **task ID** and a **URL** that you query (with `GET`) for more information about the task, for example to find out whether a lengthy task has completed. Since release 2.3.7.6 the Task APIs include `GET /dna/intent/api/v1/tasks/{id}` (get a task by ID) and `GET /dna/intent/api/v1/tasks/{id}/detail`. The script keeps the task ID from the `202` body and sends `GET` requests until the task reports success or failure.

| Requirement | Style |
| --- | --- |
| Read a device list and print it immediately | Synchronous `GET` |
| Provision 200 switches, which takes minutes | Asynchronous: `202`, then poll the task |
| Be told when a message is posted, without polling | Asynchronous notification by webhook |
| The script must not block while 50 API calls are in flight | Client-side concurrency (threads or `asyncio`), whatever the API style |

> **Exam trap.** `202 Accepted` does not mean the change is done: it means the request was accepted for processing. The outcome (success or failure) is in the task status, which can fail even though the original request returned `202`.

<!-- section: key-points -->
## Key points

- Request = method + URL (base URL, path with path parameters, query string) + headers + optional body; response = status code + headers + body.
- `Content-Type` = format of the body sent; `Accept` = format wanted back.
- `GET`, `HEAD`, `OPTIONS` are safe; `GET`, `PUT`, `DELETE` are idempotent; `POST` is neither, `PATCH` is not guaranteed idempotent.
- Build requests from the documentation: replace every `{placeholder}`, put each parameter where the documentation says, use the documented header.
- `201` + `Location` for a created resource, `204` with no body, `Retry-After` on `429`/`503`, `Link` for pagination, `Allow` on `405`.
- Meraki returns bare arrays, Catalyst Center wraps lists in `response`, Webex in `items`.
- REST: resources, standard methods, stateless, cacheable, layered, uniform interface. RPC: named procedures, usually `POST` to one endpoint (NX-API JSON-RPC, NETCONF, SOAP).
- Asynchronous APIs answer `202` with a task reference (Catalyst Center: a task ID and a URL); poll the status URL or receive a webhook.
