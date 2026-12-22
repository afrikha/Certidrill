ACI reports its state as faults, events and audit log entries inside the object tree. This chapter covers how that information leaves the fabric with **syslog** and **SNMP**, the traditional tools, and what the insights functions of **Cisco Nexus Dashboard**, the AI-assisted tool, add: a learned baseline, intent checks and guided remediation.

<!-- section: monitoring-policies | objectives: 5.2.1 -->
## Source and destination: the common pattern

Syslog and SNMP traps are configured with the same two-part model:

- a **monitoring destination group** says **where** to send: **Admin > External Data Collectors > Monitoring Destinations**;
- a **source** in a **monitoring policy** says **what** to send, and points to the destination group.

A destination group with no source sends nothing, and so does a source whose monitoring policy does not cover the object that failed. The scope comes from the policy in which you create the source:

| Monitoring policy | Path | Covers |
| --- | --- | --- |
| **Common Policy** | Fabric > Fabric Policies > Policies > Monitoring > Common Policy | The whole fabric: faults and events of all hierarchies, deployed on all switches and APICs |
| Fabric default | Fabric > Fabric Policies > Policies > Monitoring > default | Fabric ports, cards, chassis, fan trays |
| Access default | Fabric > Access Policies > Policies > Monitoring > default | Access ports, FEX, VM controllers |
| Tenant | Tenants > the tenant > Policies > Monitoring | EPGs, application profiles, services of the tenant |

In the fabric, access and tenant policies, the sources are created under **Callhome/Smart Callhome/SNMP/Syslog**, where you select the monitoring object (or ALL) and the source type.

> **Exam trap.** A syslog source created only in the fabric default policy reports fabric port and fan problems but not an access port going down, nor a tenant fault. For "everything, from every node", use the Common Policy.

<!-- section: syslog | objectives: 5.2.1 -->
## Syslog

**Destination group.** Right-click **Syslog** under Monitoring Destinations and create the group:

| Field | Default and options |
| --- | --- |
| Format | **aci** (default, RFC 3164 compliant) or **nxos**; an enhanced log format (RFC 5424) exists since 5.2(8) |
| Admin State | Must be enabled on the group **and** on each remote destination |
| Local file, console | Optional, each with its own minimum severity; the local file is `/var/log/external/messages` |
| Remote destination | Host (IP address or name), severity, port **514**, facility **local7** |
| Transport | **UDP** by default; TCP and SSL are available. SSL needs the server's certificate authority on the APIC |
| Management EPG | Out-of-band or in-band: the network that carries the messages |

**Source.** In the monitoring policy, create a syslog source with a **Min Severity**, the message types to include (audit logs, events, faults, session logs) and the destination group.

Two filters apply one after the other: the minimum severity of the **source** and the severity of the **remote destination**. A message must pass both. ACI severities map to syslog levels as follows:

| ACI severity | Syslog severity |
| --- | --- |
| Critical | 1 alert |
| Major | 2 critical |
| Minor | 3 error |
| Warning | 4 warning |
| Indeterminate, cleared | 5 notification |

The destination as the APIC stores it:

```text
APIC1# moquery -c syslogRemoteDest
# syslog.RemoteDest
dn                 : uni/fabric/slgroup-SIEM/rdst-192.0.2.20
host               : 192.0.2.20
adminState         : enabled
epgDn              : uni/tn-mgmt/mgmtp-default/oob-default
operState          : unknown
port               : 514
protocol           : udp
severity           : information
forwardingFacility : local7
```

`operState : unknown` is normal: ACI does not probe a syslog server. An empty `epgDn` is not: no management EPG was selected.

When the server receives nothing:

1. Read `/var/log/external/messages` on the node, if the local file is enabled. Messages there mean that generation works and forwarding fails; an empty file points to the source or its severity.
2. Check the admin state of the group (`syslogProf`) and of the remote destination.
3. Check the management EPG, then reachability from the node: `iping -V management 192.0.2.20` on a leaf.
4. Check the external firewall. **Every switch sends its own messages** from its own management address, so permitting the APIC addresses alone is not enough.

> **Exam tip.** Contract permit and deny logs are informational. They reach a syslog server only if the filter in the contract has the **Log** directive and every severity on the way (source, remote destination and the syslog facility filter of the Common Policy) is lowered to **information**.

<!-- section: snmp | objectives: 5.2.1 -->
## SNMP

SNMP has two independent halves: a manager **polls** the nodes (UDP 161), and the nodes send **traps** (UDP 162).

| | Polling | Traps |
| --- | --- | --- |
| Configured in | **SNMP policy**: Fabric > Fabric Policies > Policies > Pod > SNMP | Destination group plus SNMP source, as for syslog |
| Activated by | Pod policy group, then the pod profile | The monitoring policy that holds the source |
| Main fields | Admin State, community policies, SNMPv3 users, client group policies | Host, port, version, community or v3 user, management EPG |
| Limits | Read only | **10** trap receivers |

What the exam expects you to know:

- SNMP **v1, v2c and v3** are supported on leaves, spines and APICs. **Get, Next, Bulk and Walk** work; **Set does not**: ACI cannot be configured through SNMP.
- The SNMP policy has no effect until it is in the **pod policy group** referenced by the pod profile. Since 6.1(2), the SNMP daemon starts only when a policy is attached that way and its Admin State is Enabled.
- A **client group** associates management stations (**Client Entries**) with a management EPG. Leaves and spines enforce the entries with v2c and v3. The **APIC does not enforce them with SNMPv3**: there, limit the sources with the management contract.
- The **APIC** needs a contract that permits **UDP 161** on its management EPG. Switches check the client entries first, and accept any source when no entry exists.
- SNMPv3 privacy is AES-128 or, from 6.2(2), AES-256.
- **Trap Forward Servers** in the SNMP policy make the APICs aggregate the traps of the fabric and forward them. The trap then arrives with the APIC as its source address, and the original node is identified inside the trap.

**VRF context.** Fabric-wide MIB objects, such as the interface table, are read with any community of the SNMP policy. Per-VRF objects, such as BGP, need an **SNMP context** created on the VRF (right-click the VRF, **Create SNMP Context**). If you associate a community with that context, the community gives access **only** to the objects of that VRF.

> **Exam trap.** Polling works on the leaves but times out on the APICs with the same community: the missing item is the management contract that permits UDP 161, not the SNMP policy.

<!-- section: nexus-dashboard-onboarding | objectives: 5.2.2 -->
## Nexus Dashboard: onboarding an ACI fabric

Cisco Nexus Dashboard is one product that manages and analyzes ACI and NX-OS fabrics; the insights functions, formerly a separate service, are now its telemetry and analysis features. Unlike a syslog server, it receives a continuous stream of telemetry **and** reads the policy from the APIC, so it can compare intent with real state.

Prerequisites on the ACI side:

| Requirement | Why |
| --- | --- |
| **NTP** on APICs and switches | Data from different nodes must be correlated in time |
| IP reachability between the Nexus Dashboard **data** network and the fabric's management addresses | Telemetry is sent to the data interfaces |
| **In-band management** | Required for **flow telemetry**, and for all telemetry before 6.1(2). Later releases can also stream over out-of-band, if in-band is not configured |
| Nexus Dashboard **data** and **management** networks in different subnets | Requirement of the cluster itself |
| **PTP**, for flow telemetry and traffic analytics, and **Telemetry Priority** (Fabric Node Controls policy) for flow telemetry | The timestamps of several switches are correlated to calculate the latency |

A cluster attached directly to the fabric uses its own EPG and bridge domain in the `mgmt:inb` VRF, with a contract to the in-band EPG; the default in-band EPG is not supported for the cluster. A remote cluster is reached through an L3Out in that VRF.

To onboard: **Manage > Fabrics > Actions > Create fabric**, choose **Onboard ACI fabric**, enter the APIC address (without `https://`), an administrator account and its login domain, then enable telemetry and choose in-band or out-of-band collection. Nexus Dashboard configures the telemetry objects on the APIC itself. If the APIC already streams to another cluster, onboarding fails until telemetry is disabled there.

<!-- section: anomalies-advisories | objectives: 5.2.2 -->
## Anomalies and advisories

An **anomaly** is a deviation that Nexus Dashboard detects in **your** network, for example against the learned baseline of normal behaviour, a capacity limit or a compliance rule. An **advisory** is published information that applies to your hardware or software: field notices, security advisories (PSIRT), end-of-life and end-of-sale announcements.

| Anomaly level | Meaning |
| --- | --- |
| Critical | A switch or the fabric is down, or connectivity to a prefix or endpoint is lost |
| Major | Connectivity could be compromised, for example overlapping subnets |
| Minor | No immediate impact on connectivity, for example interface errors below the threshold |
| Warning | Best-practice violation, or missing redundancy such as a single power supply |

Under **Analyze > Anomalies**, each anomaly answers three questions: what is wrong, what is the impact, how to fix it. Nexus Dashboard also **correlates** anomalies: a **root cause** anomaly is linked to the anomalies that it triggers, each with a confidence score. Fix the root cause, and the correlated ones should clear. An anomaly is **active** or **cleared**; you can also acknowledge it, assign it, or create **anomaly rules** that acknowledge, suppress or change the severity of matching anomalies. These rules do not apply to advisories.

Advisories and bug detection depend on a **metadata** package from Cisco Intersight: updated automatically when Nexus Dashboard is connected, uploaded by hand on an air-gapped site.

> **Exam trap.** "Leaf102 runs a release affected by a published security vulnerability" is an **advisory**. "Leaf102 shows a CRC error rate far above normal" is an **anomaly**.

<!-- section: analysis-tools | objectives: 5.2.2 -->
## Choosing the analysis tool

Nexus Dashboard takes a periodic **snapshot** of the policy and state of the fabric. Most tools of **Analyze > Analysis Hub** work on snapshots.

| Need | Tool |
| --- | --- |
| "What changed between yesterday and today?" | **Delta analysis**: compares two snapshots of the same fabric. Health Delta shows new, cleared and unchanged anomalies; Policy Delta shows the changed objects with the audit log |
| "What would this change break?" | **Pre-change analysis** (ACI): applies a JSON/XML file or manual changes to a base snapshot and reports the result, without touching the fabric |
| "Prove that Prod never talks to Dev" | **Compliance**: communication rules (must, must not, may talk to) and configuration rules, checked on each snapshot; a violation raises an anomaly |
| "Where does traffic between these two endpoints stop?" | **Connectivity analysis**: traces the forwarding paths and checks consistency between software and hardware |
| "Which contracts fill the TCAM, and which are never hit?" | **Policy CAM**: utilization and hit counts by EPG, contract and filter |
| "Which flows are dropped or slow, and where?" | **Flow telemetry** or **Traffic analytics** |
| "Short bursts cause drops that counters do not show" | **Microburst** detection, by interface |
| "Is this device hit by a known defect?" | **Bug scan** |
| "Cisco TAC wants the logs" | **Log Collector** |

Limits worth remembering for pre-change analysis: it is a **logical** check of the policy. It does not verify switch software or TCAM capacity, and it does not support service chain objects. When it finishes, a delta analysis between the base and the pre-change snapshot runs automatically.

Nexus Dashboard can also forward its anomalies to other systems by syslog, email or a Kafka message bus.

> **Exam tip.** Before the change: pre-change analysis. After the change: delta analysis. All the time: compliance. When a user complains: connectivity analysis.

<!-- section: key-points -->
## Key points

- Syslog and traps: destination group (where) under Admin > External Data Collectors, source (what) in a monitoring policy; the Common Policy covers the whole fabric.
- Syslog: UDP 514 and format aci by default; source severity and destination severity both filter; every node sends from its own address.
- SNMP: read only, v1/v2c/v3, 10 trap receivers; the policy must be attached through the pod policy group and pod profile; the APIC also needs a contract for UDP 161; an SNMP context is required for per-VRF MIB objects.
- Nexus Dashboard needs NTP, reachability from its data network, in-band management for flow telemetry (plus PTP and Telemetry Priority), and different subnets for its own data and management networks.
- Anomaly = detected in your fabric; advisory = published notice that applies to it; root cause anomalies group the correlated ones.
- Delta compares two snapshots, pre-change simulates on a base snapshot, compliance checks intent, connectivity analysis traces a path.

Sources: Basic Configuration Guide 6.2(x): [About Syslog](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/basic-configuration/cisco-apic-basic-configuration-guide-62x/management-62x/about-syslog.html), [SNMP](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/basic-configuration/cisco-apic-basic-configuration-guide-62x/management-62x/snmp.html), [Configure the SNMP policy](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/basic-configuration/cisco-apic-basic-configuration-guide-62x/management-62x/configure-snmp-policy-using-gui.html); [Configure and Troubleshoot Syslog in ACI](https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/225786-configure-and-troubleshoot-syslog-in.html), [ACI MIB Quick Reference](https://www.cisco.com/c/en/us/td/docs/switches/datacenter/aci/apic/sw/all/mib/guide/b_Cisco_ACI_MIB_Quick_Reference/b_Cisco_ACI_MIB_Quick_Reference_chapter_01.html); Nexus Dashboard: [Deploying ACI Fabrics with Telemetry](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/getting-aci-ready-for-nd.html), [Detecting Anomalies 4.3.1](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/detecting-anomalies.html), [Analyzing and Troubleshooting Your Network 4.3.1](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/analyzing-and-troubleshooting-your-network.html); [Troubleshoot SNMP in Cisco ACI Fabric](https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/225787-troubleshoot-snmp-in-cisco-aci-fabric.html).
