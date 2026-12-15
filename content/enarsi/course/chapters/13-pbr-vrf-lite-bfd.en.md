Three tools change or protect the normal routing decision. Policy-based routing (PBR) forwards selected packets by policy instead of by destination. VRF-Lite splits one router into several routing tables without MPLS. Bidirectional Forwarding Detection (BFD) detects a failed path in milliseconds and tells the routing protocols. ENARSI asks you to **configure and verify** PBR (1.6) and VRF-Lite (1.7), so expect the missing command, the wrong keyword or the verification command, and to **describe** BFD (1.8): its operation, timers, modes and clients. ENCOR introduced PBR and VRF-lite; this chapter goes deeper into their behaviour on IOS XE routers.

<!-- section: pbr-behavior | objectives: 1.6.1 -->
## How policy-based routing decides

PBR passes packets **received** on an interface through a route map before the routing table is used. `ip policy route-map NAME` enables it on that interface; packets the router itself generates are not policy-routed unless `ip local policy route-map NAME` is configured globally.

| Route map result | What happens to the packet |
| --- | --- |
| `permit` entry, all its `match` clauses true | Policy-routed with the entry's `set` clauses |
| `deny` entry matches | Not policy-routed: normal destination-based forwarding, no further entries examined |
| ACL of `match ip address` denies the packet | That entry does not match; the next entry is evaluated |
| No entry matches (implicit deny) | Normal destination-based forwarding |
| Entry without `match` | Matches every packet |

PBR never drops a packet by itself: a "deny" means "route normally". Match clauses: `match ip address` (standard or extended ACL) and `match length` (minimum and maximum packet size).

This table follows the IOS XE 17 router PBR guide. Cisco's Catalyst 9300 guide describes the switch differently: a logical OR across the `match` commands of an entry, and after a deny decision, processing moves on to the next sequence. When a stem names a switch and depends on how several `match` commands combine or on what follows a `deny` entry, the platform decides; router stems follow the table.

The `set` clauses are evaluated in this order:

| Order | Clause | Behaviour |
| --- | --- | --- |
| 1 | `set ip next-hop 10.255.1.2` | Policy first: if the next hop (an adjacent router) is usable, the packet goes there; otherwise normal routing |
| 2 | `set interface` | Policy first, with an output interface |
| 3 | `set ip default next-hop 10.255.1.2` | Routing table first: used only if the router has **no explicit route** to the destination |
| 4 | `set default interface` | Same as 3 with an output interface; Cisco's example uses `set default interface null 0` to discard packets without an explicit route |

A default route does not count as an explicit route. In Cisco's tech note on these commands, a router with only a default route toward the destination still policy-routes the packets with `set ip default next-hop`; `debug ip policy` shows `policy routed`. When the destination has a specific route, the same debug shows `policy rejected -- normal forwarding`.

Useful options on routers: `set ip next-hop recursive 10.3.3.3` (next hop not adjacent, resolved through the routing table) and `set ip next-hop verify-availability 10.255.1.2 10 track 1` (next hop used only while track object 1 is up; IP SLA tracking is in chapter 44). Catalyst 9000 switches are stricter: only `set ip next-hop` with an adjacent next hop, no `recursive` or `verify-availability`, no `set interface` or `set default` clauses, and PBR and NAT cannot share an interface. Fragmented packets are not policy-routed on these switches.

> **Exam trap.** `set ip default next-hop` looks like "the next hop by default", but it is the *fallback*: if the routing table has a specific route to the destination, the policy is ignored. When the requirement says "always send this traffic to X while X is reachable", the answer is `set ip next-hop`.

<!-- section: pbr-config | objectives: 1.6.1 -->
## Configuring and verifying PBR

Requirement: replication traffic from 10.1.20.0/24 to the disaster-recovery site 172.20.0.0/16 must use the MPLS link (next hop 10.255.1.2) while track object 1 reports it up; all other traffic follows the routing table. The servers are on R1's Gi0/0/2.

```text
R1(config)# ip access-list extended REPL
R1(config-ext-nacl)# permit ip 10.1.20.0 0.0.0.255 172.20.0.0 0.0.255.255
R1(config-ext-nacl)# exit
R1(config)# route-map PBR-REPL permit 10
R1(config-route-map)# match ip address REPL
R1(config-route-map)# set ip next-hop verify-availability 10.255.1.2 10 track 1
R1(config-route-map)# exit
R1(config)# interface GigabitEthernet0/0/2
R1(config-if)# ip policy route-map PBR-REPL
```

| Command | Shows |
| --- | --- |
| `show ip policy` | Which interface uses which route map |
| `show route-map PBR-REPL` | Entries, match and set clauses |
| `show ip local policy` | The route map used for locally generated traffic, if any |
| `debug ip policy` | Per packet: `policy match`, then `policy routed` or `policy rejected -- normal forwarding` |

For IPv6, the same model uses `ipv6 policy route-map` on the interface, an IPv6 ACL in `match ipv6 address` and `set ipv6 next-hop`.

| Symptom | Cause |
| --- | --- |
| Traffic from the LAN is not policy-routed | Route map attached to the WAN interface: PBR acts on packets entering the interface |
| Pings from R1 itself ignore the policy | Local traffic needs `ip local policy route-map` |
| `set ip default next-hop` never used | A specific route to the destination exists |
| Policy-routed traffic lost when the MPLS link fails | `set ip next-hop` without `verify-availability` and tracking, while the next hop still looks usable (for example an Ethernet link that stays up while the far end fails) |
| Some matching hosts are not policy-routed | The ACL denies them, so the entry does not match |

<!-- section: vrf-lite-config | objectives: 1.7.1 -->
## Configuring VRF-Lite

A VRF is a separate routing and forwarding table with its own interfaces. VRF-Lite uses VRFs without MPLS: each link carries one subinterface (or SVI) per VRF, and each VRF runs its own routing. A Layer 3 interface belongs to one VRF at a time, and addresses may overlap between VRFs. If a destination is not in the VRF's table, the packet is dropped: there is no fallback to the global table.

```text
R1(config)# vrf definition RED
R1(config-vrf)# rd 65000:1
R1(config-vrf)# address-family ipv4
R1(config-vrf-af)# exit
R1(config-vrf)# exit
R1(config)# interface GigabitEthernet0/0/0.101
R1(config-subif)# encapsulation dot1Q 101
R1(config-subif)# vrf forwarding RED
R1(config-subif)# ip address 10.0.101.1 255.255.255.252
```

| Rule | Consequence |
| --- | --- |
| `vrf forwarding` removes every IPv4 and IPv6 address already on the interface | Enter it before `ip address`, or re-enter the address |
| `address-family ipv6` under `vrf definition` is mandatory for IPv6 in the VRF | Without it, IPv6 is not routed in the VRF |
| `route-target` statements act only if BGP runs | They do nothing in a VRF-Lite design without BGP |
| `ip vrf NAME` with `ip vrf forwarding` is the older IPv4-only syntax | `vrf definition` with `vrf forwarding` is the multiprotocol one |
| On Catalyst switches, VRF interfaces must be Layer 3 (routed port or SVI) and share the Layer 3 TCAM | `maximum routes` limits one VRF |

<!-- section: vrf-lite-routing | objectives: 1.7.1 -->
## Routing in a VRF and verifying it

Every routing source must name the VRF; without it, it belongs to the global table.

| Source | IOS XE syntax |
| --- | --- |
| Static | `ip route vrf RED 10.50.0.0 255.255.0.0 10.0.101.2` |
| OSPF | `router ospf 101 vrf RED` (one process per VRF) |
| EIGRP named mode | `address-family ipv4 unicast vrf BLUE autonomous-system 200` under `router eigrp NAME` |
| BGP | `address-family ipv4 vrf RED` under `router bgp 65000`, with `neighbor ... remote-as` and `neighbor ... activate` inside it |

**OSPF and `capability vrf-lite`.** An OSPF process bound to a VRF runs the provider edge (PE) checks used in MPLS VPNs, which prevent loops when a PE redistributes between OSPF and BGP. On a router that is not a PE (VRF-Lite, no BGP), these checks can keep routes out of the VRF table. `capability vrf-lite` under `router ospf 101 vrf RED` (disabled by default, effective only on a VRF-bound process) suppresses them. `show ip ospf 101` on a router still behaving as a PE shows `Connected to MPLS VPN Superbackbone`; with `capability vrf-lite`, that line is absent.

**Leaking to the global table.** A static route can point from a VRF to a next hop in the global table with the `global` keyword, typically toward an Internet gateway: `ip route vrf RED 0.0.0.0 0.0.0.0 203.0.113.1 global`. The return traffic also needs a route in the global table toward the VRF's subnets.

| Verification | Shows |
| --- | --- |
| `show vrf` | VRFs, default RD, protocols, interfaces |
| `show ip route vrf RED` | The VRF's routing table |
| `show ip protocols vrf RED` | Routing processes of the VRF |
| `show ip arp vrf RED` | ARP entries of the VRF's interfaces |
| `ping vrf RED 10.50.1.1`, `traceroute vrf RED 10.50.1.1` | Reachability inside the VRF |

> **Exam trap.** `show ip route`, `ping` and `ip route` without `vrf` use the global table. A ping that fails from R1 while the VRF's hosts work usually lacks `vrf RED`. Likewise an OSPF process without `vrf RED` never forms an adjacency over RED's subinterfaces, even when its `network` statement matches their addresses.

<!-- section: bfd-operation | objectives: 1.8.1 -->
## How BFD works

Routing protocols detect a dead neighbor only when their hold or dead timer expires: seconds. BFD (RFC 5880) is a lightweight hello protocol that detects faults in the bidirectional path between two forwarding engines in milliseconds, independently of the media and the routing protocol.

| Property | Value |
| --- | --- |
| Discovery | None: a client (OSPF, EIGRP, BGP, static, HSRP) tells BFD which neighbor to monitor |
| Mode used by Cisco | Asynchronous: both peers send control packets periodically; BFD must be configured on both |
| Session setup | Three-way handshake; states AdminDown, Down, Init, Up; while not Up, packets are sent at one second or slower |
| Transport | UDP 3784 for single-hop control packets, 3785 for echo packets, 4784 for multihop control packets; single-hop packets sent and checked with TTL 255 |
| Version | Version 1 by default on IOS XE, interoperates with version 0 |
| Timers | `bfd interval 50 min_rx 50 multiplier 3` on the interface: transmit interval and minimum receive interval 50 to 999 ms, multiplier 3 to 50 |
| Detection time | The multiplier received from the peer × the agreed interval: 3 × 50 ms = 150 ms |
| Echo function | Enabled by default on IOS XE: echo packets are looped back by the neighbor's forwarding plane without involving its BFD process, which tests the forwarding path and lets control packets slow down (`bfd slow-timers`, 1000 ms by default). ICMP redirects must be disabled; echo is never used over multiple hops |
| Action on failure | BFD only reports the failure; the client protocol tears down the neighbor and reroutes |

The agreed interval is the slower of the local minimum receive interval and the peer's desired transmit interval, so a fast setting on one side only does not speed up detection.

<!-- section: bfd-clients | objectives: 1.8.1 -->
## BFD clients and restrictions

| Client | IOS XE command |
| --- | --- |
| OSPF, all interfaces | `bfd all-interfaces` under `router ospf` (optional `strict-mode`: the adjacency waits for the BFD session) |
| OSPF, one interface | `ip ospf bfd` on the interface (`ip ospf bfd disable` excludes an interface after `bfd all-interfaces`) |
| EIGRP (classic) | `bfd all-interfaces` or `bfd interface GigabitEthernet0/0/0` under `router eigrp 100` |
| BGP | `neighbor 192.0.2.2 fall-over bfd` (optionally `multi-hop`) |
| Static route | `ip route static bfd GigabitEthernet0/0/1 198.51.100.1`, then the `ip route` itself: the route is unreachable unless its BFD session is up |
| HSRP | `standby bfd` on the interface |

```text
R1(config)# interface GigabitEthernet0/0/0
R1(config-if)# bfd interval 50 min_rx 50 multiplier 3
R1(config-if)# exit
R1(config)# router ospf 1
R1(config-router)# bfd all-interfaces
```

Restrictions and behaviours tested in stems:

- CEF and IP routing must be enabled; BFD packets fall into `class-default` of QoS policies, so they need bandwidth there.
- An ACL entry with the `log` keyword on a BFD-enabled interface brings the BFD session down.
- Echo mode and uRPF on the same interface make sessions flap.
- On a broadcast segment, OSPF creates BFD sessions only with the DR and the BDR.
- `show bfd neighbors` lists each session with its local and neighbor addresses, local and remote discriminators (LD/RD), state and interface; `show bfd neighbors details` adds the negotiated intervals, the multiplier and the registered client protocols.

> **Exam tip.** BFD does not replace routing hellos: OSPF, EIGRP and BGP still form adjacencies with their own packets. BFD only shortens failure detection, and only for neighbors whose clients registered with it and whose interfaces have BFD timers.

<!-- section: key-points -->
## Key points

- PBR acts on packets entering the interface (`ip policy route-map`); local traffic needs `ip local policy route-map`. No match or `deny` = normal routing; PBR never drops by itself.
- Set order: `ip next-hop`, `interface`, `ip default next-hop`, `default interface`. The default forms apply only without an explicit route; a default route is not explicit. `verify-availability` with `track` protects against a dead next hop.
- VRF-Lite: `vrf definition` + `rd` + `address-family`; `vrf forwarding` before `ip address`; bind every routing source to the VRF; verify with `vrf` in every command. `capability vrf-lite` suppresses PE checks for OSPF in a VRF on a non-PE router. `global` lets a VRF static route use a global next hop.
- BFD: asynchronous mode, no discovery, detection = peer multiplier × agreed interval (50 ms × 3 = 150 ms), echo on by default (not multihop), UDP 3784/3785/4784. Clients: OSPF and EIGRP `bfd all-interfaces`, BGP `fall-over bfd`, `ip route static bfd`, `standby bfd`.
