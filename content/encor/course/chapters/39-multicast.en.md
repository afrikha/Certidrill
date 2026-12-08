Multicast delivers one stream to many receivers: the source sends each packet once, and routers replicate it only where the distribution tree branches. The ENCOR blueprint asks you to describe IGMP between receivers and their first router, PIM sparse mode between routers, the RPF check that keeps trees loop-free, two variants of sparse mode (SSM and bidirectional PIM) and MSDP between domains. The examples use an RP at 10.255.0.1 (a loopback of R2), receivers behind R3 and a source at 10.1.1.10 behind R1.

<!-- section: addressing-trees | objectives: 3.3.4 -->
## Group addresses and distribution trees

IPv4 multicast groups use the former Class D space, 224.0.0.0/4 (224.0.0.0 to 239.255.255.255). A group address is only ever a destination; the source address of a multicast packet is always the unicast address of the sender.

| Range | Name | Use |
| --- | --- | --- |
| 224.0.0.0/24 | Reserved link-local | Protocol control on one segment, sent with TTL 1 and never routed (OSPF 224.0.0.5 and 224.0.0.6, PIM 224.0.0.13) |
| 224.0.1.0 to 238.255.255.255 | Globally scoped | Groups that may cross organizations; 224.0.1.1 is NTP, 224.0.1.39 and 224.0.1.40 are Auto-RP |
| 232.0.0.0/8 | Source Specific Multicast | Reserved by IANA for SSM |
| 233.0.0.0/8 | GLOP | Static groups derived from a 16-bit AS number (RFC 2770) |
| 239.0.0.0/8 | Administratively scoped | Private groups, kept inside the domain by multicast boundaries |

On Ethernet the group is mapped to a MAC address: `0100.5e` followed by the low-order 23 bits of the group address. 239.1.1.39 becomes `0100.5e01.0127`. A group address has 28 variable bits and only 23 are copied, so 32 groups share each MAC address (239.1.1.39 and 224.1.1.39 produce the same MAC).

Routers describe multicast state with two notations:

| Notation | Tree | Root | State per router |
| --- | --- | --- | --- |
| (S,G) | Source tree, also called shortest-path tree (SPT) | The source S | One entry per source and group: optimal path, more memory |
| (*,G) | Shared tree, also called RP tree (RPT) | The rendezvous point (RP) | One entry per group whatever the number of sources: less state, possibly longer path |

> **Exam trap.** A multicast address never appears as a source, and the 224.0.0.0/24 range is not forwarded by routers even when PIM runs everywhere.

<!-- section: igmp | objectives: 3.3.4 -->
## IGMPv2 and IGMPv3: receivers signal membership

IGMP runs between hosts and the routers on their subnet. The router keeps, per interface, the groups with at least one interested host, not the individual hosts.

| Message | Sent by | Destination |
| --- | --- | --- |
| General query | Querier | 224.0.0.1 (all systems) |
| Group-specific query (v2 and v3) | Querier, after a leave | The group address |
| Membership report v1 or v2 | Host | The group address |
| Leave group (v2) | Host that leaves | 224.0.0.2 (all routers) |
| Membership report v3 | Host | 224.0.0.22 (all IGMPv3-capable routers) |

| Feature | IGMPv2 (RFC 2236) | IGMPv3 (RFC 3376) |
| --- | --- | --- |
| Join | Report for the group | Report with a filter mode and a source list |
| Leave | Explicit leave message, then group-specific queries | State-change report that removes the group or some sources |
| Source filtering | No: the host receives every source of the group | INCLUDE (only these sources) or EXCLUDE (all but these sources) |
| Querier election | Lowest IP address on the subnet | Lowest IP address on the subnet |
| Required for SSM | No | Yes (INCLUDE mode reports) |

IGMPv1 had no leave message and no querier election. On a Catalyst 9300 running IOS XE, enabling PIM on an interface enables IGMP, and the defaults are IGMP version 2, a host-query interval of 60 seconds and a maximum query response time of 10 seconds.

Two different elections run on a LAN with several routers:

- The **IGMP querier** (IGMPv2 and v3) is the router with the **lowest** IP address. The others re-elect if no query arrives for twice the query interval (default).
- The **PIM designated router (DR)** is the router with the **highest** DR priority, and on a tie the **highest** IP address (RFC 7761). The DR sends joins toward the RP for the segment's receivers and registers the segment's sources.

**IGMP snooping** (enabled by default on Catalyst 9300) lets a switch read reports and leaves and forward group traffic only to ports with members or a multicast router, instead of flooding the VLAN.

> **Exam trap.** Querier and DR can be different routers on the same subnet: lowest address wins the IGMP querier election, highest address (with equal priority) wins the PIM DR election.

<!-- section: pim-sm | objectives: 3.3.4 -->
## PIM sparse mode, the RP and the switch to the SPT

PIM is "protocol independent": it uses the unicast routing table, whatever filled it, to find the path toward a source or an RP. PIM uses IP protocol 103; hellos (every 30 seconds by default, `ip pim query-interval`), joins and prunes go to 224.0.0.13 (ALL-PIM-ROUTERS), while registers are unicast from the DR to the RP and register-stops are unicast back.

PIM sparse mode (PIM-SM, RFC 7761) is a **pull** model: no traffic flows to a segment until a receiver asks for it. The sequence when a receiver and then a source appear:

1. A host behind R3 reports membership in 239.1.2.3; R3 (the DR) sends a (*,G) join hop by hop toward the RP.
2. Each router on the way adds the interface the join arrived on to its (*,G) outgoing interface list. The shared tree now reaches the receiver.
3. The source behind R1 starts sending; R1 (the source's DR) encapsulates the first packets in **register** messages unicast to the RP.
4. The RP forwards the decapsulated data down the shared tree and sends an (S,G) join toward the source.
5. When native traffic arrives at the RP along the (S,G) path, the RP sends a **register-stop** to R1, which stops encapsulating.
6. When R3 receives the first data packet, it sends an (S,G) join directly toward the source (switch to the SPT).
7. Once traffic arrives on the SPT, R3 sends a prune for that source up the shared tree, so the stream does not arrive twice.

The last-hop router switches to the SPT on the first packet: the default `ip pim spt-threshold` is 0 kb/s (on Catalyst 9300 the only valid rate). `ip pim spt-threshold infinity` keeps the groups on the shared tree.

Three methods give every router the group-to-RP mapping:

| Method | How | Notes |
| --- | --- | --- |
| Static | `ip pim rp-address` on every router, the RP included | Simple; with an access list, different groups can use different RPs |
| Auto-RP | Cisco: candidate RPs announce themselves, a mapping agent elects and advertises the mappings, using 224.0.1.39 and 224.0.1.40 | RP changes are configured only on the RPs; needs those two groups to be flooded (sparse-dense mode, or a static RP for them) |
| BSR | PIMv2 standard: an elected bootstrap router floods the RP set hop by hop (TTL 1) | Candidate RPs unicast their advertisements to the BSR; every router hashes to the same RP |

A minimal PIM-SM configuration on a Catalyst 9300 (on ISR and Catalyst 8000 routers the global command also accepts the `distributed` keyword):

```text
R3(config)# ip multicast-routing
R3(config)# ip pim rp-address 10.255.0.1
R3(config)# interface GigabitEthernet1/0/1
R3(config-if)# ip pim sparse-mode
R3(config-if)# exit
R3(config)# interface Vlan20
R3(config-if)# ip pim sparse-mode
```

> **Exam tip.** Register and register-stop are the only unicast PIM-SM messages, and they travel between the source's DR and the RP. Joins and prunes travel hop by hop, toward the RP for (*,G) and toward the source for (S,G).

<!-- section: rpf-check | objectives: 3.3.4 -->
## The RPF check

Multicast forwarding first looks at the **source**: a router forwards a multicast packet only if it arrived on the interface the router would use to reach the root of the tree. This reverse path forwarding (RPF) check prevents loops and duplicate copies.

- With (S,G) state, the router looks up the **source address** S in the unicast routing table. The RPF interface is the outgoing interface of that route.
- With only (*,G) state, the router checks against the **RP address**.
- If the packet arrived on the RPF interface, it is forwarded out of every interface in the outgoing interface list; otherwise it is dropped.

The incoming interface and the RPF neighbor appear in `show ip mroute`. On R3, the last-hop router:

```text
R3# show ip mroute 239.1.2.3
(*, 239.1.2.3), 00:12:40/stopped, RP 10.255.0.1, flags: SJC
  Incoming interface: GigabitEthernet1/0/2, RPF nbr 10.0.23.2
  Outgoing interface list:
    Vlan20, Forward/Sparse, 00:12:40/00:02:31
(10.1.1.10, 239.1.2.3), 00:11:58/00:02:57, flags: JT
  Incoming interface: GigabitEthernet1/0/1, RPF nbr 10.0.13.1
  Outgoing interface list:
    Vlan20, Forward/Sparse, 00:11:58/00:02:31
```

Read it as follows: the shared tree enters through Gi1/0/2 toward the RP; the source tree enters through Gi1/0/1 toward R1 because R3's unicast route to 10.1.1.10 points there; the `T` flag (SPT-bit set) shows that traffic now flows on the SPT, `J` (Join SPT) that the router joined it, and `C` (Connected) a directly connected member; `S` marks a sparse-mode group. `show ip rpf 10.1.1.10` displays the RPF interface and neighbor for a source.

Typical RPF failures: PIM is not enabled on the interface the unicast route uses, or a static route points the source out of another interface than the one the traffic arrives on. The fix is in unicast routing or PIM coverage.

> **Exam trap.** The RPF check uses the unicast routing table and the **source** address (or the RP address on the shared tree), never the group address.

<!-- section: ssm-bidir-msdp | objectives: 3.3.4 -->
## SSM, bidirectional PIM and MSDP

**Source Specific Multicast (SSM, RFC 4607)** removes source discovery from the network. The receiver names the channel (S,G) itself, with an IGMPv3 INCLUDE report, and the last-hop router joins the source tree directly. There is no RP and no shared tree. Inside the SSM range, PIM sends only (S,G) joins and prunes and ignores MSDP source-active messages. IANA reserved 232.0.0.0/8 for SSM; IOS XE lets you define the range:

```text
R3(config)# access-list 20 permit 232.0.0.0 0.255.255.255
R3(config)# ip pim ssm range 20
R3(config)# interface Vlan20
R3(config-if)# ip pim sparse-mode
R3(config-if)# ip igmp version 3
```

Only last-hop routers need SSM support; applications that are not SSM-aware get no traffic for groups in the SSM range.

**Bidirectional PIM (RFC 5015)** is built for many-to-many applications with many sources. Traffic always flows on a shared tree rooted at the RP, in both directions: sources send unconditionally up the tree, so there is no register process and no SPT. Routers keep only (*,G) entries. On each segment a **designated forwarder (DF)**, the router with the best unicast metric to the RP, is the only one allowed to forward traffic from the segment toward the RP,. The RP address only needs to be routable, not configured on a router. Enable it with `ip pim bidir-enable` and map the groups with the `bidir` keyword of `ip pim rp-address`. Every router of the domain must support it, or packets loop.

**MSDP (Multicast Source Discovery Protocol, RFC 3618)** connects PIM-SM domains that each keep their own RP. When an RP learns a new source through a register, it sends a **source-active (SA)** message, carrying the (S,G) and the originating RP, to its MSDP peers over TCP port 639. A remote RP with receivers for G (a (*,G) entry with a non-empty outgoing list) joins the source tree across the domain boundary. SA messages are repeated every 60 seconds while the source is active and are flooded with a peer-RPF check based on BGP (not needed in mesh groups or with a single default peer). Inside one domain, MSDP also supports **Anycast RP** (RFC 3446): several RPs share one address, unicast routing sends each DR to the closest one, and MSDP shares the sources between them.

```text
R2(config)# ip msdp peer 192.0.2.2 connect-source Loopback0
```

| Requirement | Answer |
| --- | --- |
| One-to-many video with known sources, IGMPv3 hosts, no RP to operate | SSM |
| Thousands of senders and receivers per group (trading floor, collaboration) | Bidirectional PIM |
| Receivers in another PIM-SM domain need sources discovered by our RP | MSDP between the RPs |
| Redundant RPs sharing one address inside a domain | Anycast RP with MSDP |
| General-purpose multicast with unknown sources | PIM-SM with an RP |

> **Exam trap.** SSM uses no RP at all, and bidirectional PIM uses no SPT and no registers. MSDP runs between RPs over TCP 639 and advertises sources; the stream itself follows PIM source trees.

<!-- section: key-points -->
## Key points

- 224.0.0.0/24 is link-local and never routed; 232/8 is SSM; 239/8 is administratively scoped; MAC = `0100.5e` plus the low 23 bits (32 groups per MAC).
- IGMPv2: leave to 224.0.0.2, group-specific queries, querier = lowest IP; IGMPv3: reports to 224.0.0.22, INCLUDE and EXCLUDE source filtering, required by SSM.
- PIM DR = highest priority, then highest IP; PIM hellos every 30 seconds to 224.0.0.13, IP protocol 103.
- PIM-SM: (*,G) joins toward the RP, registers unicast from the source's DR to the RP, register-stop back, switch to the SPT on the first packet by default (`ip pim spt-threshold infinity` to stay on the shared tree).
- RP discovery: static `ip pim rp-address` on every router, Auto-RP (Cisco, 224.0.1.39 and 224.0.1.40), BSR (PIMv2 standard).
- RPF check: the incoming interface must be the unicast path back to the source (S,G) or the RP (*,G).
- SSM: (S,G) only, IGMPv3, no RP; bidir: (*,G) only, DF election, no registers; MSDP: SA messages between RPs over TCP 639, also used for Anycast RP.
