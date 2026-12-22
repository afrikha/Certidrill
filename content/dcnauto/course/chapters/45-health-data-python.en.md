A health script answers one question: is anything wrong right now, and where? In a data center it has two places to look. Each switch knows its own state exactly and answers `show` commands. Nexus Dashboard knows every switch of its fabrics, has already compared them with a baseline, and answers a REST API. Topic 4.6 asks you to construct the Python script that reads both. The transport of NX-API is the subject of chapter 37; here you choose commands and endpoints, read the right keys, and avoid a green report that is only an empty one.

<!-- section: two-sources | objectives: 4.6.1 -->
## Two sources, two kinds of answer

| Question | Source | Reason |
| --- | --- | --- |
| Is this BGP session or vPC up at this second? | NX-OS | Read from the device, no collection delay |
| Which switches of the fabric need attention? | Nexus Dashboard | One call instead of one per switch |
| Does the configuration still match the intent? | Nexus Dashboard | Only the controller holds the intent (`configSyncStatus`) |
| Can Nexus Dashboard itself still reach the switch? | Nexus Dashboard (`discoveryStatus`), then NX-OS | A stale record looks like a good one |
| Did the change of 10:15 cause the errors? | Both | Anomalies in a time window, then counters on the port |

A program can get CLI data in several ways:

| Access | What the script receives |
| --- | --- |
| NX-API CLI, type `cli_show` | Structured output, with a code per command. First choice from a server |
| SSH, with `show vpc \| json` | JSON text inside a terminal session, for switches without `feature nxapi` |
| `clid()` in Python on the switch | A JSON string, on one switch only |
| `cli_show_ascii`, or plain SSH | Text to parse. Only for commands without structured output |

For a monitoring account, prefer the `ins_api` format with `cli_show` to JSON-RPC. With JSON-RPC, NX-OS always runs `configure terminal` first, so the user needs that permission. An account with the `network-operator` role, which reads everything and changes nothing, is enough for `show` commands.

<!-- section: keys-to-read | objectives: 4.6.1 -->
## Commands, keys and healthy values

These keys come from the NX-API CLI reference for Nexus 9000:

| Command | Path to the value | Healthy |
| --- | --- | --- |
| `show system resources` | `cpu_state_idle`, `memory_usage_used`, `memory_usage_total`, `current_memory_status` | Idle above your threshold, status `OK` |
| `show environment temperature` | `TABLE_tempinfo`, `ROW_tempinfo`: `sensor`, `curtemp`, `alarmstatus` | `Ok` |
| `show environment power` | `powersup`, `TABLE_psinfo`, `ROW_psinfo`: `psnum`, `ps_status` | `Ok` |
| `show vpc` | `vpc-peer-status`, `vpc-peer-keepalive-status` | `peer-ok`, `peer-alive` |
| `show vpc` | `TABLE_vpc`, `ROW_vpc`: `vpc-id`, `vpc-port-state` | `1` (up) |
| `show bgp vrf all all summary` | `TABLE_vrf`, `TABLE_af`, `TABLE_saf`, `TABLE_neighbor`: `neighborid`, `state`, `prefixreceived` | `Established`, and a plausible number of prefixes |

Three details of this output decide exam items:

- **One row is an object, several rows are a list.** In the reference example of `show vpc`, `ROW_peerlink` is an object and `ROW_vpc` is a list. In a rack with a single vPC, `ROW_vpc` becomes an object too, and a `for` loop then walks through its keys.
- **Most numbers are strings.** `"84.01"` must become a `float` before a comparison. Two strings are compared character by character, without any error: `"9.5" < "20"` is false.
- **One command gives an object in `output`, several give a list**, each with its own `code`, `msg` and `body`. A command that has nothing to show can return `body: ""`.

<!-- section: nxos-script | objectives: 4.6.1 -->
## A script for the switches

```python
import os
import sys

import requests

COMMANDS = ["show system resources", "show environment temperature",
            "show vpc", "show bgp vrf all all summary"]


def rows(body, name):
    """Rows of TABLE_<name>, always as a list."""
    table = body.get(f"TABLE_{name}") if body else None
    data = table[f"ROW_{name}"] if table else []
    return data if isinstance(data, list) else [data]


def show(session, host, commands):
    request = {"ins_api": {
        "version": "1.0", "type": "cli_show", "chunk": "0", "sid": "1",
        "input": " ; ".join(commands), "output_format": "json"}}
    reply = session.post(f"https://{host}/ins", json=request, timeout=(5, 60))
    reply.raise_for_status()
    output = reply.json()["ins_api"]["outputs"]["output"]
    output = output if isinstance(output, list) else [output]
    return {o["input"].strip(): o for o in output}


def problems(result):
    for command, o in result.items():
        if o["code"] != "200":
            yield f"NO DATA {command}: {o['msg']}"
    data = {c: o.get("body") for c, o in result.items() if o["code"] == "200"}
    system = data.get("show system resources")
    if system and float(system["cpu_state_idle"]) < 20:
        yield f"CPU idle {system['cpu_state_idle']} %"
    for t in rows(data.get("show environment temperature"), "tempinfo"):
        if t["alarmstatus"].strip() != "Ok":
            yield f"sensor {t['sensor']}: {t['curtemp']} C"
    vpc = data.get("show vpc")
    if vpc and vpc["vpc-peer-status"] != "peer-ok":
        yield f"vPC peer: {vpc['vpc-peer-status']}"
    for v in rows(vpc, "vpc"):
        if v["vpc-port-state"] != "1":
            yield f"vPC {v['vpc-id']} ({v['vpc-ifindex']}) down"
    for vrf in rows(data.get("show bgp vrf all all summary"), "vrf"):
        for af in rows(vrf, "af"):
            for saf in rows(af, "saf"):
                for n in rows(saf, "neighbor"):
                    if n["state"] != "Established":
                        yield (f"BGP {vrf['vrf-name-out']} {saf['af-name']} "
                               f"{n['neighborid']}: {n['state']}")


if __name__ == "__main__":
    found = 0
    with requests.Session() as s:
        s.auth = (os.environ["NXOS_USER"], os.environ["NXOS_PASSWORD"])
        s.verify = os.environ["NXOS_CA_FILE"]
        for host in sys.argv[1:]:
            try:
                report = list(problems(show(s, host, COMMANDS)))
            except requests.RequestException as err:
                report = [f"NO DATA {type(err).__name__}"]
            print(host, "OK" if not report else "; ".join(report))
            found += len(report)
    sys.exit(1 if found else 0)
```

Example of output, for a switch with a low CPU idle value and one vPC down, then for a switch that doesn't answer:

```text
192.0.2.101 CPU idle 12.50 %; vPC 1 (Po1) down
192.0.2.102 NO DATA ConnectionError
```

- `rows()` hides the object-or-list difference, at each of the four levels of the BGP output. To store the neighbors in a dictionary, use the VRF, the address family and the neighbor as the key: the same address can appear in several VRFs and families.
- The separator of `input` is a semicolon **between spaces**. A request takes at most 10 `show` commands.
- `raise_for_status()` checks the HTTP exchange; the `code` of each command checks the command. You need both.
- A switch that doesn't answer is a finding, not a reason to stop: the loop continues.
- The exit code makes the script usable in a pipeline or a scheduler.

> **Exam trap.** "No problem found" and "no data" must be two different results. A script that ignores failed requests declares a powered-off leaf healthy.

<!-- section: counters | objectives: 4.6.1 -->
## Counters need two readings

An error counter only grows until somebody clears it. `eth_crc` equal to 828640831 may date from last year. Read it twice and compare. `show interface ethernet 1/1 | json` gives `eth_crc` and, since NX-OS 10.2(1) on Cloud Scale switches, `eth_stomped_crc`:

```python
def crc_growth(before, after):
    """Compare two readings of ROW_interface for the same port."""
    crc = int(after["eth_crc"]) - int(before["eth_crc"])
    stomped = int(after["eth_stomped_crc"]) - int(before["eth_stomped_crc"])
    if crc < 0:
        return "counters cleared or switch reloaded: sample again"
    if crc == 0:
        return "no new CRC error"
    if crc == stomped:
        return f"{crc} new, all stomped: look upstream"
    return f"{crc} new, {crc - stomped} not stomped: check this link"
```

A cut-through switch has already started to send a frame when it discovers that the frame is corrupt, so it marks the CRC as bad: it *stomps* it. A port that receives only stomped frames isn't guilty; the fault is behind its neighbor. Errors that are not stomped point to the cable or the transceiver of this link.

<!-- section: nexus-dashboard | objectives: 4.6.1 -->
## A script for Nexus Dashboard

The API is divided into collections, each with its base path:

| Collection | Base path | Health data |
| --- | --- | --- |
| Manage | `/api/v1/manage` | Fabrics, switches, configuration status |
| Analyze | `/api/v1/analyze` | Anomalies, advisories, telemetry |
| Infra | `/api/v1/infra` | The cluster itself, and login |

The former NDFC and Insights APIs still answer but are **deprecated**: examples found on the internet often use them.

| Authentication | How | Use |
| --- | --- | --- |
| Token | `POST /api/v1/infra/login` with `userName`, `userPasswd`, `domain`; then the cookie `AuthCookie` | Interactive tools. Expires after 20 minutes by default; `POST /api/v1/infra/refresh` renews it |
| API key | Headers `X-Nd-Username` and `X-Nd-Apikey` | Scripts. Shown only once, for **local** users only, 10 per user, with the rights of that user |

```python
import os
from datetime import datetime, timedelta, timezone

import requests

ND = f"https://{os.environ['ND_HOST']}/api/v1"

nd = requests.Session()
nd.verify = os.environ["ND_CA_FILE"]
nd.headers.update({"X-Nd-Username": os.environ["ND_USER"],
                   "X-Nd-Apikey": os.environ["ND_API_KEY"]})


def pages(path, key, **params):
    """Yield every record of a paginated collection."""
    offset = 0
    while True:
        reply = nd.get(ND + path, timeout=(5, 60),
                       params={**params, "offset": offset, "max": 100})
        reply.raise_for_status()
        body = reply.json()
        yield from body[key]
        offset += len(body[key])
        if not body[key] or body["meta"]["counts"]["remaining"] == 0:
            return


def fabric_report(fabric, hours=2):
    end = datetime.now(timezone.utc)
    window = {"startDate": (end - timedelta(hours=hours)).isoformat(),
              "endDate": end.isoformat()}
    for s in pages(f"/manage/fabrics/{fabric}/switches", "switches"):
        more = s["additionalData"]
        if (s["anomalyLevel"] != "healthy" or more["discoveryStatus"] != "ok"
                or more["configSyncStatus"] != "inSync"):
            yield (f"{s['hostname']}: anomalies {s['anomalyLevel']}, "
                   f"discovery {more['discoveryStatus']}, "
                   f"config {more['configSyncStatus']}")
    for a in pages("/analyze/anomalies/details", "anomalies",
                   fabricName=fabric, **window):
        if a["severity"] in ("critical", "major") and not a["cleared"]:
            yield f"{a['severity']} {a['title']} on {', '.join(a['nodeNames'])}"


for line in fabric_report("DC1"):
    print(line)
```

Example of output for a fabric of three switches:

```text
Leaf102: anomalies major, discovery ok, config outOfSync
Spine201: anomalies healthy, discovery unreachable, config inSync
major INTERFACE_CRC on Leaf102
```

- Use one `requests.Session` for each API: a session sends its headers and its credentials with every request, so a shared one would give the API key of Nexus Dashboard to the switches.
- `offset` and `max` select a page; `meta.counts.remaining` says whether records are left.
- Dates are ISO 8601, with the UTC offset. A date without a time zone is a classic cause of an empty window.
- `/analyze/anomalies/summary` returns counts by severity when you don't need the details.

<!-- section: interpretation | objectives: 4.6.1 -->
## Interpret before you alert

| You read | It means |
| --- | --- |
| `anomalyLevel`: `healthy` | No anomaly on the data that was collected |
| `anomalyLevel`: `unknown` or `notApplicable` | Not evaluated. It isn't `healthy`: test for the good value, not for the bad ones |
| `Spine201`: healthy but `unreachable` | Old data. Confirm on the switch |
| `outOfSync` with no anomaly | The network works, but the running configuration differs from the intent, for example after a change made outside the controller |
| `anomalyScore` 83 for a fabric | The **highest** score found, not an average |
| Empty anomaly list | Check first that telemetry is enabled for the fabric: `telemetryCollection` is `false` by default in the fabric object |

A good routine starts from the controller and finishes on the device: Nexus Dashboard gives the short list of suspect switches, NX-API reads only those, and the report quotes both with their time.

> **Exam trap.** 401 and 403 have different causes. 401: wrong key, wrong user name in `X-Nd-Username`, expired token. 403: the user is known but its role doesn't allow the operation. For a health script, an account with the read-only `observer` role is enough.

<!-- section: key-points -->
## Key points

- NX-OS gives the exact state of one switch now; Nexus Dashboard gives the whole fabric, the anomalies and the difference with the intent.
- NX-API CLI: `cli_show`, JSON, commands separated by ` ; `, 10 at most. Check HTTP **and** the `code` of each command.
- `ROW_` is an object for one row and a list for several; values are often strings.
- Compare counters between two readings. Stomped CRC errors come from upstream.
- Nexus Dashboard: `/api/v1/manage` for switches, `/api/v1/analyze` for anomalies, API key in two headers, pagination with `offset` and `max`, ISO 8601 dates.
- No data, `unknown` and `unreachable` never mean healthy.
