A multicast fault is invisible in the unicast tables: the servers answer to ping, and yet the stream doesn't arrive. The proof is in the multicast tables, read along the path of the traffic. A first-hop redundancy fault makes the default gateway of a VLAN unstable. This chapter covers both on NX-OS 10.6(x). Topology:

```text
Source 192.168.20.5 (VLAN 20) - LEAF-2 === SPINE-1, SPINE-2 === LEAF-1 - receivers (VLAN 10)
LEAF-1: Eth1/49 to SPINE-1 (10.1.1.0), Eth1/50 to SPINE-2 (10.1.1.2). RP 10.0.0.254 (Anycast-RP)
N9K-1 and N9K-2: vPC pair, SVI VLAN 10 (10.10.10.2 and 10.10.10.3), gateway 10.10.10.1
```

<!-- section: multicast-path | objectives: 1.1.3 -->
## Follow the multicast path, one stop at a time

In the normal state of an ASM group, the receiver's switch has a (\*,G) entry toward the RP and, when traffic flows, an (S,G) entry toward the source. In each entry, the incoming interface is the RPF interface, and the outgoing list contains the next segment. Start at the receiver and go back to the source:

| Stop | Check | If it fails |
| --- | --- | --- |
| 1. Receiver's switch: is there a member? | `show ip igmp groups` | The host didn't join, `ip igmp access-group` refuses the group, or the host is in another VLAN |
| 2. Is there a (\*,G) entry? | `show ip mroute 239.1.1.10` | IGMP or PIM missing on the SVI |
| 3. Is the RP known for **this** group? | `show ip pim rp` | RP mapping missing, or the group is outside its range |
| 4. Is there a unicast route to the RP and to the source? | `show ip route 10.0.0.254` | Underlay fault (chapter 11) |
| 5. Is there a PIM neighbor on the incoming interface? | `show ip pim neighbor` | `ip pim sparse-mode` missing on one end |
| 6. Source's switch: is there an (S,G) entry? | `show ip mroute` on the first-hop switch | No traffic from the source, or PIM missing on its SVI |
| 7. Does the RP know the source? | `show ip mroute` on the RP | The Register messages don't reach the RP |

If the stream arrives, a (\*,G) entry without an (S,G) entry is not a fault: `ip pim spt-threshold infinity` keeps the traffic on the shared tree.

> **Exam trap.** The entry (\*, 232.0.0.0/8) with a `Null` incoming interface is present on healthy switches. It is the default SSM range, not a failed group.

<!-- section: rpf-rp | objectives: 1.1.3 -->
## No RP, or no RPF path

The user sees the same symptom with both faults. The evidence separates them.

| Finding | Cause | Fix |
| --- | --- | --- |
| `show ip pim rp` lists no RP for the group; the (\*,G) entry has incoming interface `Null` | No mapping for this group on this switch | `ip pim rp-address 10.0.0.254 group-list <range>` with the right range, on **every** router |
| The RP is listed, but `show ip route` has no route to it | The RP loopback isn't advertised in the IGP | Add the loopback to OSPF |
| The RP and the route exist, but the incoming interface has no PIM neighbor | PIM missing on one end of the link | `ip pim sparse-mode` on both ends |
| Auto-RP or BSR is used, and one switch learns no RP | NX-OS neither listens to these messages nor forwards them by default | `ip pim auto-rp forward listen` or `ip pim bsr forward listen` on every router |
| The RP has (\*,G), but no (S,G) when the source sends | Registers lost: no RP mapping on the source's switch, register source address that the RP can't reach, or a register policy | Correct the mapping, or choose a reachable address with `ip pim register-source loopback0` |
| The stream arrives on another interface than the incoming interface of the (S,G) entry | An `ip mroute` route, used only for the RPF check, is wrong | Correct or remove it |
| Group in 232.0.0.0/8, IGMPv2 receivers, no (S,G) | SSM needs a source, and an IGMPv2 report contains none. NX-OS interfaces use IGMPv2 by default | `ip igmp version 3` with IGMPv3 hosts, or `ip igmp ssm-translate` |

**Short case.** Receivers of 239.2.0.7 work, receivers of 239.1.1.10 don't, on the same VLAN of LEAF-1.

```text
LEAF-1# show ip mroute 239.1.1.10
IP Multicast Routing Table for VRF "default"
(*, 239.1.1.10/32), uptime: 00:12:41, igmp ip pim
  Incoming interface: Null, RPF nbr: 0.0.0.0
  Outgoing interface list: (count: 1)
    Vlan10, uptime: 00:12:41, igmp
```

The receiver is there: `Vlan10` was added by `igmp`. The other group uses the same RP and works, so the route to the RP and the PIM neighbors are fine. `show ip pim rp` on LEAF-1 shows RP 10.0.0.254 with the group range 239.2.0.0/16 only. 239.1.1.10 is outside this range. Correct the `group-list`.

> **Exam trap.** "The RP is reachable" and "the RP is configured for the group" are two facts. A ping to 10.0.0.254 proves only the first one.

<!-- section: pim-ecmp-case | objectives: 1.1.3 -->
## Worked case: half of the groups fail

**Symptom.** Since the replacement of SPINE-1, some multicast groups reach the receivers of LEAF-1 and others don't. Unicast works, and OSPF is FULL with both spines.

```text
LEAF-1# show ip pim neighbor
PIM Neighbor Status for VRF "default"
Neighbor        Interface            Uptime    Expires   DR       Bidir-  BFD    ECMP Redirect
                                                         Priority Capable State     Capable
10.1.1.2        Ethernet1/50         5d03h     00:01:31  1        yes     n/a     no
```

| Group | Incoming interface on LEAF-1 | Traffic |
| --- | --- | --- |
| 239.1.1.10 | Ethernet1/50 | Arrives |
| 239.1.1.30 | Ethernet1/49 | Doesn't arrive |

**What the evidence excludes.** Both groups have an incoming interface, so the RP mapping and the route exist. The failing group uses the link to SPINE-1, and no PIM neighbor exists on this link.

**Cause.** The unicast table has two equal paths, and RPF spreads the groups over them. An interface **without a PIM neighbor can still be selected** as the RPF interface. The join then goes to a router that doesn't process it. OSPF was configured on the new spine, PIM was not.

**Fix.** On SPINE-1, `feature pim`, then `ip pim sparse-mode` on the links to the leaves. Cisco's rule is to enable PIM on every Layer 3 interface between sources, receivers and RPs, and on both ends of ECMP links.

> **Exam trap.** OSPF FULL proves nothing about PIM. When only some groups fail, compare the list of OSPF neighbors with the list of PIM neighbors.

On a **vPC pair**, some findings aren't the cause:

| Finding | Interpretation |
| --- | --- |
| The (S,G) entry has an empty outgoing list on one peer and a full one on the other | Normal: the source's traffic was hashed to one peer |
| No PIM neighbor with a router connected **through a vPC** | Not supported, and multicast packets can be dropped: use routed links |
| One PIM neighbor on the SVI of a vPC VLAN, and it is the vPC peer | Normal: the only supported adjacency on this SVI |

<!-- section: hsrp-states | objectives: 1.1.4 -->
## HSRP: read the state on both switches

In the normal state, one switch is Active, the other is Standby, and each one shows the address of the other. Always read `show hsrp brief` on **both**: half of the evidence is on the peer.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| Both switches are Active | Each one shows `local` as the active address | Hellos don't arrive: VLAN not carried between the switches, ACL that blocks UDP 1985 to 224.0.0.2 (version 1) or 224.0.0.102 (version 2), or different HSRP versions | Restore the Layer 2 path, correct the ACL, or use the same version |
| Log `HSRP_ENGINE-4-BADAUTH2` | The message gives the address of the sender | Different authentication strings | Same authentication on all members |
| Log `HSRP_ENGINE-4-DIFFVIP1` | The message gives both virtual addresses | A typing error in the virtual IP | Correct it on one switch |
| Log `HSRP_ENGINE-4-DUPADDR` | The source of a received HSRP message is our own address | Two SVIs with the same address | Correct one SVI |
| The preferred switch stays Standby after a reload | Priority 110 against 100, no `P` in the output | Preemption is off by default | `preempt` on the preferred switch |
| The Active switch lost its uplink and keeps the role | Its priority went from 110 to 100, the peer has 100 | The decrement (10 by default) is too small | A decrement above 10, and `preempt` on the peer |
| State Init | HSRP isn't running on the interface | SVI down | Bring the SVI up (`no shutdown`, active VLAN) |

`HSRP_ENGINE-5-GRPSTATECHANGE` records each change of state with its reason.

**Worked case: two gateways for one VLAN.** Hosts in VLAN 10 lose their gateway from time to time since the installation of N9K-2.

| Check | N9K-1 | N9K-2 |
| --- | --- | --- |
| `show hsrp brief`, Vlan10, group 10 | Active, priority 110 | Active, priority 100 |
| Virtual MAC address of the group | 0000.0c9f.f00a | 0000.0c07.ac0a |
| Ping to the SVI address of the other switch | Works | Works |
| ACL on the SVI | None | None |
| `BADAUTH2` in the log | None | None |

The ping proves the Layer 2 path, and the table excludes an ACL and the authentication. The virtual MAC addresses give the answer: 0000.0c9f.fxxx belongs to HSRP **version 2** (groups 0 to 4095), 0000.0c07.acxx to **version 1** (0 to 255). The group is in hexadecimal: `0a` is 10. The versions don't interoperate, so each switch believes that it is alone. Enter `hsrp version 2` on the SVI of N9K-2: one switch must become Standby, and both must show the same virtual MAC address.

> **Exam trap.** Priorities never explain two Active switches. When hellos pass, there is one Active, whatever the priorities.

<!-- section: vrrp-vpc | objectives: 1.1.4 -->
## VRRP faults, and FHRP on a vPC pair

VRRP is diagnosed in the same way: `show vrrp` or `show vrrpv3 brief` on both switches, one primary and one backup expected. Its defaults differ from those of HSRP:

| Symptom | Cause | Fix |
| --- | --- | --- |
| The VRRPv2 group is configured but doesn't run | On NX-OS, a new group is shut down | `no shutdown` in the group |
| The role moves back as soon as the preferred switch returns, and traffic is lost | Preemption is **on** by default; the uplinks aren't ready | `no preempt`, or a preemption delay in VRRPv3 |
| Two primaries, VRRPv2 | Different group numbers, passwords or advertisement intervals: a VRRPv2 router discards a packet whose interval differs from its own (RFC 3768) | Same group, authentication and interval |
| The primary lost its uplink and keeps the role | The `track` value replaces the priority (HSRP subtracts a decrement), and it is still above the priority of the backup | A lower `track` value |
| The gateway forwards, but an application gets no answer from the virtual IP itself | By default, the primary drops packets addressed to the virtual IP | `secondary` option on the `address` command |
| `feature vrrpv3` can't be used with the existing groups | VRRPv2 and VRRPv3 don't run together | Remove VRRPv2 with `no feature vrrp` first |

On a vPC pair, not every finding is a fault:

| Finding on a vPC pair | Normal or fault? |
| --- | --- |
| The Standby switch forwards traffic sent to the virtual MAC address | Normal: both peers forward |
| Only the Active switch answers ARP for the virtual IP | Normal |
| One peer in Listen state | Not supported: the pair must be Active and Standby, or both Listen |
| Some storage arrays or load balancers can't leave their VLAN | They reply to the MAC address of one switch instead of the virtual one. Configure `peer-gateway` (chapter 15) |

<!-- section: key-points -->
## Key points

- Multicast: go from the receiver to the source. IGMP member, (\*,G), RP for the group, route, PIM neighbor, (S,G), registers.
- `Null` incoming interface: no RPF path. `show ip pim rp` tells whether the RP mapping or the route is missing.
- An ECMP link without PIM can still be the RPF interface: some groups fail, unicast works.
- Two Active switches: hellos lost or refused. The virtual MAC address reveals the HSRP version.
- HSRP preemption is off by default, VRRP preemption is on, and a VRRPv2 group starts shut down.
- On a vPC pair, both peers forward, and the Active switch alone answers ARP.
