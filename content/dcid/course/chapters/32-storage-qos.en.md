QoS decides who waits when a link is full. For storage, the question depends on the network. Fibre Channel doesn't drop frames when it is congested, so QoS only sets the order of service. iSCSI runs on shared Ethernet, so QoS must give it a share and protect it from its neighbors. This chapter covers objectives 3.2.1 (Fibre Channel) and 3.2.2 (iSCSI). Chapter 19 owns the lossless classes (PFC, ECN and ETS), and chapter 34 the congestion that QoS can't solve.

<!-- section: requirements | objectives: 3.2.1, 3.2.2 -->
## Start with the requirement

| | Fibre Channel | iSCSI |
| --- | --- | --- |
| Reaction to a full link | The sender waits for buffer credits: no drop, more delay | Frames are dropped, TCP sends again and slows down |
| Neighbors on the link | Other storage flows only | Users, backups, virtual machine migration |
| What QoS adds | An order between storage flows | A guaranteed share against other traffic |
| Default | Control traffic first, no difference between data flows | Depends on the platform; without a policy, iSCSI is ordinary traffic |

Three limits apply to both:

- **QoS works only during congestion.** On a link at 40 %, a priority changes nothing.
- **QoS adds no bandwidth.** If the sum of the *minimum* needs exceeds the link, add links.
- **QoS acts where the queue is.** The policy must be on the device that sends into the congested link, and in the direction of the congestion.

The third point decides many stems. A read moves data from the array to the host. A policy that covers only host-to-array traffic doesn't help a database that reads.

> **Exam trap.** "Response time is poor, all links are below 30 %." No QoS policy will help. Look for the cause elsewhere: the array, a slow device or missing buffer credits (chapter 34).

<!-- section: fc-priorities | objectives: 3.2.1 -->
## Fibre Channel: control traffic and three data priorities

On Cisco MDS switches, QoS has two levels:

| Traffic | Default | Treatment |
| --- | --- | --- |
| **Critical control** (mostly class F, between switches) | Enabled | Absolute priority. If you disable it, this traffic falls to the lowest priority: Cisco advises against it |
| **Data** | **Disabled** until you enable QoS | Three queues, high, medium and low. Traffic without a priority is **low** |

The three data queues share the link by weight. The weights must decrease from high to low, and the defaults are 50, 30 and 20. They are guarantees during congestion, not limits: if the high queue is empty, the low queue can use the whole link.

```text
64 Gbps ISL, full, default weights 50 / 30 / 20

All three queues busy:      high 32.0    medium 19.2    low 12.8 Gbps
Only high and low busy:     high 64 x 50/70 = 45.7    low 64 x 20/70 = 18.3 Gbps
High needs only 20 Gbps:    high 20.0    the rest goes to the others
```

Priority suits a **small and sensitive** flow. If everything is high, nothing has priority.

<!-- section: fc-methods | objectives: 3.2.1 -->
## Four ways to separate storage flows

| Method | Meets | Limits and cost |
| --- | --- | --- |
| **Zone-based QoS** | "This server and its array ports get priority." The priority is an attribute of the zone | Granularity of the zone; Enterprise license |
| **VSAN-based QoS** (class and policy maps) | Finer rules: source, destination or ingress interface, per VSAN | More objects to maintain, on each switch concerned |
| **Ingress rate limit** on a port | "This host must never exceed 25 % of its port" | A percentage of the port speed, to recalculate when the speed changes. It also applies when the fabric is idle |
| **Separate ISLs** for a group of VSANs | Bandwidth that nobody else can use | Ports; idle capacity isn't shared (chapter 33) |

**Choose one of the first two per VSAN.** The MDS guide excludes the mix: a zone set with QoS and a policy map can't be active on the same VSAN. To move from zones to a policy map, remove the attributes from the zones, activate the zone set, then associate the policy map with the VSAN.

**Conditions.** Both methods need QoS enabled on the switch. A new zone priority takes effect only when the zone set is activated. With congestion isolation (chapter 34), the ISL has several virtual links, and QoS priorities 2, 3 and 4 use the one for **slow** traffic. Check this mapping before you give a priority to a zone.

**Conflicts follow rules.** If a flow is in two zones with different priorities, the **higher** one applies. With VSAN-based QoS, the class map attached **first** wins.

**Merging fabrics.** A difference of QoS parameters between two fabrics isolates the ISL during a zone merge. Align the priorities before you join two fabrics.

**Rate limit against priority.** They answer opposite sentences:

| Sentence in the stem | Answer |
| --- | --- |
| "Backups may use what is free, but transactions come first" | Priority |
| "This tenant paid for a quarter of a port and must not get more" | Ingress rate limit |

The rate limit works on the traffic that **enters** the switch. A limit on a host port applies to its writes, not to the data it reads. *Dynamic ingress rate limiting* adjusts such a limit automatically against congestion (chapter 34).

> **Exam trap.** Two VSANs on one trunk don't share the bandwidth fairly by themselves. A VSAN separates zoning, addresses and services. Bandwidth needs a priority or separate ISLs.

<!-- section: iscsi-options | objectives: 3.2.2 -->
## iSCSI: how much protection?

| Option | Meets | Fails when the stem says |
| --- | --- | --- |
| **No policy** on a shared network | A lab, or links that are never full | "A backup must not slow the storage" |
| **Guaranteed share** in its own class | A minimum for iSCSI during congestion; other classes use what is free | "No frame may be lost" |
| **Strict priority** | Lowest waiting time | "The other classes keep a minimum": a large storage flow can starve them |
| **Lossless class** (PFC) | No drop caused by congestion | "No special configuration on hosts and switches" |
| **Dedicated switches or links** | Complete independence from the LAN | "No new network to buy or operate" |

**The usual answer is the guaranteed share.** TCP repairs a loss, so iSCSI doesn't need a lossless network (chapter 19). It needs enough bandwidth, few drops and a jumbo MTU. The FlashStack design guide names the classic conflict: when bandwidth is limited, storage may need priority over vMotion.

**Lossless is an option, not a condition.** iSCSI TLV lets a switch announce iSCSI settings to adapters through DCBX. Cisco's Nexus 5600 guide describes it for both cases: networks that drop, and lossless ones. If the company already operates a lossless class, don't add iSCSI to it without thought. A long iSCSI transfer that causes pauses would also stop the RoCEv2 or FCoE traffic of the class.

**Don't put iSCSI and FCoE in one class.** Their needs differ:

| | FCoE | iSCSI |
| --- | --- | --- |
| Drops | Must not occur | Tolerated |
| MTU of the class | About one Fibre Channel frame: 2158 bytes in the Nexus 5600 example, always 2240 in a UCS domain | Jumbo: 9216 bytes on the switch |

**Where to attach the policy.** On a Nexus 9000, a queuing policy is attached to the system or to individual interfaces. A change causes a brief traffic loss on the ports concerned: plan a maintenance window.

<!-- section: marking | objectives: 3.2.2 -->
## Mark once, keep the mark everywhere

A class works only if each device recognizes the traffic. Decide three points.

- **Who marks?** The adapter, the virtual switch or the first switch. The nearest place that you **control** is the best one. Nexus 9000 interfaces trust received marks by default. If tenants administer their servers, don't trust these marks: classify by VLAN or by address at the first switch.
- **Which mark?** The CoS is in the VLAN tag and disappears on an untagged link. The DSCP is in the IP header and crosses routers. The iSCSI VLANs aren't routed (chapter 31), so CoS is enough if every link is a trunk. Array ports are often access ports, and an untagged frame gets CoS 0 by default: classify this traffic on the switch port.
- **Both directions.** The array must be classified too. Reads leave the array, and they are often the larger part of the load.

<!-- section: ucs-classes | objectives: 3.2.1, 3.2.2 -->
## Inside a UCS domain

Fibre Channel and iSCSI share the same links between the server and the fabric interconnect (chapter 22). The system classes of the domain divide them.

| Class | Traffic | Property |
| --- | --- | --- |
| **Fibre Channel** | The vHBAs | Always present, no drop. Reserved for FCoE: other traffic with its CoS value is remarked to 0 |
| One of Platinum, Gold, Silver, Bronze | iSCSI vNICs | To enable; own weight, CoS and MTU |
| Best Effort | The rest | Always present |

The weights are relative, and only **enabled** classes count:

```text
Weights: Fibre Channel 4, Gold (iSCSI) 4, Best Effort 2     total 10
Congested 100 Gbps link:  40 / 40 / 20 Gbps

Later, Silver (backup) is enabled with weight 6             total 16
Congested 100 Gbps link:  25 / 25 / 12.5 / 37.5 Gbps
```

Nobody touched Gold, but iSCSI lost 15 Gbps. Plan all the classes from the start. If a class is disabled, the QoS policies that use it fall back to Best Effort, or to the class with CoS 0 if the disabled class had this value. In UCS Manager, the classes belong to the domain, and a QoS policy attaches a vNIC to one of them. In Intersight, the *System QoS* policy of the domain profile and the *Ethernet QoS* policy of the server profile do the same.

The class ends at the uplink. On the Nexus switches, plan the same CoS and MTU, and a queue with a guaranteed share. For a no-drop class, UCS Manager requires the same CoS upstream.

<!-- section: decision | objectives: 3.2.1, 3.2.2 -->
## Decision table

| Requirement in the stem | Choice |
| --- | --- |
| Transactions before backups on a shared ISL | High priority for the zone of the transactions |
| A priority for some flows of a VSAN, by interface | VSAN-based policy |
| A tenant never exceeds a fixed rate | Ingress rate limit |
| Production keeps its bandwidth, even against an error in the QoS policy | Separate ISLs |
| iSCSI keeps 40 % of a link during migrations | Own class with a guaranteed share |
| iSCSI and FCoE on the same links | Two classes, only FCoE without drops |
| Permanent saturation, all classes suffer | More bandwidth |

<!-- section: worked-example | objectives: 3.2.1, 3.2.2 -->
## Worked example: a logistics company

**Requirements.**

- (a) Fibre Channel, shared ISL of 128 Gbps: order transactions need 50 Gbps of reads at any time. Reports (medium) and backups (low) use the same ISL.
- (b) Backups may use the whole ISL when it is idle. No ISL port may be added.
- (c) iSCSI in a branch, 100 Gbps server links: 35 Gbps for iSCSI during a migration of virtual machines, and at least 20 Gbps for users.
- (d) The adapters of the branch don't support PFC.

**Fibre Channel.**

| Option | Verdict |
| --- | --- |
| Two VSANs on the ISL, no QoS | Fails (a): nothing protects the transactions |
| Rate limit of the backup hosts at 25 % | Fails (b) |
| Separate ISLs for transactions | Fails (b): new ports |
| Policy map that matches only the flows from hosts to arrays | Fails (a): the reads go the other way |
| **Zone-based QoS on both switches: transactions high, reports medium, backups low** | Meets both: 50 % of 128 = 64 Gbps when all queues are full |

The zone priority applies to every frame that matches the zone. A policy map covers only the directions that you write.

**iSCSI.**

| Option | Verdict |
| --- | --- |
| Strict priority for iSCSI | Fails (c): nothing guarantees the 20 Gbps of the users |
| Lossless class | Fails (d) |
| Shares: iSCSI 30, migration 50, users 20 | Fails (c): 30 Gbps |
| **Shares: iSCSI 40, migration 30, users 30** | Meets (c): 40 and 30 Gbps. No PFC |

**Cost.** Priorities to align before any merge of fabrics. In the branch, the same classes on servers, switches and array ports.

<!-- section: key-points -->
## Key points

- QoS matters only on a congested link, on the device that sends into it, in the right direction.
- MDS: control traffic has absolute priority by default. Data QoS is off, and its default priority is low.
- Default weights 50, 30 and 20: guarantees during congestion, not limits.
- Zone-based or VSAN-based QoS, not both in a VSAN; both need QoS enabled. A mismatch isolates the ISL during a merge.
- A rate limit is a ceiling, a priority isn't. A VSAN doesn't reserve bandwidth.
- iSCSI: own class, guaranteed share, jumbo MTU. Lossless is optional; strict priority can starve the others.
- FCoE and iSCSI need two classes.
- UCS weights are relative: a new class reduces all the others.

Sources: [MDS 9.x, QoS](https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/qos/cisco-mds-9000-nx-os-qos-configuration-guide-9x/configuring_qos.html), [UCS Manager 6.0, QoS](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/6-0/b_UCSM_Network_Mgmt_Guide_6_0/b_UCSM_Network_Mgmt_Guide_chapter_01000.html), [Nexus 9000 10.6(x), queuing](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/m-configuring-queuing-and-scheduling.html), [Nexus 9000 10.6(x), marking](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/configuring-marking.html), [MDS 9.x, zones](https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/fabric/cisco-mds-9000-nx-os-fabric-configuration-guide-9x/configuring_and_managing_zones.html), [MDS 9.x, congestion management](https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/congestion_avoidance_isolation.html), [iSCSI TLV, Nexus 5600](https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus5600/sw/san_switching/7x/b_5600_SAN_Switching_Config_7x/b_5600_SAN_Switching_Config_7x_chapter_010100.html), [FlashStack with UCS X-Series, design](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flashstack_vsi_xseries_70u2_design.html).
