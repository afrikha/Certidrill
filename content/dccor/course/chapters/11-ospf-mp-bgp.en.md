In a data center, OSPF (or IS-IS, or eBGP) builds the **underlay** that carries the loopbacks of leaf and spine switches, and MP-BGP carries the **overlay**: the L2VPN EVPN routes of a VXLAN fabric, tenant and IPv6 prefixes. NX-OS keeps the protocol theory of IOS but has its own CLI: features are enabled first, interfaces join OSPF from interface mode, and each BGP address family is activated under each neighbor. This chapter covers objectives 1.1.a (OSPFv2 and OSPFv3) and 1.1.b (MP-BGP) on Nexus 9000 switches running NX-OS 10.6(x). Topology used throughout:

```text
          SPINE-1 (lo0 10.0.0.1)          SPINE-2 (lo0 10.0.0.2)
             |            \               /            |
             |             \_____   _____/             |
             |                   \ /                   |
          LEAF-1 (lo0 10.0.0.11)          LEAF-2 (lo0 10.0.0.12)
Leaf-spine links: /31, MTU 9216, OSPF instance UNDERLAY, area 0.0.0.0
BGP: AS 65001, iBGP between loopbacks, SPINE-1 and SPINE-2 are route reflectors
```

<!-- section: nxos-ospf-model | objectives: 1.1.1 -->
## How OSPFv2 is configured on NX-OS

Four habits from IOS fail on NX-OS:

1. **The feature is off by default**: enter `feature ospf` first. `no feature ospf` removes the feature **and all its configuration**.
2. **The process has an instance tag**, any local string (`router ospf UNDERLAY`, `router ospf 201`) that neighbors need not match.
3. **Interfaces join from interface mode**: `ip router ospf <instance-tag> area <area-id>`. A `network ... area` command under the process is refused with an error. Areas are displayed in dotted decimal (`0.0.0.10`).
4. **`no router ospf <tag>` leaves the interface commands in place**: remove the `ip router ospf` lines yourself.

OSPF runs on an interface only once it has a valid IP address, and the process needs a router ID (configured, or taken from an address such as a loopback).

| Parameter (OSPFv2, NX-OS 10.6) | Default | Command to change it |
| --- | --- | --- |
| Feature | Disabled | `feature ospf` |
| Administrative distance | 110 | `distance` (1–255), router mode |
| Hello / dead interval | 10 s / 40 s (dead = 4 × hello) | `ip ospf hello-interval`, `ip ospf dead-interval` |
| Reference bandwidth for cost | **40 Gb/s** | Per interface: `ip ospf cost` (1–65535) |
| Equal-cost paths installed | 8 (range 1–16) | `maximum-paths` |
| DR priority | 1 (0–255) | `ip ospf priority` |
| MTU check | A neighbor with a different MTU does not become adjacent | `ip ospf mtu-ignore` |
| Graceful restart grace period | 60 s | Router mode |
| Discard route for summaries | Enabled, administrative distance 220 | Router mode |
| RFC behavior | RFC 2328 | `rfc1583compatibility` if some routers support only RFC 1583 |

Cost = reference bandwidth / interface bandwidth: a 10-Gbps link costs 4, a 40-Gbps link costs 1, and a 100-Gbps link cannot go below 1 either, so set `ip ospf cost` to tell them apart. IOS uses a 100-Mbps reference, so mixed domains compute different costs for the same link.

`passive-interface default` (router mode) makes every interface passive; `ip ospf passive-interface` (interface mode) overrides it, and `default ip ospf passive-interface` returns to the router setting.

> **Exam trap.** An option that configures `network 10.1.1.0 0.0.0.1 area 0` under `router ospf` is IOS syntax. On NX-OS the correct answer adds `ip router ospf <tag> area <id>` to the interface, and only after `feature ospf`.

<!-- section: ospf-underlay | objectives: 1.1.1 -->
## OSPF as a leaf-spine underlay

Cisco's VXLAN guide recommends a simple IGP (OSPF or IS-IS) between VTEP loopbacks and iBGP for the overlay, with three OSPF rules:

- **Point-to-point** network type on both ends of each leaf-spine link: no DR/BDR election, no type 2 network LSA.
- **/31** addressing or **IP unnumbered** (borrowing a loopback). Only one unnumbered link is supported between a given leaf and spine: bundle parallel links into a Layer 3 port channel, and do not mix numbered and unnumbered links in one ECMP set.
- **Same MTU** on both ends (9216 bytes leaves room for VXLAN headers); a mismatch blocks the adjacency.

Configuration of LEAF-1 (SPINE-1 mirrors it with 10.1.1.0/31):

```text
LEAF-1(config)# feature ospf
LEAF-1(config)# router ospf UNDERLAY
LEAF-1(config-router)# router-id 10.0.0.11
LEAF-1(config-router)# exit
LEAF-1(config)# interface loopback0
LEAF-1(config-if)# ip address 10.0.0.11/32
LEAF-1(config-if)# ip router ospf UNDERLAY area 0.0.0.0
LEAF-1(config-if)# exit
LEAF-1(config)# interface ethernet1/49
LEAF-1(config-if)# description to SPINE-1
LEAF-1(config-if)# no switchport
LEAF-1(config-if)# mtu 9216
LEAF-1(config-if)# ip address 10.1.1.1/31
LEAF-1(config-if)# ip ospf network point-to-point
LEAF-1(config-if)# ip router ospf UNDERLAY area 0.0.0.0
LEAF-1(config-if)# no shutdown
```

The unnumbered variant replaces `ip address 10.1.1.1/31` with `ip unnumbered loopback0` and keeps `ip ospf network point-to-point`.

```text
LEAF-1# show ip ospf neighbors
OSPF Process ID UNDERLAY VRF default
Total number of neighbors: 2
Neighbor ID     Pri State            Up Time  Address         Interface
10.0.0.1          1 FULL/ -          06:18:32 10.1.1.0        Eth1/49
10.0.0.2          1 FULL/ -          06:18:29 10.1.1.2        Eth1/50
```

`FULL/ -` means a full adjacency with no DR role, as expected on a point-to-point link. `show ip ospf interface` shows `State P2P, Network type P2P, cost 4` on a 10-Gbps uplink, and `show ip ospf` shows `Reference Bandwidth is 40000 Mbps`.

| Symptom | Likely cause |
| --- | --- |
| `router ospf` rejected | `feature ospf` missing |
| No neighbor | Area, subnet, timers, authentication or passive setting differ; no `ip router ospf` on the interface |
| Stuck in ExStart or Exchange | MTU mismatch |
| `FULL/DR` or `FULL/BDR` on a fabric link | Network type still broadcast |
| One uplink carries all traffic | Unequal costs or `maximum-paths` lowered |

> **Exam tip.** OSPF hello and dead timers are left at their defaults on NX-OS. For sub-second failure detection, Cisco recommends BFD with OSPF rather than aggressive timers, which flap adjacencies and load the CPU.

<!-- section: ospf-areas-redistribution | objectives: 1.1.1 -->
## Areas, summarization and redistribution

Multi-area OSPF works as on any platform: every area attaches to area 0 (directly or through a virtual link), ABRs summarize between areas, ASBRs redistribute. The NX-OS commands, all in router mode:

| Requirement | NX-OS command | Notes |
| --- | --- | --- |
| No external (type 5) LSAs in area 10 | `area 0.0.0.10 stub` | On every router of the area; no ASBR and no virtual link inside a stub area |
| Also no inter-area summaries | `area 0.0.0.10 stub no-summary` | Totally stubby area, on the ABR |
| Redistribute into an area that blocks type 5 | `area 0.0.0.10 nssa` | Type 7 LSAs inside the NSSA; area 0 cannot be an NSSA |
| Always translate type 7 to type 5 on this ABR | `area 0.0.0.10 nssa translate type7 always` | NSSA ABR |
| Summarize area 10 toward the other areas | `area 0.0.0.10 range 10.3.0.0/16` | ABR only; prefix/length notation |
| Summarize redistributed routes | `summary-address 10.5.0.0/16` | ASBR only |
| Take a switch out of the transit path for maintenance or at boot | `max-metric router-lsa [on-startup ...]` | Remote links advertised with the maximum cost; default announce time 600 s |

When you configure a summary, NX-OS installs a **discard route** for it (administrative distance 220) to avoid loops and black holes.

**Redistribution needs a route map**: `redistribute {bgp <as> | direct | eigrp <id> | isis <id> | ospf <id> | rip <id> | static} route-map <name>`. A default route needs `default-information originate` (advertised if the RIB has one); `redistribute maximum-prefix` caps the count.

```text
LEAF-1(config)# route-map SERVICE-LOOPBACKS permit 10
LEAF-1(config-route-map)# match ip address prefix-list LO-SERVICES
LEAF-1(config-route-map)# exit
LEAF-1(config)# router ospf UNDERLAY
LEAF-1(config-router)# redistribute direct route-map SERVICE-LOOPBACKS
```

> **Exam trap.** `redistribute static` without `route-map` is incomplete on NX-OS. A missing redistributed default route points to `default-information originate`.

<!-- section: ospfv3 | objectives: 1.1.1 -->
## OSPFv3 for IPv6

OSPFv3 keeps the areas, LSA flooding, SPF and defaults of OSPFv2 (administrative distance 110, hello 10 s, dead 40 s, reference bandwidth 40 Gb/s). What changes:

- Neighbors talk over **link-local** IPv6 addresses. The router ID and the area ID stay 32-bit numbers unrelated to IPv6 addresses.
- LSAs carry prefixes as prefix and length. Two LSA types are new: the **link LSA** (type 8, link-local flooding scope: link-local address and prefixes of one link) and the **intra-area prefix LSA** (type 9, the area's prefixes).
- An **instance ID** (`ospfv3 instance`, 0–255, default 0, link-local scope) lets several OSPFv3 instances share a link; a packet whose instance ID does not match is ignored.
- Authentication and encryption use **IPsec** (RFC 4552: AH or ESP). NX-OS does not support the OSPFv3 authentication trailer of RFC 6506.

| Task | OSPFv2 | OSPFv3 |
| --- | --- | --- |
| Enable | `feature ospf` | `feature ospfv3` |
| Process | `router ospf UNDERLAY` | `router ospfv3 UNDERLAY` |
| Add an interface | `ip router ospf UNDERLAY area 0.0.0.0` | `ipv6 router ospfv3 UNDERLAY area 0.0.0.0` |
| Interface parameters | `ip ospf cost`, `ip ospf hello-interval`, `ip ospf passive-interface` | `ospfv3 cost`, `ospfv3 hello-interval`, `ospfv3 passive-interface` |
| Summaries, redistribution, default route, filter lists | Router mode | Under `address-family ipv6 unicast` in the process |
| Stub and NSSA areas | Router mode | Router mode |
| Neighbors | `show ip ospf neighbors` | `show ipv6 ospfv3 neighbors` |

```text
LEAF-1(config)# feature ospfv3
LEAF-1(config)# router ospfv3 UNDERLAY
LEAF-1(config-router)# router-id 10.0.0.11
LEAF-1(config-router)# address-family ipv6 unicast
LEAF-1(config-router-af)# exit
LEAF-1(config-router)# exit
LEAF-1(config)# interface ethernet1/49
LEAF-1(config-if)# ipv6 address 2001:db8:0:1::1/64
LEAF-1(config-if)# ipv6 router ospfv3 UNDERLAY area 0.0.0.0
```

> **Exam trap.** OSPFv3 filter lists and summaries belong under `address-family ipv6 unicast`, not directly under `router ospfv3`; stub and NSSA definitions stay at the router level.

<!-- section: bgp-address-families | objectives: 1.1.2 -->
## BGP on NX-OS and multiprotocol address families

Multiprotocol BGP (MP-BGP, RFC 4760) carries several **address families** over one session: IPv4 and IPv6 unicast, IPv4 multicast (prefixes for multicast RPF checks), L2VPN EVPN for VXLAN, and per-VRF families, each with its **own RIB**. Peers agree on families through capabilities negotiation, which every family except IPv4 requires. Multicast BGP carries RPF information, not multicast state: PIM is still needed.

NX-OS configuration modes follow the same split:

| Mode (prompt) | Entered with | What goes there |
| --- | --- | --- |
| Router (`config-router`) | `router bgp 65001` | `router-id`, neighbors, VRFs, templates |
| Global address family (`config-router-af`) | `address-family ipv4 unicast` | `network`, `redistribute ... route-map`, `maximum-paths`, aggregation |
| Neighbor (`config-router-neighbor`) | `neighbor 10.0.0.1` | `remote-as`, `update-source`, `description`, `timers`, `shutdown` |
| Neighbor address family (`config-router-neighbor-af`) | `address-family l2vpn evpn` under the neighbor | **Activates the family for that peer**; `send-community`, `route-reflector-client`, route maps, `next-hop-self` |
| VRF (`config-router-vrf`, `config-router-vrf-af`) | `vrf TENANT-A` | Per-tenant neighbors and families |

| BGP fact on NX-OS | Value |
| --- | --- |
| Feature | `feature bgp`, disabled by default |
| Administrative distance | eBGP 20, iBGP 200, locally originated 220 |
| Timers | Keepalive 60 s, hold 180 s (`timers` per neighbor, 0–3600) |
| Router ID if not configured | loopback0, else the first loopback; without any loopback, the 10.6 guide gives two rules (the first interface in the configuration, or the highest physical interface address), so configure `router-id`; without a router ID, no session starts |
| Session requirement | An address family configured **under each neighbor**: without it, the session does not come up |
| Advertising prefixes | `network` or `redistribute ... route-map` under the global address family |
| `remote-as` | An AS number, or `external` / `internal` to accept any eBGP or iBGP peer |

iBGP peers do not readvertise iBGP-learned routes to each other: use a full mesh or **route reflectors**, and peer between loopbacks (`update-source loopback0`) reachable through the IGP.

> **Exam trap.** `neighbor 10.0.0.1 remote-as 65001` alone does not bring the session up on NX-OS. The neighbor needs at least one `address-family` (for example `address-family l2vpn evpn` or `address-family ipv4 unicast`) under it.

<!-- section: mp-bgp-evpn-overlay | objectives: 1.1.2 -->
## MP-BGP for the VXLAN EVPN overlay

The **L2VPN EVPN** address family advertises MAC addresses, host IP addresses and prefixes between VTEPs (route types and VNIs: chapter 14). `nv overlay evpn` enables the EVPN control plane. In the iBGP design, all switches share one AS and the spines are route reflectors.

```text
SPINE-1(config)# nv overlay evpn
SPINE-1(config)# feature bgp
SPINE-1(config)# router bgp 65001
SPINE-1(config-router)# router-id 10.0.0.1
SPINE-1(config-router)# neighbor 10.0.0.11
SPINE-1(config-router-neighbor)# remote-as 65001
SPINE-1(config-router-neighbor)# update-source loopback0
SPINE-1(config-router-neighbor)# address-family l2vpn evpn
SPINE-1(config-router-neighbor-af)# send-community extended
SPINE-1(config-router-neighbor-af)# route-reflector-client
```

LEAF-1 has the same neighbor block toward 10.0.0.1 and 10.0.0.2, without `route-reflector-client`. EVPN route targets are extended communities, hence `send-community extended` on every EVPN neighbor (Cisco's examples also use `send-community both`).

With **eBGP** between leaves and spines, Cisco's VXLAN guide adds three spine settings:

| Setting on the spine | Why |
| --- | --- |
| `retain route-target all` under `address-family l2vpn evpn` | A spine has no local VNI importing those route targets and would otherwise not keep or readvertise the EVPN routes |
| `disable-peer-as-check` under the neighbor address family | All leaves share one AS while the spines have another: the spine must still advertise a leaf's routes to the other leaves |
| A route map with `set ip next-hop unchanged`, applied `out` | The next hop must stay the originating VTEP, not the spine |

On leaves that share an AS, routes carrying their own AS in the path can require `allowas-in`.

```text
LEAF-1# show bgp l2vpn evpn summary
BGP summary information for VRF default, address family L2VPN EVPN
BGP router identifier 10.0.0.11, local AS number 65001
BGP table version is 60, L2VPN EVPN config peers 2, capable peers 2
21 network entries and 21 paths using 2088 bytes of memory
BGP attribute entries [8/1152], BGP AS path entries [0/0]
BGP community entries [0/0], BGP clusterlist entries [1/4]

Neighbor        V    AS MsgRcvd MsgSent   TblVer  InQ OutQ Up/Down State/PfxRcd
10.0.0.1        4 65001    8570    8565       60    0    0    5d22h 6
10.0.0.2        4 65001    8566    8561       60    0    0    5d22h 6
```

"config peers 2, capable peers 2": both peers negotiated L2VPN EVPN. A number in `State/PfxRcd` is an established session and the prefixes received; a state name (`Idle`, `Active`) is a session that is not established.

> **Exam trap.** Underlay and overlay fail differently. If `show ip ospf neighbors` is fine but the EVPN session is down, check `update-source loopback0` on both sides, reachability of the remote loopback, and the address family under the neighbor. If EVPN sessions are up but remote MAC addresses are missing, check `send-community extended`, and on an eBGP spine `retain route-target all`.

<!-- section: key-points -->
## Key points

- `feature ospf`, `feature ospfv3`, `feature bgp` first; `no feature` deletes the configuration.
- OSPF interfaces: `ip router ospf <tag> area <id>` (OSPFv3: `ipv6 router ospfv3 <tag> area <id>`); no `network` command.
- OSPF defaults: distance 110, hello/dead 10/40 s, reference bandwidth 40 Gb/s, 8 ECMP paths, MTU mismatch blocks adjacency.
- Underlay: point-to-point, /31 or unnumbered, MTU 9216 on both ends, BFD rather than short timers.
- `area <id> range` on ABRs, `summary-address` on ASBRs; redistribution always names a route map.
- OSPFv3: link-local neighbors, link and intra-area prefix LSAs, IPsec, family-specific features under `address-family ipv6 unicast`.
- MP-BGP: one RIB per family; no family under the neighbor, no session; distances 20/200/220.
- EVPN: `nv overlay evpn`, `address-family l2vpn evpn`, `send-community extended`, spine route reflectors (iBGP) or `retain route-target all`, `disable-peer-as-check`, next hop unchanged (eBGP).
