On the day the fabric stops forwarding, can you still reach its switches, and does your monitoring tell you which one to open? The first question decides between in-band and out-of-band management, the second one between scattered tools and a central platform such as Cisco Nexus Dashboard. This chapter makes both choices from requirements: paths, ports, cluster size, location and failure. Chapter 42 covers telemetry models, chapter 47 the automatic deployment of fabrics.

<!-- section: inband-outofband | objectives: 1.7.1 -->
## In-band, out-of-band or both

**In-band** management reaches a switch through its production ports, usually on a loopback. **Out-of-band** (OOB) management uses the `mgmt0` port or the console, over separate switches.

| | In-band | Out-of-band |
| --- | --- | --- |
| Meets | "No extra switches or cabling"; many paths through the fabric | "Reach a switch when the fabric is down or misconfigured" |
| Fails when | The underlay, the overlay or a filter fails | Its own switch, gateway or power fails |
| Cost | Almost nothing in ports | One management port and one cable per device, switches, a gateway, monitoring |
| Bandwidth | That of the fabric | That of the management network, often 1 Gbps |
| Security | Reachable from production: filter it, isolate it in a VRF | Separate by design, but still to protect |

> **Exam trap.** A management VLAN or VRF on production links is **in-band**. It separates users from management. It doesn't survive the failure of those links.

**Which failure must the design survive?**

| Failure | In-band | OOB on `mgmt0` | Console server |
| --- | --- | --- | --- |
| One of two uplinks | Yes | Yes | Yes |
| Wrong routing policy in the underlay | No | Yes | Yes |
| Management switch of the rack down | Yes | No | Yes, if it has another path |
| Switch stopped at its boot loader | No | Don't count on it | Yes |
| Rack without power | No | No | No |

The answer for a data center is often **both**: OOB to operate and repair, in-band for large volumes such as flow telemetry, and console servers for the core. Each path that you add must also be watched, because nobody notices a dead OOB port until the outage.

<!-- section: oob-design | objectives: 1.7.1 -->
## Designing the out-of-band network

**Count the ports.** A rack with 2 leaf switches, 20 servers with one management controller port each and 2 power units needs 2 + 20 + 2 = **24 Ethernet ports**, and 2 console ports. One 48-port management switch for two racks is exactly full: 48 of 48. One switch per rack leaves 24 free ports and limits a failure to one rack.

**Choose the topology.**

| Design | Meets | Limit |
| --- | --- | --- |
| VLANs and spanning tree, gateway on an aggregation pair | Small site, simple, inexpensive switches | Blocked links, a loop affects all of management, segmentation by VLAN and access lists |
| Routed or VXLAN EVPN management fabric | Many racks or sites; tenants or teams separated by VRF; no spanning tree between switches | More skills, better switches, a fabric to manage |
| Production leaves carry the management VLANs | No extra switch | It is in-band: fails with production |

Cisco's paper on out-of-band networks with VXLAN EVPN takes the second design, with a firewall at its border.

**Avoid a hidden dependency.** An OOB network fails its purpose if it needs production to work:

- **Services**: AAA, DNS, NTP and the jump host must be reachable without the production fabric. Keep a local account as the last resort.
- **Route to the engineers**: a separate circuit or a separate path to the office, not the production border leaf.
- **Power**: two feeds for management switches and console servers.
- **Overlay**: a gateway of the OOB network that is a virtual machine on the servers it manages can't help to repair them.

**vPC keepalive.** Cisco's vPC guide prefers dedicated links for the keepalive, then `mgmt0`, then a routed path, and never the peer link. If it uses `mgmt0`, the OOB network becomes part of the availability of production: losing it and then the peer link leaves both peers active (chapter 14). On switches with two supervisors, connect the `mgmt0` ports through a management switch, not back to back.

**Segment.** Switches, server controllers, storage and power units don't need to talk to each other. Use VRFs or access lists, one controlled entry with a jump host, and encrypted protocols.

<!-- section: monitoring-data | objectives: 1.7.1, 1.7.3 -->
## What must the monitoring show?

| Requirement | Source of data | Note for the design |
| --- | --- | --- |
| Is the device up, are its counters normal? | SNMP polling, syslog | Small volume; short events between two polls are invisible |
| Bursts, queue depth, fast changes | Streaming telemetry | The device pushes data; plan the bandwidth and the collector |
| Which application uses the link? | Flow records or flow telemetry | The largest volume |
| What is in the packet? | A copy of the traffic to an analyzer | Targeted, not permanent |

**Size the path.** 120 switches that send 8 Mbps of telemetry each, a value measured in a pilot, produce 960 Mbps. A 1 Gbps management uplink would be full, and SSH would suffer during the incident. Options: 10 Gbps uplinks for the OOB network, or telemetry through the in-band path and OOB for access only. Flow telemetry decides for you: from NX-OS switches, Nexus Dashboard needs their in-band addresses.

<!-- section: nexus-dashboard | objectives: 1.7.3 -->
## Centralized management with Nexus Dashboard

Nexus Dashboard is one product. The former Fabric Controller, Insights and Orchestrator are now capabilities of the same cluster, enabled per fabric:

| Capability | Requirement it meets |
| --- | --- |
| Controller | One place to deploy, change and upgrade NX-OS fabrics, and to detect configuration drift |
| Telemetry | Health, anomalies against a learned baseline, advisories and flows, instead of raw counters |
| Orchestration | Policies extended across several ACI fabrics |

It covers ACI, NX-OS LAN fabrics and SAN fabrics with MDS switches. ACI fabrics keep the APIC as their controller. Server profiles stay in Intersight or UCS Manager: "one tool for switches **and** servers' policies" isn't met by Nexus Dashboard alone.

**What does centralization cost?** A platform to size, protect and back up, and a wide reach for one mistake or one stolen account. Roles, approval of changes and backups belong in the design.

**Is it a single point of failure?** Not for traffic. Cisco's paper on high availability says that production traffic continues when Nexus Dashboard is down. You lose deployment, telemetry and orchestration until it returns.

> **Exam trap.** Losing Nexus Dashboard doesn't stop the fabric, and Nexus Dashboard doesn't replace out-of-band access. If its path to a switch is in-band and the underlay fails, the central view goes dark at the worst moment.

<!-- section: cluster-design | objectives: 1.7.3 -->
## Cluster size, location and networks

| Choice | Meets | Limit |
| --- | --- | --- |
| One node | Laboratory or small fabric | No tolerance of a failure; can't be extended to three nodes: back up, rebuild, restore |
| Three primary nodes | Survives the loss of **one** primary node | Two lost primaries stop the cluster |
| Secondary nodes (up to 3) | More capacity | They don't replace a primary; include them from the start |
| Standby nodes (up to 2) | Fast replacement of a failed primary, started by an administrator | Can't replace a secondary node; physical clusters, and one virtual profile |

The 4.3.x deployment guide contradicts itself on secondary nodes: one sentence forbids adding them after the deployment, another allows it, but without more validated scale until a backup and a restore. So size the cluster before you deploy it.

**Each node has two networks**, in different subnets for LAN deployments:

- The *management* network carries the web interface, SSH, DNS, NTP and the connections between clusters.
- The *data* network carries the traffic between nodes and the telemetry from the switches. Cisco recommends reaching the switches from this network. It must therefore have a route to their OOB or in-band addresses, or both.

**Round-trip limits** of Release 4.3: 50 ms between nodes of a cluster, 150 ms from the cluster to the switches, 500 ms between connected clusters.

**Two sites.** The table shows why 50 ms isn't the whole story:

| Design | After the loss of a site | Verdict |
| --- | --- | --- |
| Three nodes in site A, manages both | Loss of A: nothing manages B | Simple; Cisco's starting point |
| Nodes split 2 + 1 | Loss of the site with 2: the cluster stops | **Not recommended**: it adds latency and doesn't survive the wrong failure |
| One node in each of three locations | Survives one location | Needs three independent locations, close to each other |
| Cluster in A, standby cluster in B restored from backup | Management returns after the restore | Same form factor and size in B; the restore time is your recovery time |
| One cluster per site, connected | Each cluster keeps its own fabrics | Twice the equipment; loss of the primary cluster suspends the coordination between them |

**In-band management by Nexus Dashboard** has conditions. For a Data Center VXLAN EVPN fabric, Release 4.3.1 requires an IPv4 underlay with OSPF, and doesn't onboard an existing fabric in-band. The same article tells you not to mix in-band and out-of-band switches in such a fabric. When a stem says "existing fabric" or "IS-IS underlay", choose out-of-band.

<!-- section: worked-example | objectives: 1.7.1, 1.7.3 -->
## Worked example: an insurer with two data centers

1. Two existing VXLAN EVPN fabrics, IS-IS underlay, 900 km apart, 18 ms round trip.
2. Engineers must reach every switch when a routing error stops a fabric.
3. Operators reach the fabrics of both sites from one interface.
4. The loss of one data center must not interrupt the management of the other.
5. The loss of one management node must not interrupt management.

| Option | Verdict |
| --- | --- |
| Management VRF on production links, one cluster in A | Fails 2: same links as production. Fails 4 |
| OOB in both sites, one node per site, connected | Fails 5 |
| OOB, one cluster of three nodes split 2 + 1 | 18 ms is below the limit of 50 ms, but fails 4 if the site with two nodes is lost. Cisco also discourages a cluster spread beyond a metro area |
| OOB, cluster in A and standby cluster in B | Fails 4: site B isn't managed until the restore ends |
| **OOB in both sites, a three-node cluster in each, connected** | Meets all |

**Check.** 18 ms is below the limits of 150 ms and 500 ms. The switches are managed through `mgmt0`, which the existing fabrics and their IS-IS underlay impose. Connected clusters give the common view of requirement 3, on one condition: the operators are remote users (from an AAA server) configured on both clusters. A local account sees only its own cluster, and each cluster keeps its own configuration database. Each OOB network has its own circuit to the operations center, plus AAA and a jump host in each site.

**Accepted cost.** Six nodes instead of three, two backups to keep, and no coordination between the clusters if the primary one is lost. If requirement 4 allowed four hours of interruption, the standby cluster would become acceptable, provided that a tested restore fits in four hours.

<!-- section: key-points -->
## Key points

- In-band shares the fate of production, even in its own VRF. OOB needs its own switches, services, circuit and power.
- Both are common: OOB for access and repair, in-band for large telemetry volumes.
- A keepalive on `mgmt0` makes the OOB network part of vPC availability.
- Count management ports per rack and telemetry bandwidth per uplink.
- Nexus Dashboard is one product: controller, telemetry and orchestration for ACI, NX-OS and SAN fabrics. Traffic continues without it.
- Three primary nodes survive one loss. Don't split them over two sites: use one cluster per site, or a standby cluster.
- Limits: 50 ms between nodes, 150 ms to switches, 500 ms between clusters.

Sources: Nexus Dashboard [deployment overview](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/deployment/43x/cisco-nexus-dashboard-deployment-guide-43x/m-deployment-overview-and-requirements.html), [prerequisites](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/deployment/43x/cisco-nexus-dashboard-deployment-guide-43x/m-prerequisites.html), [system settings](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/working-with-system-settings.html), [connecting clusters](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/connecting-clusters.html), [high availability](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/deploying-highly-available-services-with-cisco-nexus-dashboard_4_1.html), [in-band management](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/configuring-inband-management-and-out-of-band-pnp.html), [out-of-band network with VXLAN EVPN](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/nextgen-oob-datacenter-mgmt-nw-with-evpn-vxlan.html), [vPC best practices](https://www.cisco.com/c/dam/en/us/td/docs/switches/datacenter/sw/design/vpc_design/vpc_best_practices_design_guide.pdf).
