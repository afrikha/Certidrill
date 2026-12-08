Network devices can be automated directly, without a controller. Cisco IOS XE offers NETCONF, RESTCONF and gNMI on YANG models, model-driven telemetry and on-box Python; Cisco NX-OS adds NX-API, which carries CLI commands or object-model calls over HTTPS. The exam asks which interface fits a need, how to enable it, and what a Python script that uses `ncclient` or `requests` against a device sends and receives.

<!-- section: device-interfaces | objectives: 3.6.1 -->
## Device-level interfaces on IOS XE and NX-OS

| Interface | IOS XE | NX-OS | Payload and transport |
| --- | --- | --- | --- |
| CLI over SSH | Yes | Yes | Text meant for humans; scripts must parse it (screen scraping) |
| SNMP | Yes | Yes | MIBs over UDP; mostly monitoring |
| NETCONF | `netconf-yang` | Yes | YANG data in XML, RPCs over SSH port 830 |
| RESTCONF | `restconf` + HTTPS server | Yes | YANG data in JSON or XML over HTTPS |
| gNMI | Yes | Yes | YANG data over gRPC: Get, Set, Subscribe |
| Model-driven telemetry | Yes | Yes | The device streams YANG data to a collector, periodically or on change |
| NX-API CLI | No | `feature nxapi` | CLI commands inside JSON, XML or JSON-RPC over HTTP(S), structured output |
| NX-API REST | No | Yes | REST calls on the NX-OS object model (managed objects with DNs, as in ACI) |
| On-box scripting | Guest Shell (Linux container with Python) | Bash shell and Python | Scripts run on the device itself |

**Static versus dynamic.** Polling the CLI or SNMP pulls a snapshot when the script asks. Model-driven interfaces are *dynamic*: the same YANG model drives configuration and state, a client can subscribe once and receive a stream of updates (telemetry over NETCONF, gNMI or gRPC dial-out), and changes are validated as a whole against the model.

| Need | Interface |
| --- | --- |
| Change configuration in a transaction, with candidate datastore and commit | NETCONF |
| Simple HTTP calls from any language, JSON payloads | RESTCONF |
| Stream interface counters every 10 seconds to a collector | Model-driven telemetry (gNMI Subscribe or a dial-out subscription) |
| Run `show` commands on a Nexus switch and get JSON back without parsing text | NX-API CLI (`cli_show` or JSON-RPC `cli`) |
| React on the device itself when an interface goes down, with Python | Guest Shell (IOS XE) or on-box Python (NX-OS), triggered by an applet |

Dial-out telemetry is configured on the device, which then connects to the receiver:

```text
R1(config)# telemetry ietf subscription 101
R1(config-mdt-subs)# encoding encode-kvgpb
R1(config-mdt-subs)# filter xpath /process-cpu-ios-xe-oper:cpu-usage/cpu-utilization/five-seconds
R1(config-mdt-subs)# stream yang-push
R1(config-mdt-subs)# update-policy periodic 1000
R1(config-mdt-subs)# receiver ip address 192.0.2.50 57500 protocol grpc-tcp
```

`update-policy periodic` is in centiseconds: `1000` sends the value every 10 seconds.

<!-- section: nx-api | objectives: 3.6.1 -->
## NX-API on Cisco NX-OS

NX-API CLI accepts CLI commands in an HTTP(S) `POST` to `/ins` and returns structured output. From NX-OS 9.2(1) it is enabled by default on HTTPS port 443 (HTTP port 80 disabled); `feature nxapi` enables it where it is off. Authentication is HTTP Basic; after the first success the switch returns an `nxapi_auth` cookie valid 600 seconds, which the client sends back instead of re-authenticating.

| Message type (`ins_api`) | JSON-RPC method | Use |
| --- | --- | --- |
| `cli_show` / `cli_show_array` | `cli` / `cli_array` | Show commands, structured output (`cli_show_array` recommended from 9.3(3)) |
| `cli_show_ascii` | `cli_ascii` | Show commands, raw text |
| `cli_conf` | `cli` | Configuration commands |
| `bash` | | Linux Bash commands |

```json
{
  "ins_api": {
    "version": "0.1",
    "type": "cli_show",
    "chunk": "0",
    "sid": "session1",
    "input": "show switchname",
    "output_format": "json"
  }
}
```

The same request in JSON-RPC 2.0, from Python:

```python
import requests

payload = [{"jsonrpc": "2.0", "method": "cli",
            "params": {"cmd": "show version", "version": 1}, "id": 1}]
r = requests.post("https://192.0.2.21/ins", json=payload,
                  headers={"Content-Type": "application/json-rpc"},
                  auth=("netops", "example-password"), verify="ca.pem")
reply = r.json()
if isinstance(reply, list):     # a batch gets one reply object per command, matched by "id"
    reply = reply[0]
print(reply["result"]["body"])  # structured output of "show version"
```

Several commands can be sent at once (at most 10 consecutive show commands), but interactive commands are not supported. The **NX-API Developer Sandbox**, a web page served by the switch, converts CLI commands into these payloads and generates the Python code.

> **Exam trap.** NX-API exists on NX-OS only; on IOS XE the HTTPS API is RESTCONF. And NX-API CLI is still CLI: its JSON keys follow the command output, not a YANG model, so a script written for RESTCONF paths does not work against `/ins`.

<!-- section: enable-ios-xe | objectives: 3.6.1, 3.8.1 -->
## Enabling and checking NETCONF and RESTCONF on IOS XE

Both use AAA to authenticate and authorize users, and the user must have privilege level 15:

```text
R1(config)# aaa new-model
R1(config)# aaa authentication login default local
R1(config)# aaa authorization exec default local
R1(config)# username netops privilege 15 secret example-password
R1(config)# netconf-yang
R1(config)# netconf-yang feature candidate-datastore
R1(config)# restconf
R1(config)# ip http secure-server
```

| Item | NETCONF | RESTCONF |
| --- | --- | --- |
| Enable | `netconf-yang` | `restconf` and `ip http secure-server` |
| Transport | SSH, port 830 by default (configurable) | HTTPS |
| Root | NETCONF `hello` with capabilities | `/restconf`; data under `/restconf/data` |
| Datastores | `running`; `candidate` only with `netconf-yang feature candidate-datastore` | Running configuration |
| Check | `show netconf-yang sessions`, `show netconf-yang datastores`, `show netconf-yang statistics` | `show platform software yang-management process` (the `nginx` process must be running) |

The candidate datastore changes the workflow: with it enabled, NETCONF clients edit `candidate`, then send `commit` (optionally a confirmed commit that rolls back unless confirmed); `discard-changes` drops uncommitted edits.

<!-- section: netconf-python | objectives: 3.8.1 -->
## NETCONF from Python with ncclient

`ncclient` opens the SSH session, exchanges `hello` messages (each side lists its capabilities, including the YANG modules it supports) and sends RPCs:

```python
from ncclient import manager

FILTER = """
<filter>
  <interfaces xmlns="urn:ietf:params:xml:ns:yang:ietf-interfaces">
    <interface>
      <name>GigabitEthernet2</name>
    </interface>
  </interfaces>
</filter>
"""

CONFIG = """
<config>
  <interfaces xmlns="urn:ietf:params:xml:ns:yang:ietf-interfaces">
    <interface>
      <name>GigabitEthernet2</name>
      <description>Link to branch 12</description>
      <type xmlns:ianaift="urn:ietf:params:xml:ns:yang:iana-if-type">ianaift:ethernetCsmacd</type>
      <enabled>true</enabled>
    </interface>
  </interfaces>
</config>
"""

with manager.connect(host="198.51.100.10", port=830, username="netops",
                     password="example-password", hostkey_verify=False) as m:
    print([c for c in m.server_capabilities if "ietf-interfaces" in c])
    print(m.get_config(source="running", filter=FILTER).data_xml)
    reply = m.edit_config(target="running", config=CONFIG)
    print(reply.ok)                    # True when the device answered <ok/>
```

| Operation | What it does |
| --- | --- |
| `get-config` | Configuration only, from a named datastore, optionally filtered |
| `get` | Configuration **and** operational state (counters, status) |
| `edit-config` | Merges (default), replaces, creates or deletes the data in `<config>` |
| `lock` / `unlock` | Prevents other sessions from changing a datastore |
| `commit` | Copies the candidate datastore to running |
| `close-session` / `kill-session` | Ends this session / another one |

With the candidate datastore, the change becomes a transaction:

```python
with manager.connect(host="198.51.100.10", port=830, username="netops",
                     password="example-password", hostkey_verify=False) as m:
    with m.locked(target="candidate"):
        m.edit_config(target="candidate", config=CONFIG)
        m.commit()
```

> **Exam trap.** The payload of `edit-config` must be wrapped in `<config>`, and the filter of `get-config` in `<filter>`; the XML namespace (`xmlns`) must be the model's namespace, or the device returns an `rpc-error`. `get-config` never returns counters: operational data needs `get`. And `target="candidate"` fails on a device where the candidate datastore was not enabled.

<!-- section: restconf-python | objectives: 3.8.1 -->
## RESTCONF from Python with requests

The URL is the YANG path: `/restconf/data/<module>:<container>/<list>=<key>`. Keys that contain `/` are percent-encoded: interface `GigabitEthernet1/0/1` of the native model becomes `Cisco-IOS-XE-native:native/interface/GigabitEthernet=1%2F0%2F1`.

```python
import requests

BASE = "https://198.51.100.10/restconf/data"
HEADERS = {"Accept": "application/yang-data+json",
           "Content-Type": "application/yang-data+json"}
AUTH = ("netops", "example-password")
url = f"{BASE}/ietf-interfaces:interfaces/interface=GigabitEthernet2"

r = requests.get(url, headers=HEADERS, auth=AUTH, verify="ca.pem")
print(r.status_code, r.json()["ietf-interfaces:interface"][0]["description"])

body = {"ietf-interfaces:interface": [{"name": "GigabitEthernet2",
                                       "description": "Link to branch 12"}]}
r = requests.patch(url, headers=HEADERS, auth=AUTH, json=body, verify="ca.pem")
print(r.status_code)                   # 204: merged, no body returned
```

| Method | Effect | Success code |
| --- | --- | --- |
| GET | Read data | `200` |
| POST | Create a child resource (or call an operation) | `201` (`409` if it already exists) |
| PUT | Create or **replace** the target | `201` created, `204` replaced |
| PATCH | **Merge** into the target | `204` (or `200` with a body) |
| DELETE | Remove the target | `204` |

| Symptom | Likely cause |
| --- | --- |
| Connection refused on 830 | `netconf-yang` not configured, or port 830 filtered on the path |
| `401` on every RESTCONF call | Wrong credentials, or AAA not authorizing the user at privilege 15 |
| `404` on a path that looks right | Missing module prefix, wrong key value, unencoded `/` in a key, or no data at that path |
| `415` or `400` on `PUT`/`PATCH` | Wrong `Content-Type` (`application/json` instead of `application/yang-data+json`) or a body whose top key is not `module:node` |
| `409` on `POST` | The resource already exists: use `PUT` or `PATCH` |

> **Exam trap.** `PUT` replaces the whole target: an interface sent with only a description loses the settings that were not in the body, where `PATCH` would merge. RESTCONF media types are `application/yang-data+json` and `application/yang-data+xml`, and JSON keys carry the module name at the top level (`"ietf-interfaces:interface"`). A list entry, even a single one addressed by its key, is encoded as a JSON array of one object (RFC 7951, and the examples of RFC 8040), hence the `[0]` and the brackets in the body.

<!-- section: key-points -->
## Key points

- IOS XE device APIs: NETCONF (SSH 830, XML), RESTCONF (HTTPS, JSON or XML), gNMI (gRPC), model-driven telemetry (dial-in or dial-out), Guest Shell for on-box Python; all model-driven interfaces use YANG.
- NX-OS adds NX-API: CLI in JSON/XML/JSON-RPC posted to `/ins`, HTTPS 443 enabled by default from 9.2(1), Basic then `nxapi_auth` cookie (600 s), `cli_show`/`cli_conf`/`bash` types; NX-API REST works on the object model.
- IOS XE setup: AAA, privilege 15 user, `netconf-yang` (`feature candidate-datastore` for commit workflows), `restconf` with `ip http secure-server`; check with `show netconf-yang sessions` and `show platform software yang-management process`.
- ncclient: `manager.connect(port=830)`, `server_capabilities`, `get_config(source=, filter=)`, `get`, `edit_config(target=, config=)` with `<config>`, `locked()`, `commit()`.
- RESTCONF: `/restconf/data/module:path/list=key`, percent-encode `/` in keys, `yang-data+json` headers; PUT replaces, PATCH merges, POST creates (`201`, `409` if it exists), DELETE `204`.
