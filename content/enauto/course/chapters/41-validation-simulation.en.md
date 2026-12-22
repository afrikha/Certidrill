A script that ends without error proves only that the controller accepted the request. The testing and validation phase answers three other questions: is the change correct before it is sent, did it reach the devices, and does the network still work for the users? Topic 4.1 asks you to describe how the Cisco platform APIs answer them, and topic 4.2 how a simulated network lets you ask them without risk. Both are "describe" topics: expect situations where you choose the platform, the call or the moment, more than code to complete.

<!-- section: validation-phases | objectives: 4.1.1 -->
## What to validate, and when

| Phase | Question | Typical API data |
| --- | --- | --- |
| Simulation | Does the automation work on a network that nobody uses? | Reads on virtual devices and test controllers |
| Pre-check | Is the network healthy enough to change now? Is the change what I expect? | Health, reachability, preview of the configuration |
| Baseline | What did the state look like before? | Neighbors, routes, tunnels, loss, latency |
| Post-check | Did each device apply the change? | Task or job result, running configuration, compliance |
| Service check | Do the users still reach their applications? | Path trace, ThousandEyes results, client health |

Three rules make these checks useful:

- **Compare, don't just look.** Save the baseline before the change and compare the same data after it, with the same filters. Fifteen BFD sessions up means nothing if there were eighteen.
- **Validate intent and state separately.** Reading the configuration back proves that the line is there. It doesn't prove that the OSPF neighbor came up.
- **Decide before you start.** Each check has a threshold and a consequence: continue, stop, or roll back.

> **Exam trap.** HTTP 200 or 202 on the change isn't a validation. For Catalyst Center and SD-WAN Manager, the call starts a task, and even a successful task says only that the push ended. The answer that validates is the one that reads **state** after the task.

<!-- section: catalyst-center-validation | objectives: 4.1.1 -->
## Catalyst Center APIs for validation

All the paths start with `/dna/intent/api/v1`.

| Moment | Call | What it proves |
| --- | --- | --- |
| Before | `PUT /template-programmer/template/preview` | The template renders for this device with these parameters; the reply holds `cliPreview` and `validationErrors`. Nothing is sent |
| Before | `GET /device-health`, `GET /issues` | The device and the site are healthy enough for a change |
| Before and after | `POST /network-device-poller/cli/read-request` | Command Runner: the output of `show` commands on real devices. Read-only |
| Before and after | `POST /flow-analysis` | Path trace: the hops between two addresses, for a protocol and ports |
| After | `POST /compliance`, then `GET /compliance/detail` | `COMPLIANT` or `NON_COMPLIANT` for each type. `NETWORK_SETTINGS` and `NETWORK_PROFILE` compare the device with the **intent**; `IMAGE` with the golden image; `RUNNING_CONFIG` says only that the running configuration is **saved** |
| On demand | `POST /diagnosticValidationWorkflows` | Runs sets of built-in validations, listed by `GET /diagnosticValidationSets` |

**Path trace** is the best answer when the question is "can this client still reach this server through the expected path?". The request takes `sourceIP`, `destIP` and optionally `protocol`, `sourcePort` and `destPort`. With `ACL-TRACE` in `inclusions`, the result also says if an access list on the path blocks the flow.

```python
import time


def path(source, destination, port, tries=30):
    job = api.path_trace.initiate_a_new_pathtrace(
        sourceIP=source, destIP=destination, protocol="TCP",
        destPort=str(port), inclusions=["ACL-TRACE"])
    for _ in range(tries):
        time.sleep(4)
        result = api.path_trace.retrieves_previous_pathtrace(
            job.response.flowAnalysisId).response
        if result.request.status in ("COMPLETED", "FAILED"):
            return result
    raise TimeoutError("path trace not finished")
```

`api` is the SDK client of chapter 32. The call is asynchronous, like most of the platform: the POST returns a `flowAnalysisId`, and the GET returns the result when `status` is `COMPLETED`. Run the function before and after the change, and compare the lists in `networkElements`.

> **Exam trap.** Command Runner can't correct what it finds: it accepts read-only commands. A solution that "sends the missing line with Command Runner" is wrong; the correction goes through a template or another configuration workflow.

<!-- section: sdwan-meraki-validation | objectives: 4.1.1 -->
## SD-WAN Manager and Meraki APIs for validation

SD-WAN Manager (paths after `/dataservice`):

| Moment | Call | Use |
| --- | --- | --- |
| Before | `POST /v1/config-group/{id}/device/{deviceId}/preview`, or `POST /template/device/config/config` | See the configuration that the device would receive |
| After | `GET /device/action/status/{id}` | Result of the push for each device |
| Before and after | `GET /device` | `reachability`, control connections, BFD sessions |
| Before and after | `GET /statistics/tunnelhealth/overview/{type}` | Loss, latency and jitter of the tunnels |
| After | `POST /device/tools/ping/{deviceIP}`, `POST /device/tools/traceroute/{deviceIP}` | Active test from an edge, in a VPN |

After a policy change, a successful job isn't enough: the control connections can be up while a new control policy removes routes or tunnels. Compare the **list** of BFD sessions, not only their number, and the OMP peers with the baseline: if one tunnel is lost and another is created, the number doesn't change.

Meraki (paths after `/api/v1`):

| Moment | Call | Use |
| --- | --- | --- |
| Before | `POST /organizations/{organizationId}/actionBatches` with `"confirmed": false` | The batch is stored for review and changes nothing |
| Apply | `PUT .../actionBatches/{id}` with `"confirmed": true` | The same batch runs, all or nothing |
| After | `POST /devices/{serial}/liveTools/ping`, then `GET .../liveTools/ping/{id}` | Active test from a device. Other live tools: cable test, ARP table, MAC table, routing table |
| After | `GET /organizations/{organizationId}/devices/availabilities` | No device went offline after the change |
| After | `GET /organizations/{organizationId}/configurationChanges` | Who changed what, with the old and the new value |

An unconfirmed batch is a review step, not a simulation: Meraki doesn't calculate its effect on the traffic. It is deleted after one week if nobody confirms it, and once confirmed it can't be deleted. Live tools are asynchronous: the POST creates a job and the GET reads its result.

> **Exam tip.** Match the word in the question with the feature: "render without deploying" is a template preview; "review, then execute the same set of changes" is an unconfirmed action batch; "which path and which ACL" is a path trace.

<!-- section: thousandeyes-validation | objectives: 4.1.1 -->
## ThousandEyes: validating from the user's side

The controllers check what they manage. ThousandEyes agents measure the service itself: the path through the provider, name resolution and the response of the application. That makes them an independent judge of a change. In a validation script you use tests that already exist: you read their results or run one again.

| Need | Call (API v7) |
| --- | --- |
| Baseline before the window | `GET /v7/test-results/{testId}/network?window=1h` |
| Result now, without waiting for the next round | `POST /v7/tests/{testId}/run`, for an existing instant test |
| Path before and after | `GET /v7/test-results/{testId}/path-vis` |
| Application after the change | `GET /v7/test-results/{testId}/http-server` |
| Alerts opened during the change | `GET /v7/alerts?window=30m` |

```python
from statistics import mean


def network_metrics(session, test_id, start, end):
    reply = session.get(
        f"https://api.thousandeyes.com/v7/test-results/{test_id}/network",
        params={"startDate": start, "endDate": end}, timeout=30)
    reply.raise_for_status()
    rounds = [r for r in reply.json()["results"] if "loss" in r]
    if not rounds:
        raise ValueError("no usable round in this window")
    return {"loss": mean(r["loss"] for r in rounds),
            "latency": mean(r.get("avgLatency", 0) for r in rounds)}


def verdict(before, after):
    if after["loss"] > before["loss"] + 1:
        return "roll back"
    if after["latency"] > before["latency"] * 1.3:
        return "investigate"
    return "accept"
```

How to read a comparison:

| After the change | Interpretation |
| --- | --- |
| Loss rises for all agents of the changed site | The change is the first suspect |
| Latency rises, no loss, and the path has new hops | Traffic takes another route: check routing metrics or the SD-WAN policy |
| Network metrics unchanged, HTTP `waitTime` rises | The server is slow; rolling back the network change won't help |
| One agent degraded, at another site | Probably unrelated to the change |

> **Exam trap.** Wait for enough rounds. A test that runs every 5 minutes gives one round if you read it 5 minutes after the change. Without a time window, the API returns the latest round only, which can date from **before** the change: compare the round's start time with the time of the change.

<!-- section: simulation | objectives: 4.2.1 -->
## Simulating the topology with Cisco Modeling Labs

Cisco Modeling Labs (CML) runs images of Cisco operating systems as virtual nodes, connected by virtual links. A lab that copies your production topology and configuration is a **digital twin**: you change the copy first. The lab itself is a YAML file and CML has a complete API, so the automation can create it, use it and delete it.

| Enterprise use | What the simulation gives |
| --- | --- |
| Test a playbook, a NETCONF script or a RESTCONF payload | Virtual IOS XE devices (Catalyst 8000V, Catalyst 9000v) with real YANG models |
| Prepare a routing or segmentation change | The effect on neighbors and routes in a copy of the topology |
| Validate an upgrade | The configuration and the scripts against the new release |
| Practice a failure | Links and nodes stopped on purpose, to check the convergence and the rollback |
| Study a slow WAN | **Link conditioning**: bandwidth, latency, jitter and loss set on a link |
| Test a controller workflow | Virtual SD-WAN components, a Catalyst 9800-CL wireless controller, or virtual devices that a test Catalyst Center manages |
| Understand a protocol exchange | Packet capture on any link |

To be useful, the twin must resemble production: same platform family, same release, same addressing plan, same starting configuration. Connect the lab with an external connector in **bridge** mode if your automation host must open connections to the nodes; NAT mode allows only connections that start from the lab.

What a simulation doesn't prove:

- **Performance.** Virtual switches emulate the data plane in software. The Catalyst 9000v is limited to about 250 kbit/s, so throughput, buffers and QoS under load need hardware.
- **Physical layer.** Optics, cables, PoE and radio coverage don't exist in the lab. CML has nodes for an access point and a wireless client, but they test configuration and connection, not coverage or interference.
- **Hardware features.** The configuration can be accepted by the virtual switch and still exceed the limits of a real ASIC.
- **External services.** The provider, the internet and SaaS applications aren't in the lab. ThousandEyes measures them after the change.

> **Exam trap.** Simulation and post-change validation don't replace each other. The lab proves that the logic is right; only the checks in production prove that it worked there. When a question asks for the throughput of an uplink or the coverage of an access point, simulation is the wrong tool.

<!-- section: validation-sequence | objectives: 4.1.1, 4.2.1 -->
## The complete sequence

1. Run the automation on the CML lab, with the same code as production and another inventory.
2. Read the health of the production targets; stop if a device is unreachable or already has an issue.
3. Save the baseline: neighbors, tunnels, path trace, ThousandEyes metrics.
4. Preview the change and compare it with what you expect.
5. Apply it to one pilot device or site, and follow the task to its end.
6. Read the state again and compare it with the baseline; wait for enough measurement rounds.
7. Extend to the next group, or roll back according to the thresholds you fixed.

<!-- section: key-points -->
## Key points

- Validation compares the state before and after the change; an HTTP success code or a finished task isn't enough.
- Catalyst Center: template preview before, compliance after, Command Runner (read-only) and path trace on both sides, diagnostic validation workflows on demand.
- SD-WAN Manager: configuration preview, job status per device, then control, BFD and tunnel measurements.
- Meraki: an unconfirmed action batch for review, live tools for active tests, availabilities and the change log for verification.
- ThousandEyes: existing tests give loss, latency, path and HTTP timing from the user's side; choose the time window and check that the rounds are after the change.
- CML: a digital twin with real operating system images, link conditioning and an API. It validates logic and convergence, not performance, radio or hardware limits.
