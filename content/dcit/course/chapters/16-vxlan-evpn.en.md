In a VXLAN EVPN fabric, "host A can't reach host B" can come from five places: the underlay, the BGP EVPN sessions, the NVE interface, the EVPN routes or the packets themselves. Each layer depends on the one below, and each has its own commands. The release is NX-OS 10.6(x). BGP sessions in general are in chapter 12, vPC failures in chapter 15. In the examples, each switch uses loopback0 (10.0.0.x) for BGP and loopback1 (10.0.1.x) as VTEP address.

<!-- section: evpn-layers | objectives: 1.3.1 -->
## Five layers, five questions

Before any command, ask which traffic fails. The answer often removes half of the causes.

| What works, what fails | Look first at |
| --- | --- |
| Same subnet fails, on two leaves | VLAN-to-VNI mapping, type 2 routes, BUM replication, ARP suppression |
| Same subnet works, other subnets fail between leaves | L3VNI, VRF route targets, anycast gateway |
| Small packets work, large ones fail | MTU of the underlay |
| Nothing works toward one leaf | Underlay route to its VTEP, its EVPN sessions |
| Only external networks fail | Type 5 routes on the border leaf |
| Only a host that has just moved fails | Anycast gateway MAC address, duplicate host detection |

Then go up the layers. A healthy fabric answers as follows:

| Layer | Command | Healthy answer |
| --- | --- | --- |
| Underlay | `show ip route 10.0.1.13` | A route to the VTEP address of the remote leaf |
| EVPN session | `show bgp l2vpn evpn summary` | A number of prefixes for each spine |
| NVE | `show nve peers`, `show nve vni` | Peer `Up`, learn type `CP`; each VNI `Up` |
| EVPN routes | `show bgp l2vpn evpn`, `show l2route evpn mac all` | The remote MAC address, producer `BGP`, next hop = remote VTEP |
| Tenant routes | `show ip route vrf TENANT-A` | A /32 for the remote host, with the L3VNI as `segid` and `encap: VXLAN` |

> **Exam tip.** Local host missing from `show l2route evpn mac all` on its **own** leaf? The problem is between the host and that leaf: VLAN, port, or `vn-segment` missing. Don't look at BGP yet.

<!-- section: evpn-underlay-sessions | objectives: 1.3.1 -->
## Underlay and EVPN sessions

BGP uses one loopback and the NVE interface another. So a leaf can have perfect EVPN sessions and an unreachable VTEP address.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| EVPN session never established, IPv4 underlay fine | No EVPN capability on one side | `nv overlay evpn` or `address-family l2vpn evpn` missing, often on the spine | Add them; spines need them although they have no NVE interface |
| Sessions up with a spine, but leaves don't receive each other's routes (iBGP) | The spine has the routes, the leaves don't | `route-reflector-client` missing under the EVPN address family | Add it for each leaf |
| Same symptom with eBGP | The spine has no VNI of its own | The spine drops routes that match no local import route target | `retain route-target all` on the spine |
| Routes arrive with the spine as next hop (eBGP), traffic is lost | The next hop isn't the remote VTEP | By default, an eBGP speaker writes its own address | On the spine, a route map with `set ip next-hop unchanged` toward each EVPN neighbor |
| Leaves don't receive the routes, all leaves in one AS (eBGP) | The leaf AS is already in the path | AS loop prevention | `disable-peer-as-check` on the spine, `allowas-in` on the leaves |
| Routes arrive without route target | No `RT:` in the `Extcommunity` line | `send-community extended` missing toward the neighbor | Add it on every EVPN neighbor, spines included |
| Large packets lost, small pings fine | Ping between the VTEP loopbacks with the DF bit set fails above a size | VXLAN adds 50 bytes; one link still has MTU 1500 | At least 1550 on every link; 9216 recommended |

**Worked case.** Hosts on N9K-3 are unreachable from N9K-1. On N9K-1, both spine sessions are up:

```text
N9K-1# show nve peers
Interface Peer-IP          State LearnType Uptime   Router-Mac
--------- ---------------  ----- --------- -------- -----------------
nve1      10.0.1.12        Up    CP        02:14:09 5254.0012.0012
```

10.0.1.13, the VTEP address of N9K-3, is missing. N9K-1 has a route to 10.0.0.13 (loopback0 of N9K-3) and none to 10.0.1.13. That is the proof: the leaf is alive, its BGP address is known, and its VTEP address is not advertised. On N9K-3, `ip router ospf` is on loopback0 only. The fix is one line on loopback1. A VNI or route target problem is excluded for now: they would not remove a route from the underlay.

> **Exam trap.** A missing NVE peer is not always a fault. NVE peers appear when the VTEPs exchange routes for a VNI that both have. Two leaves with no VNI in common have no reason to be peers.

<!-- section: evpn-route-import | objectives: 1.3.1 -->
## EVPN routes that arrive and are not imported

A leaf uses an EVPN route only if one of its route targets matches an import route target of a local VNI or VRF. An imported path shows `Imported from` under the route distinguisher of the local VNI. When remote MAC addresses are missing although the sessions are up, compare the `RT:` values of the route with the import values of the receiving leaf.

**Worked case.** In an eBGP fabric, N9K-1 is in AS 65011 and N9K-2 in AS 65012. The spine keeps all route targets. Both leaves have VLAN 10 with VNI 10010 and automatic route targets. All sessions are up, but N9K-2 never learns the MAC address of a host on N9K-1. The spine shows (extract):

```text
SPINE-1# show bgp l2vpn evpn 0050.5601.0a0a
Route Distinguisher: 10.0.0.11:32777
BGP routing table entry for [2]:[0]:[0]:[48]:[0050.5601.0a0a]:[0]:[0.0.0.0]/216
  AS-Path: 65011 , path sourced external to AS
    10.0.1.11 (metric 5) from 10.0.0.11 (10.0.0.11)
      Received label 10010
      Extcommunity: RT:65011:10010 ENCAP:8
```

The route carries VNI 10010 (`Received label`) and route target `65011:10010`. The automatic value is ASN:VNI, so N9K-2 imports `65012:10010`. The VNI is right, the next hop is right, the route targets differ: nothing is imported. The fix is a manual route target, the same on all leaves, which Cisco requires with eBGP:

```text
N9K-2(config)# evpn
N9K-2(config-evpn)# vni 10010 l2
N9K-2(config-evpn-evi)# route-target import 65000:10010
N9K-2(config-evpn-evi)# route-target export 65000:10010
```

| Evidence in the route | Cause |
| --- | --- |
| `RT:` with another ASN | Automatic route targets with eBGP |
| `RT:` with another VNI | The same VLAN is mapped to different VNIs: two separate segments |
| No `RT:` at all | `send-community extended` missing on the path |
| No route for the host anywhere | The host is not learned on its own leaf |

> **Exam trap.** The VLAN ID is local, the VNI is not. VLAN 10 on one leaf and VLAN 110 on another can share VNI 10010 and work. The same VLAN 10 with VNIs 10010 and 10011 makes two networks.

<!-- section: evpn-l3vni | objectives: 1.3.1 -->
## Routing between subnets: the L3VNI

Between two leaves, routed traffic uses the L3VNI of the VRF, not the VNI of either subnet. If each subnet works alone and only traffic between subnets on **different** leaves fails, test the L3VNI:

| Evidence | Cause | Fix |
| --- | --- | --- |
| L3VNI `Down` or absent in `show nve vni` | VLAN or SVI of the L3VNI missing or shut down | Create the VLAN with its `vn-segment`, the SVI in the VRF with `ip forward`, `no shutdown` |
| L3VNI absent, SVI up | `member vni 50001 associate-vrf` missing under `nve1`, or `vni 50001` missing in the VRF | Add the missing one |
| L3VNI up, no remote /32 in the VRF | `route-target both auto evpn` missing in the VRF, or different L3VNIs, because the automatic value contains the VNI | Same L3VNI and route targets on all leaves |
| Host routes present, external networks absent | No type 5 route: the prefix is not in the BGP table of the VRF on the border leaf, or is not advertised to EVPN | Redistribute or advertise it there |

With the new L3VNI mode (`vni 50001 l3` in the VRF), there is no VLAN and no SVI. Their absence is then normal. Shut and re-enable the VRF, not the VNI interface.

**Anycast gateway.** All leaves need the same `fabric forwarding anycast-gateway-mac`, and each SVI of an extended VLAN needs `fabric forwarding mode anycast-gateway`. If one leaf has another MAC address, its own hosts work. A virtual machine that moves there keeps the old gateway MAC address in its ARP cache, and loses the other subnets only. Routing protocol adjacencies on these SVIs are not supported.

<!-- section: evpn-bum-dataplane | objectives: 1.3.1 -->
## BUM traffic, ARP and duplicate hosts

If the remote MAC address is in the L2 route table and in the VTEP list, the control plane has done its work. What is left is the replication of broadcast, unknown unicast and multicast (BUM) traffic, and ARP.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| ARP requests don't reach other leaves (multicast underlay) | No PIM neighbor, no RP, or no `ip pim sparse-mode` on loopback1 | The group of the VNI has no working tree | Repair PIM (chapter 13), on the fabric links **and** the NVE loopback |
| Same symptom, underlay without multicast | VNI with an `mcast-group`, or with no replication mode | Nothing replicates | `ingress-replication protocol bgp` on the VNI, on all its leaves |
| ARP fails for one VNI only | `suppress-arp` on a leaf without the gateway of this VNI | ARP suppression needs the anycast gateway on the VTEP | Add the gateway, or remove the option |
| ARP suppression behaves differently from leaf to leaf | The settings differ | They must match in the whole fabric | Same setting everywhere |
| One host is unreachable, and its traffic jumps between leaves | Log: `Freezing potential duplicate host 192.0.2.30/32` | The same address exists twice | Find the second host; `show l2rib internal permanently-frozen-list` lists frozen MAC addresses |

By default, five moves in 180 seconds mark an address as a duplicate and lock it for 30 seconds. After repeated locks, it is frozen for good. A virtual machine that is migrated once does not reach this limit.

> **Exam trap.** The ingress replication list comes from type 3 routes. If type 2 routes arrive and type 3 routes don't, known hosts can talk while ARP and other BUM traffic fail.

<!-- section: evpn-vpc-vtep | objectives: 1.3.1 -->
## VTEPs on a vPC pair

The two peers share one VTEP address, the **secondary** IP address of loopback1, and use it for VXLAN traffic. Both must therefore have the same NVE configuration.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| NVE down or VNIs suspended on a peer | `show vpc consistency-parameters global` shows different NVE values | VNI list, replication or secondary address differs | Same configuration on both peers |
| NVE loopback is `Admin Shut` on the secondary | Peer link down | Expected: remote leaves must send everything to the primary | Repair the peer link |
| No NVE peer for some minutes after a reload | `show nve interface nve1 detail` shows a remaining hold-down time | The source loopback waits for convergence | Wait; no fault |
| A peer that loses all its uplinks drops traffic | No routed path over the peer link | Backup underlay SVI missing, or not in `system nve infra-vlans` | Add the SVI in the default VRF, allow its VLAN on the peer link |

Shutting NVE or its loopback on one peer only is not a supported test: it makes the consistency check fail.

<!-- section: key-points -->
## Key points

- Order: underlay route to the VTEP, EVPN session, NVE peer and VNI, EVPN route, tenant route, then packets.
- EVPN sessions up do not prove that the VTEP loopback is reachable: they use another loopback.
- `RT:` decides the import. Automatic values contain the ASN, so eBGP needs manual ones; no `RT:` means `send-community extended` is missing.
- eBGP spines need `retain route-target all` and an unchanged next hop; iBGP spines need `route-reflector-client`.
- Failure between subnets only: L3VNI. Large packets only: MTU, 50 bytes of overhead.
- BUM needs a PIM tree that includes the NVE loopback, or type 3 routes with ingress replication.
- ARP suppression needs the anycast gateway on the VTEP and the same setting everywhere.
- vPC VTEP: same secondary address, same NVE configuration, backup SVI in the infra VLAN list.
