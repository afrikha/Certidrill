Topic 1.3 gives you a YANG model and asks you to construct the RESTCONF requests that manage VLANs, OSPF, interface settings, ACLs and asset data. Three skills are tested: turning the YANG tree into a correct URI, writing a body that the model accepts in JSON or XML, and choosing the method whose semantics (create, replace, merge, delete) match the requirement, as RFC 8040 defines them. This chapter follows RFC 8040, RFC 7951 for the JSON encoding, and the RESTCONF chapter of the Programmability Configuration Guide for Cisco IOS XE 17.18.x. RESTCONF and YANG basics are assumed from CCNA Automation; chapter 27 goes deeper into YAML and JSON representations.

<!-- section: restconf-on-iosxe | objectives: 1.3.1 -->
## Enabling and discovering RESTCONF on IOS XE

RESTCONF runs over HTTPS. On IOS XE, the `restconf` command enables the interface and `ip http secure-server` provides the HTTPS server; the user needs privilege level 15 (local or from RADIUS or TACACS+).

```text
R1(config)# aaa new-model
R1(config)# aaa authentication login default local
R1(config)# aaa authorization exec default local
R1(config)# username netops privilege 15 secret <password>
R1(config)# ip http secure-server
R1(config)# restconf
R1(config)# end
R1# show platform software yang-management process
```

The `show` command lists the processes behind the YANG interfaces; configuring `restconf` starts them. `show running-config | format restconf-json` prints the running configuration as RESTCONF JSON, which is the fastest way to see how a CLI line is represented in the native model.

A client finds the API root with `GET /.well-known/host-meta`, whose `restconf` link points to `/restconf` on IOS XE. Under the root:

| Resource | Path | Use |
| --- | --- | --- |
| Datastore | `/restconf/data` | Configuration and operational data, one combined tree |
| Operations | `/restconf/operations/<module>:<rpc>` | Invoke a YANG RPC with POST |
| YANG library version | `/restconf/yang-library-version` | Version of the YANG library the server implements |

> **Exam trap.** `restconf` alone is not enough: without `ip http secure-server` there is no HTTPS listener, and a user below privilege 15 is refused. NETCONF (`netconf-yang`, SSH port 830) is a separate feature: enabling one does not enable the other.

<!-- section: uri-from-yang | objectives: 1.3.1 -->
## Building the URI from the YANG model

A data resource URI is `/restconf/data/` followed by the path of data nodes from the top-level node to the target, separated by `/`. RFC 8040 rules:

- The first node is prefixed with its **module name** and a colon (`Cisco-IOS-XE-native:native`), and so is every node defined in a module other than its parent's, which happens at each augmentation (`vlan/Cisco-IOS-XE-vlan:vlan-list`).
- A **list instance** is `list=key`; with several keys, the values follow the order of the YANG `key` statement, separated by commas (`network=10.0.12.0,0.0.0.3`). Every key must be given.
- Reserved characters in key values are **percent-encoded**: `/` becomes `%2F`, a comma inside a key `%2C`, a space `%20`.
- YANG `choice` and `case` statements are not data nodes: they never appear in the URI or the body.

The VLAN list of the native model is augmented by the `Cisco-IOS-XE-vlan` module, OSPF by `Cisco-IOS-XE-ospf` and ACLs by `Cisco-IOS-XE-acl`, so the module prefix changes in the middle of the path:

```text
module: Cisco-IOS-XE-native
  +--rw native
     +--rw vlan
     |  +--rw ios-vlan:vlan-list* [id]
     |     +--rw ios-vlan:id      uint16
     |     +--rw ios-vlan:name?   string
     +--rw router
        +--rw ios-ospf:router-ospf
           +--rw ios-ospf:ospf
              +--rw ios-ospf:process-id* [id]
                 +--rw ios-ospf:id           uint16
                 +--rw ios-ospf:router-id?   inet:ipv4-address
                 +--rw ios-ospf:network* [ip wildcard]
```

| Object | URI after `/restconf/data/` |
| --- | --- |
| VLAN 30 | `Cisco-IOS-XE-native:native/vlan/Cisco-IOS-XE-vlan:vlan-list=30` |
| OSPF process 1 | `Cisco-IOS-XE-native:native/router/Cisco-IOS-XE-ospf:router-ospf/ospf/process-id=1` |
| Extended ACL WEB-IN | `Cisco-IOS-XE-native:native/ip/access-list/Cisco-IOS-XE-acl:extended=WEB-IN` |
| Interface Gi0/0/1, native model | `Cisco-IOS-XE-native:native/interface/GigabitEthernet=0%2F0%2F1` |
| Interface Gi0/0/1, IETF model | `ietf-interfaces:interfaces/interface=GigabitEthernet0%2F0%2F1` |
| Hardware inventory (operational) | `Cisco-IOS-XE-device-hardware-oper:device-hardware-data/device-hardware/device-inventory` |

The tree above uses the short prefixes of a YANG tree diagram (`ios-vlan`, `ios-ospf`); the URI always uses the **module name**.

> **Exam trap.** The native model splits an interface into a list per type (`GigabitEthernet`) keyed by the number (`0/0/1`); `ietf-interfaces` uses one `interface` list keyed by the full name (`GigabitEthernet0/0/1`). In both, the slashes of the key must be written `%2F`: an unencoded `/` adds path levels and the server returns an error.

> **Exam trap.** `ios-vlan:vlan-list` in a tree diagram is not what goes in the URI: the prefix is replaced by the module name, `Cisco-IOS-XE-vlan:vlan-list`.

<!-- section: media-types-bodies | objectives: 1.3.1 -->
## Media types and request bodies

RESTCONF defines two media types: `application/yang-data+json` and `application/yang-data+xml`. `Content-Type` describes the body you send and must be present when there is a body; `Accept` asks for the response encoding. A server that cannot read the request encoding answers **415 Unsupported Media Type**; one that cannot produce any accepted encoding answers **406 Not Acceptable**. Plain `application/json` is not a RESTCONF media type.

The body represents the **target resource** itself. In JSON (RFC 7951):

- The top-level member name is qualified with its module name: `"Cisco-IOS-XE-vlan:vlan-list"`. A nested member is qualified only when its module differs from its parent's.
- A list, even targeted by one key, is a JSON **array** of objects.
- `int64`, `uint64` and `decimal64` values are JSON **strings**; smaller integers are numbers.
- A leaf of type `empty` is `[null]`.

```json
{
  "Cisco-IOS-XE-vlan:vlan-list": [
    {
      "id": 30,
      "name": "PRINTERS"
    }
  ]
}
```

The same resource in XML uses the module's namespace instead of the module name:

```text
<vlan-list xmlns="http://cisco.com/ns/yang/Cisco-IOS-XE-vlan">
  <id>30</id>
  <name>PRINTERS</name>
</vlan-list>
```

An extended ACL entry shows the type rules at work: `sequence` is a `uint64` (a string), `any` is an `empty` leaf, and `dst-eq` accepts a port number or a name.

```json
{
  "Cisco-IOS-XE-acl:extended": [
    {
      "name": "WEB-IN",
      "access-list-seq-rule": [
        {
          "sequence": "10",
          "ace-rule": {
            "action": "permit",
            "protocol": "tcp",
            "any": [null],
            "dst-host-address": "192.0.2.80",
            "dst-eq": 443
          }
        }
      ]
    }
  ]
}
```

> **Exam trap.** A body that starts with `"vlan-list"` without the module name, that gives a list as a single object instead of an array, or that encodes a `uint64` as a bare number, does not follow RFC 7951 and can be rejected with 400 Bad Request.

<!-- section: methods | objectives: 1.3.1 -->
## Choosing the method

| Method | Target in the URI | Effect | Success |
| --- | --- | --- | --- |
| GET | The resource to read | Returns it | 200 OK |
| POST | The **parent** of the new resource | Creates exactly one child; fails if it exists | 201 Created, with `Location` |
| PUT | The resource itself | Creates it, or **replaces** it entirely | 201 Created (new) or 204 No Content (replaced) |
| PATCH | The resource itself (must exist) | **Merges** the body into it; can create or update children, never delete | 200 OK or 204 No Content |
| DELETE | The resource itself | Deletes it (one list instance at a time) | 204 No Content |
| POST | `/restconf/operations/...` | Invokes an RPC | 200 OK with output, 204 without |

Decision rules the exam relies on:

- "Create only if it does not exist, and tell me if it does": **POST** to the parent; an existing resource returns **409 Conflict**.
- "Make it exactly this, whatever is there now": **PUT**. Children missing from the body are removed. PUT is idempotent: repeating it gives the same result.
- "Change one leaf and keep the rest": **PATCH**. PATCH on a target that does not exist does not create it.
- With PUT or PATCH on a list instance, the key in the body must equal the key in the URI; neither method can change a key.
- A PUT on `/restconf/data` itself replaces the **entire datastore**.

Change only the description of an interface that already has an address:

```text
PATCH /restconf/data/Cisco-IOS-XE-native:native/interface/GigabitEthernet=0%2F0%2F1 HTTP/1.1
Host: 192.0.2.21
Content-Type: application/yang-data+json

{"Cisco-IOS-XE-native:GigabitEthernet": [{"name": "0/0/1", "description": "WAN to ISP-A"}]}

HTTP/1.1 204 No Content
```

The same body with PUT would replace the whole interface entry, so its IP address would disappear. Create an ACL only if no ACL of that name exists:

```bash
curl -i -X POST \
  -u "$RC_USER:$RC_PASS" --cacert corp-ca.pem \
  -H "Content-Type: application/yang-data+json" \
  -H "Accept: application/yang-data+json" \
  -d @web-in.json \
  "https://192.0.2.21/restconf/data/Cisco-IOS-XE-native:native/ip/access-list"
```

Here `web-in.json` is the ACL body shown above; the response is `201 Created` with a `Location` ending in `Cisco-IOS-XE-acl:extended=WEB-IN`, or `409 Conflict` if it exists. Defining the ACL does not apply it: the interface's access group is another leaf of the interface entry. OSPF follows the same pattern with a PUT on the process instance:

```json
{
  "Cisco-IOS-XE-ospf:process-id": [
    {
      "id": 1,
      "router-id": "10.255.0.1",
      "network": [
        {
          "ip": "10.0.12.0",
          "wildcard": "0.0.0.3",
          "area": 0
        }
      ]
    }
  ]
}
```

RESTCONF edits reach the running configuration only. To keep them after a reload, invoke the save RPC: `POST /restconf/operations/cisco-ia:save-config`.

> **Exam trap.** PUT on a list instance replaces that instance with the body. A PUT on `process-id=1` that lists only one `network` removes the other networks of the process; a PATCH would have added it.

> **Exam trap.** PUT to a parent URI with a child body is wrong: PUT's target is the resource the body represents. POST is the method whose target is the parent.

<!-- section: query-parameters | objectives: 1.3.1 -->
## Query parameters and operational data

| Parameter | Values | Effect |
| --- | --- | --- |
| `content` | `config`, `nonconfig`, `all` (default) | Configuration only, operational data only, or both |
| `depth` | 1 to 65535, `unbounded` (default) | Limits how many levels of the subtree are returned |
| `fields` | `name;description`, `a/b`, `a(b;c)` | Returns only the selected nodes |
| `with-defaults` | `report-all`, `trim`, `explicit`, `report-all-tagged` | How leaves at their YANG default are reported |

`content`, `depth` and `fields` apply only to GET: with any other method, each of them returns 400 Bad Request. The IOS XE guide lists `filter`, `start-time` and `stop-time` among the optional RFC 8040 features it does not support.

Asset management reads operational (`config false`) data. On IOS XE, `Cisco-IOS-XE-device-hardware-oper` exposes the hardware inventory (part and serial numbers of each component) under `device-hardware/device-inventory` and the running software version under `device-hardware/device-system-data`:

```bash
curl -s -u "$RC_USER:$RC_PASS" --cacert corp-ca.pem \
  -H "Accept: application/yang-data+json" \
  "https://192.0.2.21/restconf/data/Cisco-IOS-XE-device-hardware-oper:device-hardware-data/device-hardware/device-system-data"
```

> **Exam tip.** Operational data can be read but never written: a PUT, PATCH or POST to a `config false` node fails. To inventory a fleet, GET the operational model; to label assets (hostname, SNMP location, interface descriptions), write the configuration model.

<!-- section: python-client | objectives: 1.3.1 -->
## A Python RESTCONF client

The `requests` library is enough. Keep one `Session` for the connection, the headers and the CA bundle; build URIs with percent-encoded keys; and decide from the status code, not from the absence of an exception.

```python
import os
from urllib.parse import quote

import requests

BASE = "https://192.0.2.21/restconf/data"
session = requests.Session()
session.auth = (os.environ["RC_USER"], os.environ["RC_PASS"])
session.verify = "/etc/ssl/certs/corp-ca.pem"
session.headers.update({
    "Accept": "application/yang-data+json",
    "Content-Type": "application/yang-data+json",
})


def ensure_vlan(vlan_id: int, name: str) -> None:
    url = f"{BASE}/Cisco-IOS-XE-native:native/vlan/Cisco-IOS-XE-vlan:vlan-list={vlan_id}"
    body = {"Cisco-IOS-XE-vlan:vlan-list": [{"id": vlan_id, "name": name}]}
    response = session.put(url, json=body, timeout=10)
    if response.status_code not in (201, 204):
        raise RuntimeError(f"VLAN {vlan_id}: {response.status_code} {response.text}")


def interface_description(ifname: str) -> str:
    url = f"{BASE}/ietf-interfaces:interfaces/interface={quote(ifname, safe='')}"
    response = session.get(url, params={"fields": "description"}, timeout=10)
    response.raise_for_status()
    return response.json()["ietf-interfaces:interface"][0].get("description", "")


ensure_vlan(30, "PRINTERS")
print(interface_description("GigabitEthernet0/0/1"))
```

`quote(ifname, safe='')` turns `GigabitEthernet0/0/1` into `GigabitEthernet0%2F0%2F1`. The session's `Content-Type` header is kept when `json=` is used; without it, `requests` would send `application/json`. Credentials come from the environment and the server certificate is checked against the internal CA rather than disabled with `verify=False`.

<!-- section: errors | objectives: 1.3.1 -->
## Reading RESTCONF errors

For 4xx errors (except 403), the server should return an `ietf-restconf:errors` body with `error-type`, `error-tag` and `error-message`.

```json
{
  "ietf-restconf:errors": {
    "error": [
      {
        "error-type": "protocol",
        "error-tag": "resource-denied",
        "error-message": "The resource already exists"
      }
    ]
  }
}
```

This is the reply to a POST on a resource that exists: RFC 8040 gives it the error-tag `resource-denied`, with status 409. The tag `data-exists` also maps to 409, so test the status code rather than the tag.

| Status | Typical cause in an automation run |
| --- | --- |
| 400 Bad Request | Body does not match the model: unknown or unqualified node name, wrong type, missing list key, PUT without a body, `depth` on a PUT |
| 401 Unauthorized / 403 Forbidden | Wrong credentials (401), or a user without privilege 15 or NACM rights: RFC 8040 suggests 401 for a read and 403 for a write |
| 404 Not Found | The target does not exist: wrong module name, unencoded `/` in a key, GET of a missing instance |
| 405 Method Not Allowed | Method not supported on that resource |
| 406 Not Acceptable | `Accept` asks for an encoding the server cannot produce |
| 409 Conflict | POST of a resource that exists, a datastore lock held by another session |
| 412 Precondition Failed | `If-Match` ETag no longer matches: someone changed the resource since you read it |
| 415 Unsupported Media Type | `Content-Type` is not `application/yang-data+json` or `+xml` |

> **Exam tip.** A RESTCONF server returns an `ETag` header when you read the datastore. Sending it back in `If-Match` on a PUT or PATCH prevents overwriting a change made by someone else in between: the server answers 412 instead of applying the edit.

<!-- section: key-points -->
## Key points

- IOS XE: `restconf` plus `ip http secure-server`, privilege 15; root `/restconf`, data under `/restconf/data`.
- URI: module name on the first node and wherever the module changes (`Cisco-IOS-XE-native:native/vlan/Cisco-IOS-XE-vlan:vlan-list=30`); `list=key1,key2`; `/` in a key is `%2F`; no `choice` or `case` nodes.
- Media types `application/yang-data+json` and `+xml`; wrong `Content-Type` gives 415, unacceptable `Accept` gives 406.
- JSON: module-qualified top-level name, lists as arrays, 64-bit integers as strings, `empty` as `[null]`.
- POST creates a child under the parent (201, or 409 if it exists); PUT creates or replaces the target (201 or 204); PATCH merges into an existing target; DELETE returns 204.
- `content`, `depth`, `fields` are GET-only; operational data (`content=nonconfig`, `*-oper` models) is read-only.
