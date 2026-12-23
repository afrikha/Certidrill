A provider runs IS-IS, LDP and RSVP-TE in its core. Every new link needs all three, and every TE tunnel leaves state on each router that it crosses. Segment routing keeps MPLS forwarding and drops the two label protocols. This chapter describes its building blocks, the **segments**, then the protocols that announce them: IS-IS, OSPF or BGP.

```text
R1 --10-- R2 --10-- R3 --10-- R4 --10-- R6
                      \       /
                       20   20
                        \   /
                         R5
```

The loopbacks are 10.0.0.1 to 10.0.0.6. The numbers are IGP metrics.

<!-- section: segments-idea | objectives: 3.3.1 -->
## A packet that carries its instructions

A **segment** is an instruction for the packet, such as "go to R6 by the shortest path" or "leave R3 by this link". Its identifier is the **SID**. The first router, the **headend**, puts an ordered list of segments on the packet. The other routers execute the list. They don't need to know why this path was chosen: the state is in the packet.

On an MPLS network (**SR-MPLS**), a SID is a label and the list is a label stack. The **active segment** is the top label.

| Segment routing operation | What it means | In MPLS |
| --- | --- | --- |
| PUSH | Put segments on the packet | Push |
| CONTINUE | The active segment isn't finished: go on | Swap, often for the **same** label |
| NEXT | The active segment is finished: take the next one | Pop |

SRv6 applies the same model to IPv6 addresses (chapter 37).

<!-- section: segment-types | objectives: 3.3.1 -->
## The segment types

| Segment | Instruction | Scope | Label |
| --- | --- | --- | --- |
| **Prefix SID** | Follow the shortest path to this prefix, over all the equal-cost paths | Global | From the SRGB |
| **Node SID** | A prefix SID for the loopback of one router: "go to R6" | Global | From the SRGB |
| **Anycast SID** | A prefix SID that several routers announce for the same prefix: "go to the nearest of them" | Global | From the SRGB |
| **Adjacency SID** | Leave by this link, whatever its metric | Local to the router that owns the link | Dynamic, or manual from the SRLB |
| **BGP peering SID** | Leave toward this BGP neighbor or by this link to it | Local | Local label |
| **Binding SID** | Enter this SR policy (chapter 35) | Usually local to the headend | Usually a local label |

**Global** means that every router of the domain knows the instruction and has a forwarding entry for it. **Local** means that only its owner executes it. Others may know it, because the IGP announces it, but they don't install it.

Two blocks of labels are reserved for this:

- **SRGB**, segment routing global block: for global segments. The default is 16000 to 23999 on IOS XR and IOS XE.
- **SRLB**, segment routing local block: for local segments with a chosen value. The default on IOS XR is 15000 to 15999.

Some details decide an answer:

- An adjacency SID belongs to **one direction of one link**. Two parallel links between R3 and R4 have two different SIDs on R3, so you can choose the link. A router can also give one SID to several parallel links and share the traffic by weight (RFC 8402).
- An adjacency SID can be **protected**: if the link fails, a backup path is used when one exists. An **unprotected** one has no backup path, which suits a service that must never leave its path.
- An anycast SID gives redundancy. If one router of the group fails, the IGP converges and the traffic goes to another one with the same label. It must not be marked as a node SID. All the routers of the group should have the same SRGB, because any of them may have to read the next label.
- Each prefix SID is tied to an **algorithm**. Algorithm 0 is the normal shortest path, which a router on the way may replace by a local policy. Algorithm 1, the **strict** shortest path, forbids this. The values 128 to 255 are flexible algorithms (chapter 36).

> **Exam trap.** A prefix SID uses all the equal-cost paths. An adjacency SID forces one link. "Balance the traffic" and "force this link" ask for different types.

<!-- section: srgb-arithmetic | objectives: 3.3.1 -->
## From the index to the label

A router announces its prefix SID as an **index**, not as a label. Each router announces its SRGB too. The label is then:

**label = first label of the SRGB + index**

With the default block, index 6 gives 16006. When all the routers have the same SRGB, a prefix SID has the same label on the whole path. This is the recommended design: 16006 means "R6" everywhere.

If the blocks differ, the sender uses the SRGB of the **next router**, the one that will read the label. Suppose that R4 uses the block 20000 to 27999, and R1 sends a packet to R6:

| Router | Label received | Label sent | Calculation |
| --- | --- | --- | --- |
| R1 | – | 16006 | Base of R2: 16000 + 6 |
| R2 | 16006 | 16006 | Base of R3: 16000 + 6 |
| R3 | 16006 | **20006** | Base of **R4**: 20000 + 6 |
| R4 | 20006 | None | R4 is the penultimate router: it pops |

The index must also fit in the block. The default SRGB has 8,000 labels, so the last valid index is 7999. And an index must be unique: if two routers announce the same index for their own loopbacks, the SIDs are in conflict.

> **Exam trap.** The base of the router that announces the SID doesn't count for its neighbors. What counts is the block of the router that **reads** the label. In a list of two node SIDs, the second label is read where the first segment ends, so it uses the block of that router, not that of the first next hop.

<!-- section: combine-segments | objectives: 3.3.1 -->
## Combine segments to build a path

The shortest path from R1 to R6 is R1–R2–R3–R4–R6, with a cost of 40. An operator wants some traffic to go through R5. All the routers use the default SRGB again. R3 announced the adjacency SID 24035 for its link to R5. R1 pushes three segments: 16003, 24035, 16006.

| Router | Active segment | Action | Stack that leaves |
| --- | --- | --- | --- |
| R1 | – | Pushes the list | 16003, 24035, 16006 |
| R2 | 16003, "go to R3" | Penultimate router for R3: pops | 24035, 16006 |
| R3 | 24035, "leave toward R5" | Its own instruction: pops, uses this link | 16006 |
| R5 | 16006, "go to R6" | Shortest path by R4: 20 + 10 = 30 | 16006 |
| R4 | 16006 | Penultimate router for R6: pops | The packet |

A shorter list does the same work here: 16005, 16006. From R1, the shortest path to R5 is R1–R2–R3–R5 (40), and R5 then goes by R4. Two node SIDs are enough, and they let the network use other equal paths. An adjacency SID is needed only when the shortest path wouldn't take the link.

With one node SID and one adjacency SID after another, **any** path can be described. The limit is the number of labels that the headend can push.

> **Exam tip.** To check a list, take the segments one by one. For each node SID, compute the shortest path from **the place where the packet is**, not from the headend.

<!-- section: igp-control-plane | objectives: 3.3.2 -->
## IS-IS and OSPF announce the segments

Segment routing needs no new protocol in a domain. The IGP already describes routers, links and prefixes; it gets extra fields:

| Information | IS-IS (RFC 8667) | OSPFv2 (RFC 8665) |
| --- | --- | --- |
| Capability, SRGB, algorithms of the router | Router Capability TLV | Router Information opaque LSA |
| Prefix SID | Added to the prefix | Extended Prefix opaque LSA |
| Adjacency SID | Added to the neighbor | Extended Link opaque LSA |

The behavior is the same with both:

- the operator gives an index to one loopback per router;
- the routers allocate adjacency SIDs for their links by themselves;
- every router computes its own forwarding entries from the link-state database.

One protocol carries the routes and the labels, so LDP–IGP synchronization (chapter 31) loses its purpose. IS-IS needs wide metrics, as for traffic engineering. Here is what R6 announces, seen on IOS XR (two lines kept):

```text
RP/0/RP0/CPU0:R1#show isis database verbose
    Segment Routing: I:1 V:1, SRGB Base: 16000 Range: 8000
      Prefix-SID Index: 6, Algorithm:0, R:0 N:1 P:0 E:0 V:0 L:0
```

The first line gives the block of the router, the second the SID of its prefix. `N:1` says that it is a node SID; an anycast SID has `N:0`. `P:0` lets the penultimate router pop the label. The owner can ask for **explicit null** instead, to keep the traffic class bits.

**Between IS-IS levels**, a prefix SID follows its prefix. The SRGB and the adjacency SIDs stay in their level.

| | LDP | Segment routing with an IGP |
| --- | --- | --- |
| Sessions to maintain | One per LDP neighbor | None beyond the IGP |
| Who chooses the label of a prefix | Each router, for itself | The operator, by the index |
| Path | IGP shortest path | IGP shortest path, or a list of segments |

> **Exam trap.** Segment routing doesn't remove the IGP: it depends on it. What can disappear is LDP, and RSVP-TE when SR policies replace the tunnels.

<!-- section: bgp-control-plane | objectives: 3.3.2 -->
## What BGP does in segment routing

An IGP stops at the border of its domain. BGP takes over in several roles, and an exam question usually describes one of them.

**1. BGP prefix SID (RFC 8669).** BGP labeled unicast carries a loopback **with its index**. Each router then derives the same label from its SRGB, instead of choosing any label. Two uses:

- a data center fabric that runs only eBGP, without an IGP;
- unified MPLS (chapter 32), where the BGP label becomes the same on every router with the same SRGB.

**2. BGP peering segments, for egress peer engineering (EPE).** R6 has two external neighbors, in AS 64510 and AS 64511. Normally R6 alone decides which one gets the traffic. With EPE, R6 gives a SID to each choice:

| SID | Pops the label and sends |
| --- | --- |
| **PeerNode** | To this eBGP neighbor, on any interface that leads to it |
| **PeerAdjacency** | To this neighbor, by this interface |
| **PeerSet** | To any neighbor of a group, with load sharing |

If R6 gave 24610 to its neighbor in AS 64510, R1 can push 16006, 24610. The packet goes to R6 and leaves by AS 64510, whatever the best path of R6 is. The headend, or a controller, chooses the exit.

**3. BGP link state (BGP-LS).** BGP carries the topology, with the SIDs, from a router of each domain to a controller. The controller then sees several domains (chapter 35).

BGP can also bring a ready SR policy to a headend: this is another address family, treated in chapter 35 too.

| Need | Control plane |
| --- | --- |
| Labels inside one IGP domain | IS-IS or OSPF |
| Labels in a fabric without an IGP, or between domains | BGP prefix SID, with labeled unicast |
| Choose the external neighbor from the headend | BGP peering SIDs (EPE) |
| Give the topology and the SIDs to a controller | BGP-LS |

> **Exam trap.** BGP-LS doesn't distribute labels to forward packets. It informs a controller. The label for a prefix comes with labeled unicast.

<!-- section: key-points -->
## Key points

- A segment is an instruction, a SID its identifier; in SR-MPLS, a SID is a label. The headend writes the list, the core keeps no state per path.
- Prefix SID: shortest path, global, from the SRGB. Node and anycast SIDs are prefix SIDs. Adjacency SID: one link, local.
- Label = base of the SRGB of the **next** router + index. Defaults: SRGB 16000 to 23999, SRLB 15000 to 15999 on IOS XR.
- For each segment, compute the shortest path from the router where the packet is.
- IS-IS and OSPF announce the SRGB, the prefix SIDs and the adjacency SIDs. LDP is no longer needed.
- BGP has other roles: prefix SID in labeled unicast, peering SIDs for the exit, BGP-LS for the controller.
