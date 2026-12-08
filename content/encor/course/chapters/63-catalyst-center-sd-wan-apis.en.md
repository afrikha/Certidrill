ENCOR's API questions center on two controllers: Cisco Catalyst Center (formerly DNA Center) for the campus and branch, and Cisco Catalyst SD-WAN Manager (formerly vManage) for the WAN. Objective 6.4 asks what each API family is for, how a client authenticates and what the paths look like; objective 6.5 asks you to read what comes back (status code, then JSON body) from Catalyst Center and from RESTCONF on IOS XE.

<!-- section: catalyst-center-api-map | objectives: 6.4.1 -->
## Catalyst Center API families

Catalyst Center's developer documentation groups its programmable interfaces by direction:

| Direction | Interface | What it does |
| --- | --- | --- |
| Northbound | Intent API | REST API that exposes platform capabilities as intent: the client states the outcome, Catalyst Center works out the device-level steps |
| Eastbound | Events and notifications | Catalyst Center publishes events (for example Assurance and software image management events) to external systems, including through webhook REST endpoints, so they can react automatically |
| Westbound | Integration API | Integrates Assurance workflows and data with third-party IT service management (ITSM) tools for incident, change and problem management |

The current developer documentation names only these three directions; treat a southbound interface found in older study material as history, not as a current Catalyst Center API.

**Intent API properties.** REST over HTTPS with JSON bodies; `GET`, `POST`, `PUT` and `DELETE`; every call authenticated and subject to role-based access control (RBAC); the API catalog is under Platform > Developer Toolkit > APIs. Paths start with `/dna/intent/api/` for intent resources, `/dna/system/api/` for system calls such as authentication, and `/dna/data/api/` for some newer data resources.

**Intent API domains** (DevNet names):

| Domain | Typical subdomains and uses |
| --- | --- |
| Authentication | Obtain the security token that identifies the caller's privileges |
| Know Your Network | Sites, topology, devices, clients, users and issues: mostly `GET` |
| Site Management | Site design, network settings, Software Image Management (SWIM), device onboarding (PnP), configuration templates |
| Connectivity | Fabric wired (SD-Access) and non-fabric wireless provisioning |
| Operational Tasks | Command Runner, network discovery, path trace, file, task, tags |
| Policy | Application policies that reflect business intent |
| Event Management | Subscriptions to notifications for specific events |

> **Exam tip.** Match the requirement to the domain: inventory or client health is Know Your Network; pushing a configuration template or an image upgrade is Site Management; running read-only `show` commands on devices is Command Runner in Operational Tasks; following up an asynchronous request is the Task subdomain.

<!-- section: catalyst-center-requests | objectives: 6.4.1 -->
## Calling the Catalyst Center Intent API

**Authentication** is a two-step token flow:

1. `POST /dna/system/api/v1/auth/token` with HTTP Basic authentication (username and password, base64-encoded in the `Authorization` header). The JSON reply carries the token in the `Token` key.
2. Every later request carries the token in the **`X-Auth-Token`** header. The token lives **60 minutes**; after that the API answers `401 Unauthorized` and the client requests a new token.

```bash
curl -s -X POST -u netops:example-password \
  https://catalyst.example.com/dna/system/api/v1/auth/token
# {"Token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9..."}

curl -s -H "X-Auth-Token: $TOKEN" -H "Accept: application/json" \
  "https://catalyst.example.com/dna/intent/api/v1/network-device?hostname=SW.*&offset=1&limit=500"
```

`GET /dna/intent/api/v1/network-device` lists the inventory and filters on device attributes (`hostname`, `managementIpAddress`, `family`, `role`, `reachabilityStatus`…), with `.*` wildcards. It pages with `offset` (which starts at **1**, not 0) and `limit` (at most 500).

**Asynchronous operations.** Requests that change something (`POST`, `PUT`, `DELETE`) usually start a background task. Catalyst Center answers at once with `202 Accepted` and a body that holds a `taskId` and a ready-made `url` to poll (`dna/intent/api/v1/task/{taskId}`, called with the same `X-Auth-Token`). The script polls that task until it shows an `endTime`, then reads `isError`.

**Command Runner** shows the pattern end to end. It runs read-only commands only:

1. `POST /dna/intent/api/v1/network-device-poller/cli/read-request` with a body such as the one below. The answer is `202` with a `taskId`.
2. `GET` the task until it completes; its `progress` field is a JSON string that contains a `fileId`.
3. `GET /dna/intent/api/v1/file/{fileId}` returns the outputs.

```json
{
  "commands": ["show version", "show ip interface brief"],
  "deviceUuids": ["6b1c2a52-3f0d-4d7e-9a1e-2f4c5b6d7e80"],
  "timeout": 0
}
```

> **Exam trap.** Catalyst Center does not take the password on every call, and it does not use `Authorization: Bearer`. Basic authentication appears once, on the token request; every other call needs `X-Auth-Token`. A script that works for an hour and then fails with `401` has an expired token, not a wrong password.

<!-- section: sd-wan-manager-api | objectives: 6.4.1 -->
## Catalyst SD-WAN Manager API

SD-WAN Manager's REST API controls, configures and monitors the overlay's devices. Every path is prefixed with **`/dataservice`**: `https://sdwan-manager.example.com/dataservice/...`.

**Session-based authentication** (all releases):

1. `POST /j_security_check`, form-encoded `j_username` and `j_password`. Success: empty body and `Set-Cookie: JSESSIONID=...`. Failure: the body is the HTML login page, so the client checks the body for `<html>` rather than the status code.
2. `GET /dataservice/client/token` with the `JSESSIONID` cookie returns the cross-site request forgery (XSRF) token as a plain string.
3. Later requests send the cookie and the **`X-XSRF-TOKEN`** header. Cisco's SD-WAN Getting Started Guide (API Cross-Site Request Forgery Prevention) says the token is required for all `POST` APIs and some `GET` APIs, except endpoints on an allowed list, and that SD-WAN Manager rejects a request without a valid token with response code `403` (forbidden).
4. A session lasts at most 24 hours and expires after 30 minutes idle; beyond 100 sessions, the least recently used one is invalidated. Log out with `/logout`.

**JWT authentication** (from release 20.18.1, alongside sessions): `POST /jwt/login` with a JSON body (`username`, `password`, optional `duration`; default lifetime 1,800 seconds) returns `token`, `refresh` and `csrf`; requests then send `Authorization: Bearer <JWT>`, plus `X-XSRF-TOKEN` on `POST`. A failed login returns `401`; there is no JWT logout.

```bash
curl -s -c cookies.txt -X POST \
  -d "j_username=netops&j_password=example-password" \
  https://sdwan-manager.example.com/j_security_check
TOKEN=$(curl -s -b cookies.txt https://sdwan-manager.example.com/dataservice/client/token)
curl -s -b cookies.txt -H "X-XSRF-TOKEN: $TOKEN" \
  https://sdwan-manager.example.com/dataservice/device
```

**API groups**: administration and settings, configuration (feature profiles, templates), SD-WAN services, partner integrations, and monitoring and troubleshooting (devices, links, applications, alarms, events, audit logs). Typical calls:

| Goal | Call |
| --- | --- |
| Inventory of controllers and WAN edge routers (host name, system IP, site ID, reachability, version, model) | `GET /dataservice/device` |
| Control connections of one device | `GET /dataservice/device/control/synced/connections?deviceId=<system-ip>` |
| Interfaces of one device | `GET /dataservice/device/interface/synced?deviceId=<system-ip>` |
| OMP peer, control connection and BFD session counts | `GET /dataservice/device/counters?deviceId=<system-ip>` |
| Device templates and how many devices use them | `GET /dataservice/template/device` |
| Alarms matching a query | `POST /dataservice/alarms` |

Per-device monitoring calls identify the router by its **system IP** in the `deviceId` query parameter. Device entries use hyphenated keys such as `host-name`, `system-ip`, `site-id`, `device-type` and `reachability`; Cisco's sample scripts read the device list from the `data` key of the response.

| | Catalyst Center | SD-WAN Manager |
| --- | --- | --- |
| Domain | Campus and branch (LAN, SD-Access, wireless) | WAN overlay (Catalyst SD-WAN) |
| Path prefix | `/dna/intent/api/`, `/dna/system/api/` | `/dataservice/` |
| Login | `POST /dna/system/api/v1/auth/token`, Basic | `POST /j_security_check`, form fields (or `POST /jwt/login`) |
| Credential on later calls | `X-Auth-Token` header | `JSESSIONID` cookie + `X-XSRF-TOKEN` (or `Authorization: Bearer`) |
| Lifetime | Token 60 minutes | Session 30 minutes idle, 24 hours maximum; JWT 1,800 s by default |

> **Exam trap.** SD-WAN Manager does not use `X-Auth-Token`, and Catalyst Center does not use `j_security_check`. A `403` from SD-WAN Manager on a `POST` that carries a valid `JSESSIONID` points to a missing or stale `X-XSRF-TOKEN`.

<!-- section: response-codes | objectives: 6.5.1 -->
## Reading HTTP status codes

The first digit gives the class: 2xx success, 3xx redirection, 4xx a problem with the request, 5xx a server failure. Catalyst Center uses the standard HTTP codes; RESTCONF (RFC 8040) ties each code to a situation.

| Code | Meaning | Where you meet it |
| --- | --- | --- |
| 200 OK | Success, body included | Successful `GET`; Catalyst Center token request |
| 201 Created | A new resource exists | RESTCONF `POST`, or `PUT` that creates; the `Location` header gives the new resource's URL |
| 202 Accepted | Request queued, not finished | Catalyst Center changes: the body holds a `taskId`; the outcome is in the task |
| 204 No Content | Success, no body | RESTCONF `PUT` that replaces, `PATCH` without a body, `DELETE` |
| 400 Bad Request | Malformed request or invalid value | Bad JSON, unknown parameter, wrong value |
| 401 Unauthorized | No valid authentication | Expired Catalyst Center token, wrong RESTCONF credentials, failed SD-WAN Manager JWT login |
| 403 Forbidden | Authenticated, not allowed | Missing XSRF token on SD-WAN Manager; RBAC or AAA refusal |
| 404 Not Found | No such resource | Wrong path or ID; RESTCONF read of an instance that does not exist |
| 405 Method Not Allowed | Method not supported on that resource | RESTCONF `operation-not-supported` |
| 406 Not Acceptable | Server cannot produce the `Accept` type | RESTCONF encoding not offered |
| 409 Conflict | Clashes with the current state | RESTCONF `POST` to a resource that already exists; a datastore lock held by another session |
| 415 Unsupported Media Type | Server cannot read the body's `Content-Type` | RESTCONF body encoding not accepted |
| 500 Internal Server Error | Server-side failure | RESTCONF `rollback-failed`, `partial-operation` |

> **Exam trap.** `202 Accepted` is not success: Catalyst Center accepted the request and created a task, and that task can still fail. A script that stops at the `202` never learns that the job failed.

> **Exam tip.** `401` means "who are you?" (no valid credentials or token: authenticate again); `403` means "known, but not allowed" (RBAC, AAA, or a missing anti-CSRF token). Retrying a `403` with the same credentials does not help.

<!-- section: catalyst-center-payloads | objectives: 6.5.1 -->
## Interpreting Catalyst Center payloads

Intent API responses wrap their result in a **`response`** key next to a **`version`** key. For a list, `response` is an array; the number of devices is the length of that array and each element is one device:

```json
{
  "response": [
    {
      "family": "Switches and Hubs",
      "hostname": "SW1.example.com",
      "managementIpAddress": "198.51.100.11",
      "platformId": "C9300-48P",
      "softwareType": "IOS-XE",
      "softwareVersion": "17.12.4",
      "role": "ACCESS",
      "reachabilityStatus": "Reachable",
      "id": "6b1c2a52-3f0d-4d7e-9a1e-2f4c5b6d7e80"
    }
  ],
  "version": "1.0"
}
```

`response[0]["hostname"]` is `SW1.example.com`; the device's UUID, used by other calls such as Command Runner (`deviceUuids`), is `id`, not the serial number or the IP address.

**The asynchronous reply** to a change (`202 Accepted`):

```json
{
  "response": {
    "taskId": "85c95140-50fc-4a57-994d-db58d3afe6b3",
    "url": "dna/intent/api/v1/task/85c95140-50fc-4a57-994d-db58d3afe6b3"
  },
  "version": "1.0"
}
```

**The task**, polled at that URL, answers `200 OK` whether the job worked or not; the body decides. A failed discovery, shaped as in Cisco's asynchronous API guide:

```json
{
  "response": {
    "startTime": 1524880671753,
    "endTime": 1524880671799,
    "serviceType": "Discovery Service",
    "isError": true,
    "progress": "Failed to create discovery",
    "errorCode": "Discovery name is duplicate",
    "failureReason": "Discovery name is duplicate",
    "id": "a8805e89-b400-40a2-b6a2-49a9d8330629"
  },
  "version": "1.0"
}
```

| Field | How to read it |
| --- | --- |
| `endTime` | Present: the task has finished. Absent: still running, poll again |
| `isError` | `false`: the operation succeeded; `true`: it failed |
| `failureReason`, `errorCode` | Why it failed (only on failure) |
| `progress` | Free text, or for Command Runner a JSON string holding the `fileId` |

A request refused outright gets a 4xx code and an error body inside `response`, with `errorCode` (for example `Bad request`), `message` and `detail`.

**Command Runner output** (`GET /dna/intent/api/v1/file/{fileId}`) is an array with one object per device: `deviceUuid`, and `commandResponses` with `SUCCESS` (command → output), `FAILURE` and `BLACKLISTED` (refused commands).

<!-- section: restconf-payloads | objectives: 6.5.1 -->
## Interpreting RESTCONF responses on IOS XE

IOS XE answers RESTCONF through its internal NGINX server: status line, headers, then body. A read of one leaf (`curl -i` prints the headers):

```bash
curl -i -k -u netops:example-password -H 'Accept: application/yang-data+json' \
  https://198.51.100.1/restconf/data/Cisco-IOS-XE-native:native/logging/monitor/severity
```

```text
HTTP/1.1 200 OK
Server: nginx
Content-Type: application/yang-data+json

{
  "Cisco-IOS-XE-native:severity": "informational"
}
```

The top-level key is the **module-qualified** name of the node requested (`module:node`); child nodes inside it are not prefixed unless they come from another module. A `POST` that creates `logging monitor` returns `HTTP/1.1 201 Created` with `Content-Length: 0` and `Location: https://198.51.100.1/restconf/data/Cisco-IOS-XE-native:native/logging/monitor/severity`; a `DELETE` of the same leaf returns `HTTP/1.1 204 No Content`.

**Success codes by method (RFC 8040):** `GET` 200; `POST` 201 with `Location`; `PUT` 201 if it created the resource, 204 if it replaced one; plain `PATCH` (merge) 200 with a body or 204 without; `DELETE` 204.

**Errors** carry an `ietf-restconf:errors` body. RFC 8040's example, returned with `400 Bad Request`:

```json
{
  "ietf-restconf:errors": {
    "error": [
      {
        "error-type": "protocol",
        "error-tag": "invalid-value",
        "error-path": "/example-ops:input/delay",
        "error-message": "Invalid input parameter"
      }
    ]
  }
}
```

`error-type` is the layer (`transport`, `rpc`, `protocol`, `application`), `error-tag` the problem, `error-path` the node, `error-message` the text for humans. The tag sets the status code:

| error-tag | Status code |
| --- | --- |
| `invalid-value` | 400, 404 or 406 |
| `malformed-message`, `unknown-element` | 400 |
| `access-denied` | 401 or 403 |
| `in-use`, `lock-denied`, `resource-denied`, `data-exists`, `data-missing` | 409 |
| `operation-not-supported` | 405 or 501 |
| `operation-failed` | 412 or 500 |

RFC 8040 names `resource-denied` for a `POST` on a resource that already exists (409), and `invalid-value` with `404` for a `GET` of a missing instance.

**Query parameters that change the payload** (`GET` only): `content=config`, `nonconfig` or `all` (default `all`); `depth=1` to `65535` or `unbounded`, to cut subtrees; `fields=` to return only named nodes. Used with another method, they draw a `400`.

> **Exam trap.** An empty body is not an error: `201` and `204` carry none by design. Conversely, a `200` from a Catalyst Center task poll can still describe a failed job.

<!-- section: key-points -->
## Key points

- Catalyst Center: Intent API northbound, events and notifications eastbound (webhooks), integration API westbound (ITSM).
- Catalyst Center login: `POST /dna/system/api/v1/auth/token` with Basic, `Token` in the reply, then `X-Auth-Token` on every call; 60 minutes, then `401`.
- Catalyst Center changes return `202` with `taskId` and `url`; poll the task: `endTime` means finished, `isError` says the outcome, `failureReason` says why. Lists sit in `response`, next to `version`.
- SD-WAN Manager: paths under `/dataservice`; `POST /j_security_check` (`j_username`, `j_password`), `JSESSIONID`, then `X-XSRF-TOKEN` from `/dataservice/client/token` (missing token on `POST`: `403`); 30 minutes idle, 24 hours, 100 sessions; JWT (`/jwt/login`, Bearer) from 20.18.1. Per-device calls take `deviceId=<system-ip>`.
- Codes: 200 body, 201 created (`Location`), 202 queued, 204 no body; 400 bad request, 401 authenticate, 403 forbidden, 404 missing, 405 method, 406 `Accept`, 409 conflict, 415 `Content-Type`, 500 server.
- RESTCONF: `GET` 200, `POST` 201, `PUT` 201 or 204, `PATCH` 200 or 204, `DELETE` 204; errors in `ietf-restconf:errors` with `error-type`, `error-tag`, `error-path`, `error-message`; top-level JSON key `module:node`.
