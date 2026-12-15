Objective 1.2 covers the Layer 2 tools that connect servers and access switches to a pair of Nexus switches: LACP port channels, spanning tree (Rapid PVST+ and MST) and virtual port channels (vPC). The blueprint writes "RSTP+": on NX-OS, that is Rapid PVST+, the default spanning tree mode. A vPC lets a downstream device bundle links to two switches into one port channel, so all links forward and spanning tree blocks nothing. vPC relies on LACP and keeps spanning tree as a safety net, so the three are tested together. This chapter uses NX-OS 10.6(x) on Nexus 9000 switches. Topology:

```text
N9K-1 (vPC primary) ==== port-channel 1: vPC peer link (Eth1/53-54) ==== N9K-2 (secondary)
N9K-1 Eth1/48 192.168.255.1/30 ---- peer-keepalive, VRF VPC-KA ---- N9K-2 Eth1/48 192.168.255.2/30
N9K-1 Eth1/1 and N9K-2 Eth1/1 ---- ACC-1 (access switch), port-channel 20 = vPC 20
```

<!-- section: lacp-port-channels | objectives: 1.2.1 -->
## LACP port channels on NX-OS

A port channel bundles up to **32** physical links into one logical interface (one LACP passage of the 10.6 guide gives 16). LACP needs `feature lacp`. The mode is set per member with `channel-group <number> mode {on | active | passive}`:

| Mode | Behavior | Result with the other side |
| --- | --- | --- |
| `on` (default) | Static bundle, no LACP packets | Works only with `on`; facing `active` or `passive`, no port channel forms |
| `active` | Starts LACP negotiation | Forms a channel with `active` or `passive` |
| `passive` | Answers LACP but never starts it | Forms a channel only with `active`; `passive` + `passive` never forms |

| Parameter | NX-OS default |
| --- | --- |
| LACP system priority and port priority | 32768 (lower value = higher priority) |
| LACP administrative key | Equal to the channel-group number |
| LACP rate | Normal, 30 s; `lacp rate fast` gives 1 s (not recommended, especially on vPC peer-link members) |
| Minimum links | 1; `lacp min-links <n>` on the port-channel interface |
| Ports without LACP PDUs | Suspended (`lacp suspend-individual` is the default) |
| Load balancing | One method for the whole device (`port-channel load-balance`): source and destination MAC for Layer 2, source and destination IP and Layer 4 port for Layer 3 |

The suspend-individual default prevents loops when one side is misconfigured, but it can stop a server that needs a working link before its LACP driver starts (PXE boot, for example). Two fixes exist: `no lacp suspend-individual` lets the port run as an individual link, and delayed LACP (`lacp mode delay`) brings up one member as a regular port first. Cisco does not recommend combining both on the same port channel.

> **Exam trap.** The NX-OS default channel mode is `on`, not LACP. A port channel built with `channel-group 20` alone is static; if the other side runs LACP `active`, the links stay individual. Configure `mode active` on both sides, and remember that `passive` facing `passive` never forms a bundle.

<!-- section: stp-rpvst-mst | objectives: 1.2.1 -->
## Rapid PVST+ and MST

NX-OS runs **Rapid PVST+** by default: one 802.1w (RSTP) instance per VLAN. **MST** (802.1s) maps many VLANs to a small number of instances, which scales better when thousands of VLANs exist. Changing the mode with `spanning-tree mode mst` or `spanning-tree mode rapid-pvst` disrupts traffic, because all spanning tree instances restart.

| Parameter | Rapid PVST+ | MST |
| --- | --- | --- |
| Instances | One per VLAN | Up to 65, including instance 0 (IST) |
| Default VLAN mapping | Not applicable | VLANs 1–3967 in instance 0 |
| Default bridge priority | 32768; the extended system ID adds the VLAN ID (VLAN 1 shows 32769) | 32768 |
| Timers | Hello 2 s, forward delay 15 s, max age 20 s | Same, plus max hops 20 |
| Region parameters | None | Name (empty by default), revision (0), VLAN-to-instance map |

Two switches are in the same MST region only if the name, revision number and VLAN mapping match exactly. MST changes are made in a submode and applied only on `exit`; `abort` leaves without saving:

```text
N9K-1(config)# spanning-tree mode mst
N9K-1(config)# spanning-tree mst configuration
N9K-1(config-mst)# name DC-POD1
N9K-1(config-mst)# revision 1
N9K-1(config-mst)# instance 1 vlan 10-20
N9K-1(config-mst)# exit
```

The root bridge is set with `spanning-tree vlan <range> priority <value>` (multiples of 4096) or `spanning-tree vlan <range> root primary`. Path cost uses the short method by default (1 Gb/s = 4, 10 Gb/s = 2, 40 Gb/s = 1). With `spanning-tree pathcost method long`, the values become 20000, 2000 and 500.

> **Exam tip.** If an MST question shows two switches with the same instances but a different revision number or region name, they are in different regions: each sees the other as a separate region, and load sharing by instance no longer works between them.

<!-- section: stp-port-types | objectives: 1.2.1 -->
## Port types, Bridge Assurance and guards

NX-OS classifies spanning tree ports in three types. The default is **normal**.

| Port type | Connects to | Behavior |
| --- | --- | --- |
| `spanning-tree port type edge` | A host on an access port | Goes straight to forwarding at link up |
| `spanning-tree port type edge trunk` | A host on a trunk (hypervisor, for example) | Same on a trunk; a received BPDU removes the edge behavior |
| `spanning-tree port type network` | Another switch | Bridge Assurance runs on the port |
| `spanning-tree port type normal` | Unknown device | Standard spanning tree transitions |

Global defaults change all access ports at once: `spanning-tree port type edge default` or `spanning-tree port type network default`.

**Bridge Assurance** is enabled by default but acts only on **network** ports. It works only with Rapid PVST+ and MST, and both ends of the link must run it. With Bridge Assurance, a network port sends BPDUs every hello, even when it is alternate or backup. If no BPDU arrives, the port moves to blocking until BPDUs come back. This catches a unidirectional link or a neighbor that forwards traffic without running spanning tree. When only one side has a network port, that side blocks.

| Feature | Default | Effect |
| --- | --- | --- |
| BPDU guard (`spanning-tree port type edge bpduguard default` or per port) | Disabled | An edge port that receives a BPDU is error-disabled |
| BPDU filter | Disabled | Edge ports stop sending BPDUs; a received BPDU removes the edge status |
| Root guard | Disabled | A superior BPDU puts the port in root-inconsistent (blocking) state |
| Loop guard | Disabled | A port that stops receiving BPDUs goes loop-inconsistent instead of forwarding |

> **Exam trap.** Bridge Assurance blocks a link when the other end is not a network port or does not support Bridge Assurance. If a new inter-switch trunk stays blocked after `spanning-tree port type network` on one side only, configure the same port type on the other side.

<!-- section: vpc-architecture | objectives: 1.2.1 -->
## vPC architecture and configuration

A vPC domain joins two Nexus switches (the vPC peers) so that a downstream device sees one LACP partner. Each component has a precise job:

| Component | Role | Key rules |
| --- | --- | --- |
| vPC domain | Groups the two peers | ID 1–1000, the same on both peers, one domain per switch |
| Peer link | Port channel between peers: synchronizes MAC addresses, IGMP and other state with CFSoE; carries flooded traffic and BPDUs | Trunk, 10 Gb/s or faster, at least two links on different modules; network port type recommended; MTU 9216 by default |
| Peer-keepalive link | Layer 3 heartbeat that tells a failed peer link from a failed peer | Separate VRF recommended (management VRF by default); interval 1 s, timeout 5 s, UDP 3200; never over the peer link |
| vPC member port | Port channel toward the downstream device, with the same vPC number on both peers | `vpc <number>`; LACP active recommended |
| Orphan port | Single-attached port on one peer | Not protected by vPC |

The keepalive is used **only when the peer link fails**, but the peer link does not come up until the keepalive is up. The election makes one peer **primary** and the other **secondary**. The lower `role priority` wins (default 32667); on a tie the lower system MAC address wins. The role is sticky: after a reload, the old primary does not take its role back. The vPC `system-priority` (default 32667) is the LACP system priority that both peers present to downstream devices, so it must match on both peers.

Cisco's procedure is: enable the features, create the keepalive VRF and its Layer 3 interface, create the domain with the keepalive, configure the peer link, then the vPC member ports. The same configuration, with mirror addresses and a higher role priority, goes on N9K-2:

```text
N9K-1(config)# feature vpc
N9K-1(config)# feature lacp
N9K-1(config)# vrf context VPC-KA
N9K-1(config-vrf)# exit
N9K-1(config)# interface ethernet1/48
N9K-1(config-if)# no switchport
N9K-1(config-if)# vrf member VPC-KA
N9K-1(config-if)# ip address 192.168.255.1/30
N9K-1(config-if)# no shutdown
N9K-1(config-if)# exit
N9K-1(config)# vpc domain 10
N9K-1(config-vpc-domain)# role priority 100
N9K-1(config-vpc-domain)# peer-keepalive destination 192.168.255.2 source 192.168.255.1 vrf VPC-KA
N9K-1(config-vpc-domain)# exit
```

```text
N9K-1(config)# interface port-channel 1
N9K-1(config-if)# switchport mode trunk
N9K-1(config-if)# spanning-tree port type network
N9K-1(config-if)# vpc peer-link
N9K-1(config-if)# exit
N9K-1(config)# interface ethernet1/1
N9K-1(config-if)# switchport mode trunk
N9K-1(config-if)# channel-group 20 mode active
N9K-1(config-if)# exit
N9K-1(config)# interface port-channel 20
N9K-1(config-if)# vpc 20
```

The peer-link members (Eth1/53-54) join port-channel 1 the same way. The vPC number must be the same on both peers.

> **Exam trap.** The peer-keepalive must not run over the peer link: if the peer link fails, the keepalive must still tell the secondary whether the primary is alive. A question that puts the keepalive in a VLAN carried by the peer link describes a design error.

<!-- section: vpc-consistency-failures | objectives: 1.2.1 -->
## Consistency checks and failure scenarios

The peers have separate control planes, so they compare their configuration over CFSoE. Parameters are in two classes:

| Class | Examples | Effect of a mismatch |
| --- | --- | --- |
| Type 1 (must be identical) | Port-channel mode, speed, duplex, trunk mode, native VLAN, allowed VLANs; STP mode, MST region, STP enabled per VLAN; Bridge Assurance, port type, loop guard, root guard; MTU | The vPC is suspended, fully or partly |
| Type 2 (should be identical) | MAC aging, static MAC entries, ACL, QoS, BPDU guard and filter, STP cost and priority, HSRP, PIM, routing, SVI on both peers | The vPC stays up; traffic may misbehave; reported by the type-2 check |

**Graceful consistency check** (enabled by default) limits the damage of a type 1 mismatch introduced on a working vPC: only the links of the **secondary** are suspended. A per-VLAN check, which cannot be disabled and does not apply to MST, suspends only the inconsistent VLANs. A VLAN that exists on one peer only passes no traffic on the vPC or the peer link: create every vPC VLAN on both peers, or the VLAN is suspended. `show vpc consistency-parameters` lists the compared values.

| Failure | What happens |
| --- | --- |
| Peer link down, keepalive up | The secondary suspends its vPC member ports and the SVIs of vPC VLANs; traffic uses the primary |
| Keepalive down, peer link up | Forwarding continues (the keepalive is only consulted when the peer link fails); restore it before a second failure |
| Peer link and keepalive down, both peers alive | **Dual-active**: the secondary assumes the primary is down and also acts as primary; when the links return, the vPC links of the new secondary go down and up |
| Primary switch fails | The peer link goes down; the secondary ignores keepalives during the hold-timeout (default 3 s), then, if no keepalive arrives before the timeout ends (default 5 s), it becomes primary |
| Both peers reload, only one returns | vPCs stay down unless `auto-recovery` is configured (disabled by default, 240 s, range 240–3600 s) |

Orphan ports on the secondary are not suspended by default. `vpc orphan-ports suspend` on a physical or port-channel interface makes the secondary shut it with its vPC ports, so the device fails over to its link on the primary. `delay restore` keeps the vPC down on a reloaded peer until routing has converged; a VLAN-interface option of the same command (spelled `interfaces-vlan` in the 10.6 guide) does the same for the SVIs.

Cisco's multicast guide shows this `show vpc` layout on a primary peer:

```text
N9K-1# show vpc
Legend:
(*) - local vPC is down, forwarding via vPC peer-link
vPC domain id : 10
Peer status : peer adjacency formed ok
vPC keep-alive status : peer is alive
Configuration consistency status : success
Per-vlan consistency status : success
Type-2 consistency status : success
vPC role : primary
Number of vPCs configured : 1
Peer Gateway : Disabled
Dual-active excluded VLANs : -
Graceful Consistency Check : Enabled
Auto-recovery status : Disabled
Delay-restore status : Timer is off.(timeout = 30s)
Delay-restore SVI status : Timer is off.(timeout = 10s)
vPC Peer-link status
---------------------------------------------------------------------
id Port Status Active vlans
-- ---- ------ --------------------------------------------------
1 Po1 up 10-20
vPC status
----------------------------------------------------------------------
id Port Status Consistency Reason Active vlans
-- ---- ------ ----------- ------ ------------
20 Po20 up success success 10-20
```

Read the peer, keepalive and consistency lines first; for a vPC that is down, `show vpc consistency-parameters vpc <number>` gives the reason.

<!-- section: vpc-enhancements | objectives: 1.2.1 -->
## vPC enhancements: peer-switch, peer-gateway and Layer 3

These features are configured in `vpc domain` mode on **both** peers:

| Command | Problem it solves | Notes |
| --- | --- | --- |
| `peer-switch` | Without it, the STP root is one peer (Cisco recommends the primary) and a primary failure means STP reconvergence | Both peers appear as one STP root and both send BPDUs; set the **same** lowest bridge priority on both peers; for pure vPC topologies |
| `peer-gateway` | Some hosts (NAS, load balancers) send frames to the router MAC of one peer instead of the FHRP virtual MAC; such frames cross the peer link and may be dropped | Each peer routes frames sent to the MAC of the other; disables IP redirects on vPC VLAN SVIs; TTL is decremented |
| `ip arp synchronize` (`ipv6 nd synchronize`) | ARP or ND tables rebuild slowly after a peer-link flap or a peer reload | Synchronizes the tables over CFSoE |
| `layer3 peer-router` | A router attached by vPC forms routing adjacencies with both peers over a vPC VLAN | Unicast routing only; multicast needs dedicated Layer 3 links |
| `auto-recovery` | Only one peer returns after a power outage | It brings up its vPCs after the reload delay |

With HSRP or VRRP on the vPC VLANs, both peers forward traffic sent to the virtual MAC, and only the active FHRP router answers ARP (chapter 12). Cisco recommends the vPC primary as FHRP active and STP root, and an extra routed path between the peers in case one loses its uplinks.

> **Exam tip.** "Both peers must appear as one root bridge" points to `peer-switch` with the same bridge priority on both. "A storage array replies to the physical MAC of one Nexus" points to `peer-gateway`. "A router must peer with the Nexus pair over a vPC" points to `layer3 peer-router`.

<!-- section: key-points -->
## Key points

- NX-OS port channels default to mode `on` (static); LACP needs `feature lacp` and `active` on at least one side. `passive` + `passive` never forms.
- LACP defaults: priorities 32768, 30 s rate, `lacp suspend-individual`, minimum one link, up to 32 links.
- Rapid PVST+ is the default spanning tree mode. MST needs the same name, revision and VLAN map to share a region; changes apply on `exit`.
- Port type normal is the default. Bridge Assurance is on by default but acts only on network ports, and both ends need it.
- vPC: domain 1–1000, peer link as an LACP trunk with port type network, peer-keepalive in its own VRF and never on the peer link.
- Lower role priority wins the primary role, then lower MAC; roles are sticky. System priority 32667 must match on both peers.
- Type 1 mismatches suspend vPCs; graceful consistency check suspends only the secondary; type 2 mismatches only warn.
- Peer link down with keepalive up: the secondary suspends its vPCs and vPC SVIs. Auto-recovery is off by default.
- `peer-switch` gives one STP root, `peer-gateway` routes for the peer's MAC, `layer3 peer-router` allows unicast peering over a vPC.
