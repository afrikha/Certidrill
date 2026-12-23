An API call fails in one of four places: before the server, at the login, in the request, or in the script that reads the answer. This chapter works on NX-API (NX-OS) and the APIC REST API; the Intersight API is in chapter 44, the shells where a script can run in chapter 41.

<!-- section: reach-the-api | objectives: 4.2.2 -->
## Is it the service, the session or the request?

**Normal state.** On NX-OS, `feature nxapi` starts a web server that listens on HTTPS port 443, in the VRF given by `nxapi use-vrf`. On the APIC, HTTPS is on and HTTP is off by default. A client logs in, keeps its cookie, and sends its requests.

| Symptom | What it proves | Next check on NX-OS |
| --- | --- | --- |
| Connection refused | The address answers, nothing listens on this port. No password was sent | `show feature \| grep nxapi`, then the ports in `show nxapi` |
| Timeout from one subnet, success from another | Path, VRF or ACL, not the API | The VRF of `nxapi use-vrf`, the ACLs on mgmt0 |
| Certificate error in the client | The service answers; the client does not trust it | The certificate dates and issuer in `show nxapi` |
| HTTP 400 with client certificates | Certificate invalid or revoked, or the CRL on the switch has expired | The CRL, then the certificate |
| Login refused | The service works; the account does not | User, password, AAA server |
| Login accepted, "permission denied" for a command | The account works; its **role** does not allow the command | Role of the user |
| Fast commands wait behind a slow one | A long command occupies the server | Find and shorten the long command |
| Everything above is right, no answer | The web server itself | From Bash, `/var/sysmgr_nxapi/logs/error.log`; last resort: `no feature nxapi`, then `feature nxapi` |

The last step is safe for the sessions, because NX-API is stateless ([NX-API troubleshooting](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/troubleshooting/cisco-nexus-9000-series-nx-os-troubleshooting-guide-106x/m-troubleshooting-nx-api.html)). It repairs neither a role nor a VRF.

> **Exam trap.** Each code excludes something. An authentication error excludes the port, the VRF and the feature. A refused connection excludes the password.

<!-- section: nx-api-errors | objectives: 4.2.2 -->
## NX-API CLI: reading the code in the answer

**Normal state.** The answer has one `output` per show command, each with its own `code`; `200` is success. A `cli_conf` or `bash` request has a single `output` for all its commands.

| Code | Name | Cause | Fix |
| --- | --- | --- | --- |
| 400 | `CLI_CMD_ERR` | Wrong command | Test it in the CLI |
| 400 | `IN_MSG_ERR` | Invalid request message | Correct its structure |
| 401 | `PERM_DENY_ERR` | Refused by the role | Role or account |
| 405 | `CONF_NOT_ALLOW_SHOW_ERR` | `show` command in a `cli_conf` request | Two requests |
| 405 | `SHOW_NOT_ALLOW_CONF_ERR` | Configuration in a `cli_show` request | Two requests |
| 413 | `EXCEED_MAX_SHOW_ERR` | More than 10 consecutive show commands | Split |
| 429 | `MAX_SESSIONS_ERR` | No free session (20 in all) | Fewer parallel clients, reuse the cookie |
| 429 | `EXCEED_MAX_INFLIGHT_CHUNK_REQ_ERR` | More than 2 chunk requests at once | Finish one, or `sid` `clear` |
| 500 | `BACKEND_ERR` | The command failed or lasted more than 5 minutes | Narrower command, or `system server session cmd-timeout` |
| 501 | `STRUCT_NOT_SUPPORTED_ERR` | This command has no structured output | `cli_show_ascii` |
| 501 | `RESP_BIG_USE_CHUNK_ERR` | More than 10 MB without chunks | `chunk` 1; the next chunk needs the `sid` of the last answer |

Worked case. This request fails with 405, `CONF_NOT_ALLOW_SHOW_ERR`, although each command works in the CLI with the same account:

```json
{
  "ins_api": {
    "version": "1.0",
    "type": "cli_conf",
    "chunk": "0",
    "sid": "1",
    "input": "interface ethernet1/5 ; no shutdown ; show interface brief",
    "output_format": "json"
  }
}
```

The `type` announces configuration, and the third command is a `show`: send it in a second request with `cli_show`. With another role, the code would be 401; with a typing error, 400.

What happened to the commands placed *before* an error in a `cli_conf` request? The `rollback` field decides: `stop-on-error` stops at the first failure and keeps what was done, `continue-on-error` ignores the failure and goes on, `rollback-on-error` returns to the previous configuration. After a partial failure, read the running configuration before you send the request again.

Two causes come from the content of the command. An interactive command cannot receive its answer: begin with `terminal dont-ask`. And JSON-RPC takes one command per entry, so `show hostname ; show clock` in one `cmd` is refused with the code -32602 (a bad password gives -32004).

<!-- section: rest-objects | objectives: 4.2.2 -->
## APIC and NX-API REST: session, method and payload

**Normal state.** A POST to `/api/aaaLogin.json` returns a token, also set as a cookie. The session lasts 600 seconds by default, and `aaaRefresh` extends it. Each refresh **changes the token**.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| A script works for ten minutes, then every request is refused | No `aaaRefresh` in the script | The session expired | Refresh before the limit, or log in again |
| Refused just after a refresh | The script still sends the first token | Each refresh returns a **new token** | Always use the last one |
| **503** during a loop that logs in for every query | Several `aaaLogin` per second from one address in `access.log` | Fixed throttle of the APIC: 2 logins per second (burst 4) | One session for all the queries |
| 503 on ordinary queries of one client | `error.log` names the zone `httpsClientTagZone` | Throttle set by an administrator | Slower client, or a higher rate |
| 503 on a query of a very large class | "result dataset is too big" | Too many objects | Filter (no space in the condition), or read by pages; the first one is `page=0` |
| Events stop, the session is alive | No subscription refresh | A subscription lasts one minute | Refresh it within 60 seconds |
| A password is read as blank | | Normal: never returned | None |
| PUT refused by the APIC | | It accepts GET, POST and DELETE | POST; NX-API REST does accept PUT |
| Rejected on NX-API REST | URL `sys/bgp.json`, payload that starts with another class | The payload must start with the class of the URL | Align them |
| BGP neighbors disappear after a change through NX-API REST | Method PUT with one neighbor | PUT **replaces** the whole subtree | POST |

The body of an APIC error is more precise than its HTTP status. Three messages are classics ([Ansible ACI guide](https://docs.ansible.com/ansible/2.9/scenario_guides/guide_aci.html)):

| Message | Real cause |
| --- | --- |
| Error 122: unknown managed object class | Often not the class: the payload is not valid JSON (single quotes), so the class cannot be read |
| Error 400: "tag 'attributes' must be specified first, before any other tag" | The `attributes` key comes after `children` |
| Error 801: property … failed validation for value … | The class is right, the **value** is forbidden, for example quotes in a description |

```json
{
  "fvTenant": {
    "children": [
      { "fvCtx": { "attributes": { "name": "VRF-A" } } }
    ],
    "attributes": { "name": "PROD" }
  }
}
```

A JSON validator accepts this payload, since JSON gives no meaning to the order of keys. The APIC refuses it with the second message. Put `attributes` before `children`.

> **Exam tip.** Create the object once in the APIC GUI with the **API Inspector** open: it shows the request that works. Compare it with yours ([APIC REST guide](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/all/apic-rest-api-configuration-guide/cisco-apic-rest-api-configuration-guide-42x-and-later/m_using_the_rest_api.html)).

<!-- section: encodings | objectives: 4.2.3 -->
## JSON and XML: valid, but not what the script expects

**Normal state.** On both platforms' REST interfaces, the suffix of the URL chooses the format: `.json` or `.xml`. The APIC **ignores** the `Content-Type` and `Accept` headers. In NX-API CLI, `output_format` chooses it.

| Symptom | Cause | Fix |
| --- | --- | --- |
| JSON was requested, XML arrives, only for the biggest table | NX-OS builds XML and converts it; above **1 MB**, the answer stays in XML | Narrower command; test the content type before parsing |
| A consistency checker gives no JSON | These commands support XML only | Request XML |
| XML arrives from the APIC in spite of `Accept: application/json` | The URL ends in `.xml` | Change the suffix |
| `Illegal trailing comma before end of object`, or an error on quotes | Comma after the last element, or single quotes | Build the body with a JSON library, not by hand |
| 500 `LIBXML_PARSE_ERR` | The XML request is not well formed: tag not closed, or a raw `&` in a command | Close it; write `&amp;` |
| `"9"` is found greater than `"10"` | Standard NX-OS JSON returns numbers as **strings** | Convert with `int()`, or request native JSON |
| The list of interfaces works, except on a switch with one row | A single `ROW_` can be an object instead of a list | Accept both |

> **Exam trap.** The code 200 only says that the command was executed. A script can fail on a perfectly successful answer, because the encoding or the structure is different.

<!-- section: python-on-box | objectives: 4.2.4 -->
## Python on the switch: four errors to recognize

**Normal state.** A script stored in `bootflash:` or `volatile:` is started from the NX-OS CLI, imports the `cli` module and calls `cli()`, `clid()` or `clip()`. The [Python troubleshooting chapter](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/troubleshooting/cisco-nexus-9000-series-nx-os-troubleshooting-guide-106x/m-troubleshooting-the-python-api.html) lists four failures; the last line of the traceback names each one:

| Last line | Cause | Fix |
| --- | --- | --- |
| `NameError: name 'cli' is not defined` | Module not imported | `from cli import *` |
| `structured_output_not_supported_error: 'show clock'` | `clid()` with a command that has no structured output | `cli()` or `clip()` |
| `cmd_exec_error: '% Permission denied for the role …'` | RBAC applies to the commands of a script as well | Right role; not a problem of the file or of Python |
| `[Errno 113] No route to host` | The socket is opened in the wrong **VRF** | `set_global_vrf('management')`, from the `cisco.vrf` module |

Three more come from habit:

- `cli("conf t")` followed by `cli("interface eth4/1")` fails: the calls are independent. Use one call: `cli("conf t ; interface eth4/1 ; shut")`.
- `python` starts Python 2.7 in the examples of the guide, `python3` starts Python 3. A script written for one can fail with a `SyntaxError` in the other.
- A user with a custom role is not privileged: its `os.system` calls answer `rejected!`.

<!-- section: python-worked-case | objectives: 4.2.3, 4.2.4 -->
## Worked case: the script that works on one switch

This script prints the interfaces that are not up. It runs on N9K-1 and stops on N9K-2:

```python
from cli import *
import json

out = json.loads(clid('show interface brief'))
rows = out['TABLE_interface']['ROW_interface']
for row in rows:
    if row['state'] != 'up':
        print(row['interface'])
```

```text
  File "/bootflash/scripts/ports.py", line 7, in <module>
    if row['state'] != 'up':
TypeError: string indices must be integers
```

- Line 4 passed: module, role and structured output are right.
- Line 5 passed: the two keys exist. A missing key would give a `KeyError`.
- Line 7 says that `row` is a **string**. A loop over a list of rows gives dictionaries; a loop over one dictionary gives its *keys*, which are strings. On N9K-2, `ROW_interface` is a single object.

The fix is in the script, after line 5: `if isinstance(rows, dict): rows = [rows]`.

The same reading works for a script that runs on a server. An exception raised by `requests.post()` concerns the network, the name or the certificate. An HTTP error raised by `raise_for_status()` concerns the login or the request; without this call, a 401 raises nothing. Without `timeout`, a request can wait for ever. An exception raised by `json.loads()` concerns the encoding, and a `KeyError` or a `TypeError` after it, the structure.

<!-- section: key-points -->
## Key points

- Refused: service or port. Timeout: path, VRF, ACL. Authentication error: account. Permission denied: role.
- NX-API CLI: read the `code` of each output. 405 is a mismatch between `type` and command, 413 too many show commands, 429 too many sessions or chunk requests, 501 a format that this command does not support.
- APIC: 600-second session, new token at each refresh, 503 for throttling, `attributes` before `children`. "Unknown class" is often invalid JSON.
- PUT replaces a subtree on NX-API REST and does not exist on the APIC.
- JSON becomes XML above 1 MB; numbers can be strings; one row can be an object.
- Python on the box: import, structured output, role, VRF; one `cli()` call per sequence of commands.
