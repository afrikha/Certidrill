NX-API lets a program outside the switch use HTTP or HTTPS in place of an SSH session. It is one web server with two very different interfaces: NX-API CLI transports commands, and NX-API REST transports objects of the switch's data model. The exam asks you to describe their capabilities, so this chapter concentrates on what each one accepts, what it answers, its limits, and how the Developer Sandbox translates between them. Sources: the NX-API CLI, NX-API REST and NX-API Developer Sandbox chapters of the Cisco Nexus 9000 Series NX-OS Programmability Guide, Release 10.6(x), and the NX-API REST SDK user guide on Cisco DevNet.

<!-- section: two-interfaces | objectives: 3.6.1 -->
## One server, two interfaces

| | NX-API CLI | NX-API REST |
| --- | --- | --- |
| Unit of work | A command | A managed object (MO) |
| Address | One URL, `/ins`, always with POST | One URL per object, under `/api/mo/` or `/api/class/` |
| Methods | POST | GET, POST, PUT, DELETE |
| Encodings | JSON-RPC, JSON, XML | JSON, XML, chosen by the URL suffix `.json` or `.xml` |
| Model | None: you must know the syntax | The Data Management Engine (DME) model |
| Typical client | A script that replaces typed commands | Tools that manage state, such as the `CiscoDevNet/nxos` Terraform provider |

```text
N9K-1(config)# feature nxapi
N9K-1(config)# nxapi use-vrf management
N9K-1(config)# exit
N9K-1# show nxapi
```

- An **NGINX** web server answers. HTTPS uses port **443**; HTTP is off unless you configure a port for it, for example `nxapi http port 80`. `feature nxapi` enables the service, and `show nxapi` displays the ports and the certificate.
- `nxapi use-vrf` names the VRF in which NGINX listens: default, management or another named VRF. Clients must reach the switch through this VRF.
- NX-API CLI requests use HTTP basic authentication, checked against the accounts of the switch. The answer sets an `nxapi_auth` cookie, valid for **600 seconds**, which spares a full authentication at each request.
- Only TLS 1.2 is enabled by default, and TLS 1.3 can be added. The `nxapi certificate` commands replace the default self-signed certificate.
- `nxapi client certificate authentication` has three modes: `optional`, `strict` (a valid client certificate is required) and `two-step` (certificate **and** password). In `optional` mode, a client without a certificate uses its password, but an invalid certificate is refused, without a second chance by password. If several trustpoints exist and one of them has a certificate revocation list (CRL), every trustpoint needs one, even empty.

> **Exam trap.** Neither interface is RESTCONF or NETCONF. Those use YANG models and have their own features (`feature restconf`, `feature netconf`); NX-API CLI uses commands and NX-API REST uses DME objects.

<!-- section: cli-messages | objectives: 3.6.1 -->
## NX-API CLI: choosing the message

With the JSON or XML format, the request is an `ins_api` structure whose `type` says what the commands are:

| `type` | For | Answer |
| --- | --- | --- |
| `cli_show` | `show` commands | Structured; an error if the command has no structured output |
| `cli_show_array` | `show` commands | Structured, with the data returned as an array; recommended over `cli_show` since 9.3(3) |
| `cli_show_ascii` | `show` commands | The text a user would read |
| `cli_conf` | Configuration commands | Result of the commands |
| `bash` | Bash commands (`feature bash-shell` needed) | Text |

| Other field | Meaning |
| --- | --- |
| `version` | Version of NX-API, for example `1.0` |
| `input` | The commands, separated by ` ; ` with spaces; for the type `bash`, by `;` without spaces |
| `chunk`, `sid` | `chunk` 1 cuts a large `show` answer into parts. Each request repeats the `sid` of the previous answer to get the next part; an answer whose `sid` contains `eoc` is the last one |
| `rollback` | For `cli_conf`: `stop-on-error`, `continue-on-error` or `rollback-on-error` |
| `output_format` | `json` or `xml` |

**JSON-RPC** is the third format. It is a list, with one command per entry and the header `Content-Type: application/json-rpc`:

```bash
curl --cacert dc-ca.pem --user "$NXOS_USER" \
  --header "Content-Type: application/json-rpc" \
  --data '[
    {"jsonrpc": "2.0", "method": "cli", "params": {"cmd": "show switchname", "version": 1}, "id": 1},
    {"jsonrpc": "2.0", "method": "cli", "params": {"cmd": "show clock", "version": 1}, "id": 2}
  ]' \
  https://192.0.2.11/ins
```

Its methods are `cli`, `cli_ascii` (unformatted) and `cli_array` (show commands, array). An entry without `id` is a notification: it gets **no response**. NX-OS runs `configure terminal` before the commands, so the user needs that permission. For configuration, JSON-RPC adds `validate` (Validate-Only, or Validate-and-Set) and `lock`, which stops other agents from changing the configuration.

> **Exam trap.** The separator changes with the format. `show hostname ; show clock` in one JSON-RPC `cmd` fails with code -32602: use two entries. In an `ins_api` request, the same string in `input` is correct.

<!-- section: cli-client | objectives: 3.6.1 -->
## Reading the answers of NX-API CLI

This script sends two commands, the second with a typing error:

```python
import os
import requests

URL = "https://192.0.2.11/ins"
session = requests.Session()
session.auth = (os.environ["NXOS_USER"], os.environ["NXOS_PASSWORD"])
session.verify = "/etc/ssl/certs/dc-ca.pem"

payload = {
    "ins_api": {
        "version": "1.0",
        "type": "cli_show",
        "chunk": "0",
        "sid": "1",
        "input": "show switchname ; show versoin",
        "output_format": "json",
    }
}
response = session.post(URL, json=payload, timeout=30)
response.raise_for_status()

outputs = response.json()["ins_api"]["outputs"]["output"]
if isinstance(outputs, dict):
    outputs = [outputs]
for item in outputs:
    if item["code"] == "200":
        print(item["input"], "->", item["body"])
    else:
        print(item["input"], "-> failed:", item["code"], item["msg"])
```

- For show commands, each one has its own `output`, with `input`, `code`, `msg` and `body`. For `cli_conf` and `bash`, one `output` covers all the commands.
- Test the `code` of **each** output, not only the HTTP status of the exchange.
- The `requests` session keeps the `nxapi_auth` cookie for the following calls.

| Code in the answer | Meaning | Correction |
| --- | --- | --- |
| 400 `CLI_CMD_ERR` | The command is wrong | Check it in the CLI |
| 401 `PERM_DENY_ERR` | The role refuses it | Change the user or the role |
| 405 `SHOW_NOT_ALLOW_CONF_ERR`, `CONF_NOT_ALLOW_SHOW_ERR` | The commands do not match the `type` | Send show and configuration commands in separate requests |
| 413 `EXCEED_MAX_SHOW_ERR` | More than 10 show commands | Split the request |
| 429 `MAX_SESSIONS_ERR` | No free session | Try again later, reduce parallel clients |
| 501 `STRUCT_NOT_SUPPORTED_ERR` | No structured output | `cli_show_ascii` |
| 501 `RESP_BIG_USE_CHUNK_ERR` | More than 10 MB without chunking | `chunk` 1, or a narrower command |

<!-- section: limits | objectives: 3.6.1 -->
## Limits to design around

| Limit | Consequence |
| --- | --- |
| NX-OS produces XML and converts it to JSON; an answer above **1 MB** comes back in XML | Test the content type before parsing JSON |
| **10** consecutive show commands in a request | Send several requests |
| Commands run in VSH sessions, **20** in all, a number that cannot be configured | Many parallel clients receive errors |
| A command that runs longer than **5 minutes** fails with "Back-end processing error." | Choose a narrower command. `system server session cmd-timeout` changes the limit |
| Chunking: show commands only, and only the first command of the request; two chunk sessions at a time | One large command per request |
| No interactive command | Start with `terminal dont-ask`: `terminal dont-ask ; reload module 21` |
| The pipe works with ASCII output, not with structured output | Filter in the client, or use `cli_show_ascii` |

NX-API is also a server to protect: restrict who can reach it with an ACL on mgmt0, keep HTTP off, and verify the certificate in the client rather than disable the check.

<!-- section: rest-objects | objectives: 3.6.1 -->
## NX-API REST: objects and queries

The DME stores configuration and state as a tree of managed objects. Each object has a **class** and a **distinguished name (DN)**, made of the relative names on the path from the root:

| Object | Class | DN |
| --- | --- | --- |
| The system | `topSystem` | `sys` |
| Physical interface | `l1PhysIf` | `sys/intf/phys-[eth1/2]` |
| Container of the VLANs | `bdEntity` | `sys/bd` |
| VLAN 50 | `l2BD` | `sys/bd/bd-[vlan-50]` |

The DN is the URL: `/api/mo/` + DN + suffix returns **one** object, and `/api/class/` + class + suffix returns **all** the objects of that class. Options refine a query:

| Option | Effect |
| --- | --- |
| `query-target=self`, `children` or `subtree` | Which objects are considered; `self` is the default |
| `target-subtree-class=l3Inst` | Keep only the objects of a class |
| `query-target-filter=eq(l2BD.fabEncap,"vlan-50")` | Keep only the objects with a property value |
| `rsp-subtree=full` | Return the descendants as well |
| `rsp-prop-include=set-config-only` | Return only the properties that were configured |

`/api/mo/sys.json?query-target=children&target-subtree-class=l3Inst&rsp-subtree=full` therefore returns the VRFs with their configuration below them.

A session starts with a POST to `/api/aaaLogin.json`. The answer contains a token, also set as a cookie:

```python
import os
import requests

BASE = "https://192.0.2.11/api"
session = requests.Session()
session.verify = "/etc/ssl/certs/dc-ca.pem"


def call(method, path, body=None):
    response = session.request(method, BASE + path, json=body, timeout=30)
    response.raise_for_status()
    return response.json()["imdata"]


login = {"aaaUser": {"attributes": {
    "name": os.environ["NXOS_USER"], "pwd": os.environ["NXOS_PASSWORD"]}}}
call("POST", "/aaaLogin.json", login)          # the session keeps the cookie

vlan = {"bdEntity": {"children": [
    {"l2BD": {"attributes": {"fabEncap": "vlan-50", "name": "web"}}}]}}
call("POST", "/mo/sys/bd.json", vlan)          # create or modify

for item in call("GET", "/class/l2BD.json"):   # every VLAN of the switch
    attributes = item["l2BD"]["attributes"]
    print(attributes["dn"], attributes["name"])

call("DELETE", "/mo/sys/bd/bd-[vlan-50].json")
```

Every answer is a list named `imdata`, whose entries are `class` → `attributes` (and `children`). The outer class of a payload is the class of the DN in the URL: `bdEntity` for `sys/bd`.

<!-- section: post-put | objectives: 3.6.1 -->
## Merge or replace

| Need | Request |
| --- | --- |
| Change what the payload names, keep the rest | `POST` |
| Make a feature identical to the payload | `PUT` on the DN of the feature, for example `/api/mo/sys/bgp.json` with a `bgpInst` payload |
| Replace a subtree without resetting its leaf properties | `POST` with the attribute `status: 'replaced'`. It can fail on an object that has only its default configuration |

A PUT on a node with a subtree applies to the whole subtree, and leaf properties missing from the payload return to their **default** values. A safe sequence is: GET the DN with `rsp-subtree=full&rsp-prop-include=set-config-only`, edit that document, PUT it back, then GET again and compare. The CLI equivalent for a whole configuration is `config replace`. Check the platform first: the 10.6(x) guide lists the config replace through REST PUT for the N9K-92348GC-X only.

> **Exam trap.** To add one BGP neighbor, a PUT that contains only this neighbor removes the others. Use POST.

<!-- section: sandbox | objectives: 3.6.1 -->
## The Developer Sandbox

The NX-API Developer Sandbox is a web page served by the switch itself once NX-API is enabled. It has a command pane, a request pane and a response pane.

| Method in the sandbox | Input | Result |
| --- | --- | --- |
| NXAPI-CLI | Commands, with a message format and a command type | The JSON-RPC, XML or JSON request |
| NXAPI-REST (DME) | Commands (`cli`) or a payload (`model`) | The DME payload of the commands, or the commands of a payload |
| RESTCONF (Yang) | Commands | The RESTCONF payload |

- **Convert** translates without touching the switch. **Convert (with DN)** finds the DN of a configuration. **Convert (for Replace)** adds the `replaced` status, and its result must be sent with **POST**.
- The request can be copied as Python, Python3, Java, JavaScript or Go code.
- Commands of a feature convert only if the feature is enabled: enter `feature bgp` on the switch first.
- **Visore**, at `https://192.0.2.11/visore.html` for this switch, browses the object tree by class or DN.

> **Exam trap.** The sandbox works on the live switch. **Send** commits the commands and can change its configuration or state; only Convert is harmless. Learn on a virtual switch, not in production.

<!-- section: key-points -->
## Key points

- `feature nxapi` serves NX-API CLI at `/ins` and NX-API REST under `/api`; HTTPS on 443, in the VRF named by `nxapi use-vrf`.
- Pick the type: `cli_show` or `cli_show_array` for data, `cli_show_ascii` for text, `cli_conf` for configuration, `bash` for the shell; never mix them.
- `ins_api` separates commands with ` ; ` (`;` without spaces for `bash`); JSON-RPC takes one command per entry. Check the `code` of every output.
- JSON becomes XML above 1 MB; 10 show commands per request; 5-minute command limit.
- REST: one DN is one object, a class query returns every instance, POST merges, PUT replaces a subtree, DELETE removes an object.
- The sandbox converts commands to payloads and payloads to commands; Send applies them.
