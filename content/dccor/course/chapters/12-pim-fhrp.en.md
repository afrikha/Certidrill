Objective 1.1.c (PIM) and objective 1.1.d (FHRP) complete the routing topic. PIM builds multicast distribution trees, for applications and for the multicast underlay that can carry broadcast, unknown unicast and multicast (BUM) traffic in a VXLAN fabric. HSRP and VRRP give servers a default gateway that survives the loss of one switch. On a Nexus vPC pair, both switches forward traffic for that gateway. NX-OS has its own defaults and limits for both topics: sparse mode only, PIM hellos in milliseconds, HSRP preemption off but VRRP preemption on. This chapter uses NX-OS 10.6(x) on Nexus 9000 switches. Topology:

```text
SPINE-1 lo0 10.0.0.1, SPINE-2 lo0 10.0.0.2: Anycast-RP 10.0.0.254 (lo1 on both)
LEAF-1, LEAF-2: PIM sparse mode on uplinks and loopbacks, group range 224.0.0.0/4
N9K-1, N9K-2: vPC pair, SVI VLAN 10 (10.10.10.2 and 10.10.10.3), gateway 10.10.10.1
```

<!-- section: pim-nxos-basics | objectives: 1.1.3 -->
## PIM sparse mode on NX-OS

NX-OS runs **PIM sparse mode only**. It does not support dense mode and does not interoperate with PIM dense mode or PIM sparse mode version 1. Multicast routing starts after two steps: `feature pim` (PIM6 for IPv6 is `feature pim6`), then `ip pim sparse-mode` on every interface that takes part, including the loopbacks used as RP addresses. When PIM is enabled on an IPv4 interface, IGMP is enabled automatically.

| Mode | Tree | RP needed | Typical use |
| --- | --- | --- | --- |
| ASM (Any Source Multicast) | Shared tree rooted at the RP, then source trees | Yes | Receivers that do not know the sources; VXLAN multicast underlay |
| SSM (Source-Specific Multicast) | Source tree only, built from (S,G) joins | No | Receivers that join a specific source (IGMPv3); default range **232.0.0.0/8** |
| Bidir | Shared tree only, no switchover to source trees | Yes | Many-to-many groups; designated forwarder per segment (no PIM6 Bidir on Nexus 9000) |

| Parameter | NX-OS default |
| --- | --- |
| PIM sparse mode on interfaces | Disabled |
| Hello interval | 30 s (`ip pim hello-interval` is set in milliseconds: default 30000) |
| Neighbor hold time | Typically 3.5 × the hello interval |
| DR priority | 1 (`ip pim dr-priority`); highest priority wins, then highest IP address |
| SSM range | 232.0.0.0/8 (`ip pim ssm range` changes it) |
| BSR and Auto-RP messages | Not listened to or forwarded until configured |
| Hello authentication | Disabled; `ip pim hello-authentication ah-md5` (not supported by PIM6) |
| Use shared trees only | Disabled: last-hop routers switch to the source tree |

PIM hellos go to 224.0.0.13. The **designated router** of a segment does the work: in ASM it unicasts **Register** messages from a directly connected source to the RP, and for a receiver it sends a (\*,G) join toward the RP; in SSM it sends (S,G) joins toward the source. Last-hop routers refresh state with joins once per minute, and state that is not refreshed within 3.5 minutes times out.

> **Exam trap.** `ip pim hello-interval` takes **milliseconds**: the default 30000 is 30 seconds, so 60-second hellos are `ip pim hello-interval 60000`, not `60`. Cisco recommends leaving the default.

<!-- section: rendezvous-points | objectives: 1.1.3 -->
## Rendezvous points and Anycast-RP

In ASM and Bidir every router must know the RP of each group. NX-OS offers four methods:

| Method | How routers learn the RP | Rules |
| --- | --- | --- |
| Static RP | `ip pim rp-address <rp> group-list <prefix>` | Configured on **every** router of the domain |
| BSR | Candidate RPs report to the elected bootstrap router, which floods the RP set | `ip pim bsr-candidate`, `ip pim rp-candidate`; routers need `ip pim bsr listen forward`; not for PIM6 |
| Auto-RP (Cisco) | Candidate RPs announce to 224.0.1.39; a mapping agent distributes the mappings | `ip pim auto-rp rp-candidate`, `ip pim auto-rp mapping-agent`, `ip pim auto-rp listen`; not for PIM6 |
| Anycast-RP (RFC 4610) | Several RPs share one address; each router uses the closest according to unicast routing | The only method that gives **more than one active RP per group**, with load sharing and failover |

Do not run BSR and Auto-RP in the same network. The interface used as an RP address must have `ip pim sparse-mode`. Anycast-RP has two implementations, one with MSDP and one with PIM (RFC 4610); the NX-OS commands below are the PIM one. Cisco's VXLAN guide uses this pattern on the spines. Each spine has its own loopback0 and a shared loopback1 with the Anycast-RP address. Each `ip pim anycast-rp` line lists one member of the set, the local switch included:

```text
SPINE-1(config)# feature pim
SPINE-1(config)# interface loopback1
SPINE-1(config-if)# ip address 10.0.0.254/32
SPINE-1(config-if)# ip router ospf UNDERLAY area 0.0.0.0
SPINE-1(config-if)# ip pim sparse-mode
SPINE-1(config-if)# exit
SPINE-1(config)# ip pim rp-address 10.0.0.254 group-list 224.0.0.0/4
SPINE-1(config)# ip pim anycast-rp 10.0.0.254 10.0.0.1
SPINE-1(config)# ip pim anycast-rp 10.0.0.254 10.0.0.2
```

SPINE-2 has the same lines. The leaves only need `feature pim`, `ip pim sparse-mode` on their uplinks and loopbacks, and the same `ip pim rp-address`. Members of the set use their unique addresses (10.0.0.1 and 10.0.0.2) to tell each other about active sources, so a register received by one RP reaches the other.

```text
LEAF-1# show ip pim rp
PIM RP Status Information for VRF "default"
BSR disabled
Auto-RP disabled
BSR RP Candidate policy: None
BSR RP policy: None
Auto-RP Announce policy: None
Auto-RP Discovery policy: None
RP: 10.0.0.254, (0), uptime: 03:17:43, expires: never,
  priority: 0, RP-source: (local), group ranges:
      224.0.0.0/4
```

`expires: never` and `RP-source: (local)` identify a static RP mapping, here the Anycast-RP address.

**Register and switchover.** The first-hop DR sends Register messages until the RP answers **Register-Stop**, either because the RP has no receivers or because it has joined the source tree. `ip pim register-source <interface>` sets the source address of registers when the default one is not reachable from the RP. In ASM, the last-hop DR moves from the shared tree to the source tree unless `ip pim spt-threshold infinity group-list <route-map>` (or `ip pim use-shared-tree-only group-list`) keeps the listed groups on the shared tree.

> **Exam trap.** Anycast-RP needs the same `ip pim rp-address` on every router, a shared address on a PIM-enabled loopback of every RP, and one `ip pim anycast-rp` line per member, the local RP included. Forgetting the local member, or the loopback in the IGP, breaks source sharing between the RPs.

<!-- section: mroute-vpc | objectives: 1.1.3 -->
## Reading the multicast routing table

```text
LEAF-1# show ip mroute 239.1.1.10
IP Multicast Routing Table for VRF "default"
(*, 239.1.1.10/32), uptime: 02:21:20, igmp ip pim
  Incoming interface: Ethernet1/49, RPF nbr: 10.1.1.0
  Outgoing interface list: (count: 1)
    Vlan10, uptime: 02:21:20, igmp
(192.168.20.5/32, 239.1.1.10/32), uptime: 00:08:33, ip mrib pim
  Incoming interface: Ethernet1/50, RPF nbr: 10.1.1.2
  Outgoing interface list: (count: 1)
    Vlan10, uptime: 00:08:33, mrib
```

- The **(\*,G)** entry is the shared tree: its incoming interface is the RPF interface toward the RP, and `RPF nbr` is the upstream PIM neighbor on that path.
- The **(S,G)** entry is the source tree for 192.168.20.5: its incoming interface points toward the source, which can differ from the path to the RP.
- The words after the uptime (`igmp`, `pim`, `mrib`) tell which component created the entry or the outgoing interface: `igmp` on Vlan10 means a receiver joined through IGMP.
- An incoming interface of `Null` means the entry has no RPF path, for example a group with no RP, or the (\*, 232.0.0.0/8) entry of the SSM range.

**PIM and vPC.** Nexus 9000 switches support PIM ASM and SSM on vPC, but **not Bidir**. A PIM adjacency between a vPC SVI and a downstream router is not supported: peer with that router over a physical Layer 3 interface. On a vPC VLAN, the only supported PIM adjacency is with the vPC peer. Both peers act as designated routers ("dual DR"), and only the elected forwarder sends a source's traffic to the receivers; `ip pim pre-build-spt` makes the non-forwarder join the source tree in advance for faster failover.

> **Exam tip.** For "why is multicast not flowing?", follow the RPF path: PIM neighbor on the incoming interface, RP known for the group (`show ip pim rp`), unicast route back to the RP or source, then the outgoing interface list.

<!-- section: hsrp | objectives: 1.1.4 -->
## HSRP on NX-OS

HSRP elects an **active** router that answers for a virtual IP and virtual MAC address, and a **standby** that takes over when the active router stops sending hellos. NX-OS enables a group the moment its virtual IP address is configured, so set priority, preemption, timers and authentication **before** the `ip` command in the group.

```text
N9K-1(config)# feature hsrp
N9K-1(config)# feature interface-vlan
N9K-1(config)# track 1 interface ethernet1/49 line-protocol
N9K-1(config-track)# exit
N9K-1(config)# interface vlan 10
N9K-1(config-if)# no shutdown
N9K-1(config-if)# ip address 10.10.10.2/24
N9K-1(config-if)# hsrp version 2
N9K-1(config-if)# hsrp 10
N9K-1(config-if-hsrp)# priority 110
N9K-1(config-if-hsrp)# preempt delay minimum 60
N9K-1(config-if-hsrp)# track 1 decrement 20
N9K-1(config-if-hsrp)# ip 10.10.10.1
```

| HSRP parameter on NX-OS | Default |
| --- | --- |
| Feature | Disabled (`feature hsrp`) |
| Version | 1 (`hsrp version 2` per interface) |
| Priority | 100 (0–255); highest wins |
| Preemption | **Disabled** (`preempt`, optional `delay minimum` 0–3600 s) |
| Tracking decrement | 10 when `track <id>` has no `decrement` |
| Authentication | Text, password `cisco` (version 1) |
| Timers | `timers [msec] <hello> [msec] <hold>`: 1–254 s and 3–255 s, or 250–999 ms and 750–3000 ms |

| | HSRP version 1 | HSRP version 2 |
| --- | --- | --- |
| Group numbers | 0–255 | 0–4095 |
| Hello destination | 224.0.0.2 | 224.0.0.102 (IPv6: FF02::66) |
| Virtual MAC (IPv4) | 0000.0C07.AC00–0000.0C07.ACFF | 0000.0C9F.F000–0000.0C9F.FFFF |
| IPv6 groups | No | Yes (required) |
| MD5 authentication | No | Yes |

Hellos use UDP port 1985. The two versions do not interoperate, and changing the version reinitializes the groups because the virtual MAC changes. The virtual IP must be in the subnet of the interface, and only one FHRP may run on an interface. After a reload, `hsrp delay reload` (interface level) keeps HSRP waiting until links are up, which pairs with `preempt delay reload`. BFD can monitor IPv4 HSRP neighbors.

> **Exam trap.** Two NX-OS switches configured with priorities 110 and 100 but no `preempt`: if the 100 switch became active while the other reloaded, it **stays** active. HSRP preemption is off by default on NX-OS, as on IOS.

<!-- section: vrrp-fhrp-vpc | objectives: 1.1.4 -->
## VRRP, and FHRP on a vPC pair

VRRP is the standard alternative. In each group, a **primary** forwards for the virtual address and **backups** wait. The router that owns the virtual address on its own interface has priority 255 and is always primary. On a priority tie, the higher IP address wins.

```text
N9K-1(config)# feature vrrp
N9K-1(config)# interface vlan 10
N9K-1(config-if)# vrrp 10
N9K-1(config-if-vrrp)# priority 110
N9K-1(config-if-vrrp)# address 10.10.10.1
N9K-1(config-if-vrrp)# no shutdown
```

| | HSRP (NX-OS) | VRRPv2 (NX-OS) | VRRPv3 (NX-OS) |
| --- | --- | --- | --- |
| Standard | Cisco | IETF | IETF |
| Feature | `feature hsrp` | `feature vrrp` | `feature vrrpv3` |
| Roles | Active, standby | Primary, backup | Primary, backup |
| Default priority | 100 | 100 (owner 255) | 100 |
| Preemption | **Disabled** by default | **Enabled** by default (`no preempt`) | `preempt [delay minimum]` in the group |
| Hello or advertisement | Configurable hello and hold | 1 s advertisement | 1000 ms advertisement |
| Authentication | Text or MD5 | None (default) or plain text | Not compared here |
| IPv6 | Version 2 | No | Yes (`vrrpv3 <group> address-family ipv6`) |

VRRPv3 groups are created with `vrrpv3 <group> address-family ipv4` and `address <ip> primary`. When VRRPv3 is in use, VRRPv2 is unavailable, and VRRPv3 supports neither BFD nor native interface tracking.

**FHRP with vPC.** On a vPC pair, **both** the HSRP active and the HSRP standby switch forward traffic sent to the virtual MAC address. The active switch still answers ARP for the virtual IP. VRRP behaves the same way. Cisco's recommendations:

| Requirement on a vPC pair | Answer |
| --- | --- |
| Predictable roles | Make the vPC primary the HSRP active (or VRRP primary) with the highest priority |
| Servers or storage that reply to the router MAC of a peer instead of the virtual MAC | `peer-gateway` in the vPC domain (chapter 13) |
| Custom virtual MAC | Same MAC on both peers; `use-bia` is not supported on vPC |
| 4-way HSRP over two vPC pairs | One pair Active/Standby, the other Listen/Listen |
| VRRPv3 object tracking | Not recommended in a vPC domain |
| VXLAN EVPN fabric | Distributed anycast gateway on every leaf (chapter 14) instead of HSRP |

> **Exam trap.** "Only the HSRP active switch routes traffic for VLAN 10" is false on a vPC pair: the standby forwards frames it receives for the virtual MAC too. It does not answer ARP for the virtual IP, which stays the active switch's job.

<!-- section: key-points -->
## Key points

- PIM on NX-OS: sparse mode only (ASM, SSM, Bidir), `feature pim` then `ip pim sparse-mode` per interface; IGMP follows automatically.
- Defaults: hello 30000 ms, DR priority 1, SSM range 232.0.0.0/8, BSR and Auto-RP messages ignored until configured, switchover to the source tree on.
- RP methods: static (every router), BSR, Auto-RP (never both), Anycast-RP (several active RPs, PIM-enabled shared loopback, one `ip pim anycast-rp` line per member including the local one).
- `show ip mroute`: (\*,G) points to the RP, (S,G) to the source, `Null` = no RPF path. No Bidir and no PIM adjacency with downstream routers over vPC SVIs.
- HSRP: enabled when the virtual IP is set; version 1, priority 100, preemption **off**; version 2 for groups above 255, IPv6 and MD5; MACs 0000.0C07.ACxx (v1), 0000.0C9F.Fxxx (v2).
- VRRP: priority 100 (owner 255), preemption **on**, 1-second advertisements; VRRPv3 replaces VRRPv2 on the switch when used.
- vPC: active and standby both forward; vPC primary as FHRP active; `peer-gateway` for hosts using a peer's router MAC.
