Campus high availability is a stack of independent mechanisms, and each one covers a different failure. A first hop redundancy protocol (FHRP) replaces a lost gateway, platform abstraction hides two boxes behind one logical switch, NSF and NSR keep routes alive while a control plane restarts, and BFD shortens the detection of a dead neighbor. Here you choose: which failure must be survived, how fast, what the neighbors support, and which mechanisms work against each other.

<!-- section: failure-to-mechanism | objectives: 2.1.1, 2.1.2, 2.1.3, 2.1.4 -->
## Start from the failure, not from the feature

| Failure to survive | Mechanism | What it does not cover |
| --- | --- | --- |
| Loss of one of two standalone gateways | FHRP (HSRP, VRRP, GLBP) | A failed supervisor inside one chassis, routing neighbors |
| Loss of one distribution switch, without spanning tree or FHRP | StackWise Virtual or a stack, with multichassis EtherChannel (MEC) | A software fault or change that hits the single control plane |
| Loss of the active supervisor or active member | SSO, plus NSF or NSR for routing | Loss of the whole site or of both members |
| Neighbor dead while the interface stays up | BFD | Anything after detection: the routing protocol still reroutes |

Cisco's campus high availability guide adds a rule that decides many designs: redundant paths converge faster than redundant supervisors. In its measurements, a core or distribution node failure seen as a link loss was repaired in 60 to 200 ms, while the same failure hidden by a supervisor switchover cost about 1.8 seconds. The same guide therefore places redundant supervisors where a **single point of failure** exists, which is normally the access layer: endpoints are attached to one switch only.

> **Exam trap.** Adding a second supervisor to every core switch is not automatically "more available". Where two core nodes and equal-cost links exist, it can lengthen the outage. Redundant supervisors answer "users are single-homed to this chassis".

<!-- section: fhrp-design | objectives: 2.1.1 -->
## FHRP design

An FHRP is needed when the gateway of a VLAN lives on two **separate** control planes: traditional distribution pairs. It is not needed with routed access (the access switch is the only gateway) or with a logical distribution pair.

| Requirement | Choice | Cost or limit |
| --- | --- | --- |
| Cisco-only, MD5 authentication, object tracking | HSRP | One active forwarder per group; preemption off by default, so after a restart the spanning tree root comes back but the active role doesn't |
| Another vendor's gateway in the group | VRRP | Only the standard features are common to both vendors; no authentication in VRRPv3 |
| Both uplinks used inside **one** VLAN, one gateway address for all hosts | GLBP | Cisco only; useful only if spanning tree does not block one of the uplinks |
| Both uplinks used with many VLANs | HSRP or VRRP, active role split per VLAN | Needs several VLANs and consistent configuration on both switches |

Four design rules follow:

- **Align the FHRP active switch with the spanning tree root** of the same VLAN. Otherwise frames cross the link between the distribution switches to reach the gateway, and that link becomes a transit link.
- **Delay preemption.** A repaired switch can take the active role before its routes to the core exist, and then drops traffic. Cisco recommends a delay 50 percent greater than the measured boot time.
- **Tune timers only as far as needed.** HSRP waits 10 seconds by default. Cisco's campus guide uses 200 ms hellos and a 750 ms hold time, and reports convergence of about 800 to 900 ms. The CPU cost grows with the number of VLANs.
- **Track the uplinks**, or link the two distribution switches at Layer 3, so that an active gateway without a path to the core does not discard traffic.

```text
interface Vlan20
 standby 20 ip 10.1.20.1
 standby 20 timers msec 200 msec 750
 standby 20 priority 150
 standby 20 preempt delay minimum 180
```

With GLBP, a blocked uplink sends half of the hosts through a two-hop Layer 2 path. Cisco's fix is to raise the port cost so that spanning tree blocks the link **between** the distribution switches, not the uplinks. This works for a VLAN on one access switch; if the VLAN spans several, spanning tree still blocks uplinks.

> **Exam trap.** "Load balance one VLAN over both distribution switches" points to GLBP only if both uplinks forward.

<!-- section: platform-abstraction | objectives: 2.1.2 -->
## Platform abstraction: many boxes, one logical switch

Abstraction removes the pair instead of protecting it. Neighbors see one spanning tree bridge, one routing neighbor and one gateway, so the design needs no FHRP, and every uplink of an EtherChannel forwards.

| Technique | Where | Control planes | Notes |
| --- | --- | --- | --- |
| StackWise | Access closet, up to eight switches | One, active and standby | Dedicated stack cables: one location. Spread the uplinks over members other than the active switch |
| StackWise Virtual | Distribution or core pair | One, active and standby | Two switches joined by the StackWise Virtual link (SVL) |
| Virtual port channel (vPC) | Nexus switches, data center | Two, synchronized over the peer link | Each switch keeps its own control plane, so gateways still need an FHRP |

StackWise Virtual (successor of VSS) asks for:

- two directly connected switches of the **same model**, with the same software version, license level and SDM template;
- an SVL of same-speed ports, up to eight; 1-Gigabit ports are not supported. Use at least two links;
- **dual-homed** neighbors. A single-homed device forces its traffic across the SVL, and loses its connection if its chassis fails.

**Dual active** is the failure mode to design for. If all SVL links fail while both switches are alive, the standby assumes that the active has died and takes over: two switches now use the same IP addresses and bridge ID. Dual-active detection (DAD) solves it: the **former active** switch enters recovery mode and shuts down its interfaces, except the SVL and DAD or management ports. When the SVL is repaired, that switch reloads automatically by default and returns as the standby.

| DAD method | Requirement | Choose when |
| --- | --- | --- |
| Fast hello | Up to four dedicated direct links, never the SVL ports | Fiber or copper between the two switches is available |
| Enhanced PAgP | A MEC running PAgP to a Cisco switch, with a port on each member | No spare direct path; neighbors are Cisco switches |

Both methods can run together. A DAD link in the same duct as the SVL is cut with it.

> **Exam trap.** LACP cannot replace enhanced PAgP for dual-active detection. If the access switches come from another vendor and only support LACP, the answer is fast hello.

The price is a shared fate: a software defect or a wrong command affects both switches. Two standalone routed core switches fail independently, so a common compromise is StackWise Virtual in the distribution layer, where Layer 2 needs it, and a separate routed core pair.

<!-- section: nsf-nsr | objectives: 2.1.3 -->
## NSF, graceful restart and NSR

After an SSO switchover, the hardware still forwards with the synchronized FIB, but the new active processor must recover the routing protocols. Two approaches exist.

| Point | NSF with graceful restart | NSR |
| --- | --- | --- |
| Where the routing state comes from | Rebuilt with the help of the neighbors | Already checkpointed on the standby processor |
| Neighbor requirement | Must be NSF-aware (helper) | None: neighbors normally do not notice |
| Cost | Light | More memory and CPU on the restarting device |
| Weak point | A non-aware neighbor, a topology change during the restart, or the end of the grace period | Resources, and a dead interval that is too short |
| Choose when | All neighbors are under your control and support it | Neighbors belong to a provider, a partner or another vendor |

Details that change a design:

- On Catalyst 9000, NSF awareness is on by default for OSPF and EIGRP and **off for BGP**; the graceful restart capability is exchanged in the BGP OPEN message.
- OSPF disables NSF on a segment as soon as it finds **one** neighbor that is not NSF-aware.
- An NSF-aware device cannot help two neighbors that restart at the same time.
- For BGP on IOS XE, one router can use both: it detects NSF-aware peers and runs graceful restart with them, and uses NSR with the others. An option can prefer NSR, so check the behavior of your release.
- NSF and NSR both need SSO. The Catalyst 9500 guide also states that HSRP is not supported with NSF/SSO.

> **Exam tip.** Read the sentence about the neighbors. "The provider will not enable graceful restart" or "the neighbor cannot be upgraded" eliminates NSF and points to NSR.

Very short dead intervals conflict with both approaches. A switchover can take several seconds, during which no hello is sent, and neighbors then drop the adjacency that NSF or NSR is meant to keep.

<!-- section: bfd-design | objectives: 2.1.4 -->
## BFD: fast detection at a controlled cost

BFD gives all routing protocols, and static routes, one detection mechanism. Detection time is the interval multiplied by the multiplier. The two ends negotiate: the slower of the peer's send interval and your receive interval applies, with the multiplier that the **peer** announces.

| Detector | Typical detection |
| --- | --- |
| Link-down event on a point-to-point routed link | Immediate, by hardware |
| BFD 50 ms x 3 | 150 ms |
| EIGRP hold time, default | 15 s |
| OSPF dead interval, default on broadcast and point-to-point | 40 s |

**Where it helps:** when the interface stays up although the path is dead. Typical cases are a Layer 2 switch or a provider's Ethernet service between two routers, and adjacencies over an SVI. On a direct fiber, link-down already gives the answer. Avoid BFD on IBGP sessions when the IGP below already uses it: the session would drop before the IGP has rerouted.

**Why not fast hellos:** Cisco describes BFD as less CPU-intensive than reduced IGP timers, because part of the work can run in the data plane.

**What it costs:** resources per session, and platform minimum timers. Catalyst 9500 High Performance values:

| Interface | Standalone switch | Redundant system |
| --- | --- | --- |
| Physical routed port | 50 ms x 3 | 250 ms x 3 |
| Layer 3 subinterface | 50 ms x 3 | 750 ms x 3 |
| SVI | 100 ms x 3 | 750 ms x 3 |
| Layer 3 port channel | 250 ms x 3 | 750 ms x 3 |

BFD and a supervisor switchover pull in opposite directions: BFD wants to declare the neighbor dead quickly, NSF wants the neighbor to wait. If BFD shares the fate of the control plane and its timers are shorter than the switchover, the session drops and the neighbor reroutes. RFC 5882 gives the logic: when BFD is independent of the control plane, a BFD failure during a graceful restart means that forwarding is broken, so the restart should be aborted.

| Design | Prefer |
| --- | --- |
| Two standalone core nodes, equal-cost links | Link-down detection, BFD where a Layer 2 device hides failures; no NSF dependency |
| StackWise Virtual or dual supervisors | NSF first (or NSR, if the platform supports it), BFD only with the redundant-system timers |

> **Exam trap.** The most aggressive BFD timer is rarely the right answer. On a redundant system, 50 ms x 3 can turn a hitless switchover into a routing flap.

<!-- section: worked-example | objectives: 2.1.1, 2.1.2, 2.1.3, 2.1.4 -->
## Worked example: a hospital distribution block

**Requirements.** (1) VLANs 10 and 20 must span six wiring closets. (2) Both uplinks of every closet must forward for every VLAN. (3) The loss of one distribution switch must not reset the OSPF adjacencies with the two core routers. (4) The core routers are Catalyst 9000 switches of a partner, with default OSPF settings that cannot change. (5) The access switches support only LACP.

| Option | Verdict |
| --- | --- |
| Two standalone switches, HSRP with 200/750 ms timers, Rapid PVST+ | Fails 2: with VLANs spanning closets, spanning tree blocks one uplink per VLAN |
| Routed access, OSPF to the closets, BFD | Fails 1: a VLAN stays in one closet |
| StackWise Virtual, MEC, OSPF NSF, enhanced PAgP | Fails 5: the access switches do not run PAgP |
| StackWise Virtual, MEC with LACP, OSPF with a dead interval of 1 second, fast hello DAD | Fails 3 (a switchover can last longer) and 4 (the timers must match on both sides) |
| StackWise Virtual, MEC with LACP, OSPF NSF, fast hello DAD | **Meets all five**: OSPF NSF awareness is on by default on the core |

**Consequences to accept.** Both switches must be the same model and run the same software. The OSPF timers toward the core stay at values that outlast a switchover. If the core routers could not help a restart, NSR would be the candidate, after a check of the platform: Cisco's OSPF NSR page names redundant route processors, not StackWise Virtual.

<!-- section: key-points -->
## Key points

- Match the mechanism to the failure: FHRP for two gateways, SSO with NSF or NSR for a control plane, BFD for silent path failures.
- Redundant paths converge faster than redundant supervisors, which belong where users are single-homed.
- Align the FHRP active role with the spanning tree root, and delay preemption beyond boot time (Cisco: plus 50 percent).
- StackWise Virtual: same model and software, one control plane, no FHRP, dual-homed neighbors, dual-active detection.
- NSF depends on NSF-aware neighbors; NSR does not, but costs memory and CPU.
- BFD helps when the interface stays up; use longer timers on redundant systems.
