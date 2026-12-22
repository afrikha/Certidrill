QoS on a WAN Edge router decides which packets leave first on a congested transport, how much bandwidth each class gets, how fast a flow may go and which DSCP the provider sees. Catalyst SD-WAN builds it from lists, localized policy, templates or policy groups and centralized data policy, and renders it as IOS XE MQC. The exam shows a QoS map, a policer or a template field and asks what is missing or what happens; it also tests two SD-WAN-only features, per-tunnel QoS and adaptive QoS.

<!-- section: qos-model | objectives: 5.4.1, 5.4.2 -->
## The QoS model: classify, queue, schedule, rewrite

QoS is enabled with **localized data policy** (access lists, applied on interfaces) plus, usually, a **centralized data policy** that classifies traffic network-wide. The router processes a packet in four steps:

| Step | What happens | Where you configure it |
| --- | --- | --- |
| Classify | The packet gets a **forwarding class** | Centralized data policy (QoS sequence, action Forwarding Class) or localized access list (action `class`) |
| Queue | Each forwarding class maps to one of the interface's 8 output queues | Class map list (Class, Queue 0–7) |
| Schedule | Each queue gets bandwidth %, buffer %, a scheduling method and a drop profile | QoS map in the localized policy |
| Rewrite (optional) | The DSCP of the outer IP header (and 802.1p CoS) is overwritten on egress | Rewrite rule in the localized policy |

Each interface has **eight queues, 0 to 7**:

| Queue | Use |
| --- | --- |
| 0 | Reserved: control traffic and low-latency queuing (LLQ). A class mapped to queue 0 must use LLQ |
| 1–7 | Data traffic, scheduled by **weighted round-robin (WRR)** with the weights you set |
| 2 | **Default queue** for data traffic when no QoS is configured |

Workflow in SD-WAN Manager with classic policies (order matters on the exam):

1. Localized policy lists: a **Class Map** list maps each class to a queue.
2. A **localized policy** with **Cloud QoS** (transport side) and **Cloud QoS Service side** checked, a **QoS map** and optionally a **rewrite policy**.
3. Localized policy attached to the **device template** (Additional Templates > Policy).
4. WAN interface feature template (Cisco VPN Interface Ethernet > **ACL/QoS**): QoS map and rewrite rule. Nothing happens until that template is in the attached device template.
5. **Centralized policy**: Traffic Data, sequence type **QoS**, match (application, DSCP, prefix…), action **Forwarding Class**, applied to site and VPN lists with a direction (From Service, From Tunnel, All), then **activated** on the SD-WAN Controller.

With **policy groups**, the **Application Priority & SLA** policy builds the app-route policy, data policy and QoS map together: applications fall into Gold, Silver (default) and Bronze, and the queuing model is **4, 5, 6 or 8 queues**.

> **Exam trap.** The QoS map only builds queues. If no centralized (or localized) policy sets a forwarding class, user traffic never reaches the queues you built and stays in the default queue. Conversely, an access list applied **outbound** on an interface cannot change the QoS classification.

<!-- section: scheduling-queuing | objectives: 5.4.1, 5.4.2 -->
## Scheduling and queuing: the QoS map and its IOS XE rendering

For each queue the QoS map defines:

| Field | Meaning |
| --- | --- |
| Bandwidth % | Share of the interface (or shaped) bandwidth |
| Buffer % | Share of the interface buffer |
| Scheduling | LLQ for queue 0, WRR for queues 1–7 |
| Drops | Random Early (RED) or Tail Drop |

Queue 0 is predefined in the QoS map and cannot be modified in the GUI. On an IOS XE Catalyst SD-WAN device, the forwarding class becomes a `qos-group`, and the QoS map becomes an MQC policy map. The configuration guide shows this rendering:

```text
Edge1# show sdwan running-config
class-map match-any Queue0
 match qos-group 0
!
class-map match-any Queue1
 match qos-group 1
!
policy-map test
 class Queue0
  priority percent 20
 !
 class Queue1
  random-detect
  bandwidth percent 20
 !
 class class-default
  bandwidth percent 20
 !
```

Read it as: queue 0 is a **priority (LLQ)** class with 20 %, queue 1 is a WRR class with 20 % and **RED** (`random-detect`), and `class-default` carries queue 2, the default queue.

> **Exam tip.** Bandwidth in the QoS map is a **minimum share under congestion**, not a cap. A class that must never exceed a rate needs a policer (or, for the whole interface, a shaper).

<!-- section: shaping | objectives: 5.4.3 -->
## Shaping

Shaping limits the **aggregate egress rate** of an interface below its line rate. A token bucket decides: a packet waits when no token is available instead of being dropped as with a policer.

| Point | Rule |
| --- | --- |
| Where | Egress of the physical WAN interface: **Shaping Rate (Kbps)** in the Cisco VPN Interface Ethernet template, ACL/QoS section |
| Rendering | A parent policy map `shape_<interface>` with `shape average` in **bps** on `class-default`, and the QoS map as child policy (hierarchical QoS) |
| Subinterfaces | IOS XE devices support QoS on Layer 3 subinterfaces; the policy applied to a subinterface **must** include shaping |
| Main and subinterface | Do not apply a QoS policy on both, except a class-default shape policy on the main interface |
| Not supported | Shaping and QoS policy on bridge interfaces such as VLAN and BDI interfaces |

```text
Edge1# show sdwan running-config
policy-map shape_GigabitEthernet0/0/2
 class class-default
  shape average 100000000
  service-policy test
!
interface GigabitEthernet0/0/2
 service-policy output shape_GigabitEthernet0/0/2
!
```

The WAN interface is shaped to 100 Mbps and the queue shares of `test` apply inside those 100 Mbps. `show policy-map interface GigabitEthernet0/0/2` shows `shape (average) cir 100000000` for the parent and the `bandwidth` or `Priority` line and drops of each child class.

> **Exam trap.** The template field is in **kbps**; `shape average` in the rendered CLI is in **bps**. A shaper is configured per egress interface, not per tunnel; per-tunnel shaping is the job of per-tunnel QoS.

<!-- section: policing | objectives: 5.4.4 -->
## Policing

A policer enforces a maximum rate on matching traffic and acts on the excess immediately. It is defined once under `policy` and referenced by a localized access list; on IOS XE Catalyst SD-WAN devices **policers cannot be applied directly on interfaces**.

```text
Edge1(config)# policy
Edge1(config-policy)# policer pol1
Edge1(config-policy-pol1)# rate 500000000
Edge1(config-policy-pol1)# burst 15000
Edge1(config-policy-pol1)# exceed drop
```

| Parameter | Value |
| --- | --- |
| `rate` | Bits per second (8 to 1,000,000,000 on 1G interfaces) |
| `burst` | Bytes, 15,000 to 10,000,000 |
| `exceed drop` | Drops the excess |
| `exceed remark` | Remarks the excess: sets the packet loss priority (PLP) to **high** |

Rate, burst and exceed are all mandatory: the commit is aborted if one is missing. The policer is then called from an access list sequence with `action accept` and `policer pol1`, and the access list is applied to an interface in or out.

Since IOS XE Catalyst SD-WAN Release 17.15.1a, the policer computes a burst from a **250 ms burst tolerance** and keeps the higher of that value and the configured burst: for a 100 Mbps CIR the computed burst is 3,125,000 bytes, so a configured 15,000 bytes is raised automatically.

> **Exam trap.** `exceed remark` does not rewrite a DSCP by itself. It marks the excess as high PLP; a **rewrite rule** with a `high` entry for that class then decides which DSCP the excess carries on egress. This follows the command reference; the 26.x QoS guide lists PLP among the unsupported options on IOS XE, so test it before you rely on it.

<!-- section: marking | objectives: 5.4.5 -->
## Marking: rewrite rules and DSCP actions

Two tools mark packets:

| Tool | Effect | Applied |
| --- | --- | --- |
| Rewrite rule | Overwrites the DSCP of the **outer** IP header (the tunnel header the provider sees) and optionally the 802.1p CoS, per forwarding class and PLP (`low`, `high`) | Egress WAN interface (ACL/QoS > Rewrite Rule, or `rewrite-rule` under `sdwan interface`) |
| Data policy or access list action `set dscp` | Sets the DSCP of the packet itself (0–63) | Wherever the policy matches |

```text
Edge1(config)# policy rewrite-rule rule1
Edge1(config-rewrite-rule-rule1)# class class1 low dscp 3
Edge1(config-rewrite-rule-rule1)# class class2 high dscp 4
```

Limits and variants:

- IOS XE Catalyst SD-WAN supports at most **16 rewrite rules** with **64 entries** each; a rule name is 1 to 32 characters.
- In carrier supporting carrier (MPLS) designs, `mpls-exp-topmost` sets the MPLS EXP value directly; with `dscp`, the value is mapped to EXP with the standard DSCP-to-EXP mapping.

> **Exam tip.** The provider's QoS reads the outer header. If the service-side packet is marked EF but the provider receives DSCP 0, the missing piece is the rewrite rule on the WAN interface, not the classification policy.

<!-- section: per-tunnel-qos | objectives: 5.4.6 -->
## Per-tunnel QoS

Per-tunnel QoS applies a QoS policy **per tunnel (per spoke session)** in the egress direction of a **hub**, so that a large hub cannot overrun a small branch and a "greedy" spoke cannot starve the others.

| Point | Rule |
| --- | --- |
| Topology | **Hub-to-spoke only**; spoke-to-spoke is not supported |
| Hub | IOS XE Catalyst SD-WAN devices only; not on a cellular interface |
| Spokes | IOS XE devices (and vEdge devices historically) |
| How the hub learns the spoke's size | Each spoke advertises its **downstream bandwidth** per TLOC route through **OMP** |
| Hub behaviour | Builds a shaper and queues per session automatically; the bandwidth remaining ratio of each session is computed from the remote downstream bandwidth |
| Underlay and TLOC extension traffic | Share the policy through the reserved class name **`SDWAN_underlay`** in the middle level of a 3-level hierarchy |
| Per-VPN QoS | Cannot be configured together with per-tunnel QoS |
| Sessions | `platform qos sdwan max-session`, 100 to 10,000 sessions since 17.13.1a |

Template workflow: QoS map in a localized policy; Cisco VPN Interface Ethernet template with Shaping Rate and QoS Map; in its **Tunnel** section, Per-tunnel QoS On, then **Per-tunnel QoS Aggregator** On for the hub (Off, the default, means spoke; the hub's Tunnel Bandwidth Percent defaults to 50). A spoke also needs **Bandwidth Downstream** in Basic Configuration.

```text
Edge1# show sdwan running-config sdwan
sdwan
 interface GigabitEthernet0/0/1
  tunnel-interface
   encapsulation ipsec weight 1
   color public-internet restrict
   tunnel-qos spoke
  exit
  bandwidth-downstream 50000
exit
```

The hub has `tunnel-qos hub` instead. Monitor with `show platform software sdwan qos template`, `show platform software sdwan qos policy` and `show platform software sdwan qos target`.

> **Exam trap.** Without `bandwidth-downstream` (kbps) on the spoke's WAN interface, the hub has nothing to size the spoke's tunnel with. The value is configured on the **spoke**, not on the hub.

<!-- section: adaptive-qos | objectives: 5.4.6 -->
## Adaptive QoS

On internet and LTE transports the available bandwidth changes over time, and a static shaper cannot follow it: packets are then dropped in the provider core regardless of your priorities. **Adaptive QoS** makes the WAN interface shaper and the per-tunnel shaper follow the available bandwidth.

| Point | Rule |
| --- | --- |
| Where | WAN interface of a **spoke** in a hub-to-spoke topology (Cisco VPN Interface Ethernet, Cellular or DSL template, ACL/QoS > Adaptive QoS, disabled by default) |
| Devices | IOS XE Catalyst SD-WAN devices only, hub and spokes |
| Not allowed | Adaptive QoS on the WAN interface of a device configured as hub |
| Parameters | Adapt period (minutes); upstream and downstream shaping rates with minimum, maximum and default (kbps) |
| Measurement | WAN loss and local loss from the IPsec or GRE sequence numbers of the overlay session |

| Observation | Shaper |
| --- | --- |
| No drops on the WAN or in the shaper | Unchanged while traffic is low; adapts **up** in advance when overlay traffic uses more than 90 % of the shaper |
| Drops in the WAN | Adapts **down** |
| Drops in the shaper, none in the WAN | Adapts **up** (bandwidth is available but unused) |

Thresholds: WAN loss 0.2 % (customizable), spoke overlay traffic 40 % of the total (customizable), local loss 0.1 % (fixed). The downstream value is what the hub's per-tunnel shaper toward that spoke follows. `show platform software sdwan qos adapt history GigabitEthernet0/0/4` lists each period with its losses, the direction (UP or DOWN) and the new shaper rate.

```text
Edge1# show platform software sdwan qos adapt stats
INTERFACE             DEFAULT  MIN    MAX    PERD   SHAPE-RATE
                      (kbps)  (kbps) (kbps) (min)  (kbps)
GigabitEthernet0/0/4  20000   10000  40000   1     40000
```

The shaper now runs at the configured maximum (40,000 kbps), above its default of 20,000 kbps: the algorithm has adapted up, which it does when loss is seen in the local shaper rather than in the WAN.

> **Exam trap.** Adaptive QoS never leaves the configured range: a shaper at its maximum with drops in the shaper means the maximum is too low, not that the feature is broken.

<!-- section: key-points -->
## Key points

- Classify (forwarding class), queue (class map, queues 0–7), schedule (QoS map), rewrite (outer DSCP). Queue 0 = control + LLQ; 1–7 = WRR; queue 2 = default without QoS.
- Workflow: class map, localized policy (Cloud QoS) with QoS map, device template, WAN interface ACL/QoS, centralized QoS data policy setting the forwarding class.
- Shaping: egress interface, kbps in the template, `shape average` in bps; subinterface policies must shape; no shaping on VLAN or BDI interfaces.
- Policer: `rate` (bps), `burst` (15,000–10,000,000 bytes), `exceed drop | remark` (remark = PLP high); applied through an access list, never directly on the interface.
- Rewrite rule: per class and PLP, outer IP header DSCP and CoS, egress interface; 16 rules, 64 entries.
- Per-tunnel QoS: hub-to-spoke only, `tunnel-qos hub` / `tunnel-qos spoke`, spoke's `bandwidth-downstream` advertised through OMP, `SDWAN_underlay` reserved class.
- Adaptive QoS: spoke WAN interface, min/max/default rates and adapt period; WAN loss lowers the shaper, shaper loss without WAN loss raises it.
