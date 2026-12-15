Topic 4.7 asks you to troubleshoot network problems with Cisco Catalyst Center Assurance (formerly Cisco DNA Center Assurance): connectivity, monitoring, device health and network health. Assurance turns the telemetry of managed devices into health scores and issues, and offers tools such as Device 360 and Path Trace that replace many `show` commands on many routers. ENARSI items describe a dashboard, a score or an issue and ask what it means, why a score is low or missing, or which tool answers the question. Behaviour follows the Catalyst Assurance 3.3.x user guide.

<!-- section: assurance-data | objectives: 4.7.1 -->
## Where Assurance data comes from

Assurance can only score what it receives. Before any health data appears, the devices must be discovered (CDP, LLDP, an IP address range or a CIDR prefix, with working CLI and SNMP credentials) and **assigned to a site**: the telemetry settings are global network settings that take effect when a device is assigned to a site.

| Telemetry setting (Design > Network Settings > Telemetry) | What it does |
| --- | --- |
| SNMP traps | Sends traps to Catalyst Center, or to an external server added by IP address |
| Syslogs | Sends syslog messages to Catalyst Center, or to an external syslog server |
| Application Visibility (NetFlow) | Catalyst Center or a Cisco Telemetry Broker as NetFlow collector; the option "Enable by default on wired access devices" turns on application telemetry and CBAR when such a device is assigned to a site |
| Wired Endpoint Data Collection (IPDT) | Disabled by default; when enabled, clients on access ports become visible, clients on trunk ports and port channels do not |
| Wireless Telemetry | Health monitoring of wireless controllers, access points and wireless clients |

**Maintenance mode** removes a device from health calculations. While a router, switch or wireless controller is in maintenance mode, Catalyst Center collects no health data and no interface statistics and reports no issues for it (its clients, and the access points of a controller, follow it into maintenance mode). Events are still generated and visible in the event viewer, and reports that show total device counts still include devices in maintenance mode.

| Symptom in Assurance | Likely cause |
| --- | --- |
| Device listed with "No Health Data" | Third-party device, or device in maintenance mode |
| Gap in a device's health timeline | No health data retrieved during that period, for example maintenance mode |
| Wired clients missing | Wired endpoint data collection (IPDT) disabled, or the clients are on trunk ports |
| No application experience data | Application telemetry not enabled on the device, or Catalyst Center not a destination of the Telemetry Broker |
| Device missing from site health | No site assigned: devices without a location are not counted |

> **Exam trap.** An empty or partial dashboard is first a telemetry or inventory problem (site, credentials, telemetry settings, maintenance mode), not proof that the network is healthy.

<!-- section: network-health | objectives: 4.7.1 -->
## Network health

The network health dashboard is under **Assurance > Health**, **Network** tab, filtered by site; the time range is 3 hours, 24 hours, 7 days or custom, up to 30 days back.

**Network health** is the percentage of healthy devices, those with a device health score of 8 to 10, among all network devices of the selected scope. It is recalculated every 5 minutes. Devices in maintenance mode and devices without a location are excluded. **Category health** applies the same calculation to one category: Access, Core, Distribution, Router or Wireless.

| Device health color | Score |
| --- | --- |
| Good | 8 to 10 |
| Fair | 4 to 7 |
| Poor | 1 to 3 |
| No Health Data | 0 |

On the timeline, a dotted line marks the healthy-network threshold, 40 % by default, changed in the Network Health Threshold pane. A Telemetry Status option adds a bar that shows whether telemetry was good, fair or poor over the period. When the score is low, the dashboard names the contributing KPIs, such as link errors, high CPU or high memory.

Other dashlets answer connectivity questions quickly:

| Dashlet | Shows |
| --- | --- |
| Network Devices Reachability | Reachable and unreachable routers, switches and wireless controllers |
| WAN Link Availability | Share of WAN links that are available |
| WAN Link Utilization | Utilization of WAN links only: a link counts as a WAN link only after the system-generated WAN tag is assigned manually to its port |

> **Exam trap.** A network health of 90 % does not mean that devices score 9 on average: it means that 90 % of the counted devices score 8 or more. One router at 1 and nine at 10 also give 90 %.

<!-- section: device-health | objectives: 4.7.1 -->
## Device health and Device 360

A device's health score is the **minimum** of three KPI scores: System Health, Data Plane Connectivity and Control Plane Connectivity. One bad KPI is enough.

| KPI (routers and switches) | Scoring rule |
| --- | --- |
| CPU and memory utilization | 95 % or less scores 10; above 95 % scores 1 |
| WAN connectivity (routers) | Up scores 10; down scores 1 |
| Link errors | An infrastructure interface with errors scores 8; all links down scores 1 |
| Link discards | Same pattern as link errors |
| Link status (switches) | An infrastructure interface down scores 8; all interfaces down scores 1 |
| Inter-device link availability | Good when all inter-device links are up, poor when all are down |

So a router with CPU at 97 % scores 1 (Poor) even with clean links, while a router whose only problem is errors on one infrastructure interface scores 8 (Good, but visible in Device 360).

**Device 360** opens when you click a device in the Network Devices table, or when you search for its name, IP address or MAC address. It gathers, for the selected time range:

| Area | Content |
| --- | --- |
| Health timeline | Score and KPIs per 5-minute window; Telemetry Status bar (red: full data loss, yellow: partial) |
| Issues | Open issues, newest first; resolve, ignore, notes |
| Physical Neighbor Topology | Links to neighbor devices, with port, admin status and port mode |
| Path Trace | Run New Path Trace from this device |
| Event Viewer | Syslog messages, link and reachability events for routers and switches |
| Application Experience | Applications seen by the device; displayed only for routers |
| Detail Information | Historical KPIs: CPU, memory, uptime, temperature, interfaces and more |

> **Exam tip.** When a stem gives three KPI scores, the device score is the lowest one. When it asks why a healthy-looking router is "Poor", look for CPU or memory above 95 % or a WAN connectivity KPI that is down.

<!-- section: connectivity-path-trace | objectives: 4.7.1 -->
## Troubleshooting connectivity: reachability, Path Trace and clients

**Reachability.** Catalyst Center checks device reachability every minute and marks a device unreachable after three consecutive failed pings. Besides the per-device issue, the issue "Unreachable network devices" correlates several unreachable devices into one site-level issue, for example 3 devices or more in one building within the fixed 15-minute window; the device threshold and the site level (area, building or floor) are configurable.

**Path Trace** draws the path between two hosts or Layer 3 interfaces. It is launched from Device 360 or Client 360 with **Run New Path Trace**. Catalyst Center computes the path from the topology and routing data it has collected from the discovered devices, so the devices must be discovered and CDP must be enabled on them.

| Path Trace option | Effect |
| --- | --- |
| Source and destination IP, optional interfaces and ports | Define the flow to trace |
| Protocol (TCP or UDP) | Completes the 5-tuple |
| ACL Trace | Shows the ACLs matched along the path: green permit, red deny; ingress ACLs on the left of a device, egress on the right |
| Include Stats: Device, Interface, QoS | CPU and memory, interface counters and drops, queuing |
| Live Traffic | Captures real packets through selected devices as a .pcap file |
| Refresh Every 30sec | Recomputes the path every 30 seconds (disabled while Live Traffic is on) |

Hops are labelled Switched, STP, ECMP, Routed or Trace Route. With the full 5-tuple, ACL Trace is exact; with partial information it is best effort and may show both permit and deny.

Path Trace limitations that matter on routed networks:

- Not supported as a source: a router loopback, a third-party device, a Layer 2 switch.
- Not supported on the path: devices with NAT or a firewall, Cisco ASA (no CDP), ECMP over SVIs, Cisco PfR over DMVPN, VM-based devices such as CSRv, overlapping IP addresses.
- ACL Trace ignores object groups and VLAN ACLs.

**Client connectivity.** On the **Client** tab of Assurance > Health, each client's health score is the **sum** of its onboarding score and its connectivity score: a wired client that onboards successfully scores 4 + 6 = 10, or 4 + 2 = 6 when its link has errors. Scores range from 1 to 10, with 0 for inactive clients, and the percentage of healthy clients is recalculated every 5 minutes. Onboarding phases include association, authentication and addressing (DHCP); the filters flag 10 seconds or more for onboarding, 5 seconds or more for each phase. Client 360 gives the detailed view and a Path Trace from the client.

> **Exam trap.** Path Trace relies on the topology and routing data that Catalyst Center collected and on CDP. A path through a NAT router or a firewall, or a trace sourced from a router loopback, is a documented limitation, and devices that are not discovered or do not run CDP break its prerequisites: none of these proves a routing fault.

<!-- section: issues-events | objectives: 4.7.1 -->
## Monitoring with issues and events

An **issue** correlates KPIs, events and test results into one problem with a description, its impact and suggested actions. The Issues and Events dashboard under Assurance lists open issues with priority, type, device role, category (for example Connectivity, Availability, Onboarding, Utilization), counts and last occurrence. An issue can be resolved, or ignored for a number of hours.

| Priority | Meaning |
| --- | --- |
| P1 | Critical: needs immediate attention, wider impact on network operations |
| P2 | Major: can impact multiple devices or clients |
| P3 | Minor: localized or minimal impact |
| P4 | Warning: not an immediate problem, addressing it can optimize performance |

In **Assurance > Issue Settings** (Global Profile tab), each issue can be enabled or disabled and given another priority; some issues also accept a different trigger threshold. The Issue Resolution column shows whether the system resolves the issue (Auto) or an operator must (Manual).

| Auto-resolution rule | Examples |
| --- | --- |
| When the condition no longer exists | Router, switch or wireless controller unreachable; interface down; fan or power failure |
| 24 hours after the last occurrence | BGP flap, interface flapping, HA switchover, device reboot, high CPU (switches, routers) or memory, high interface utilization or discards; interface errors only for switches and third-party devices (no router error rule) |
| 6 hours after the last occurrence | Most SD-Access fabric issues, such as a fabric BGP session down |

**Events** complement issues: the events view lists syslog messages, traps and other events per device type, filtered by severity, device, event type or IP address, over 24 hours by default. From a syslog event, **Create an Issue** opens the user-defined issue page, so that a specific message, an IP SLA threshold syslog for example, raises an issue.

AI-driven issues (Cisco AI Network Analytics) are computed in cloud batches and can appear up to 5 hours after the event.

| Question | Assurance tool |
| --- | --- |
| Why is this router Poor? | Device 360: KPIs and health timeline |
| Is an ACL dropping traffic between two hosts? | Path Trace with ACL Trace and the full 5-tuple |
| When did the interface start flapping, and what was logged? | Device 360 Event Viewer or the events view |
| Raise an alert on a specific syslog message | User-defined issue created from the event |

<!-- section: key-points -->
## Key points

- Assurance needs discovered devices assigned to a site, where telemetry settings apply; IPDT is disabled by default.
- Devices in maintenance mode or without a location are excluded from health, third-party devices show no health; events are still recorded.
- Network health = percentage of devices scoring 8 to 10, every 5 minutes; colors Good 8–10, Fair 4–7, Poor 1–3, No Health Data 0.
- Device health = minimum of System Health, Data Plane and Control Plane KPIs; CPU or memory above 95 % scores 1; an infrastructure interface with errors scores 8.
- Device 360: timeline, issues, neighbors, Path Trace, events, Application Experience (routers only).
- Reachability is checked every minute; three failed pings make a device unreachable.
- Path Trace uses collected topology and routing data; ACL Trace is exact only with the full 5-tuple; no loopback source, no NAT or firewall.
- Issues: P1 to P4, configurable in Issue Settings; some auto-resolve when the condition clears, others 24 hours after the last occurrence.
