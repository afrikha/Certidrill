Controllers already collect the state of the network, calculate health scores and raise alerts. A monitoring script should use that work instead of polling each device. Topic 4.4 asks you to construct such a script: choose the endpoint that answers the question, pass the right time window, and interpret the value it returns. The numbers don't mean the same thing on every platform, and that is where the exam sets its traps. This chapter covers Catalyst Center 3.1.6, Catalyst SD-WAN Manager 26.2, Meraki Dashboard API v1 and ThousandEyes API v7.

<!-- section: choose-the-source | objectives: 4.4.1 -->
## Which platform answers which question

| Question | Platform | Data |
| --- | --- | --- |
| Is the campus healthy, by site and by role? | Catalyst Center Assurance | Health scores, issues |
| Which clients have a poor experience on the LAN or WLAN? | Catalyst Center, or Meraki in a Meraki network | Client health, connection statistics |
| Are the overlay tunnels up, and how do they perform? | SD-WAN Manager | Control and BFD state, loss, latency, jitter |
| Which branches are offline, and since when? | Meraki dashboard | Device availabilities and their history |
| Is the problem in our network, at the provider or in the application? | ThousandEyes | Tests run from agents, path visualization |

A controller sees what it manages. ThousandEyes measures from the user's side, across networks that you don't manage. When every device is green and users still complain, its data is the next step.

The time parameters differ, and a wrong unit often returns an empty result instead of an error:

| Platform | Time format |
| --- | --- |
| Catalyst Center | Epoch in **milliseconds** (`timestamp`, `startTime`, `endTime`) |
| Meraki | `t0` and `t1` as timestamps, or `timespan` in **seconds**, never both |
| ThousandEyes | `window` such as `15m`, `2h` or `1d`, or `startDate` and `endDate` in ISO 8601 UTC |
| SD-WAN Manager | A rule in the query body, for example `last_n_hours` on `entry_time` |

<!-- section: catalyst-center-health | objectives: 4.4.1 -->
## Catalyst Center: health scores

Each device receives a score from 1 to 10. It is the **lowest** of its sub-scores (system, data plane, control plane), so a single serious problem is enough to lower it: a switch with CPU above 95 % scores 1, whatever the state of its links. A score from 8 to 10 is healthy.

The network score is different. It is a **percentage**: the healthy devices divided by all the devices, without those in maintenance mode, recalculated every 5 minutes.

| Endpoint (after `/dna/intent/api/v1`) | Returns |
| --- | --- |
| `/network-health` | Score of the whole network, and `healthDistirubution` for each category: Access, Distribution, Core, Router, Wireless |
| `/site-health` | Percentages of healthy devices and clients for each area or building |
| `/client-health` | Percentage of healthy clients, wired and wireless; `-1` means not applicable |
| `/device-health` | One record per device: `overallHealth`, `issueCount`, `reachabilityHealth` |
| `/issues` | Issues, with `priority` P1 to P4 and `issueStatus` |

The key `healthDistirubution` is misspelled in the API itself: copy it as it is.

```python
from datetime import datetime, timedelta, timezone


def poor_devices(site_id, hours=1):
    end = datetime.now(timezone.utc)
    start = end - timedelta(hours=hours)
    reply = api.devices.devices(
        site_id=site_id, health="POOR", limit=500,
        start_time=int(start.timestamp() * 1000),
        end_time=int(end.timestamp() * 1000))
    return [(d.name, d.overallHealth, d.issueCount) for d in reply.response]


def site_is_healthy(threshold=90):
    current = api.topology.get_overall_network_health()
    return current.latestHealthScore >= threshold
```

`api` is the SDK client of chapter 32. Without the multiplication by 1000, the window is in January 1970.

A newer family of paths, under `/dna/data/api/v1`, serves reports with filters, sorting and analytics:

| Path | Use |
| --- | --- |
| `/siteHealthSummaries` | Per site: `networkDeviceGoodHealthPercentage`, `clientGoodHealthPercentage`, issue counts `p1IssueCount` to `p4IssueCount` |
| `/networkDevices`, `/clients` | Health of each device or client |
| `/assuranceIssues` | Issues with their `suggestedActions`; filters on `priority`, `status`, `siteHierarchy` |

If you give no time, `/assuranceIssues` covers the last 24 hours. `/siteHealthSummaries` can refuse an `endTime` equal to the current time, because Assurance isn't a real-time system; the error gives the latest usable time. Omit `endTime` to get the latest data.

> **Exam trap.** A network health score of 80 doesn't mean that the devices have an average score of 8. It means that 80 % of them are healthy. The other 20 % can be at 7 or at 1: read `/device-health` to know.

> **Exam trap.** A device in maintenance mode has no health data and raises no issue. A script that reports "no issue" on it proves nothing.

<!-- section: sdwan-health | objectives: 4.4.1 -->
## SD-WAN Manager: devices, tunnels, alarms

| Endpoint (after `/dataservice`) | Returns |
| --- | --- |
| `/device` | Inventory with `reachability`, control connections and BFD sessions |
| `/health/devices` | Per device: `health` (`green`, `yellow`, `red`), `reason`, `reachability`, `cpu_load`, `memory_utilization`, `bfd_sessions` and `bfd_sessions_up` |
| `/health/devices/overview` | Counts: `good`, `fair`, `poor` |
| `/statistics/tunnelhealth/overview/{type}` | Tunnels sorted into `good`, `fair` and `poor`, with `loss_percentage`, `latency`, `jitter` and `state`; window in `last_n_hours` |
| `/statistics/approute` | The same measurements as raw records or aggregates, from the statistics database |
| `/alarms` | Alarms; `POST` with a query filters them |
| `/device/bfd/sessions?deviceId=...` | Real-time data, read from the device at each call |

`/health/devices` is the best starting point, because it gives the reason with the color:

```python
def unhealthy_edges(manager):
    report = manager.call("GET", "/health/devices",
                          params={"personality": "vedge", "pageSize": 500})
    return [
        {"name": d["name"], "health": d["health"], "reason": d.get("reason"),
         "bfd_down": d["bfd_sessions"] - d["bfd_sessions_up"]}
        for d in report["devices"]
        if d["health"] != "green" or d["bfd_sessions_up"] < d["bfd_sessions"]
    ]


CRITICAL_LAST_HOUR = {"query": {"condition": "AND", "rules": [
    {"field": "entry_time", "type": "date",
     "operator": "last_n_hours", "value": ["1"]},
    {"field": "severity", "type": "string",
     "operator": "in", "value": ["Critical"]},
]}}


def critical_alarms(manager):
    return manager.call("POST", "/alarms", json=CRITICAL_LAST_HOUR)["data"]
```

`manager` is the session class of chapter 32. The body of the query is a set of rules: with `AND`, a record must match all of them. The same structure filters the statistics endpoints. `POST` here reads data and changes nothing, but it still needs the `X-XSRF-TOKEN` header.

> **Exam trap.** Real-time endpoints, which take a `deviceId`, make SD-WAN Manager query the device itself, and they cost CPU. Use them to troubleshoot one device. A dashboard that refreshes for hundreds of sites uses the health and statistics endpoints.

Read two indicators together. An edge can be `reachable` while several BFD sessions are down: the control plane works, but the data plane has lost tunnels.

<!-- section: meraki-health | objectives: 4.4.1 -->
## Meraki: availability, alerts, uplinks

| Endpoint (after `/organizations/{organizationId}`) | Returns |
| --- | --- |
| `/devices/availabilities` | Status of each device: `online`, `alerting`, `offline`, `dormant` |
| `/devices/availabilities/changeHistory` | Status changes, up to 31 days back |
| `/assurance/alerts` | Health alerts: `severity`, `categoryType`, `type`, affected `scope`; active alerts by default |
| `/uplinks/statuses` | State of the WAN uplinks of MX, MG and Z devices |
| `/devices/uplinksLossAndLatency` | Time series of `lossPercent` and `latencyMs` for MX uplinks |

```python
from statistics import mean


def branch_report(org_id):
    down = dashboard.organizations.getOrganizationDevicesAvailabilities(
        org_id, total_pages="all", statuses=["offline", "alerting"])
    alerts = dashboard.organizations.getOrganizationAssuranceAlerts(
        org_id, total_pages="all", suppressAlertsForOfflineNodes=True)
    uplinks = dashboard.organizations.getOrganizationDevicesUplinksLossAndLatency(
        org_id, timespan=300)
    lossy = []
    for u in uplinks:
        points = [p["lossPercent"] for p in u["timeSeries"]
                  if p["lossPercent"] is not None]
        if points and mean(points) > 2:
            lossy.append((u["serial"], u["uplink"], round(mean(points), 1)))
    return down, alerts, lossy
```

- `suppressAlertsForOfflineNodes` keeps only the connectivity alert of an offline device, so one power cut doesn't produce ten alerts.
- The loss and latency call covers **5 minutes at most**, and its end must be at least 2 minutes in the past. For a daily trend, call it at regular intervals and store the points.
- Two older calls are deprecated: `GET /organizations/{organizationId}/devices/statuses` and `GET /networks/{networkId}/health/alerts`. Use availabilities and assurance alerts.

> **Exam trap.** `alerting` isn't `offline`. The device is connected to the dashboard and reports a problem. `dormant` devices haven't connected for a long time, so don't count them as new incidents.

For wireless networks, `GET /networks/{networkId}/wireless/connectionStats` counts the connections that succeed and those that fail by step, on a window of 7 days at most.

<!-- section: thousandeyes | objectives: 4.4.1 -->
## ThousandEyes: results and alerts

ThousandEyes agents run tests at regular intervals. Your script reads the results; it doesn't have to know how the test was designed. The base URL is `https://api.thousandeyes.com/v7`, with an `Authorization: Bearer` header.

| Endpoint | Returns |
| --- | --- |
| `GET /tests` | Tests, with `testId`, `type` and `interval` |
| `GET /test-results/{testId}/network` | Per agent and round: `loss` (%), `avgLatency` (ms), `jitter` (ms) |
| `GET /test-results/{testId}/path-vis` | Hops between the agent and the target |
| `GET /test-results/{testId}/http-server` | `responseCode`, `dnsTime`, `connectTime`, `sslTime`, `waitTime`, `errorType` |
| `GET /alerts` | Alerts, by default only those that are active **now**. An alert that is already over needs a time range (`window`) or `state=clear` |

```python
import os
import requests

TE = "https://api.thousandeyes.com/v7"
te = requests.Session()
te.headers["Authorization"] = f"Bearer {os.environ['TE_TOKEN']}"


def lossy_agents(test_id, window="1h", limit=2.0):
    url, params = f"{TE}/test-results/{test_id}/network", {"window": window}
    bad = {}
    while url:
        page = te.get(url, params=params, timeout=30)
        page.raise_for_status()
        body = page.json()
        for r in body["results"]:
            loss = r.get("loss")
            if loss is None or loss > limit:
                bad.setdefault(r["agent"]["agentName"], []).append(loss)
        url, params = body.get("_links", {}).get("next", {}).get("href"), None
    return bad
```

Without `window` or dates, the API returns the **latest round only**. The `loss` field is absent when the test stopped before it could measure, so a missing value isn't 0 %. The function reports it as `None`; read `errorDetails` to know why.

Interpretation is the exam's favorite question:

| Observation | Likely location of the problem |
| --- | --- |
| Loss for one agent, others fine | The site or provider of that agent |
| Loss for all agents, same last hops | Near the target, or the target itself |
| No loss, normal latency, high `waitTime` | The application server |
| High `dnsTime` only | Name resolution |
| Loss at one intermediate hop, none end to end | No problem: this router limits its replies to probes |

<!-- section: key-points -->
## Key points

- Catalyst Center: a device score is the lowest of its sub-scores, 8 to 10 is healthy; the network score is the percentage of healthy devices. Times are epoch milliseconds.
- `/network-health` for the whole, `/site-health` per site, `/device-health` per device, `/issues` or `/assuranceIssues` for causes and suggested actions.
- SD-WAN Manager: `/health/devices` gives the color and the reason; statistics and alarms accept a query body; real-time endpoints are for troubleshooting.
- Meraki: availabilities for status, assurance alerts for problems, uplink loss and latency on windows of 5 minutes.
- ThousandEyes: `/v7/test-results/{testId}/network` for loss, latency and jitter per agent; no time window means the latest round only.
- An empty answer isn't a healthy network: check the time unit, the pagination, maintenance mode and missing fields first.
