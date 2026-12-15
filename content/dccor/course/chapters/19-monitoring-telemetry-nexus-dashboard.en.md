Monitoring a data center network means answering three questions: who talks to whom (flow records), what exactly is on the wire (packet copies), and is the fabric healthy (state and counters, analyzed over time). On Nexus 9000 switches the first answer comes from NetFlow, the second from SPAN and ERSPAN, the third from streaming telemetry, which feeds Cisco Nexus Dashboard and its analytics. DCCOR objectives 1.9 to 1.11 cover these tools, the assurance concepts behind them and the capabilities of Nexus Dashboard. NX-OS commands follow the System Management and Programmability guides, Release 10.6(x); Nexus Dashboard facts follow Release 4.3.1.

<!-- section: netflow | objectives: 1.9.1 -->
## NetFlow on Nexus 9000

NetFlow identifies flows (packets that share key fields such as addresses, ports and protocol), counts them and exports the records to a collector. On CloudScale switches the flows are processed at line rate, without sampling; sampled NetFlow (`sampling-rate`, a sFlow-like mechanism) exists only on specific platforms such as the N9364E-SG2.

The configuration has four building blocks, after `feature netflow` (disabled by default):

| Object | Role | Key commands |
| --- | --- | --- |
| Flow record | What to key on and what to count | `match ipv4 source address`, `collect counter bytes`, `collect counter packets` |
| Flow exporter | Where and how to export | `destination`, `source`, `transport udp` (default port 9995), `version 9` |
| Flow monitor | Ties a record to one or more exporters | `record`, `exporter` |
| Interface | Applies the monitor in a direction | `ip flow monitor <name> input` |

```text
N9K-1(config)# feature netflow
N9K-1(config)# flow exporter COLLECTOR
N9K-1(config-flow-exporter)# destination 192.0.2.50 use-vrf management
N9K-1(config-flow-exporter)# source mgmt0
N9K-1(config-flow-exporter)# version 9
N9K-1(config)# flow record APP-FLOWS
N9K-1(config-flow-record)# match ipv4 source address
N9K-1(config-flow-record)# match ipv4 destination address
N9K-1(config-flow-record)# collect counter bytes
N9K-1(config-flow-record)# collect counter packets
N9K-1(config)# flow monitor APP-MON
N9K-1(config-flow-monitor)# record APP-FLOWS
N9K-1(config-flow-monitor)# exporter COLLECTOR
N9K-1(config)# interface ethernet 1/10
N9K-1(config-if)# ip flow monitor APP-MON input
```

Points the guide stresses:

- Records are exported every flow timeout, 10 seconds by default.
- The exporter source interface and the destination must be in the **same VRF**. Export packets take the IP address of the source interface: if that interface has no IP address, the exporter drops the flows.
- To export Layer 4 ports, the record needs both `match transport destination-port` and `match ip protocol`.
- IP flow monitors apply to VLANs, SVIs, routed interfaces and subinterfaces, but one flow monitor cannot be shared by a VLAN and a Layer 3 interface. On Nexus 9300-FX switches, VLAN NetFlow sees switched traffic only and SVI NetFlow routed traffic only.
- NetFlow does not monitor loopback or switch management interfaces.
- Egress NetFlow (`ip flow monitor <name> output`) needs the `egr-netflow` TCAM region (`hardware access-list tcam region egr-netflow 512`, disabled by default) and a reload.
- Layer 2 flows use `layer2-switched flow monitor <name> input` on a Layer 2 interface.
- Verification: `show flow record`, `show flow exporter`, `show flow interface`, `show flow cache`.

<!-- section: span-erspan | objectives: 1.9.1 -->
## SPAN and ERSPAN

**SPAN** (Switched Port Analyzer) copies the traffic of source ports or VLANs to a destination port on the same switch, where an analyzer captures it.

```text
N9K-1(config)# interface ethernet 1/48
N9K-1(config-if)# switchport
N9K-1(config-if)# switchport monitor
N9K-1(config)# monitor session 3
N9K-1(config-monitor)# source interface ethernet 1/1-3 rx
N9K-1(config-monitor)# source vlan 10 rx
N9K-1(config-monitor)# destination interface ethernet 1/48
N9K-1(config-monitor)# no shut
N9K-1(config-monitor)# show monitor session 3
```

- Sources: Ethernet ports, port channels, the inband supervisor interface (`sup-eth`), VLANs; destinations: Ethernet ports or port channels configured with `switchport monitor`.
- A session is **created in the shut state**: nothing is copied until `no shut`.
- One destination per session; a port cannot be source and destination; destination ports do not take part in spanning tree.
- On most platforms, VLAN sources are spanned in the Rx direction only. Limits: 48 source interfaces and 32 source VLANs per session; one forwarding engine supports four SPAN sessions.
- `filter vlan` restricts the copied VLANs of a trunk source.

**ERSPAN** (Encapsulated Remote SPAN) carries the copies in GRE across a routed network to a remote analyzer or to an ERSPAN destination session on another switch:

```text
N9K-1(config)# monitor erspan origin ip-address 10.0.0.1 global
N9K-1(config)# monitor session 5 type erspan-source
N9K-1(config-erspan-src)# erspan-id 5
N9K-1(config-erspan-src)# vrf default
N9K-1(config-erspan-src)# destination ip 10.1.1.2
N9K-1(config-erspan-src)# source interface ethernet 1/5 both
N9K-1(config-erspan-src)# no shut
```

The ERSPAN ID (1 to 1023) identifies the session at the receiving end; `ip ttl`, `ip dscp` and `marker-packet` are optional. ERSPAN sessions are also created shut. ERSPAN is not supported for management ports or over a VXLAN overlay; the receiving switch uses a `type erspan-destination` session. On Nexus 9200, 9300, 9300-EX, 9300-FX and 9300-FX2 switches, an ERSPAN destination cannot coexist with tunnel features such as VXLAN; Cisco's ERSPAN destination example also notes that a destination port in `switchport monitor` mode cannot coexist with features such as `nv overlay`.

> **Exam trap.** A SPAN or ERSPAN session that "shows no traffic" right after configuration is usually still shut. For SPAN, also check that the destination has `switchport monitor` and is not itself a source.

<!-- section: telemetry | objectives: 1.10.1 -->
## Network assurance and streaming telemetry

SNMP is a **pull** model: a manager polls counters every few minutes, and short events fall between two polls. **Streaming telemetry** is a **push** model: the switch sends selected data at a fixed cadence or when it changes. Network assurance builds on this stream: a platform such as Nexus Dashboard compares the collected state with a learned baseline and with the intended configuration, and reports what deviates.

NX-OS telemetry reads its data from the data management engine (DME), YANG models or NX-API show commands, and sends it with gRPC and Google Protocol Buffers (GPB) by default, or HTTP with JSON. It needs no license; the guide documents up to five receivers, a 5-second minimum cadence at depth 0 for DME paths, and a CPU limit of 20 percent; the guide's Streaming Telemetry Sources chapter adds that Nexus switches with less than 8 GB of memory do not support telemetry.

**Dial-out** (the switch opens the connection) uses three objects under `feature telemetry`:

```text
N9K-1(config)# feature telemetry
N9K-1(config)# telemetry
N9K-1(config-telemetry)# destination-group 1
N9K-1(conf-tm-dest)# ip address 192.0.2.60 port 50051 protocol gRPC encoding GPB
N9K-1(conf-tm-dest)# sensor-group 1
N9K-1(conf-tm-sensor)# data-source DME
N9K-1(conf-tm-sensor)# path sys/bgp depth 0
N9K-1(conf-tm-sensor)# subscription 1
N9K-1(conf-tm-sub)# dst-grp 1
N9K-1(conf-tm-sub)# snsr-grp 1 sample-interval 10000
```

| Object | Defines |
| --- | --- |
| Destination group | Receiver address, port, transport and encoding |
| Sensor group | Data source and paths (with depth) |
| Subscription | Which sensor group goes to which destination group, and how often (milliseconds) |

A `sample-interval` of 0 makes the subscription **event-based**: data is sent only when it changes. `show running-config telemetry` displays the three objects.

**Dial-in** (the collector opens the connection) uses **gNMI** over the gRPC agent: `feature grpc`, listening on port 50051 by default (`grpc port` changes it). The collector sends a Subscribe request in ONCE, POLL or STREAM mode; STREAM subscriptions are SAMPLE (periodic, 10 seconds by default), ON_CHANGE or TARGET_DEFINED.

> **Exam tip.** Dial-out: the switch is the client and the configuration lives on the switch (`telemetry`). Dial-in: the collector is the client and subscribes through gNMI; the switch only needs the gRPC agent.

<!-- section: nexus-dashboard | objectives: 1.11.1, 1.9.1 -->
## Cisco Nexus Dashboard

Nexus Dashboard is the unified platform that manages, operates and analyzes ACI and NX-OS fabrics (VXLAN EVPN, Classic LAN, IP Fabric for Media, SAN with MDS switches, AI fabrics). The former separate services are now one product: in Release 4.3.1, fabric control, analytics and multi-fabric orchestration are capabilities of the same cluster, deployed, configured and upgraded together rather than as individual services.

**Deployment.** Nexus Dashboard runs as a cluster:

- Form factors: physical appliance (all nodes of a cluster of the same type), virtual machines on VMware ESX or RHEL KVM, and virtual Nexus Dashboard on Nutanix or on the AWS public cloud.
- Size: 1 or 3 primary nodes; a 3-node cluster can add up to 3 secondary nodes and, for physical clusters, up to 2 standby nodes. A single-node cluster cannot be extended later, and a 3-node cluster needs at least two primary nodes up.
- Each node has a **data network** interface (node clustering, communication with APIC and NX-OS switches, telemetry from the fabrics) and a **management network** interface (GUI and SSH access, DNS and NTP, firmware upload, AAA); the two must be in different subnets.

**Assurance and analytics capabilities:**

| Capability | What it does |
| --- | --- |
| Anomalies | Learns a baseline of normal behavior and flags deviations (Critical, Major, Minor, Warning) with impact and recommendations |
| Advisories | Field notices, PSIRTs and end-of-life notices that apply to your hardware and software |
| Configuration compliance | Compares intended and running configuration (In-Sync or Out-of-Sync) |
| Connectivity analysis | Traces the path of a flow through the fabric to locate where it fails |
| Traffic analytics | Latency, congestion and drops per service |
| Flow telemetry | Flow records collected from the switches |
| Delta analysis | Compares two snapshots of a fabric |
| Pre-change analysis | Models a change before deployment (ACI fabrics) |
| Bug scan, log collector, endpoint locator | Matches known defects, gathers tech support, finds endpoints |

These are the "AI-powered" tools of objective 1.9.1: anomaly detection learns the baseline itself and correlates anomalies into root causes, instead of relying only on static thresholds. Release 4.3.1 also adds a Model Context Protocol (MCP) server that connects Nexus Dashboard to Cisco or customer-managed large language models for AI-assisted operations.

> **Exam trap.** NetFlow, SPAN and telemetry are data sources; Nexus Dashboard is the platform that analyzes them. A question asking which tool raises an anomaly against a learned baseline expects Nexus Dashboard, not NetFlow or SNMP.

<!-- section: key-points -->
## Key points

- NetFlow: `feature netflow`, flow record, flow exporter (UDP 9995, version 9, same VRF as the source), flow monitor, `ip flow monitor ... input`; flow timeout 10 s; egress needs TCAM carving and a reload.
- SPAN: local copies, destination with `switchport monitor`, sessions created shut, VLAN sources Rx only on most platforms; ERSPAN: GRE to a remote IP, `erspan-id`, `vrf`, origin IP, not over VXLAN overlay.
- Streaming telemetry pushes data (GPB over gRPC by default); dial-out = destination group, sensor group, subscription; `sample-interval 0` = event-based; dial-in = gNMI through `feature grpc` (port 50051).
- Nexus Dashboard: one platform for controller, analytics and orchestration; 1 or 3 primary nodes, separate data and management subnets.
- Assurance: baseline anomalies, advisories, compliance, connectivity and traffic analysis, delta and pre-change analysis.

Sources: [NetFlow](https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/config-guides/sys-mgmt/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-106x/m-configuring-netflow-104x.html), [SPAN](https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/config-guides/sys-mgmt/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-106x/m-configuring-span-10x.html) and [ERSPAN](https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/config-guides/sys-mgmt/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-106x/m-configuring-erspan-10x.html) (System Management Guide 10.6(x)), [Telemetry](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/chapter-3.html), [Streaming Telemetry Sources](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-streaming-telemetry-sources.html) and [gNMI](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-gnmi.html) (Programmability Guide 10.6(x)), [Exploring Your Nexus Dashboard](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/exploring-your-nd.html), [Detecting Anomalies](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/detecting-anomalies.html), [Deployment Overview and Requirements](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/deployment/43x/cisco-nexus-dashboard-deployment-guide-43x/m-deployment-overview-and-requirements.html).
