A user says "Wi-Fi was bad on Monday". Good monitoring lets you answer three questions without a visit: was this client connected, how far did its connection go, and were others affected? This chapter shows where the Catalyst 9800, the Meraki dashboard and Catalyst Center keep that information, and what you must configure so that it exists. Chapter 63 gives the troubleshooting method, chapter 64 the failures one by one.

<!-- section: where-to-look | objectives: 6.2.1 -->
## Three places, three points of view

| | Catalyst 9800 | Meraki dashboard | Catalyst Center |
|---|---|---|---|
| **Strength** | Exact state of a client now | Connection steps and events, stored in the cloud | Health scores and history for all sites |
| **Client view** | Client list, client detail | **Clients** page, then the page of one client | **Client 360** |
| **History** | Traces: a few hours to several days, depending on volume | Up to six months for connection statistics | Timeline of the client |
| **Data comes from** | The controller itself | The access points, or a 9800 in Cloud Monitoring | Telemetry pushed by the controller, captures from access points |
| **What you prepare** | Time, syslog, classification, exclusion | Alerts, recipients, syslog | Discovery, site, telemetry |

One rule applies everywhere: **time must be right**. You compare a user's story, a controller trace and a RADIUS log by their timestamps. Configure NTP on the controller. Set the time zone of the access points in the AP join profile (`timezone use-controller`), and check the time zone of the dashboard network: its event log uses it.

<!-- section: controller-view | objectives: 6.2.1 -->
## Reading client states on the controller

Start with the list (the columns Protocol, Method and Role are left out here):

```text
WLC-1# show wireless client summary
Number of Local Clients: 4

MAC Address      AP Name   WLAN  State
------------------------------------------------
0000.5e00.5301   AP1       10    Run
0000.5e00.5302   AP1       10    Authenticating
0000.5e00.5303   AP2       10    IP Learn
0000.5e00.5304   AP2       30    Webauth Pending
```

The state says what the controller is **waiting for**:

| State | The client still needs | First thing to look at |
|---|---|---|
| **Authenticating** | Its layer 2 security: key exchange, 802.1X or MAC filtering | Password, certificates, RADIUS |
| **Mobility** | The check for a session on another controller | Normally very short |
| **IP Learn** | An IP address that the controller can see | VLAN, trunk, DHCP |
| **Webauth Pending** | A login on the portal | Redirect, DNS, the user |
| **Run** | Nothing: traffic passes | The network behind it |
| **Delete-in-Progress** | Nothing: the session is being removed | The delete reason |

A state seen once proves little, because every client crosses these states in a second or two. Run the command several times: a client that **stays** in IP Learn has a problem.

Then open one client:

```text
WLC-1# show wireless client mac-address 0000.5e00.5304 detail
Client MAC Address : 0000.5e00.5304
AP Name : AP2
Policy Profile : GUEST-POLICY
Policy Manager State : Webauth Pending
Last Policy Manager State : IP Learn Complete
Client State : Associated
VLAN : 90
Radio Signal Strength Indicator : -61 dBm
Signal to Noise Ratio : 31 dB
```

This extract answers most questions. The client is on the right policy profile and VLAN, the radio is good, the address was learned. Only the portal login is missing.

> **Exam trap.** `Client State : Associated` doesn't mean that the client works. It describes the 802.11 association only. Read **Policy Manager State**: traffic passes when it is **Run**.

For the whole population, use counters:

| Question | Command |
|---|---|
| How many clients are in each state? Which errors grow? | `show wireless stats client detail` |
| Is one SSID affected? | `show wlan name <name> client stats` |
| Why do sessions end? | `show wireless stats client delete reasons` |
| Who is blocked by the exclusion policy? | `show wireless exclusionlist` |
| Which types of device are connected? | `show wireless client device summary` |
| Which address and VLAN did a client get? | `show wireless device-tracking database mac` |

In the web interface, the same client list is in the monitoring pages.

<!-- section: controller-config | objectives: 6.2.1 -->
## What to configure on the controller

A new controller already keeps traces of each client. The rest is your choice.

```text
WLC-1(config)# ntp server 10.10.1.5
WLC-1(config)# logging host 10.10.1.30
WLC-1(config)# netconf-yang
WLC-1(config)# wireless profile policy CORP-POLICY
WLC-1(config-wireless-policy)# exclusionlist timeout 60
```

**Syslog.** Messages of the controller go to the server that you name. `wireless client syslog-detailed` adds a message when a client enters Run, gets a new address in Run, or is deleted from Run. The 17.18 guide shows these messages with severity 7, so the server receives them only with `logging trap debugging`. Access points have their own syslog setting, in the AP join profile. By default they send to the broadcast address 255.255.255.255, so give them a **unicast** server.

**SNMP traps.** Only the access point traps are on by default. For clients, three things are necessary: a host (`snmp-server host`), the type (`snmp-server enable traps wireless bsnMobileStation`) and the events, such as `trapflags client dot11 authfail` or `trapflags client excluded`.

**Device classification.** Enable it once for the controller (**Device Classification**, wireless global settings). The controller then guesses the device type from three sources: the vendor part of the MAC address, DHCP options such as the host name, and the browser name in HTTP requests. A randomized MAC address has no vendor part, so only DHCP and HTTP help.

| | Local profiling | RADIUS profiling |
|---|---|---|
| Who uses the result | The controller | ISE |
| How | Local policy | Attributes in RADIUS **accounting** |
| Extra requirement | None | An accounting list in the policy profile |

**Client exclusion.** The controller blocks a client for a while after repeated failures: five consecutive association failures, three consecutive 802.1X failures, three consecutive web authentication failures, or an IP address that belongs to another device. You choose the events for the whole controller, and the duration in the **policy profile**. Sixty seconds is the usual value.

> **Exam tip.** An excluded client looks like a dead client: the user sees "can't connect" even after correcting the password. Check `show wireless exclusionlist` before anything else, then find the failure that came **first**.

**Telemetry.** With NETCONF enabled, a collector can read the operational data of clients (MAC address, access point, state) or subscribe to it. The controller then **pushes** the data, which costs less than repeated polling. Chapter 72 explains the subscriptions.

A last warning: disabling a policy profile disconnects its clients. Change profiles in a maintenance window, even for a monitoring option.

<!-- section: dashboard-view | objectives: 6.2.1 -->
## Following a client on the dashboard

For cloud-managed access points, open the **Clients** page. Two columns summarize the last two hours: **Onboarding** (did the connection succeed?) and **Performance** (is the signal good?). **N/A** means that there isn't enough recent data, not that the client is bad.

The page of one client has these tabs:

| Tab | Content |
|---|---|
| **Overview** | The path from client to gateway, with the state of each device and link |
| **Connections** | Failed steps, filtered by SSID, access point and band |
| **Performance** | Signal, data rate, latency, channel utilization |
| **Timeline** | Each connection, roam and failure, with a probable cause |

The dashboard divides a connection into four steps: **Association, Authentication, DHCP, DNS**. The wireless health pages show the same steps for all clients. Read the percentages carefully, because each step counts only the clients that passed the step before:

| Step | Clients that tried | Clients that succeeded | Displayed |
|---|---|---|---|
| Association | 200 | 196 | 98 % |
| Authentication | 196 | 147 | **75 %** |
| DHCP | 147 | 147 | 100 % |
| DNS | 147 | 147 | 100 % |
| Overall success | 200 | 147 | 73.5 % |

The problem is authentication: 49 clients stopped there. DHCP at 100 % says nothing about them, since they never asked for an address.

Next, filter by SSID, then by access point. All failures on one SSID point to its security settings or its RADIUS server. All failures on one access point point to its switch port or to its registration on the RADIUS server.

**Network Service Health** looks from the other side: success and failure reasons of each RADIUS, DHCP and DNS server. The **roaming** pages sort roams into good (under 250 ms, signal at most 5 dB weaker), suboptimal and bad (3 seconds or more, or a signal more than 10 dB weaker). **Disconnect client** can free a client that stays on a distant access point, but the client chooses the next one itself, perhaps the same.

The **event log** keeps the raw events. Filter it by client and by event type. Events older than 3 months, up to 12, appear only for a client that you name in the search. An access point that loses the cloud stores its events and uploads them later, with the original time. "802.11 disassociation, unknown reason" means that the client left without telling the access point: sleep, loss of coverage or interference.

<!-- section: dashboard-config | objectives: 6.2.1 -->
## Alerts and exports on the dashboard

Monitoring that nobody opens is useless. Under the network **Alerts** settings, two wireless alerts concern clients:

- **Clients fail to connect to the wireless network**: you choose the SSID, a sensitivity and a duration. The alert covers association, authentication, DHCP and DNS.
- **Clients have poor signal strength**: SSID, signal quality level and duration. At least five clients must be under the level.

Then choose who receives them. An alert that is on, but has no recipient, reaches nobody. **All network admins** doesn't include the administrators of the organization.

| Need | Use |
|---|---|
| A person must react | Email or mobile notification |
| A ticket system must react | **Webhook**: the cloud sends JSON to your HTTP server |
| A log platform must keep events and URLs | **Syslog**, with the roles that you select |
| A tool asks for data at regular times | **SNMP** or the dashboard API |
| An SNMP platform must receive the alerts | **SNMP traps**, sent by the cloud to a **public** address, with `snmp` as a recipient of the alert |

> **Exam trap.** A webhook and the API go in opposite directions. The webhook is sent **by** the cloud when an alert is raised, so your server must be reachable from the internet. With the API, **your** script asks. Administrators who sign in through SAML don't receive email alerts, because the dashboard has no address for them.

<!-- section: catalyst-center | objectives: 6.2.1 -->
## Client health in Catalyst Center

Catalyst Center shows clients only after this preparation:

1. Discover the controller with its **wireless management address**. CLI (SSH), SNMP and **NETCONF** credentials are all necessary for a 9800.
2. Assign the controller and its access points to a **site**. At that moment, Catalyst Center applies the telemetry settings.
3. Leave **wireless telemetry** enabled for the site.
4. Keep the clocks synchronized: telemetry uses certificates.

Each client then gets a [score from 1 to 10](https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/3-3-x/cisco-catalyst-assurance-user-guide-3-3-x/b_cisco_catalyst_assurance_3_2_x_ug_chapter_0111/c_understand_client_health_score_and_kpi_metrics.html), the sum of onboarding and connectivity:

| Situation | Score | Level |
|---|---|---|
| Connection failed | 1 | Poor |
| Connected, RSSI **and** SNR at or below their threshold | 4 | Fair |
| Connected, only one of the two above its threshold | 7 | Fair |
| Connected, both above | 10 | Good |
| Inactive | 0 | Not rated |

The RSSI threshold is −72 dBm. Three clients: the first at −60 dBm with an SNR of 30 dB scores 10. The second at −78 dBm with 14 dB scores 7: weak signal, but quiet air. The third fails 802.1X at −50 dBm and scores 1.

The **client health of a site** isn't an average. It is the percentage of clients that score 8 to 10, computed every five minutes. With 400 clients of which 300 are at 8 or more, it is 75 %.

**Client 360** gathers one client: health over time, onboarding path with the AAA and DHCP servers, issues, events, path trace and, on supported access points, captures. Move the timeline to Monday at 10:00 and you see the client as it was. The impact analysis of an issue says whether other clients had the same problem.

> **Exam trap.** An empty client page in Catalyst Center doesn't prove that no client is connected. If `show wireless client summary` lists clients, the telemetry is broken, not the Wi-Fi. Chapter 65 shows how to check it.

<!-- section: key-points -->
## Key points

- On a 9800, **Policy Manager State** tells how far the client went: Authenticating, IP Learn, Webauth Pending, Run. A state that lasts is a symptom.
- Exclusion: events chosen for the controller, duration in the policy profile. Check the exclusion list early.
- Dashboard steps: Association, Authentication, DHCP, DNS. Each percentage counts only the clients that passed the previous step.
- Alerts need a recipient. Webhooks are pushed by the cloud; the API is asked by your script.
- Catalyst Center needs NETCONF, a site and telemetry. Site health is the share of clients that score 8 to 10.
- NTP everywhere: evidence without a reliable time can't be compared.
