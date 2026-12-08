An enterprise network is built from repeatable blocks: access, distribution and core layers in the campus, overlays and fabrics on top of a routed underlay, and services that may run on premises or in a cloud. ENCOR objective 1.1 asks you to **explain** these designs and the techniques that keep them available: redundant links and devices, first hop redundancy protocols (FHRP), and stateful switchover (SSO) with nonstop forwarding (NSF). Questions give a requirement (size, Layer 2 reach, convergence, failure to survive) and ask for the design or feature that meets it.

<!-- section: campus-tiers | objectives: 1.1.1 -->
## Two-tier and three-tier campus designs

Cisco's campus design guide splits the wired LAN into three roles:

| Layer | Role |
| --- | --- |
| Access | Where endpoints, phones, access points and extended switches attach; the first trust boundary for QoS, security and policy |
| Distribution | Aggregates access switches; boundary between the access Layer 2 domain and the routed network; limits spanning tree propagation and is the natural place to summarize routes |
| Core | Interconnects distribution blocks; Layer 3 only, simple, built for non-stop connectivity |

**Two-tier (collapsed core).** The distribution layer also connects network services, the WAN and the internet edge: it serves as the Layer 3 aggregation layer for every device. This suits a site where one distribution block is enough.

**Three-tier.** A dedicated core interconnects several distribution blocks. Cisco's reasons for adding blocks: port count and bandwidth of one distribution platform, the size of the failure domain when everything relies on one platform, change control, and buildings spread across a campus (fewer fiber runs back to one collapsed core). Cisco recommends a core once a single location grows **beyond three distribution layers**.

The core also reduces cabling: N distribution blocks need N × 2 redundant links to a core pair, against N × (N − 1) / 2 links to mesh the blocks directly. With six blocks: 12 links with a core, 15 without.

| Requirement in the stem | Design |
| --- | --- |
| One building, one distribution pair also hosting WAN and internet edge | Two-tier (collapsed core) |
| Several buildings, each with its own distribution pair | Three-tier |
| Contain failures and changes to one block | Three-tier with a Layer 3 core |
| Fewest devices for a small site | Two-tier |

Oversubscription is planned per tier. Cisco cites uplink ratios up to 20:1 between access and distribution and 4:1 between distribution and core as implemented in networks; the higher the ratio, the more likely transient congestion, which queuing must handle.

> **Exam trap.** "Collapsed core" is the two-tier design: the core and distribution functions run on the same switches. It is not a three-tier design with a missing layer.

<!-- section: access-distribution-options | objectives: 1.1.1, 1.1.2 -->
## Layer 2 access, routed access and simplified distribution

The access-to-distribution connection is where most campus complexity lives. Cisco describes three options:

| Option | How it works | Strengths | Limits |
| --- | --- | --- | --- |
| Layer 2 access, traditional multilayer | Layer 2 trunks from access to a pair of standalone distribution switches; the Layer 3 boundary and the FHRP are on the distribution pair | VLANs can span access switches | Spanning tree blocks links in looped designs, slower convergence, FHRP tuning, per-VLAN configuration on both switches |
| Layer 3 routed access | The access switch is the IP gateway; routed uplinks to the distribution | No spanning tree loops, both uplinks forward, good convergence with little tuning | A VLAN is confined to one access closet; access switches must route; addressing per closet |
| Layer 2 access, simplified distribution | The distribution pair acts as one logical switch (StackWise Virtual or a stack); each access switch uplinks with a multichassis EtherChannel (MEC) | All uplinks forward, spanning tree dependence minimized, no FHRP needed, fewer boxes to manage | Relies on the logical switch's SSO/NSF for device failures |

In the traditional design Cisco recommends restricting a VLAN to one wiring closet or access uplink pair: a loop-free topology that spanning tree does not have to block.

With a simplified distribution layer, "the default IP gateway is now on a single logical interface", so HSRP, VRRP and GLBP are no longer needed, and EtherChannel gives sub-second failover between links in the bundle. Cisco recommends a dynamic channel protocol (LACP or PAgP) rather than `on` mode, because it checks member consistency.

> **Exam trap.** Routed access removes spanning tree from the uplinks but cannot stretch a VLAN across closets. If the stem requires the same VLAN on several access switches without spanning tree blocking, the answer is a simplified distribution layer (StackWise Virtual with MEC) or a fabric overlay, not routed access.

<!-- section: fabric-cloud | objectives: 1.1.1 -->
## Fabric and cloud designs

A **fabric** is an overlay: encapsulation builds a logical full mesh of tunnels over an arbitrary physical underlay.

| Fabric design | Underlay and overlay | Where |
| --- | --- | --- |
| Cisco SD-Access | Layer 3 routed access underlay; LISP control plane, VXLAN data plane, TrustSec policy; automated by Catalyst Center | Campus and branch (chapter 13) |
| BGP EVPN VXLAN | MP-BGP EVPN control plane with route reflectors, VXLAN data plane; multivendor, standards-based | Campus alternative without SD-Access automation, and data centers |
| Spine-leaf (3-stage Clos) | Every spine connects to every leaf; endpoints, services and external networks attach to leaves; all leaf-to-leaf traffic transits the spines | Data center fabrics |

Overlays solve the routed-access limit: the underlay stays routed, but a subnet can be stretched across access switches in the overlay. In a spine-leaf fabric, adding leaves scales the number of attached servers, adding spines scales bandwidth, and the more spines a leaf connects to, the lower its oversubscription.

**Cloud.** NIST SP 800-145 defines cloud computing with five essential characteristics, three service models and four deployment models:

| Service model | You consume | Deployment model | Infrastructure used by |
| --- | --- | --- | --- |
| SaaS | The provider's application | Private | One organization |
| PaaS | A platform to deploy your applications | Community | A specific community of organizations |
| IaaS | Processing, storage and networks on which you run your own software | Public | The general public |
| | | Hybrid | A composition of two or more distinct clouds |

In enterprise designs, the cloud shows up in three ways:

- **Cloud-hosted control and management.** Cisco recommends cloud-hosted Catalyst SD-WAN control components (Cisco-orchestrated, easy to scale with high availability); the trade-off is that sites need internet reachability, and a site with a single internet transport has no control connection redundancy. On-premises control components suit organizations with compliance requirements, which then own backups and disaster recovery.
- **Workloads in IaaS.** Cloud onRamp for Multicloud deploys WAN Edge router instances in the public cloud so that branches reach cloud workloads over the overlay without crossing the data center.
- **SaaS access.** Direct internet access (DIA) from the branch replaces backhauling internet traffic to a central site; Cloud onRamp for SaaS probes each path to an application and moves traffic to the best-performing one based on loss and delay.

> **Exam tip.** Match the cloud word in the stem to the model: "run our own virtual routers and servers in a provider's data centers" is IaaS; "use a hosted application" is SaaS; "on-premises data center plus a public cloud, managed as one" is hybrid.

<!-- section: redundancy | objectives: 1.1.2 -->
## Redundancy: links, devices and components

High availability starts with removing single points of failure at every level:

| Level | Technique on Catalyst 9000 switches |
| --- | --- |
| Link | EtherChannel: up to eight ports in one logical link; MEC and cross-stack EtherChannel spread the members over the chassis of a StackWise Virtual pair or the members of a stack |
| Component | Redundant power supplies; 1+1 supervisor redundancy on Catalyst 9400 and 9600 modular chassis |
| Device, access | StackWise stacking: up to eight switches in a ring form one logical switch with an active and a hot-standby switch |
| Device, distribution and core | StackWise Virtual: two switches form one logical switch; the active switch runs the control plane, both switches forward traffic |
| Path | Dual-homed uplinks to the next tier, equal-cost routed paths, fast failure detection (BFD) |

StackWise Virtual joins the two switches with the **StackWise Virtual link (SVL)**, an EtherChannel of up to eight ports that carries control and data traffic; Cisco recommends at least two member ports. Spanning tree sees the pair as one bridge, so the topology is loop-free, and neighbors see one switch or router.

Upgrades are part of availability: ISSU upgrades a Catalyst 9400, 9500 or 9600 while it keeps forwarding; Graceful Insertion and Removal (GIR) raises routing and gateway metrics so traffic leaves a device before maintenance.

<!-- section: fhrp | objectives: 1.1.2 -->
## First hop redundancy protocols

Where the default gateway lives on two separate devices (traditional Layer 2 access), an FHRP gives the hosts one virtual IP address and one virtual MAC address shared by the gateways, so a gateway can fail without reconfiguring the hosts.

| Protocol | Standard | Forwarding |
| --- | --- | --- |
| HSRP | Cisco | One active gateway per group; the standby takes over; preemption off by default |
| VRRP | IETF (VRRPv3, RFC 5798) | One master per group; backups take over; preemption on by default |
| GLBP | Cisco | Load-balances hosts across several gateways of one group |

Cisco's design notes: HSRP and VRRP send each VLAN's traffic up one uplink, so spreading load needs several groups with different active gateways; GLBP uses more uplinks but only in a non-looped topology; and every FHRP needs timer tuning for sub-second convergence, at a CPU cost. Configuration, priorities and tracking are in chapter 38.

> **Exam trap.** An FHRP protects the **first hop** only. It does nothing for a failed supervisor inside one chassis (that is SSO) or for routing neighbors flushing routes during a restart (that is NSF).

<!-- section: sso-nsf | objectives: 1.1.2 -->
## Stateful switchover and nonstop forwarding

**SSO** synchronizes configuration and protocol state from the active supervisor (or active switch of a stack or StackWise Virtual pair) to the standby, which starts fully initialized and takes over in sub-second time. Layer 2 sessions continue, but routing protocols run only on the active route processor: after a switchover the new active must rebuild its routing information, and its neighbors would normally see the restart and flap their routes.

**NSF** fixes that. Cisco Express Forwarding keeps forwarding with the FIB synchronized to the standby, while the routing protocols (OSPF, EIGRP, BGP) rebuild their tables with the help of their neighbors. Stale entries are removed once routing has converged.

| Term | Meaning |
| --- | --- |
| NSF-capable | The restarting device: configured for NSF, rebuilds routes from its neighbors |
| NSF-aware (helper) | A neighbor that keeps the restarting device's routes and helps it resynchronize; on by default for OSPF and EIGRP, off by default for BGP |

Configuring SSO on a Catalyst 9000 with two supervisors (the standby reloads and comes up in SSO mode):

```text
DSW1(config)# redundancy
DSW1(config-red)# mode sso
DSW1(config-red)# end
DSW1# show redundancy states
```

OSPF NSF capability, Cisco or IETF format (`restart-interval` 1–1800 seconds, default 120):

```text
DSW1(config)# router ospf 1
DSW1(config-router)# nsf ietf restart-interval 60
```

Reading `show redundancy states` on a chassis whose standby supervisor is missing:

```text
DSW1# show redundancy states
my state = 13 -ACTIVE
peer state = 1 -DISABLED
Mode = Simplex
Unit = Primary
Unit ID = 3
Redundancy Mode (Operational) = Non-redundant
Redundancy Mode (Configured) = sso
Redundancy State = Non Redundant
Maintenance Mode = Disabled
Manual Swact = disabled (system is simplex (no peer unit))
Communications = Down Reason: Simplex mode
```

SSO is configured but not operational: there is no peer, so no switchover is possible (`Manual Swact = disabled`).

Restrictions from the Catalyst 9400 NSF/SSO guide: NSF requires SSO; both supervisors must run the same IOS XE image or a switchover can cause an outage; every Layer 3 neighbor must be NSF-aware or NSF-capable (an OSPF NSF-capable device disables NSF on a segment with a non-aware neighbor); and HSRP is not supported with NSF SSO on that platform.

> **Exam trap.** SSO without NSF still loses routed traffic during reconvergence, because the new active must rebuild its routing tables and neighbors tear down their adjacencies. "No routing flap after a supervisor failure" requires NSF on the device and NSF awareness on its neighbors.

<!-- section: key-points -->
## Key points

- Two-tier = collapsed core (distribution also hosts services, WAN and internet edge); three-tier adds a Layer 3 core, recommended beyond three distribution blocks.
- Core: N × 2 links instead of N × (N − 1) / 2 for a full mesh of distribution blocks.
- Routed access: no spanning tree on uplinks, but one VLAN per closet. Simplified distribution (StackWise Virtual + MEC): all uplinks forward, no FHRP needed.
- Fabrics are overlays: SD-Access (LISP + VXLAN + TrustSec), BGP EVPN VXLAN, spine-leaf in the data center.
- NIST: SaaS, PaaS, IaaS; private, community, public, hybrid. Cloud-hosted SD-WAN control needs internet reachability.
- EtherChannel up to 8 links; StackWise up to 8 switches; StackWise Virtual = 2 switches joined by the SVL.
- HSRP (Cisco, preemption off), VRRP (RFC 5798, preemption on), GLBP (load balancing).
- `redundancy` / `mode sso`; `show redundancy states`; NSF-capable restarts, NSF-aware helps; OSPF `nsf cisco` or `nsf ietf`.
