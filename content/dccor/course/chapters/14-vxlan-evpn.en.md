VXLAN EVPN builds a multitenant fabric on Nexus 9000 switches in NX-OS mode: a routed spine-leaf **underlay** carries VXLAN tunnels between leaf switches (the VTEPs), and **MP-BGP EVPN**, the **overlay control plane**, advertises which MAC and IP addresses sit behind which VTEP. Objective 1.3 asks you to *apply* it: expect configuration exhibits, `show nve` outputs and design choices. The chapter follows the Nexus 9000 NX-OS VXLAN Configuration Guide, Release 10.6(x).

<!-- section: vxlan-underlay | objectives: 1.3.1 -->
## VXLAN building blocks and the underlay

VXLAN (RFC 7348) is a MAC-in-UDP encapsulation: the original Ethernet frame gets an 8-byte VXLAN header and travels in UDP over IP between two tunnel endpoints.

| Element | What to remember |
| --- | --- |
| VNI | 24 bits, about 16 million segments, versus 4096 VLAN IDs; VNI 16777215 is reserved |
| UDP port | 4789 on Nexus 9000, **not configurable** |
| Source UDP port | Entropy from the inner frame: underlay ECMP and LACP hashing must include it |
| Overhead | 50 bytes: overlay MTU 1500 needs at least 1550 in the transport; Cisco recommends 9216 on every underlay interface |
| VTEP | On NX-OS, the **NVE interface** (`interface nve1`) |
| NVE source | A **dedicated loopback** in the default VRF, never shared with OSPF, IS-IS or BGP peering |

**Underlay.** It only has to advertise the VTEP and BGP loopbacks and converge fast. Cisco tests OSPF and IS-IS and documents eBGP; best practice is an IGP underlay with an iBGP overlay. Use `ip ospf network point-to-point` on fabric links (no DR/BDR, no type 2 LSAs), /30, /31 or IP unnumbered addressing, the same MTU on both ends of each link, and for BUM traffic either PIM ASM (anycast RP on the spines), PIM BiDir, or no multicast at all with ingress replication.

> **Exam trap.** If hosts send 1500-byte frames and one underlay link stays at MTU 1500, small pings between VTEPs succeed while large packets are lost. Raise the underlay MTU, not the host MTU.

<!-- section: evpn-control-plane | objectives: 1.3.1 -->
## MP-BGP EVPN control plane and route types

Without a control plane, VTEPs **flood and learn**: every VTEP of a VNI joins a multicast group, BUM traffic is flooded to it, and remote MAC-to-VTEP mappings are learned from data traffic. With **BGP EVPN**, each VTEP advertises its local hosts, so remote VTEPs know MAC and IP bindings before traffic flows, unknown unicast flooding shrinks, ARP can be answered locally and host moves are signaled.

EVPN is a BGP address family (AFI 25, SAFI 70, RFC 7432), `address-family l2vpn evpn` on NX-OS. Its routes depend on extended communities (route targets, router MAC), so `send-community extended` (or `both`) is mandatory toward every EVPN peer.

| Route type | Name | Used for |
| --- | --- | --- |
| 1 | Ethernet Auto-Discovery | Multihoming with an Ethernet segment identifier (ESI) |
| 2 | MAC/IP Advertisement | Host MAC, or MAC plus IP: remote learning, ARP suppression, mobility |
| 3 | Inclusive Multicast Ethernet Tag (IMET) | VTEP membership of a VNI: the ingress replication list |
| 4 | Ethernet Segment | ESI multihoming (designated forwarder election) |
| 5 | IP Prefix (RFC 9136) | Subnets and external prefixes in a tenant VRF |

| Overlay design | Spines | Leaves |
| --- | --- | --- |
| iBGP (one AS) | Route reflectors: `route-reflector-client` under the EVPN address family of each leaf neighbor | Peer with spine loopbacks (`update-source loopback0`) |
| eBGP | `retain route-target all`, `disable-peer-as-check` if all leaves share one AS, next hop unchanged toward leaves | `allowas-in` if leaves share an AS; manual route targets |

Spines are usually not VTEPs (no NVE interface), but they still need `nv overlay evpn` and the EVPN address family to reflect routes.

**Auto RD and RT.** `rd auto` combines the BGP router ID with the internal VRF ID for an IP-VRF (IDs 1 and 2 are the default and management VRFs, so the first tenant VRF is 3), or with VLAN ID + 32767 for a MAC-VRF: router ID 10.0.0.11 and VLAN 10 give `10.0.0.11:32777`. `route-target both auto` combines the ASN and the VNI: AS 65001 and VNI 10010 give `65001:10010` (a 4-byte ASN appears as 23456).

> **Exam trap.** Cisco's guide documents auto route targets for **iBGP** and asks for manual route targets with eBGP (and for asymmetric VNIs). The reason is the derivation: when each leaf has its own AS, `ASN:VNI` differs on every switch and nothing is imported. Border nodes also need unique RDs, which `rd auto` guarantees.

<!-- section: nxos-vtep-config | objectives: 1.3.1 -->
## Configuring a VTEP on NX-OS

N9K-1 is a leaf (router ID and loopback0 10.0.0.11, VTEP loopback1 10.0.1.11) in iBGP AS 65001 with route reflector 10.0.0.1. VLAN 10 is a host segment (L2VNI 10010); VLAN 999 carries the L3VNI 50001 of VRF TENANT-A.

```text
N9K-1(config)# feature bgp
N9K-1(config)# feature interface-vlan
N9K-1(config)# feature vn-segment-vlan-based
N9K-1(config)# feature nv overlay
N9K-1(config)# nv overlay evpn
N9K-1(config)# fabric forwarding anycast-gateway-mac 0000.2222.3333
N9K-1(config)# vlan 10
N9K-1(config-vlan)# vn-segment 10010
N9K-1(config-vlan)# vlan 999
N9K-1(config-vlan)# vn-segment 50001
N9K-1(config-vlan)# vrf context TENANT-A
N9K-1(config-vrf)# vni 50001
N9K-1(config-vrf)# rd auto
N9K-1(config-vrf)# address-family ipv4 unicast
N9K-1(config-vrf-af-ipv4)# route-target both auto
N9K-1(config-vrf-af-ipv4)# route-target both auto evpn
N9K-1(config-vrf-af-ipv4)# interface vlan999
N9K-1(config-if)# vrf member TENANT-A
N9K-1(config-if)# ip forward
N9K-1(config-if)# no shutdown
N9K-1(config-if)# interface vlan10
N9K-1(config-if)# vrf member TENANT-A
N9K-1(config-if)# ip address 172.16.10.1/24
N9K-1(config-if)# fabric forwarding mode anycast-gateway
N9K-1(config-if)# no shutdown
N9K-1(config-if)# interface nve1
N9K-1(config-if-nve)# no shutdown
N9K-1(config-if-nve)# source-interface loopback1
N9K-1(config-if-nve)# host-reachability protocol bgp
N9K-1(config-if-nve)# member vni 50001 associate-vrf
N9K-1(config-if-nve)# member vni 10010
N9K-1(config-if-nve-vni)# mcast-group 239.1.1.10
N9K-1(config-if-nve-vni)# suppress-arp
N9K-1(config-if-nve-vni)# router bgp 65001
N9K-1(config-router)# router-id 10.0.0.11
N9K-1(config-router)# neighbor 10.0.0.1 remote-as 65001
N9K-1(config-router-neighbor)# update-source loopback0
N9K-1(config-router-neighbor)# address-family l2vpn evpn
N9K-1(config-router-neighbor-af)# send-community extended
```

| Piece | Role | If missing |
| --- | --- | --- |
| `feature vn-segment-vlan-based`, `feature nv overlay` | VLAN-to-VNI mapping, NVE interface | `vn-segment` and `interface nve1` unavailable |
| `nv overlay evpn` | EVPN control plane (leaves and spines) | No EVPN routes |
| `vn-segment` | Maps the locally significant VLAN to the fabric-wide VNI | Mismatched VNIs on two leaves make two segments |
| VRF `vni` + `member vni ... associate-vrf` | Binds the L3VNI to the VRF | Nothing routed between VTEPs |
| `host-reachability protocol bgp` | EVPN learning instead of flood and learn | Data-plane learning only |
| `send-community extended` | Carries RTs and router MAC | Routes received but not imported |

The 10.6(x) "Enable VXLAN" procedure lists both `feature vn-segment` and `feature vn-segment-vlan-based`; its configuration examples, like this chapter, use `feature vn-segment-vlan-based`. In the 10.6(x) guide, each L2VNI uses `rd auto` and auto route targets unless overridden; the `evpn` mode (`vni 10010 l2`, then `rd`, `route-target`) is optional and serves only for overrides. Since 10.2(3)F, the **new L3VNI mode** (`vni 50001 l3` under the VRF) needs no VLAN or SVI per L3VNI and scales further; Silicon One switches support only this mode.

<!-- section: anycast-gateway-irb | objectives: 1.3.1 -->
## Distributed anycast gateway, symmetric IRB and ARP suppression

**Distributed anycast gateway.** Every leaf hosting a VNI uses the **same gateway IP and MAC**, so each leaf routes for its own hosts and a VM keeps its gateway when it moves. The anycast gateway MAC is one global value per VTEP, identical on all VTEPs; each host SVI gets `fabric forwarding mode anycast-gateway`. Any SVI of a VLAN extended over VXLAN EVPN must be an anycast gateway, and routing protocol adjacencies over anycast gateway SVIs are not supported.

**L2VNI and L3VNI.** An L2VNI is a bridged segment (one VLAN); an L3VNI belongs to a tenant VRF and carries routed traffic between VTEPs.

| IRB model | Where routing happens | Each VTEP needs |
| --- | --- | --- |
| Asymmetric | Ingress VTEP only, then bridging into the destination L2VNI | Every L2VNI of the VRF, ARP/ND everywhere |
| Symmetric (NX-OS design) | Ingress routes into the L3VNI, egress routes from it into the destination segment | Its local L2VNIs plus the L3VNI |
| Hybrid | Symmetric between symmetric VTEPs, interoperates with asymmetric ones | Hybrid IRB mode |

In symmetric IRB (RFC 9135), the inner destination MAC of a routed packet is the **egress VTEP's router MAC**, advertised by EVPN and shown by `show nve peers`.

**ARP suppression.** The VTEP answers ARP requests from the MAC/IP bindings learned through route type 2 instead of flooding them; an unknown target is still flooded. Configure `suppress-arp` per VNI or `global suppress-arp` under the NVE (`suppress-arp disable` exempts a VNI). It works only for a VNI whose anycast gateway is on the VTEP, the setting must match on all VTEPs of the VNI, and on older platforms any VTEP with an SVI needs `hardware access-list tcam region arp-ether 256 double-wide`, with or without ARP suppression (CloudScale switches such as 9300-FX and GX do not). Check it with `show ip arp suppression-cache detail` (flag L local, R remote).

**Duplicate hosts.** By default, 5 moves within 180 seconds flag an IP or MAC as duplicate and start a 30-second hold; repeated holds freeze it permanently (after 5 hold-downs in 24 hours for an IP address, 3 for a MAC address).

> **Exam trap.** `fabric forwarding anycast-gateway-mac` must be identical on every leaf. A VM that moves to a leaf with another value keeps a stale gateway MAC in its ARP cache and loses off-subnet traffic.

<!-- section: bum-replication-vpc | objectives: 1.3.1 -->
## BUM replication and vPC VTEPs

Even with EVPN, broadcast, unknown unicast and multicast (BUM) traffic of an L2VNI must reach every VTEP of that VNI.

| | Multicast underlay | Ingress replication (BGP) |
| --- | --- | --- |
| Configuration | `mcast-group` per VNI, or `global mcast-group 239.1.1.10 L2` | `ingress-replication protocol bgp` per VNI, or `global ingress-replication protocol bgp` |
| Peer discovery | PIM joins to the group | Route type 3 builds the replication list |
| Underlay | PIM ASM or BiDir on fabric links and loopbacks | No IP multicast |
| Cost | The network replicates | The ingress VTEP sends one unicast copy per remote VTEP |

```text
N9K-1(config)# interface nve1
N9K-1(config-if-nve)# member vni 10020
N9K-1(config-if-nve-vni)# ingress-replication protocol bgp
```

VNIs may share a group: fewer multicast states, but VTEPs receive BUM traffic of VNIs they do not host; a VTEP forwards a packet only when its VNI matches a local segment, so tenants stay isolated. Cisco adds that VTEPs sharing a group with different VNIs should have at least one VNI in common, so that NVE peers are discovered and the underlay multicast traffic is forwarded correctly. Static ingress replication (`ingress-replication protocol static` with `peer-ip`) needs no EVPN.

**vPC VTEPs.** A vPC pair acts as one **anycast VTEP**: loopback1 has a unique primary IP on each peer and the **same secondary IP** on both, and the NVE sources VXLAN traffic from the secondary. Both peers need identical VLAN-to-VNI, loopback and group mappings (VXLAN vPC consistency check), `peer-gateway`, and a backup routing SVI across the peer link (with PIM for a multicast underlay). Cisco recommends `vpc orphan-ports suspend` for single-attached devices. With `advertise-pip` (BGP) and `advertise virtual-rmac` (NVE), always configured together, type 5 routes use each peer's primary IP while type 2 routes keep the shared address. If the peer link fails, the secondary shuts its NVE loopback so the spines send everything to the primary.

> **Exam trap.** Ingress replication removes multicast from the underlay, not BUM traffic from the overlay. A fabric without PIM needs `ingress-replication protocol bgp` on every L2VNI.

<!-- section: verify-evpn | objectives: 1.3.1 -->
## Verifying a VXLAN EVPN fabric

```text
N9K-1# show nve peers
Interface Peer-IP          State LearnType Uptime   Router-Mac
--------- ---------------  ----- --------- -------- -----------------
nve1      10.0.1.12        Up    CP        02:14:09 5254.0012.0012
nve1      10.0.1.13        Up    CP        02:13:51 5254.0013.0013
```

`CP` means the peer was learned through BGP EVPN (`DP` would be data-plane learning); `Router-Mac` serves symmetric IRB.

```text
N9K-1# show nve vni
Codes: CP - Control Plane        DP - Data Plane
       UC - Unconfigured         SA - Suppress ARP
Interface VNI      Multicast-group   State Mode Type [BD/VRF]      Flags
--------- -------- ----------------- ----- ---- ------------------ -----
nve1      50001    n/a               Up    CP   L3 [TENANT-A]
nve1      10010    239.1.1.10        Up    CP   L2 [10]            SA
```

VNI 50001 is the L3VNI of TENANT-A; VNI 10010 bridges VLAN 10, floods BUM to 239.1.1.10 and suppresses ARP.

| Question | Command |
| --- | --- |
| EVPN sessions and prefixes | `show bgp l2vpn evpn summary` |
| Received routes (`[2]` MAC/IP, `[3]` IMET, `[5]` prefix) | `show bgp l2vpn evpn` |
| Which VTEP is behind a MAC | `show l2route evpn mac all` |
| VRF-to-L3VNI mapping | `show nve vrf` |

> **Exam tip.** Cisco recommends `show bgp` over `show ip bgp`; EVPN routes appear only in `show bgp l2vpn evpn`.

<!-- section: key-points -->
## Key points

- VXLAN: UDP 4789 (fixed), 24-bit VNI, 50 bytes of overhead; underlay MTU at least 1550, 9216 recommended.
- Underlay IGP (OSPF or IS-IS) for VTEP loopbacks; overlay iBGP EVPN with spine route reflectors and `send-community extended`.
- Route types: 2 MAC/IP, 3 IMET (ingress replication), 5 IP prefix, 1 and 4 for ESI multihoming.
- Auto RD: router ID with VRF ID or VLAN + 32767; auto RT: ASN:VNI, iBGP only.
- VTEP: `nv overlay evpn`, `vn-segment`, VRF `vni`, NVE with `host-reachability protocol bgp` and `associate-vrf` for the L3VNI.
- Anycast gateway: one global MAC; symmetric IRB routes at both ends through the L3VNI.
- BUM: multicast group (PIM underlay) or ingress replication (type 3, no PIM); ARP suppression needs the anycast gateway.
- vPC VTEPs share a secondary loopback IP and need `peer-gateway`; `advertise-pip` goes with `advertise virtual-rmac`.
