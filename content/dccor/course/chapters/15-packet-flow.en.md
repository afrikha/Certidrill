Objective 1.5 asks you to *analyze* how unicast, multicast and broadcast packets cross a data center network: which table each switch consults, what is rewritten, what is flooded and where. The exam mixes three worlds: a classic NX-OS network with vPC and PIM, a VXLAN EVPN fabric, and a Cisco ACI fabric. This chapter follows one packet through each and lists the settings that change its path. Configuration itself is in the vPC, VXLAN EVPN, PIM and ACI chapters.

<!-- section: classic-unicast-broadcast | objectives: 1.5.1 -->
## Unicast and broadcast in a switched and routed network

**Switched traffic (same VLAN).** A Nexus switch learns the source MAC of every frame on its ingress port and forwards a frame to a known destination MAC on one port. A frame for an unknown destination MAC is **flooded to all ports of the VLAN except the ingress port**, like a broadcast. Entries age out after the MAC aging time (1800 seconds by default on Nexus 9000). An ARP request is a broadcast and reaches every port of the VLAN; the reply is unicast.

**Routed traffic (different subnets).** The host sends the frame to its default gateway's MAC address. Each router hop keeps the IP addresses, decrements the TTL and rewrites the Layer 2 header: its own MAC as source, the next hop's MAC as destination.

| Field | Switched hop | Routed hop |
| --- | --- | --- |
| Destination MAC | Unchanged (the host) | Next hop or final host |
| Source MAC | Unchanged | Routing interface |
| Source and destination IP | Unchanged | Unchanged (no NAT) |
| TTL | Unchanged | Decremented |
| Lookup | MAC address table in the VLAN | Longest prefix match in the VRF, then ARP for the next hop |

<!-- section: vpc-forwarding | objectives: 1.5.1 -->
## Packet flow through a vPC pair

A vPC makes two Nexus switches look like one port channel to the attached device, but each peer forwards on its own.

| Traffic | Path |
| --- | --- |
| Known unicast arriving on a vPC | Forwarded **locally**: a packet that enters a vPC leaves on a local link, not over the peer link |
| Unknown unicast, broadcast, multicast | Also flooded across the peer link to reach orphan ports on the other peer |
| MAC addresses | Synchronized between peers by CFSoE |
| Routed through HSRP or VRRP | **Both peers forward** frames sent to the virtual MAC (active-active data plane); the active FHRP router answers ARP |
| Frames sent to the peer's own router MAC | Crossed the peer link unless `peer-gateway` lets each peer route them locally (TTL is decremented) |

**Peer link failure.** If the peer link fails while the peer-keepalive still answers, the **secondary** peer suspends its vPC member ports and brings down the SVIs of the vPC VLANs; traffic continues through the primary. An orphan port on the secondary stays up but loses everything reachable through the primary. `vpc orphan-ports suspend` helps a device that has an active orphan link to the secondary and a standby link to the primary: the secondary shuts that port with its vPCs, so the standby link takes over. A device attached to the secondary only is not saved by the command.

**Multicast with vPC.** For a source outside the vPC domain, the peers elect one **forwarder** per source on the metric toward the source (tie: the vPC primary). Only the forwarder has outgoing interfaces in its (S,G); the other keeps an (S,G) with an empty list, so receivers get one copy. `ip pim pre-build-spt` lets the non-forwarder join the source tree too, for faster failover.

> **Exam trap.** A server that replies to the burned-in MAC of the switch that sent the request, instead of the HSRP MAC, makes return traffic cross the peer link and can be dropped. The fix is `peer-gateway`, not a higher HSRP priority.

<!-- section: multicast-flow | objectives: 1.5.1 -->
## Multicast flow: IGMP snooping and PIM trees

**Inside a VLAN**, IGMP snooping (enabled by default on NX-OS, globally and per VLAN) listens to IGMP reports and forwards a group only to ports with receivers and to multicast router ports. With snooping disabled, Layer 2 multicast is flooded like broadcast.

**Between subnets**, PIM builds distribution trees, and each router accepts a packet only from its RPF interface, the interface of its unicast route back to the source (or to the RP for the shared tree).

| Mode | Tree | Flow |
| --- | --- | --- |
| PIM ASM (sparse mode) | Shared tree (*,G) rooted at the RP, then source tree (S,G) | Receiver DR joins toward the RP; source DR registers with the RP; the **last-hop DR switches to the SPT by default** unless configured for shared trees only |
| PIM BiDir | Shared tree only | Traffic flows up to the RP and down to receivers; no switchover |
| PIM SSM | Source tree only | Receivers name the source (IGMPv3); no RP |

Read (*,G) as "any source, group G" and (S,G) as "this source, group G".

> **Exam tip.** In a VXLAN fabric with a multicast underlay, PIM carries the VTEPs' BUM traffic (outer group per VNI); tenant multicast inside the VNI is a separate topic (Tenant Routed Multicast).

<!-- section: vxlan-evpn-flows | objectives: 1.5.1 -->
## Packet flow in a VXLAN EVPN fabric

Leaf N9K-1 (VTEP 10.0.1.11) has host A in VLAN 10 (VNI 10010, subnet 172.16.10.0/24); leaf N9K-2 (VTEP 10.0.1.12) has host B in the same VLAN and host C in VLAN 20 (VNI 10020).

```text
N9K-1# show l2route evpn mac all
Topology    Mac Address    Prod   Next Hop (s)
----------- -------------- ------ ---------------
10          0050.56aa.0001 Local  Ifindex 436207616
10          0050.56aa.0002 BGP    10.0.1.12
20          0050.56aa.0003 BGP    10.0.1.12
```

`Prod Local` is learned on a local port; `Prod BGP` was learned from an EVPN route type 2 whose next hop is the remote VTEP.

**Bridged unicast (A to B).** N9K-1 finds B's MAC in VLAN 10 behind 10.0.1.12, adds a VXLAN header with **VNI 10010** and an outer IP header from 10.0.1.11 to 10.0.1.12. The spines route only on the outer header (ECMP on the outer UDP source port). N9K-2 removes the encapsulation and bridges the original frame, inner MACs unchanged, to B.

**Routed unicast (A to C), symmetric IRB.** A sends to its gateway, the anycast gateway MAC on N9K-1. N9K-1 routes in the tenant VRF, finds C's host route (type 2 MAC/IP) or the subnet (type 5) behind 10.0.1.12, and encapsulates with the VRF's **L3VNI**, with N9K-2's router MAC as inner destination MAC. N9K-2 routes again from the L3VNI into VLAN 20 and delivers to C. Neither leaf needs the other's VLAN.

**ARP (broadcast).** With ARP suppression, N9K-1 answers A's ARP for B from its cache (route type 2 bindings); otherwise, or for an unknown target, the request is treated as BUM.

**BUM.** The ingress VTEP sends one copy to the VNI's underlay multicast group (the PIM tree delivers it to every VTEP that joined) or, with ingress replication, one unicast copy to each VTEP learned through route type 3. Each egress VTEP floods it to its local ports in the VLAN.

**vPC VTEPs.** Both peers encapsulate with the shared secondary loopback address (anycast VTEP): Cisco's guide states that the secondary address is used for all VXLAN traffic, multicast and unicast, so remote VTEPs see one next hop, and with ingress replication they send the pair a single copy of BUM traffic. BUM from local hosts is also copied over the peer link to reach the peer's orphan ports; the guide notes that native packets received on the peer link are not sent to the uplink, which keeps a single copy in the fabric.

> **Exam trap.** In a routed VXLAN flow, the VNI on the wire is the **L3VNI**, not the destination L2VNI, and the inner destination MAC is the egress VTEP's router MAC. A capture showing VNI 50001 between two leaves for traffic between VLAN 10 and VLAN 20 is normal symmetric IRB.

<!-- section: aci-flows | objectives: 1.5.1 -->
## Packet flow in a Cisco ACI fabric

ACI also forwards in VXLAN between leaf TEPs, with IS-IS for the underlay and COOP for endpoint information. A typical path is ingress leaf, spine, egress leaf.

**Endpoint learning.** A leaf learns a **local endpoint** (one MAC plus any number of IPs) from packets on its front-panel ports and reports it to the **COOP database on the spines**. It learns **remote endpoints** (a MAC or an IP only) from traffic received from other leaves, as a cache. Default retention: 900 seconds local, 300 seconds remote, 630 seconds for the bounce entry a leaf keeps after an endpoint moves away.

| Destination | Ingress leaf behavior |
| --- | --- |
| Known remote endpoint | Encapsulates to the egress leaf TEP (a vPC pair's shared virtual IP for vPC endpoints): the bridge domain segment if switched, the VRF's single L3 VNID if routed (the egress leaf routes it into the destination subnet) |
| Unknown IP, routed | Sends to the **spine proxy**; if COOP has no entry, the leaves that have the BD subnet send an ARP request from the BD gateway IP (silent host detection, or ARP gleaning) |
| Unknown MAC, BD in **hardware proxy** | Spine proxy; dropped if COOP does not know the MAC |
| Unknown MAC, BD in **flood** | Flooded in the bridge domain over its multicast tree (GIPo) |

**Bridge domain knobs.**

| Setting | Values | Effect |
| --- | --- | --- |
| L2 Unknown Unicast | Flood, Hardware Proxy | Changing it bounces the BD's EPG interfaces |
| ARP Flooding | Enabled, disabled | Disabled: ARP sent as unicast toward the target IP, or gleaned if unknown |
| L3 Unknown Multicast Flooding | Flood, Optimized | Unknown IP multicast to all BD nodes or limited |
| Multi Destination Flooding | Flood in BD, Flood in Encap, Drop | Scope of broadcast and other multi-destination frames |
| Unicast Routing | Enabled, disabled | Enabled: fabric is the gateway and learns IPs |
| Limit IP Learning to Subnet | Checked or not | Learns only IPs from the BD subnets |

**Multi-destination traffic** (broadcast, unknown unicast, multicast) is carried as IP multicast inside the fabric on **FTAG** trees whose roots are placed on spines during fabric discovery (up to 12 FTAGs), which spread it over parallel links. The default gateway is distributed: every leaf answers for the BD subnet gateway IP and MAC.

> **Exam trap.** In a BD set to Hardware Proxy, **switched** frames to a MAC that COOP never learned are dropped on the spine, for example when a host still has a cached ARP entry for a silent host. Routed traffic and ARP requests still find silent hosts (flooding or ARP gleaning), whatever the L2 Unknown Unicast setting. The fix for the switched case is L2 Unknown Unicast set to Flood.

<!-- section: flow-analysis | objectives: 1.5.1 -->
## Analyzing a flow: symptom to cause

| Symptom | Likely cause |
| --- | --- |
| Return traffic of a NAS crosses the vPC peer link and is dropped | Replies to the peer's router MAC: `peer-gateway` missing |
| Orphan host on the vPC secondary cut off from the primary side after a peer link failure | Secondary suspended its vPC ports and vPC SVIs; the orphan port stayed up without a path through the peer link |
| Multicast floods every port of a VLAN | IGMP snooping disabled on the switch or the VLAN |
| VTEP sees remote MACs as `Prod BGP` but routed traffic fails | L3VNI missing or not `associate-vrf` on one VTEP |
| BUM lost between VTEPs in a fabric without PIM | VNI configured with `mcast-group` instead of ingress replication |
| ACI switched traffic to a silent host dropped | BD in Hardware Proxy: spine drops frames for an unlearned MAC |
| ACI routed traffic to a silent host works after a delay | ARP gleaning from the BD gateway learned it |

<!-- section: key-points -->
## Key points

- Switches flood unknown unicast and broadcast in the VLAN; routers rewrite MACs and decrement TTL, IP addresses stay.
- vPC: forward locally, flood BUM over the peer link, both peers route for the FHRP virtual MAC, `peer-gateway` for the peer's router MAC; peer link down means the secondary suspends its vPCs.
- IGMP snooping (on by default) constrains multicast in the VLAN; PIM ASM moves from the RP tree to the source tree at the last-hop DR by default; BiDir never does; SSM needs no RP.
- VXLAN EVPN: bridged traffic uses the L2VNI, routed traffic the L3VNI with the egress router MAC; BUM uses the VNI's multicast group or ingress replication.
- ACI: local endpoints go to COOP on the spines, remote endpoints are a cache; unknown destinations go to the spine proxy; BD settings decide flooding; multi-destination traffic rides FTAG trees.
