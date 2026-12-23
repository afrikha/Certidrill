A provider connects 40 new customers each week. For each one, an engineer types the same lines on two routers, and sometimes makes an error in line 12. A script does the same work in seconds, on condition that the router offers it something better than a text to decode. This chapter compares the programmable interfaces of Cisco devices and controllers, then teaches you to read a Python script that configures a router through a REST API. Chapters 52 to 54 teach the protocols themselves.

<!-- section: why-apis | objectives: 5.1.1 -->
## From the command line to an API

A script can open an SSH session and type commands. Three problems follow:

- The answer is a text made for a human. If a release moves a column, the script reads the wrong value.
- An error is a sentence such as `% Invalid input`. The script must recognize it.
- A failure in the middle leaves half of the change.

An **API** (application programming interface) gives data with names and types, and results that a program can test. For network devices, three elements work together:

| Element | Question | Examples |
| --- | --- | --- |
| **Data model** | What exists, under which name, of which type? | YANG modules: Cisco native, OpenConfig, IETF |
| **Protocol** | Which operations, over which transport? | NETCONF, RESTCONF, gRPC, gNMI |
| **Encoding** | How is the data written in the message? | XML, JSON, protocol buffers |

The model is independent of the protocol: the same YANG module can be read with NETCONF in XML and with RESTCONF in JSON.

> **Exam trap.** YANG isn't a protocol and carries nothing. JSON isn't a model. If an option says "use YANG to transport the configuration", it is wrong.

<!-- section: device-apis | objectives: 5.1.1 -->
## The APIs of a device

| | NETCONF | RESTCONF | gRPC and gNMI |
| --- | --- | --- | --- |
| Transport | SSH | HTTPS | HTTP/2 |
| Encoding | XML | XML or JSON | Protocol buffers; the configuration inside is often JSON |
| Style | Remote procedures: `get-config`, `edit-config`, `commit` | HTTP methods on resources with a URI | Remote procedures; gNMI defines `Capabilities`, `Get`, `Set`, `Subscribe` |
| Strong point | Candidate configuration, locks, validation | Simple for every tool that speaks HTTP | Efficient, and made for streaming telemetry |
| Limit | Needs a NETCONF client | No candidate that you prepare and commit in several steps | Needs the definitions of the messages |
| System in this course | IOS XR and IOS XE | IOS XE only | IOS XR; gNMI on IOS XE too (chapter 54) |

Two consequences for a provider:

- The core runs IOS XR. A script based on RESTCONF can't configure these routers directly: use NETCONF or gRPC, or go through a controller.
- For a change that must succeed completely or not at all, on many lines, NETCONF with a candidate configuration is the natural choice. For one value on an IOS XE edge router, RESTCONF is enough.

gRPC is a general framework. gNMI is one service built on it, with vendor-neutral messages for configuration and telemetry. IOS XR also has its own gRPC operations, such as `GetConfig` and `MergeConfig`.

> **Exam trap.** "REST API" and "RESTCONF" aren't synonyms. RESTCONF is a standard REST-like API whose resources come from YANG models. The API of a controller can be REST with resources of its own.

<!-- section: controller-apis | objectives: 5.1.1 -->
## Device or controller

A script can speak to each router, or to a **controller** that knows the whole network:

```text
 portal, script, ticket system
        |   northbound API (REST, RESTCONF, NETCONF)
 controller or orchestrator
        |   southbound interface (NETCONF, gRPC, CLI, SNMP)
 routers of the network
```

**Northbound** is the side of the applications, **southbound** the side of the devices.

| | Script to the device | Script to the controller |
| --- | --- | --- |
| Object handled | An interface, a neighbor | A service, a customer, a path |
| Who knows the order and the dependencies | The script | The controller |
| Several systems | The script needs one method for each | The controller translates |
| Suits | A small number of devices, one precise value | A service on many devices, with a record of its state |

Two examples at a provider. **Network Services Orchestrator** (NSO, chapter 53) offers RESTCONF and NETCONF northbound: a script can use RESTCONF toward NSO, and NSO configures the IOS XR routers. **Crosswork Network Controller** offers REST APIs that require a token.

> **Exam tip.** "One call creates the VPN on all the routers" → northbound API of a controller. "Read one counter of one router" → API of the device.

<!-- section: rest-request | objectives: 5.2.1 -->
## The parts of a REST request

Take one request apart before you read a script:

| Part | Example | Meaning |
| --- | --- | --- |
| Method | `PATCH` | The action |
| URI | `https://10.0.0.7/restconf/data/ietf-interfaces:interfaces/interface=Loopback42` | The resource: here **one** entry of the list, chosen by its key after `=` |
| Header `Content-Type` | `application/yang-data+json` | The format of the body that I send |
| Header `Accept` | `application/yang-data+json` | The format that I want in the answer |
| Authentication | User name and password, or a token | Who asks |
| Body | JSON | The new data |

The method decides what happens to existing data (RFC 8040):

| Method | Target of the URI | Effect | Success |
| --- | --- | --- | --- |
| `GET` | The resource | Reads | 200 |
| `POST` | The **parent** | Creates a child; fails if it exists | 201 |
| `PUT` | The resource itself | Creates it, or **replaces** it entirely | 201 if created, 204 if replaced |
| `PATCH` | The resource itself | Merges: changes what the body names, keeps the rest | 200 or 204 |
| `DELETE` | The resource itself | Removes | 204 |

**Account or token?** With RESTCONF on IOS XE, the script sends the account with each request. A controller often works in two steps: a first `POST` sends the account and receives a **token**, which expires; the following requests carry it in a header, for example `Authorization: Bearer` and the token. If a long script works for an hour and then receives 401, look at the age of the token before the password.

A code in the 200s is a success, in the 400s an error of the request, in the 500s an error of the server. 204 means success **without a body**: a script that tries to read JSON from it fails.

> **Exam trap.** `PUT` with only a description also removes the IP address, because the body replaces the whole interface. To change one value, use `PATCH`.

<!-- section: script-create | objectives: 5.2.1 -->
## Read a script line by line

This script runs on the engineer's workstation and configures PE7, an IOS XE edge router:

```python
import os
import requests

BASE = "https://10.0.0.7/restconf/data/ietf-interfaces:interfaces"

api = requests.Session()
api.auth = (os.environ["API_USER"], os.environ["API_PASS"])
api.verify = "/etc/ssl/certs/noc-ca.pem"
api.headers.update({
    "Accept": "application/yang-data+json",
    "Content-Type": "application/yang-data+json",
})

body = {"ietf-interfaces:interface": [{
    "name": "Loopback42",
    "description": "Customer 42 management",
    "type": "iana-if-type:softwareLoopback",
    "enabled": True,
    "ietf-ip:ipv4": {"address": [
        {"ip": "10.42.0.1", "netmask": "255.255.255.255"}]},
}]}

r = api.post(BASE, json=body, timeout=10)
if r.status_code == 409:
    print("already there")
else:
    r.raise_for_status()
    print("created", r.headers["Location"])
```

Always read in the same order:

1. **Where?** `BASE` names the device and the resource: the container of all the interfaces, which is the parent.
2. **Who?** `auth` takes the account from environment variables, so the file contains no password. `verify` names the authority that signed the router's certificate.
3. **What?** The dictionary `body` becomes JSON with `json=body`. Python's `True` becomes `true`.
4. **Which action?** `post` on the parent: create.
5. **Which result?** 409 means that the interface exists. `raise_for_status()` stops the script on any other error. If all goes well, the header `Location` contains the URI of the new resource.

The result on PE7 is the same as with these commands:

```text
interface Loopback42
 description Customer 42 management
 ip address 10.42.0.1 255.255.255.255
```

A second run prints `already there` and changes nothing. If you replace `post` with `put` and add `/interface=Loopback42` to the URI, the second run succeeds too: it writes the same state again. An operation that gives the same result when it is repeated is **idempotent**. `GET`, `PUT` and `DELETE` are; `POST` isn't.

<!-- section: script-loop | objectives: 5.2.1 -->
## Read a loop and a condition

The next extract continues with the same session `api`:

```python
from urllib.parse import quote

data = api.get(BASE, timeout=10).json()
for intf in data["ietf-interfaces:interfaces"]["interface"]:
    if intf["enabled"] or intf.get("description"):
        continue
    uri = f"{BASE}/interface={quote(intf['name'], safe='')}"
    change = {"ietf-interfaces:interface": [
        {"name": intf["name"], "description": "FREE"}]}
    print(intf["name"], api.patch(uri, json=change, timeout=10).status_code)
```

Suppose that the router returns this (extract):

| `name` | `enabled` | `description` |
| --- | --- | --- |
| GigabitEthernet0/0/1 | true | to CE1 |
| GigabitEthernet0/0/2 | false | absent |
| GigabitEthernet0/0/3 | false | reserved |
| GigabitEthernet0/0/4 | true | absent |

`continue` goes to the next interface. The condition jumps over every interface that is enabled **or** described. Only GigabitEthernet0/0/2 remains, so the script sends one `PATCH` and prints one line, `GigabitEthernet0/0/2 204`. The interface stays disabled and keeps all its other settings.

`quote` with `safe=''` turns the slashes of the name into `%2F`: `interface=GigabitEthernet0%2F0%2F2`. Without `safe=''`, `quote` keeps the slashes, and the server would read them as levels of the path.

> **Exam trap.** Follow the data, not the names. `["interface"]` is a **list**, so the script needs a loop or an index. `["enabled"]` on the list itself is an error.

<!-- section: script-faults | objectives: 5.2.1 -->
## Which line is wrong?

| Evidence | Probable cause in the script |
| --- | --- |
| 401 | Wrong or missing user name, password or token. With RESTCONF, it can also mean that the operation isn't authorized |
| 403 | Known user, action not authorized |
| 404 | Wrong path or key, or slashes not encoded |
| 400 | Body that doesn't respect the model: wrong name, wrong type, invalid JSON |
| 405 | The method isn't allowed on this resource |
| 409 on `POST` | The resource exists: use `PUT` or `PATCH` |
| 415 | `Content-Type` missing or wrong |
| Certificate error in Python, no HTTP code | The authority of the router's certificate isn't known by the script |
| Timeout or refused connection, no HTTP code | Address, filter, or HTTPS server not started |

A code proves that a server answered: the network path and TLS work. Without any code, begin with the connection.

`verify=False` removes the certificate check. The script then works, and gives its password to any machine that takes the router's address. Correct the certificate instead.

> **Exam trap.** The script ends without a Python error, and the router hasn't changed. `requests` doesn't raise an exception for 400 or 409: without `raise_for_status()` or a test of `status_code`, the failure is silent.

<!-- section: key-points -->
## Key points

- A model says what exists (YANG), a protocol carries it, an encoding writes it.
- NETCONF: SSH and XML, candidate configuration. RESTCONF: HTTPS, XML or JSON, IOS XE only. gRPC and gNMI: HTTP/2, protocol buffers, telemetry.
- Northbound: applications. Southbound: devices.
- `POST` creates under the parent, `PUT` replaces, `PATCH` merges.
- Read a script in five questions: where, who, what, which action, which result.
- 201 created, 204 success without a body, 401 who are you, 403 not allowed, 404 wrong path, 409 conflict.
- `Content-Type` describes what you send, `Accept` what you want.
