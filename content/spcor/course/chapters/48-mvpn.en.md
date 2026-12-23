The regional hospital of chapter 41 films operations and shows them live in its other sites. Its Layer 3 VPN carries unicast, but the P routers don't know the hospital's addresses, so they can't build a tree for its groups. **Multicast VPN** (mVPN) solves this. This chapter describes its two layers of multicast, how the PEs find each other, how the customer's joins cross the provider, and which tree carries the stream in the core.

<!-- section: mvpn-problem | objectives: 4.1.4 -->
## Two layers of multicast

Without mVPN, the customer would build a mesh of tunnels between its CEs. With 20 sites, that is 20 × 19 / 2 = 190 tunnels, and the CE near the source sends 19 copies of the same stream over its access link.

With mVPN, the CE speaks ordinary PIM with its PE. Two layers exist, and the letters C and P separate them (RFC 6513):

| | Customer layer | Provider layer |
| --- | --- | --- |
| Prefix in the texts | **C-**: C-source, C-group, C-join | **P-**: P-group, P-tunnel |
| Known by | The CEs, and the VRF on the PEs | All the provider's routers on the tree |
| State on a P router | None | The tree of the provider |
| Address space | The customer's, may overlap with another customer's | The provider's only |

The PE is at the border of the two layers. In the **VRF**, it has a multicast table for the customer. In the **global** table, or with labels, it takes part in the provider's trees. The ingress PE puts the C-packet into a P-tunnel; the egress PE takes it out and sends it to its CE.

> **Exam trap.** The P routers never hold a state for the customer's group. They see only the provider's group, or a label.

Three questions describe every mVPN design:

1. **Discovery**: which PEs belong to this mVPN?
2. **C-signaling**: how does a customer's join reach the PE of the source?
3. **P-tunnel**: which tree carries the packets in the core?

<!-- section: default-mdt | objectives: 4.1.4 -->
## The first model: a default MDT with GRE

The oldest model is often called draft-Rosen, after its author; RFC 6037 documents Cisco's version. The core runs PIM. Each mVPN receives one group of the provider, and all its PEs join it. The tree is the **default MDT** (multicast distribution tree).

The PE puts the customer's packet into **GRE**. The outer source is an address of the PE, and the outer destination is the P-group:

```text
 outer IP                          GRE    customer's packet
 10.0.0.1 -> 232.100.1.1                  198.51.100.10 -> 239.1.1.1
 PE1 loopback, default MDT                camera server, hospital group
```

The VRF sees this tree as an interface, the **multicast tunnel interface** (MTI). For the VRF, the default MDT resembles a LAN that connects all its PEs. So ordinary PIM works over it: the PEs are PIM neighbors through the tunnel, and a C-join sent into it reaches them all.

Follow the hospital's stream from site 1, behind PE1, to site 2, behind PE2:

1. CE2 sends a PIM join for the camera group to PE2.
2. PE2 looks for the C-source in the VRF. The route comes from BGP, with PE1 as next hop. The RPF interface is therefore the **tunnel**, and the RPF neighbor is **PE1**. (If the route leaves through an interface of the VRF, this interface is the RPF interface.)
3. PE2 sends the join into the default MDT. PE1 receives it and forwards it to CE1.
4. The stream arrives at PE1, which encapsulates it toward 232.100.1.1. The P routers copy it as an ordinary stream of the provider.
5. PE2 removes the GRE header and sends the packet to CE2.

> **Exam trap.** The customer's and the provider's PIM are independent. The customer can use PIM-SM with its own RP while the provider builds the default MDT with PIM-SSM.

**How do the PEs find each other?** It depends on the P-group:

| P-group in the core | How a PE discovers the others |
| --- | --- |
| Any-source, PIM-SM with a provider RP | The RP is enough: PIM hello messages arrive over the shared tree |
| Source-specific, PIM-SSM | A join needs the address of each PE: **BGP** announces it in the MDT address family |

Cisco recommends the BGP MDT family in both cases. Its route contains a route distinguisher, the PE's address and the P-group.

<!-- section: data-mdt | objectives: 4.1.4 -->
## The data MDT: only the interested PEs

The default MDT reaches **every** PE of the mVPN, with or without receivers. The hospital has sites on 40 PEs. A camera sends 8 Mb/s to receivers behind 3 PEs.

| | Default MDT | Data MDT |
| --- | --- | --- |
| PEs that receive the stream | 39 | 3 |
| Useless copies at the edge | 36, so 36 × 8 = 288 Mb/s | 0 |
| Carries the PIM messages between PEs | Yes | No |
| Exists | Permanently | While a stream needs it |
| Members | All the PEs of the mVPN | The PEs with receivers for this stream |

The provider gives each mVPN a pool of groups for its **data MDTs**, and a threshold in kb/s. When a C-stream (S,G) exceeds it, the PE of the source announces "this stream moves to P-group 232.100.100.1". Only the PEs that have receivers join the new tree. A few seconds later, the source PE sends the stream there. When the rate falls, the stream returns to the default MDT.

With a threshold of 1,000 kb/s, the 8 Mb/s camera moves, and an audio channel of 128 kb/s stays.

More trees save bandwidth but cost state in the P routers. On IOS XE, when the streams are more numerous than the groups of the pool, several streams share a data MDT.

> **Exam trap.** A data MDT doesn't replace the default MDT. The default MDT still carries the PIM messages and the small streams. If it fails, the PEs lose their PIM neighbors in the VRF.

On IOS XE, a data MDT is created only for (S,G) entries, never for a (\*,G) entry of the customer.

<!-- section: next-generation | objectives: 4.1.4 -->
## Next-generation mVPN: BGP signals, labels carry

The first model has two costs. The core must run PIM next to MPLS. And PIM repeats its messages: with many mVPNs, each PE maintains many neighbors and refreshes their joins without end.

RFC 6513 and RFC 6514 change both. They define a BGP address family for mVPN, which works with the route reflectors already in place. Its routes have seven types:

| Type | Name | Role |
| --- | --- | --- |
| 1 | Intra-AS I-PMSI A-D | "I am a PE of this mVPN": discovery |
| 2 | Inter-AS I-PMSI A-D | The same between autonomous systems |
| 3 | S-PMSI A-D | "This stream uses that tunnel": the equivalent of the data MDT announcement |
| 4 | Leaf A-D | "I want to receive it": the answer of an egress PE, when it is requested |
| 5 | Source Active A-D | "This C-source is active" |
| 6 | Shared Tree Join | The customer's (\*,G) join |
| 7 | Source Tree Join | The customer's (S,G) join |

A-D means auto-discovery. A **PMSI** (provider multicast service interface) is the idea of a tunnel between the PEs of one mVPN, without saying how it is built. An **inclusive** PMSI (I-PMSI) reaches all the PEs, like the default MDT. A **selective** one (S-PMSI) reaches some of them, like a data MDT.

Types 1 to 5 discover and announce. Types 6 and 7 replace the PIM joins between PEs. BGP sends a route once and withdraws it when the last receiver leaves.

> **Exam trap.** BGP replaces PIM only **between the PEs**. The CE still speaks PIM with its PE, and the receivers still speak IGMP.

An mVPN can also mix both: BGP for discovery, PIM for the joins.

<!-- section: core-trees | objectives: 4.1.4 -->
## Which tree in the core?

The P-tunnel is a separate choice:

| P-tunnel | How it is built | Core needs | Choose it for |
| --- | --- | --- | --- |
| **PIM with GRE** | Joins of PIM between the provider's routers | PIM on all P routers | A core that already runs PIM |
| **mLDP** (RFC 6388) | LDP extended to trees; the **leaf** asks, toward the root | LDP with mLDP, no PIM | An MPLS core, receivers that come and go |
| **P2MP RSVP-TE** | The **root** signals one path per leaf | Traffic engineering | Reserved bandwidth, chosen paths |
| **Ingress replication** | None: the ingress PE sends one unicast copy to each PE | Ordinary label paths | A few PEs, or a core without any multicast |

Two forms of mLDP tree exist. A **P2MP** tree (point to multipoint) has one sender, the root. An **MP2MP** tree (multipoint to multipoint) lets all its members send, so one tree can play the role of the LAN between all the PEs.

Ingress replication costs bandwidth. For the hospital, 8 Mb/s toward 3 PEs means 24 Mb/s on the first link of PE1, instead of 8 with a tree.

<!-- section: partitioned-profiles | objectives: 4.1.4 -->
## Default, partitioned, and Cisco's profiles

A default MDT is a permanent tree with all the PEs of the mVPN, even when nobody watches. A **partitioned MDT** starts from the opposite idea: a PE becomes the root of a tree only if receivers want something from a source behind it.

| | Default MDT | Partitioned MDT |
| --- | --- | --- |
| Built | As soon as the mVPN is configured | When receivers exist for a source PE |
| Good for | Many sites that send and receive | Few sites with sources, many with receivers |
| Data MDT possible | Yes | Yes |

Cisco names the combinations **profiles**. You don't need the numbers, only how to read a name:

| Profile | MDT | P-tunnel | Discovery | C-signaling |
| --- | --- | --- | --- | --- |
| 0 | Default | PIM with GRE | PIM, or the BGP MDT family | PIM |
| 1 | Default | mLDP, MP2MP | Not in BGP | PIM |
| 11 | Default | PIM with GRE | BGP | BGP |
| 14 | Partitioned | mLDP, P2MP | BGP | BGP |

This extract of an IOS XR configuration illustrates the reading of profile 14:

```text
multicast-routing
 vrf HOSPITAL
  address-family ipv4
   mdt source Loopback0
   mdt partitioned mldp ipv4 p2mp
   mdt data 100
   bgp auto-discovery mldp
!
router pim
 vrf HOSPITAL
  address-family ipv4
   mdt c-multicast-routing bgp
```

Each line answers a question: the tree is partitioned, mLDP builds it, up to 100 data MDTs may exist, BGP discovers the PEs and BGP carries the joins.

> **Exam tip.** Sort the stem before you read the options. "No PIM in the core" excludes the GRE model. "Reserve bandwidth" points to RSVP-TE. "Thousands of mVPNs, reduce the PIM messages between PEs" points to BGP C-signaling, not to a data MDT.

<!-- section: mvpn-symptoms | objectives: 4.1.4 -->
## What a symptom says

| Symptom | Layer to examine |
| --- | --- |
| Unicast in the VPN works, no PIM neighbor over the tunnel in the VRF | The default MDT: different P-group on a PE, or PIM missing in the core |
| Core with PIM-SSM: the PEs don't see each other | BGP MDT family missing, so no PE address to join |
| Small streams pass, large ones stop after some seconds | The data MDT: its pool isn't treated the same way in the whole core |
| Other customers work, one source is unknown | The customer's own multicast: RP, source, CE |
| No route to the C-source in the VRF | Unicast first: without it, no RPF toward the source PE |

The join follows the BGP route of the C-source, so the unicast VPN must work first.

<!-- section: key-points -->
## Key points

- C is the customer's layer, P the provider's. P routers hold no customer group.
- Default MDT: all the PEs, permanent, carries PIM between PEs. Data MDT: interested PEs only, above a threshold.
- In the GRE model, the VRF sees a tunnel interface; the RPF neighbor is the PE of the source.
- With PIM-SSM in the core, BGP must announce the PE addresses.
- Next-generation mVPN: BGP discovers the PEs (type 1) and carries the C-joins (types 6 and 7).
- mLDP: leaf toward root, no PIM in the core. RSVP-TE: root toward leaves, with reservation. Ingress replication: no tree.
- Partitioned MDT: a tree only for the PEs whose sources are wanted.
