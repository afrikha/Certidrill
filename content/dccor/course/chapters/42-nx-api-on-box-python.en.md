NX-API turns a Nexus 9000 into an HTTP(S) server that answers programs instead of people, and the on-box Python interpreter lets scripts run CLI commands and parse their structured output directly on the switch. DCCOR objective 4.1 asks you to implement the REST API (4.1.d: NX-API, JSON and XML encodings) and on-box Python (4.1.e). The chapter follows the Cisco Nexus 9000 Series NX-OS Programmability Guide, Release 10.6(x) (chapters NX-API CLI, NX-API REST, NX-API Developer Sandbox and Python API) and the NX-API REST SDK user guide.

<!-- section: nxapi-overview | objectives: 4.1.4 -->
## NX-API: transport, security and enabling it

NX-API exposes two programmable interfaces over HTTP or HTTPS, both served by an **NGINX** web server on the switch (its processes are capped by a Linux cgroup and restarted with their configuration if they exceed it):

| Interface | What you send | Endpoint | Model |
| --- | --- | --- | --- |
| **NX-API CLI** | NX-OS commands (show, configuration, Bash) wrapped in XML, JSON or JSON-RPC | `POST /ins` | The CLI itself: you still think in commands |
| **NX-API REST** | Managed objects (MOs) of the NX-OS **Data Management Engine (DME)** | `/api/mo/…` and `/api/class/…` | The object model (management information tree) |

```text
N9K-1(config)# feature nxapi
N9K-1(config)# nxapi https port 443
N9K-1(config)# nxapi use-vrf management
N9K-1(config)# exit
N9K-1# show nxapi
```

- NX-API listens on **HTTPS port 443**; **HTTP port 80 is disabled** unless you configure `nxapi http port 80`. The 10.6 guide contradicts itself on whether NX-API is enabled by default, so configure `feature nxapi` explicitly rather than rely on a default. `no nxapi http` disables HTTP again. Weak ciphers and TLSv1 are disabled by default.
- `nxapi use-vrf` selects the VRF NGINX listens in (default, management or a named VRF). `nxapi certificate httpscrt certfile …`, `nxapi certificate httpskey keyfile …` and `nxapi certificate enable` replace the default self-signed certificate; `nxapi certificate sudi` and `nxapi certificate trustpoint` are alternatives.
- Requests use **HTTP basic authentication** against the switch's AAA; each command runs with the user's role. After the first successful authentication NX-API returns an **`nxapi_auth` cookie** valid **600 seconds**; sending it back avoids a full authentication (PAM) for every request. `nxapi idle-timeout` (1–1440 minutes, default 10) invalidates idle sessions.
- Applications running on the switch (natively or in the Guest Shell) reach NX-API through a **UNIX domain socket**.
- Commands run in VSH sessions with a **5-minute** command timeout ("Back-end processing error." if exceeded). One passage of the guide calls this limit fixed, while its table of NX-API management commands documents `system server session cmd-timeout` (60 to 3600 seconds, from 10.2(3)F) to raise it.

The **NX-API Developer Sandbox** is a web page served by the switch (browse to its management address): type CLI commands, choose a method (NXAPI-CLI, NXAPI-REST (DME) or RESTCONF (Yang)) and a message format, and it shows the equivalent request payload and Python, Java, JavaScript or Go code. Clicking **Send** applies the commands to the switch. The DME model can also be browsed with **Visore** (`https://` management address followed by `/visore.html`).

> **Exam trap.** The sandbox does not only convert: Send commits the configuration. And NX-API is not NETCONF: NETCONF is a separate agent (`feature netconf`, SSH port 830) that uses YANG models.

<!-- section: nxapi-cli-requests | objectives: 4.1.4 -->
## NX-API CLI requests and message types

An NX-API CLI request carries these elements:

| Element | Values and rules |
| --- | --- |
| `version` | NX-API version (`1.0`, older examples show `0.1`) |
| `type` | `cli_show` (structured output; error if the command has no XML output), `cli_show_array` (same, every table returned as an array; recommended over `cli_show` since 9.3(3)), `cli_show_ascii` (raw text, for scripts that parse text), `cli_conf` (configuration commands), `bash` (Bash commands; needs `feature bash-shell`) |
| `input` | One or more commands separated by ` ; ` (spaces around the semicolon). Do not mix types: a `show` command is not accepted in `cli_conf`. A maximum of 10 consecutive show commands is supported; no interactive commands |
| `output_format` | `xml` or `json` |
| `chunk` | `0` (no) or `1`: chunked output for large show commands (only the first show command is chunked; two concurrent chunk sessions) |
| `sid` | Session ID used to request the next chunk; `clear` abandons pending chunk requests |
| `rollback` | `cli_conf` only: stop-on-error, continue-on-error or rollback-on-error |

A JSON request and its response, as in the programmability guide:

```json
{
  "ins_api": {
    "version": "1.0",
    "type": "cli_show",
    "chunk": "0",
    "sid": "1",
    "input": "show switchname",
    "output_format": "json"
  }
}
```

```json
{
  "ins_api": {
    "type": "cli_show",
    "version": "1.0",
    "sid": "eoc",
    "outputs": {
      "output": {
        "body": { "hostname": "N9K-1" },
        "input": "show switchname",
        "msg": "Success",
        "code": "200"
      }
    }
  }
}
```

**JSON-RPC 2.0** is the third request format (header `content-type: application/json-rpc`). Each request in the list has `jsonrpc` (`2.0`), `method` (`cli` for structured show or configuration output, `cli_ascii` for raw text, `cli_array` for show commands returned as arrays), `params` (`cmd` and `version`) and an `id`. JSON-RPC requests one command per entry and always runs `configure terminal` before the commands, so the user needs permission to enter configuration mode. It also accepts `validate` (Validate-Only or Validate-and-Set) and a configuration `lock`.

```json
[
  {
    "jsonrpc": "2.0",
    "method": "cli",
    "params": { "cmd": "show clock", "version": 1 },
    "id": 1
  }
]
```

<!-- section: encodings | objectives: 4.1.4 -->
## JSON and XML encodings

NX-OS produces **XML natively**; JSON output is **converted from XML** on the switch. Consequences that questions test:

- If the output exceeds **1 MB**, NX-API returns **XML** even when JSON was requested. For chunked output the guide is inconsistent ("only XML" in one passage, JSON chunks concatenated into a valid JSON object in another).
- With `cli_show` the pipe (`| include`) is not supported in structured output; it works with ASCII output (`cli_show_ascii`).
- The response's HTTP content-type header says whether the body is XML or JSON.

The same `show switchname` request in XML:

```text
<?xml version="1.0" encoding="ISO-8859-1"?>
<ins_api>
  <version>1.0</version>
  <type>cli_show</type>
  <chunk>0</chunk>
  <sid>1</sid>
  <input>show switchname</input>
  <output_format>xml</output_format>
</ins_api>
```

NX-API REST selects the encoding with the URL suffix: `.json` or `.xml` (`/api/mo/sys.json`, `/api/mo/sys.xml`).

| Requirement | Choose |
| --- | --- |
| Reuse an existing script that parses CLI text | `cli_show_ascii` (or JSON-RPC `cli_ascii`) |
| Parse a show command into keys and values in Python | `cli_show` or `cli_show_array` with `output_format` json |
| Undo a partly failed configuration batch | `cli_conf` with rollback-on-error |
| Very large show output | Chunking (`chunk` 1, then `sid` for the next chunks) |

<!-- section: nxapi-rest | objectives: 4.1.4 -->
## NX-API REST and the DME object model

NX-API REST works on objects instead of commands. Every configuration and state element is a **managed object** in the **management information tree (MIT)** of the DME, identified by a **distinguished name (DN)** built from **relative names (RN)**: `sys` is the root system object, `sys/bgp` the BGP feature, `sys/intf/phys-[eth1/1]` physical interface Ethernet1/1 (class `l1PhysIf`).

| Operation | URL and method |
| --- | --- |
| Log in | `POST /api/aaaLogin.json` with an `aaaUser` object (`name`, `pwd`); the response returns a token that is sent as a cookie in later calls |
| Read one object | `GET /api/mo/sys/intf/phys-[eth1/1].json` |
| Read all objects of a class | `GET /api/class/l1PhysIf.json` |
| Read a subtree with only configured properties | `GET /api/mo/sys/bgp.json?rsp-subtree=full&rsp-prop-include=set-config-only` |
| Create or modify | `POST` the object to its DN or a parent DN |
| Replace a feature's configuration | `PUT /api/mo/sys/bgp.json` with the full desired subtree (9.3(1) and later) |
| Delete | `DELETE` on the DN |

```json
{
  "aaaUser": {
    "attributes": { "name": "netops", "pwd": "example-password" }
  }
}
```

Posted to `/api/mo/sys/intf/phys-[eth1/1].json`, this payload makes Ethernet1/1 a trunk:

```json
{
  "l1PhysIf": {
    "attributes": { "id": "eth1/1", "mode": "trunk" }
  }
}
```

A **POST** changes only what the payload contains. A **PUT replaces** the subtree at the DN: leaf objects not in the payload return to defaults, so a PUT on `sys/bgp` removes BGP neighbors you omitted. To replace a single property set through POST, the sandbox's "Convert (for Replace)" adds a `status: 'replaced'` attribute. The payload must start with the class of the DN you target (a URL ending in `sys/foo.json` needs a payload starting with `foo`).

> **Exam trap.** NX-API CLI sends commands to `/ins` and gets command output back; NX-API REST reads and writes objects at `/api/mo` or `/api/class`. A payload such as `{"l1PhysIf": …}` can only go to NX-API REST, and `"type": "cli_conf"` only to NX-API CLI. Both need `feature nxapi`.

<!-- section: on-box-python | objectives: 4.1.5 -->
## On-box Python

NX-OS includes a Python interpreter in the CLI: `python3` opens an interactive shell (Python 2.7 is end of support; `python` warns and recommends `python3`). The **`cli` module** gives three functions, loaded with `from cli import *`:

| Function | Returns |
| --- | --- |
| `cli("command")` | The raw output as a string (control characters included) |
| `clid("command")` | JSON output as a string, if the command supports XML output; otherwise an exception |
| `clip("command")` | Prints the output to stdout and returns nothing |

Commands sent in separate `cli()` calls do not share state: `cli("conf t")` followed by `cli("interface eth1/1")` fails. Chain them in one call with ` ; `:

```text
N9K-1# python3
>>> from cli import *
>>> import json
>>> cli('configure terminal ; interface loopback 1 ; no shut')
''
>>> intflist = json.loads(clid('show interface brief'))
>>> for intf in intflist['TABLE_interface']['ROW_interface']:
...     if intf['state'] == 'up':
...         print(intf['interface'])
...
mgmt0
loopback1
```

**Scripts** are stored in `bootflash:` (or `volatile:`) and run with `python bootflash:scripts/NAME.py ARGS` (up to 32 arguments) or with `source NAME ARGS`, whose default directory is `bootflash:scripts`; `source` can follow a pipe (`show running-config | source sys/cgrep policy-map`).

```python
#!/isan/bin/python3
from cli import *
import json, sys

intf = sys.argv[1]
out = json.loads(clid('show interface ' + intf + ' counters'))
rx = out['TABLE_rx_counters']['ROW_rx_counters'][0]['eth_inucast']
tx = out['TABLE_tx_counters']['ROW_tx_counters'][0]['eth_outucast']
print(intf, 'unicast in', rx, 'out', tx)
```

Integration with the other on-box tools:

- **EEM**: `action 1.0 cli python bootflash:scripts/NAME.py` runs a script when an event fires.
- **Scheduler**: a job line `python bootflash:///scripts/NAME.py` runs it on a timetable; the `nxos` module's `py_syslog()` writes a syslog message from the script.
- **VRFs**: `from cisco.vrf import *` then `set_global_vrf('management')` makes new sockets use the management VRF. The `cisco` package also has modules such as `interface`, `vlan`, `vrf`, `acl` and `bgp` (`help(cisco)` lists them).
- **Security**: users with the **network-admin** or **dev-ops** role are privileged; a user who reaches Python through a custom role is unprivileged, with limited access to the file system, Guest Shell and Bash (`os.system` is rejected), and `cli()` commands are authorized by RBAC like typed commands.

| Requirement | Run Python in |
| --- | --- |
| Use `cli`, `clid` and the Cisco package on the switch | NX-OS CLI (`python3`, `python`, `source`) |
| Install third-party packages (pip) without touching NX-OS | Guest Shell |
| Manage many switches from a server | Off-box Python with NX-API or NETCONF (next chapter) |

> **Exam trap.** Do not import the Cisco Python modules from the Bash shell: the Programmability Guide says to use the Python of the NX-OS CLI (VSH) instead.

<!-- section: key-points -->
## Key points

- `feature nxapi` enables NX-API CLI and REST: HTTPS 443 by default, HTTP only with `nxapi http port 80`, basic authentication, `nxapi_auth` cookie for 600 seconds, `nxapi use-vrf` for the listening VRF.
- NX-API CLI: `POST /ins`, types `cli_show`, `cli_show_array`, `cli_show_ascii`, `cli_conf`, `bash`; JSON-RPC methods `cli`, `cli_ascii`, `cli_array`; rollback options for `cli_conf`.
- JSON is converted from native XML; outputs over 1 MB come back in XML.
- NX-API REST: DME objects by DN (`sys/intf/phys-[eth1/1]`), `/api/mo` and `/api/class`, `aaaLogin` token, `.json` or `.xml`; POST changes what it carries, PUT replaces a subtree.
- On-box Python: `from cli import *`, `cli`/`clid`/`clip`, chain with ` ; `, scripts in `bootflash:scripts`, callable from EEM and the scheduler; RBAC applies.
