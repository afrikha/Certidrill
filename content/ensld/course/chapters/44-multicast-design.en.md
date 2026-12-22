Multicast sends one copy of a stream over each link, whatever the number of receivers. The price is state in every router and a tree that must be built, protected and explained to the team. Most of the design is one question: who knows the source, the receiver or the network? The answer decides whether you need a rendezvous point at all.

<!-- section: trees | objectives: 4.4.1 -->
## Source trees and shared trees

| | Source tree (SPT) | Shared tree (RPT) |
|---|---|---|
| State | (S,G): one entry per source and group | `(*,G)`: one entry per group |
| Root | First-hop router of the source | Rendezvous point (RP) |
| Path | Shortest from the source | Through the RP, possibly a detour |
| Strength | Lowest delay; traffic spread over the network | Little state; receivers need not know sources |
| Weakness | State grows with sources × groups | RP position matters; links near the RP concentrate traffic |
| Used by | SSM; PIM sparse mode after the switchover | PIM sparse mode at the start; bidirectional PIM always |

**PIM sparse mode (any-source multicast, ASM)** uses both. The receiver joins the shared tree. The source's first-hop router registers with the RP. Then, by default, the last-hop router switches to the source tree as soon as the first packet arrives. In a normal design, the RP is therefore a **meeting place**, not a permanent forwarding point. **Dense mode** needs no RP but floods each stream, prunes, and repeats: avoid it over a WAN.

You can keep traffic on the shared tree (`ip pim spt-threshold infinity`), for all groups or a list of them, to save state on the last-hop routers. The RP still learns each source and normally joins its tree. The cost: the RP becomes part of the data path, for delay, capacity **and** availability. With the default behavior, established streams on the source tree survive the loss of the RP, and only new sources or receivers wait.

<!-- section: rpf | objectives: 4.4.1 -->
## RPF ties multicast to unicast routing

A router accepts a multicast packet only from the interface that its unicast routing would use to go **back** to the root: the source for (S,G), the RP for `(*,G)`. Reverse path forwarding (RPF) prevents loops, and it creates most multicast design faults:

| Design situation | Result | Answer |
|---|---|---|
| PIM enabled on some links only, unicast uses all | RPF points to a link without PIM: stream dropped | Enable PIM on every link that can be a best path, backups included |
| Unicast over a tunnel, multicast expected on the physical link, or the reverse | RPF failure | Make both follow the same path, or add a static multicast route |
| No route to an external source | No RPF interface | Import the route, or translate the source with service reflection |
| Path change after a failure | Tree rebuilt after unicast converges | Tune unicast first: multicast is never faster |

At Layer 2, **IGMP snooping** limits a stream to interested ports. It learns from the answers to IGMP queries, normally sent by a PIM router. In a VLAN with **no** multicast router, no one asks, so enable a snooping querier; otherwise group membership expires. Only the last 23 bits of a group enter its MAC address, so 239.10.20.1 and 239.138.20.1 share one.

With several routers on a segment, the PIM **designated router** joins the trees for the hosts: highest DR priority, then highest address. By default it [ignores HSRP](https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-multicast/b-ip-multicast/m_imc_hsrp_aware.html), so align the two roles.

> **Exam trap.** Changing an IGP cost moves multicast as well: it changes the RPF interface. An answer that "tunes PIM metrics" on sparse mode is wrong; PIM reads the unicast table.

<!-- section: rp-design | objectives: 4.4.1, 4.5.1 -->
## Rendezvous point design

**Where?** With the default switch to the source tree, the position isn't critical: choose stable, well-connected core routers. If traffic stays on the shared tree, place the RP near the sources or on the main path between sources and receivers.

**How do routers learn it?**

| Method | Strength | Limits |
|---|---|---|
| Static address | Predictable, easy to audit | Every router configured; no failover by itself |
| Auto-RP | Dynamic; can be scoped by TTL | Cisco only; its own groups need the listener function, or sparse-dense mode, which floods any group without an RP |
| Bootstrap router (BSR) | Standard, multivendor, dynamic | No scoping by TTL, only a domain border (`ip pim bsr-border`); failover depends on timers (RP holdtime 150 s by default) |
| **Static address + Anycast RP** | Predictable **and** redundant | MSDP between the RPs in IPv4 |

Cisco doesn't support Auto-RP and BSR together in one network.

**Anycast RP** ([RFC 3446](https://www.rfc-editor.org/rfc/rfc3446.txt)) gives the same loopback address to two or more RPs. Unicast routing leads each source and receiver to the nearest one, so load is shared and failover takes the time of IGP convergence. But a source registered at RP1 is unknown to RP2: **MSDP** between the RPs shares the active sources. Design rules:

```text
interface Loopback0
 ip address 10.255.0.1 255.255.255.255
interface Loopback1
 description Anycast RP address, identical on both RPs
 ip address 10.255.255.1 255.255.255.255
 ip pim sparse-mode
ip pim rp-address 10.255.255.1
ip msdp peer 10.255.0.2 connect-source Loopback0
ip msdp originator-id Loopback0
```

- MSDP peers use their **unique** addresses, never the shared one, and announce themselves with it.
- The shared address must not become the router ID of OSPF or BGP: duplicate IDs break adjacencies.
- With three RPs or more, a mesh group limits the flooding of source announcements.
- MSDP exists for IPv4 only. For IPv6, use PIM Anycast RP, which copies register messages between the RPs. IPv6 can also carry the address of a single RP inside the group address (*embedded RP*).

**Failure mode.** Without MSDP, everything seems to work until a source and a receiver choose different RPs: some receivers hear nothing.

> **Exam trap.** "Two RPs with the same address" is only half of the design. The other half is MSDP, or PIM Anycast RP. A single static RP with "a second static RP on other routers" splits the domain.

<!-- section: ssm-bidir | objectives: 4.5.1 -->
## SSM and bidirectional PIM: two ways to simplify

**Source Specific Multicast (SSM)** lets the receiver name the source. The last-hop router joins the source tree directly. No RP, no register, no MSDP, no shared tree. The reserved IPv4 range is 232.0.0.0/8.

- *Meets:* one-to-many streams with known sources; protection against unwanted sources, because routers forward only requested sources; reuse of the same group by different sources. But [IGMP snooping filters by group only](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9300_cg/configuring_ssm.html): inside a VLAN, sources that share a group mix.
- *Limits:* applications and hosts must support IGMPv3 (MLDv2 for IPv6), and the application must know the source address. Older snooping switches may not recognize IGMPv3, and an old application that uses 232.0.0.0/8 without naming a source stops working (without SSM mapping). State grows with the number of sources.
- *Transition:* in a sparse mode network, only the last-hop routers need SSM support. For hosts with IGMPv2 only, [SSM mapping](https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-multicast/b-ip-multicast/m_imc_ssm_map-0.html) on the last-hop router supplies the source, from a static list or from DNS.
- *Cost:* source redundancy. Either the application joins two source addresses, or two sources share one address and each router joins the nearest. The second asks nothing of the application, but it is only a [warm standby](https://www.rfc-editor.org/rfc/rfc9856.html): one copy, with a loss during failover.

[RFC 8815](https://www.rfc-editor.org/rfc/rfc8815.txt) recommends ending the use of ASM **between** domains and prefers SSM inside a domain where applications allow it.

**Bidirectional PIM** serves many-to-many applications. All traffic stays on one shared tree and flows in both directions. Routers keep one `(*,G)` entry whatever the number of senders.

- *Meets:* hundreds of participants who all send and receive: trading, collaboration, sensors.
- *Limits:* never the shortest path; every router of the domain must support it; traffic flows towards the RP **even with no receiver**.
- *RP redundancy:* MSDP doesn't apply, because no source is ever registered. The RP is only a routable address, which need not belong to a router. Redundancy comes from routing: several routers on the subnet of that address, or a "phantom RP", where two routers announce it with different prefix lengths. Check the platform: some Catalyst 9000 guides exclude the phantom RP, and some models lack bidirectional PIM.

| Requirement | Choice | Why not the others |
|---|---|---|
| Few known sources, thousands of receivers, IGMPv3 | SSM | An RP adds a component that does nothing |
| Any member sends and receives, 500 members | Bidirectional PIM | ASM and SSM create 500 (S,G) entries per group |
| Sources unknown to receivers, legacy applications | ASM with Anycast RP | SSM needs the source; bidirectional gives longer paths |
| Many-to-many over SD-WAN or DMVPN | ASM, after a state calculation | Bidirectional PIM isn't supported there (chapters 32 and 35) |

> **Exam trap.** Any answer that adds an RP, MSDP or registers to SSM is wrong. Any answer that protects a bidirectional RP with MSDP is wrong as well.

<!-- section: msdp-interdomain | objectives: 4.5.1 -->
## Between domains: MSDP or SSM

Two organizations rarely accept the same RP: each wants to control its own sources and to keep working alone. With ASM, each domain keeps its RP, and MSDP announces active sources from RP to RP. The stream itself then follows a source tree, so the receiving domain also needs a **unicast or multicast route to the source**.

Cost and risks of MSDP:

- **State.** Every active source is announced again every minute. A burst of false sources fills memory: set [SA limits](https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-multicast/b-ip-multicast/m_imc_msdp_im_pim_sim.html) on every peer.
- **Leaks.** Filter private groups (239.0.0.0/8), private sources and the SSM range at the border, never between the Anycast RPs of one domain. Add a multicast boundary on the interface that permits the exchanged groups. Between your own sites, a boundary keeps 239.255.0.0/16 (local scope) inside each one.
- **RPF of announcements.** With several peers, MSDP checks them against BGP paths. A stub site with one peer, or a default peer, avoids that dependency. Several default peers without a prefix list work one at a time.

If both sides control the application, SSM removes all of this: receivers join the remote source directly.

<!-- section: service-reflection | objectives: 4.5.1 -->
## Multicast service reflection

Sometimes neither addresses nor routing can be shared: the partner's group overlaps with yours, its source addresses have no route in your network, or it delivers unicast. [Service reflection](https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-multicast/b-ip-multicast/m_imc_service_reflect-0.html) ends the external stream on a border router and re-originates it inside with addresses that you choose. It works like NAT for multicast.

A virtual interface (`Vif1`) joins the external group by static membership and becomes the **new source**, which the border router registers with the internal RP. Its subnet is announced in your IGP, so the RPF check succeeds everywhere without importing any external route.

| Translation | Use |
|---|---|
| Multicast to multicast | Overlapping groups; market data; logical separation of two networks |
| Multicast to unicast | A segment or cloud receiver without multicast |
| Unicast to multicast | A feed delivered as unicast, distributed inside to many receivers |

Limits: only IP addresses are translated, not IGMP or PIM messages; one Vif per VRF; the translating router carries the whole stream. For redundancy, receive the feed at two border routers, each with its own translated source or group, and let the application choose. Two reflectors that send the same addresses give one copy, from the nearest: a warm standby, with a loss during failover.

> **Exam trap.** MSDP announces sources but doesn't change addresses. If the stem mentions **overlapping groups** or source addresses, or "no external routes may enter the IGP", MSDP fails and service reflection answers.

<!-- section: worked-example | objectives: 4.4.1, 4.5.1 -->
## Worked example: a commodity broker

**Requirements.** (1) Live market video from two studios to 4,000 PCs with IGMPv3; other senders must not be able to inject into it. (2) 600 dealer stations on one campus send and receive prices in the same groups; core routers must hold minimal state; all of them support every PIM mode. (3) An exchange delivers a feed on 239.10.0.0/16, already used internally; its source prefixes must not enter the IGP. (4) An older alarm application with unknown sources must survive the loss of one RP.

| Service | Choice | Why the alternatives fail |
|---|---|---|
| Video | SSM, players join both studio addresses | ASM accepts any sender; bidirectional too |
| Dealer prices | Bidirectional PIM, redundant RP address | ASM or SSM: 600 (S,G) entries per group |
| Exchange feed | Service reflection at two border routers, into a free range | MSDP keeps the overlap and needs routes to the source |
| Alarms | ASM with two Anycast RPs and MSDP | A single RP fails the last requirement; SSM needs known sources |

**Accepted cost.** Three modes share one network, separated by group range: 232.0.0.0/8 for SSM, one block for bidirectional, one for ASM. Every router must have the same mapping, or a group works in one building and floods or stops in another. A smaller team might refuse this and run ASM with Anycast RP for services 2 and 4, at the price of state in the core.

<!-- section: key-points -->
## Key points

- Source tree: optimal path, more state. Shared tree: one entry, detour through the RP.
- RPF follows unicast: PIM on every possible best path, and routes to every source.
- Anycast RP needs unique MSDP addresses plus one shared address; failover follows the IGP.
- SSM: known sources, IGMPv3, no RP. Bidirectional PIM: many-to-many, `(*,G)` only, RP redundancy by routing.
- MSDP joins ASM domains, with filters and SA limits; SSM is preferred between domains.
- Service reflection translates groups and sources at the border: overlap, no external routes, unicast delivery.
