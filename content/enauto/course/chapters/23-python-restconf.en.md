Topic 2.3 asks you to construct Python solutions that manage and monitor IOS XE configurations through RESTCONF. The exam assumes that you can send a request; it tests whether you send the right one: which URI the method must target, which body the YANG model accepts, what is left on the device afterwards, and what the script should do with the status code. This chapter builds a small client with the `requests` library, then uses it to read, create, merge, replace, delete, batch and save configuration. It follows RFC 8040, RFC 8072 (YANG Patch) and the RESTCONF chapter of the Programmability Configuration Guide for IOS XE 17.18.x. Building payloads from a YANG tree is chapter 12, troubleshooting is chapter 26.

<!-- section: client | objectives: 2.3.1 -->
## A reusable RESTCONF client

The device needs `restconf`, `ip http secure-server` and a user with privilege level 15 (or NACM rules for another level, chapter 26). The client keeps everything that does not change in a `requests.Session`:

```python
import os
from urllib.parse import quote

import requests

NATIVE = "data/Cisco-IOS-XE-native:native"
MEDIA = "application/yang-data+json"


class Restconf:
    def __init__(self, host, ca_bundle):
        self.root = f"https://{host}/restconf"
        self.session = requests.Session()
        self.session.auth = (os.environ["IOSXE_USER"], os.environ["IOSXE_PASSWORD"])
        self.session.verify = ca_bundle
        self.session.headers.update({"Accept": MEDIA, "Content-Type": MEDIA})

    def call(self, method, path, allow=(), **kwargs):
        response = self.session.request(
            method, f"{self.root}/{path}", timeout=(5, 30), **kwargs)
        if response.ok or response.status_code in allow:
            return response
        raise RuntimeError(f"{method} {path}: {response.status_code} {response.text}")


def interface_path(kind, name):
    return f"{NATIVE}/interface/{kind}={quote(str(name), safe='')}"
```

| Detail | Why it is there |
| --- | --- |
| `Accept` and `Content-Type` | `requests` would label a `json=` body `application/json`, which is not a RESTCONF media type. A `Content-Type` set on the session is kept |
| `quote(..., safe='')` | The key `0/0/1` must become `0%2F0%2F1`. The default of `quote` leaves `/` unencoded, and the URI gets extra path levels |
| `verify=ca_bundle` | Checks the device certificate against your CA instead of `verify=False` |
| `timeout=(5, 30)` | Connect and read timeouts: `requests` waits forever by default |
| `allow=(404,)` or `allow=(409,)` | "Does not exist" and "already exists" can be normal answers, but only for the calls that expect them. Any other error stops the script |

Cisco's guide states, in its NETCONF chapter, that token-based RESTCONF authentication is not supported: credentials go with each request, so there is no login call and no token to refresh.

> **Exam trap.** `quote("0/0/1")` returns `0/0/1` unchanged. The missing argument in the script is `safe=''`.

<!-- section: reading | objectives: 2.3.1 -->
## Reading and monitoring with GET

```python
def get_interface(rc, kind, name):
    response = rc.call("GET", interface_path(kind, name), allow=(404,),
                       params={"content": "config"})
    if response.status_code == 404:
        return None
    entry = response.json()[f"Cisco-IOS-XE-native:{kind}"]
    return entry[0] if isinstance(entry, list) else entry


def interfaces_not_ready(rc):
    response = rc.call(
        "GET", "data/Cisco-IOS-XE-interfaces-oper:interfaces/interface",
        params={"fields": "name;oper-status;statistics/in-crc-errors"})
    result = {}
    for intf in response.json()["Cisco-IOS-XE-interfaces-oper:interface"]:
        crc = int(intf.get("statistics", {}).get("in-crc-errors", 0))
        if intf["oper-status"] != "if-oper-state-ready" or crc > 0:
            result[intf["name"]] = (intf["oper-status"], crc)
    return result
```

| Query parameter (GET only) | Use |
| --- | --- |
| `content=config`, `nonconfig` or `all` (default) | Separate configuration from operational data |
| `depth=1` to `65535`, or `unbounded` (default) | Limit the levels returned. Level 1 is the target itself, so `depth=2` lists what exists directly under a container |
| `fields=name;description` or `fields=a(b;c)` | Return only the named nodes: less data and less load on the device |

Three details of the reply break scripts. The top-level key is qualified with the module name. RFC 7951 encodes a list as an array even with one entry, hence `entry[0]` (the helper also tolerates a single object). And 64-bit integers are JSON **strings**: `in-crc-errors` is a `uint64`, so it goes through `int()` before any comparison.

> **Exam trap.** Monitoring data comes from operational models (`Cisco-IOS-XE-interfaces-oper`), not from `Cisco-IOS-XE-native`. A GET of the native model shows that an interface is configured, never that it is up.

<!-- section: create-merge-replace | objectives: 2.3.1 -->
## Creating, merging and replacing

The same body, sent with three methods, gives three results. The body describes Loopback 10 with a new description only:

```python
LOOPBACK = {"Cisco-IOS-XE-native:Loopback": [{"name": 10, "description": "Router ID"}]}


def create(rc):
    return rc.call("POST", f"{NATIVE}/interface", allow=(409,),
                   json=LOOPBACK).status_code


def merge(rc):
    return rc.call("PATCH", interface_path("Loopback", 10), json=LOOPBACK).status_code


def replace(rc):
    return rc.call("PUT", interface_path("Loopback", 10), json=LOOPBACK).status_code
```

| Request | Loopback 10 does not exist | Loopback 10 exists with description `OLD` and address 10.255.0.1/32 |
| --- | --- | --- |
| `POST` to the parent (`.../interface`) | 201 Created | **409 Conflict**, nothing changes |
| `PATCH` to `.../Loopback=10` | Error: PATCH never creates its own target | 204: description changed, **address kept** |
| `PUT` to `.../Loopback=10` | 201 Created | 204: description changed, **address removed** |
| `PATCH` to the parent (`.../interface`) with a body rooted at `interface` | 204: entry created as a child | 204: description changed, address kept |

The last row is the RESTCONF equivalent of the NETCONF `merge` operation: the target is a container that always exists, and a plain patch may create children inside it. Use it when the script must work whether or not the object is already there:

```python
def ensure_loopback(rc, number, description):
    current = get_interface(rc, "Loopback", number)
    if current and current.get("description") == description:
        return "unchanged"
    entry = {"name": number, "description": description}
    body = {"Cisco-IOS-XE-native:interface": {"Loopback": [entry]}}
    rc.call("PATCH", f"{NATIVE}/interface", json=body)
    return "changed"
```

Rules for the body:

- It represents the **target resource** for PUT and PATCH, and the **new child** for POST. The top-level member changes with the target: `Loopback` in the first example, `interface` in the second.
- The key in the body must equal the key in the URI. Neither PUT nor PATCH can rename an entry.
- Types come from the model: the `name` of a `Loopback` is a number (`10`), the `name` of a `GigabitEthernet` is a string (`"0/0/1"`).
- Mandatory leaves are needed when the entry is created or replaced. In `ietf-interfaces`, `type` is mandatory: a PUT without `"type": "iana-if-type:softwareLoopback"` is invalid.

> **Exam trap.** To change one value, read-modify-write with PUT works only if you send **everything** back. A PUT with the new description alone removes the address, the VRF and the ACL of that interface. If it is the management interface, the script loses the device.

<!-- section: delete-save | objectives: 2.3.1 -->
## Deleting and saving

```python
def remove_interface(rc, kind, name):
    response = rc.call("DELETE", interface_path(kind, name), allow=(404,))
    return "deleted" if response.status_code == 204 else "absent"


def save_config(rc):
    return rc.call("POST", "operations/cisco-ia:save-config").json()
```

The 404 is the answer to a URI that leads to no resource. RFC 8040 only says that DELETE fails when the resource is missing, and it maps the error-tag `data-missing` to 409: check what your release returns before you rely on `allow=(404,)`.

DELETE takes no body and returns 204 No Content. It removes one list instance per request, or a single leaf if the URI ends with the leaf (`.../Loopback=10/description`). A plain PATCH cannot delete anything: omitting a leaf means "leave it alone", and sending an empty string is a value, not a deletion.

RESTCONF writes to the running configuration. `cisco-ia:save-config` is a YANG RPC, so it is a **POST under `/restconf/operations`**, not under `/data`. It is the RESTCONF equivalent of `copy running-config startup-config`.

> **Exam trap.** After a 204, `response.json()` raises an exception because there is no body. Test the status code, and parse JSON only when content is expected.

<!-- section: yang-patch | objectives: 2.3.1 -->
## Several edits in one request with YANG Patch

Each RESTCONF request is its own transaction: if a script sends five PATCH requests and the third fails, the first two stay. RESTCONF has no confirmed commit either. When several edits must succeed or fail together, send a **YANG Patch** (RFC 8072, supported since IOS XE 17.1.1): one PATCH whose body is an ordered list of edits, with the media type `application/yang-patch+json` or `application/yang-patch+xml`.

```python
def swap_loopbacks(rc):
    patch = {"ietf-yang-patch:yang-patch": {
        "patch-id": "swap-loopbacks",
        "edit": [
            {"edit-id": "new", "operation": "create", "target": "/Loopback=20",
             "value": {"Cisco-IOS-XE-native:Loopback": [{"name": 20}]}},
            {"edit-id": "old", "operation": "delete", "target": "/Loopback=10"},
        ],
    }}
    response = rc.call("PATCH", f"{NATIVE}/interface", json=patch,
                       headers={"Content-Type": "application/yang-patch+json"})
    status = response.json()["ietf-yang-patch:yang-patch-status"]
    if "ok" not in status:
        raise RuntimeError(status)
```

| Plain PATCH | YANG Patch |
| --- | --- |
| `application/yang-data+json` | `application/yang-patch+json` |
| One merge into the target | Ordered edits: `create`, `delete`, `insert`, `merge`, `move`, `replace`, `remove` |
| Cannot delete | Can delete or remove |
| 204 without a body on success | A `yang-patch-status` body with `ok`, or the `edit-id` that failed |

Each `target` is relative to the request URI. The RFC requires all or nothing: if one edit fails, the datastore is not changed. Check support by reading `data/ietf-restconf-monitoring:restconf-state/capabilities` and looking for `yang-patch`.

<!-- section: safe-updates | objectives: 2.3.1 -->
## Sharing the device with other clients

| Situation | What RESTCONF does (RFC 8040) |
| --- | --- |
| A NETCONF session holds a lock on the datastore | The edit fails with **409** and the error-tag `in-use`. RESTCONF cannot lock or unlock |
| The candidate datastore is enabled | The edit goes to the candidate and is committed at once, **with any pending edits** left there by a NETCONF session |
| A NETCONF confirmed commit is waiting | A RESTCONF edit acts as the **confirming commit** (or fails with 409 if `persist` was used) |
| Someone changed the resource since you read it | With `If-Match` and the `ETag` of your GET, the server answers **412** instead of overwriting |

So a 409 has more than one meaning. After a POST it usually says that the resource exists; on a PUT, PATCH or DELETE, suspect a lock. The `error-tag` in the `ietf-restconf:errors` body tells them apart, and only `in-use` or `lock-denied` is worth a retry after a pause.

> **Exam trap.** Do not mix a RESTCONF script with a NETCONF confirmed commit on the same device: the RESTCONF edit can confirm the change that the other tool was still testing.

> **Exam tip.** Choose the interface from the requirement: "roll back automatically if the device becomes unreachable" or "lock the datastore" is NETCONF; "stateless HTTPS calls with JSON" is RESTCONF; "several RESTCONF edits, all or none" is YANG Patch.

<!-- section: key-points -->
## Key points

- One `requests.Session` with `application/yang-data+json` in both headers, basic authentication, a CA bundle and a timeout; keys encoded with `quote(key, safe='')`.
- POST targets the parent and returns 201, or 409 if the child exists. PUT creates or replaces the target (201 or 204). PATCH merges into a target that exists (204).
- PATCH on the parent container creates or updates the child, which makes it the safe "ensure" request; PUT removes whatever the body omits.
- Monitor with the `*-oper` models; use `content`, `depth` and `fields` to reduce the reply; convert 64-bit counters with `int()`.
- DELETE one instance at a time, 204 without a body; save with `POST /restconf/operations/cisco-ia:save-config`.
- YANG Patch (`application/yang-patch+json`) applies ordered edits atomically and reports in `yang-patch-status`.
- 409 means "exists" after a POST or "locked" (`in-use`); 412 means that the `ETag` changed; no locks and no confirmed commit in RESTCONF.
