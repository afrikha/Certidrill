Chapter 46 showed how a receiver asks its router for a group. **PIM** (Protocol Independent Multicast) then brings one copy of the stream across the network. It has four forms: sparse mode (PIM-SM), source-specific (PIM-SSM), bidirectional (PIM-BIDIR) and PIM for IPv6.

```text
 source                                                   receivers
 203.0.113.20 --- R1 ----------- 15 ------------ R3 --- LAN 10.3.0.0/24
                   \                            /
                    ------ 20 ---- R5 ---- 10 --
 R1 10.0.0.1    R3 10.0.0.3    R5 10.0.0.5 (meeting point)    numbers: IS-IS metrics
```

<!-- section: pim-choice | objectives: 4.4.1 -->
## Three ways to build a tree

PIM doesn't calculate routes. It uses the unicast table, whatever protocol filled it: this is the meaning of "protocol independent". A router that wants a stream sends a **join** toward the **root** of a tree. Each router on the way notes the interface where the join arrived, then sends its own join to the next one. The stream comes down the same way.

| | PIM-SM | PIM-SSM | PIM-BIDIR |
| --- | --- | --- | --- |
| Root | A **rendezvous point** (RP) first, the source later | The source | The RP address, always |
| State | (\*,G), then (S,G) | (S,G) only | (\*,G) only |
| The receiver knows | The group | The source and the group | The group |
| Receiver protocol | IGMPv2 or IGMPv3 | IGMPv3 | IGMPv2 or IGMPv3 |
| RP needed | Yes | No | Yes |
| Best for | Sources that receivers can't know in advance | A few known sources, such as television | Many hosts that send **and** receive |
| Price | The most messages | The application must publish the source | Traffic never leaves the shared tree |

The choice is made **per range of groups**, not per router. One router can treat 232.0.0.0/8 as SSM, one range as sparse and another as BIDIR. All routers must agree on the mode and on the RP of each range.

> **Exam trap.** "No RP" in a requirement means SSM. "Least state with many senders" means BIDIR. "Receivers don't know the source" excludes SSM.

<!-- section: sparse-mode | objectives: 4.4.1 -->
## PIM-SM: meet at the RP, then take the direct way

A receiver behind R3 asks for 233.252.0.10. R3 doesn't know any source, so it joins the **shared tree** toward the RP, R5.

The source starts to send. R1, its first router, knows the RP address but no receiver. It encapsulates the packets in unicast **Register** messages to R5. R5 forwards them down the shared tree and joins the source. When the packets also arrive without encapsulation, R5 sends a **Register-Stop** to R1.

R3 now receives packets, so it knows the source. By default, it leaves the shared tree at the first packet and joins the **shortest-path tree** (SPT). Compare the metrics:

| Path of the stream | Metric seen from R3 |
| --- | --- |
| Shared tree, R1 to R5 to R3 | 10 + 20 = 30 |
| SPT, R1 to R3 | 15 |

R3 joins the source through R1. When packets arrive this way, it sends a **Prune (S,G,rpt)** toward the RP: it stops this source on the shared tree only.

To keep a group on the shared tree, configure the threshold `infinity` on the last-hop router: `spt-threshold infinity` under `router pim` on IOS XR, `ip pim spt-threshold infinity` on IOS XE.

On a LAN with several PIM routers, one is the **designated router** (DR). It sends the registers and the joins for the hosts of the LAN. The highest priority wins (default 1, and the value of the interface replaces the global one), then the highest address. On IOS XR, `sticky-dr` keeps the elected router in its role when the old one returns.

If several routers send the same stream **onto** one LAN, their **Assert** messages leave one forwarder. A source tree wins over the shared tree. Then come the lowest distance, the lowest metric and the highest address.

> **Exam trap.** Joins travel from router to router and need PIM on each link. A Register is a unicast packet from the first router to the RP. If a filter blocks it, receivers join correctly and still see nothing.

<!-- section: sparse-configuration | objectives: 4.4.1 -->
## Configure PIM-SM

On IOS XR, multicast is enabled under `multicast-routing`, which starts PIM and IGMP on the interfaces. `router pim` holds only the PIM settings:

```text
ipv4 access-list ASM-GROUPS
 10 permit ipv4 any 233.252.0.0 0.0.0.127
!
multicast-routing
 address-family ipv4
  interface all enable
!
router pim
 address-family ipv4
  rp-address 10.0.0.5 ASM-GROUPS
```

On IOS XE, PIM is enabled on each interface:

```text
ip multicast-routing distributed
access-list 10 permit 233.252.0.0 0.0.0.127
ip pim rp-address 10.0.0.5 10
!
interface GigabitEthernet0/0/1
 ip pim sparse-mode
```

Three rules apply to both systems:

- Enter the same RP address on **every** router, the RP included.
- Without an access list, the RP serves all of 224.0.0.0/4.
- The RP address must be in the IGP. It is usually a loopback.

> **Exam trap.** On IOS XR, a PIM interface setting has no effect until the interface is enabled under `multicast-routing`.

<!-- section: reading-state | objectives: 4.4.1 -->
## Read the state and the RPF check

A multicast router accepts a packet only on the interface that leads back to the root of the tree. This is the **RPF** (reverse path forwarding) check. Here is R3, on IOS XR, after the change to the SPT (extract, flags removed):

```text
RP/0/RP0/CPU0:R3# show pim topology 233.252.0.10
(*,233.252.0.10) SM Up: 00:21:39 RP: 10.0.0.5
JP: Join(00:00:50) RPF: GigabitEthernet0/0/0/0,10.0.35.5

(203.0.113.20,233.252.0.10)SPT SM Up: 00:21:02
JP: Join(00:00:22) RPF: GigabitEthernet0/0/0/1,10.0.13.1
```

| Entry | Root | RPF interface | Reason |
| --- | --- | --- | --- |
| (\*,G) | R5, the RP | Gi0/0/0/0, toward R5 | Metric 10, against 15 + 20 = 35 by R1 |
| (S,G), marked `SPT` | The source | Gi0/0/0/1, toward R1 | Metric 15, against 30 by R5 |

Two entries of one group can have two different RPF interfaces: this is normal.

If the best unicast route to the source points to an interface without PIM, there is no neighbor to join. Unicast works, and the stream stops. Enable PIM on this link.

| Question | IOS XR | IOS XE |
| --- | --- | --- |
| Is there a neighbor on the link? | `show pim neighbor` | `show ip pim neighbor` |
| Which mode and which RP for this group? | `show pim group-map` | `show ip pim rp mapping` |
| Which state, which RPF interface? | `show pim topology` | `show ip mroute` |
| Which way back to the source? | `show pim rpf` | `show ip rpf` |

> **Exam tip.** Test the check with the **source** address for (S,G), with the **RP** address for (\*,G).

<!-- section: ssm | objectives: 4.4.1 -->
## PIM-SSM: join the source at once

With SSM, the receiver's IGMPv3 report contains the source and the group. R3 immediately sends an (S,G) join toward the source. RP, shared tree, Register and change of tree all disappear.

| Setting | IOS XR | IOS XE |
| --- | --- | --- |
| 232.0.0.0/8 treated as SSM | By default | `ip pim ssm default` |
| Another range | `ssm range` with an access list, under `multicast-routing` | `ip pim ssm range` with an access list |
| IGMP version on the receiver LAN | 3 by default | 2 by default: enter `ip igmp version 3` |

SSM isn't another interface mode: the interfaces stay in sparse mode, and the range decides.

> **Exam trap.** An IGMPv2 host in the SSM range gives no source. The router has nothing to join, and adding an RP doesn't help. The host needs IGMPv3, or its router must add the source (SSM mapping).

<!-- section: bidir | objectives: 4.4.1 -->
## PIM-BIDIR: one shared tree, both ways

In a market data application, 200 hosts send to the same group. PIM-SM may create 200 (S,G) entries. BIDIR keeps **one** (\*,G) entry: packets go up from any sender to the root and down to the receivers on the same tree. There is no Register and no SPT.

Without a source tree, the usual RPF check can't prevent loops. BIDIR elects on each link one **designated forwarder** (DF) per RP address: the router with the best unicast route to the RP. Only the DF sends packets from this link up toward the root.

The RP address for BIDIR here is 10.0.0.55, another loopback of R5: the same address can't serve sparse mode groups too. On IOS XR, the keyword `bidir` is enough:

```text
ipv4 access-list BIDIR-GROUPS
 10 permit ipv4 any 233.252.0.128 0.0.0.127
!
router pim
 address-family ipv4
  rp-address 10.0.0.55 BIDIR-GROUPS bidir
```

IOS XE needs the function first:

```text
ip pim bidir-enable
access-list 20 permit 233.252.0.128 0.0.0.127
ip pim rp-address 10.0.0.55 20 bidir
```

The election, seen from R3 (IOS XR):

```text
RP/0/RP0/CPU0:R3# show pim df winner 10.0.0.55
RP               Interface                DF Winner        Metrics
10.0.0.55        GigabitEthernet0/0/0/0   10.0.35.5        [0/0]
10.0.0.55        GigabitEthernet0/0/0/1   10.0.13.3        [115/10]
10.0.0.55        GigabitEthernet0/0/0/3   10.3.0.3         [115/10]
```

R5 owns the address, so it wins on its link. Between R1 and R3, R3 wins: its metric to the RP is 10, and R1's is 20. The brackets contain the distance and the metric.

> **Exam trap.** The DR and the DF are two elections. The DR depends on priority and address, the DF on the route to the RP. All the routers of a BIDIR range must support BIDIR.

<!-- section: pim-ipv6 | objectives: 4.4.1 -->
## PIM for IPv6

These points change:

| | IPv4 | IPv6 |
| --- | --- | --- |
| Receiver protocol | IGMP | MLD |
| PIM messages between neighbors (IP protocol 103) | 224.0.0.13 | `ff02::d`, sent from the **link-local** address |
| SSM range | 232.0.0.0/8 | `ff3x::/32`, with any scope x |
| Enable on IOS XR | `address-family ipv4` | `address-family ipv6`, also under `multicast-routing` and `router pim` |
| Enable on IOS XE | `ip pim sparse-mode` on each interface | `ipv6 multicast-routing`: PIM starts on **all** the IPv6 interfaces |
| RP on IOS XE | `ip pim rp-address` | `ipv6 pim rp-address` |

On IOS XE, `no ipv6 pim` removes PIM from one interface. In both versions, a Hello leaves every 30 seconds, and a silent neighbor expires after 3.5 intervals. On IOS XR, `neighbor-filter` refuses unknown neighbors.

**Embedded RP** (RFC 3956) writes the RP address inside the group address. Take the RP `2001:db8:5::5`, a loopback of R5, with a /48 prefix:

| Piece of `ff7e:530:2001:db8:5::10` | Meaning |
| --- | --- |
| `ff7` | Multicast group with an embedded RP |
| `e` | Scope: global |
| `5` in `0530` | Last digit of the RP address |
| `30` in `0530` | Prefix length in hexadecimal: 48 |
| `2001:db8:5:0` | Network prefix of the RP |
| `10` | Group number |

A router keeps the first 48 bits, `2001:db8:5`, fills with zeros and puts 5 at the end: `2001:db8:5::5`. No configuration is needed on the other routers. The RP itself must know its role: `embedded-rp` with its address and an access list on IOS XR, `ipv6 pim rp-address` on IOS XE. On IOS XE, a static RP replaces the embedded one only if its access list contains the embedded range.

> **Exam trap.** Embedded RP isn't SSM. The group begins with `ff7`, and it still needs an RP and a shared tree. A group that begins with `ff3` belongs to SSM.

<!-- section: pim-faults | objectives: 4.4.1 -->
## Which fault does the evidence show?

| Evidence | Cause |
| --- | --- |
| Receivers behind one router see nothing; `show pim group-map` gives another RP there | Different RP on this router |
| (\*,G) on R3 and on the RP, no (S,G) on the RP although the source sends | Registers don't arrive, or the RP refuses them |
| Group in 232.0.0.0/8, no state on the last router, IGMPv2 host | No source in the report |
| (S,G) join blocked at a router with a unicast route but no PIM neighbor | PIM missing on the RPF interface |
| One IOS XE router treats 232.1.1.10 as sparse | `ip pim ssm default` missing |

Start from the receiver and follow the joins toward the root. The first router without the expected state is next to the fault.

<!-- section: key-points -->
## Key points

- PIM uses the unicast routes; joins go toward the root, the stream comes back.
- PIM-SM: shared tree to the RP, Register from the first router, then the SPT at the first packet.
- PIM-SSM: (S,G) only, no RP, IGMPv3 or MLDv2. 232.0.0.0/8 is on by default on IOS XR, not on IOS XE.
- PIM-BIDIR: (\*,G) only, no Register, one DF per link and RP address, chosen by the route to the RP.
- RPF: (\*,G) is checked toward the RP, (S,G) toward the source.
- IPv6: MLD, `ff02::d`, link-local neighbors; `ff7x` embeds the RP, `ff3x` is SSM.
