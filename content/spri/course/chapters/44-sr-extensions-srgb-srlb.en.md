Segment routing keeps the MPLS data plane and removes the label protocol. The routing protocol itself announces the labels, or rather the numbers from which each router works out its labels. This chapter puts these numbers into IS-IS, OSPF and BGP, then treats the two ranges that decide which label you get: the SRGB and the SRLB. SPCOR explains why segment routing exists. Here you configure it, verify it and calculate.

<!-- section: segments | objectives: 4.2.1, 4.2.2 -->
## Two kinds of segment, two blocks of labels

| Segment | Meaning | Scope | Where the label comes from |
| --- | --- | --- | --- |
| Prefix SID | "Follow the shortest path to this prefix" | Global: every router of the domain knows it | **SRGB**, segment routing global block |
| Node SID | A prefix SID for the /32 loopback of one router (flag N) | Global | SRGB |
| Anycast SID | A prefix SID shared by several routers (flag N cleared) | Global | SRGB |
| Adjacency SID, dynamic | "Leave by this link" | Local to the router that announces it | Dynamic label range |
| Adjacency SID, manual | The same, with a value that you choose | Local | **SRLB**, segment routing local block |

| Range on IOS XR | Default | Size |
| --- | --- | --- |
| SRLB | 15000 to 15999 | 1000 |
| SRGB | 16000 to 23999 | 8000 |
| Dynamic labels | From 24000 | The rest |

The default SRGB of IOS XE is also 16000 to 23999.

A prefix SID is announced as an **index**, a number that starts at zero. Each router adds it to the base of a block: **label = SRGB base + index**. Index 4 gives 16004 with the default block. For a manual adjacency SID, the index counts from the base of the SRLB: index 10 gives 15010.

<!-- section: igp-extensions | objectives: 4.2.1 -->
## What IS-IS and OSPF carry

No new protocol runs between the routers. The IGP gets new fields:

| Information | IS-IS (RFC 8667) | OSPFv2 (RFC 8665) |
| --- | --- | --- |
| SRGB, SRLB and algorithms of the router | Router Capability TLV (242) | Router Information opaque LSA |
| Prefix SID | Sub-TLV of the prefix (TLV 135 for IPv4) | Extended Prefix opaque LSA |
| Adjacency SID | Sub-TLV of the neighbor (TLV 22) | Extended Link opaque LSA |

On IOS XR, enable segment routing in the IGP and give one prefix SID to the loopback.

```text
router isis 1
 address-family ipv4 unicast
  metric-style wide
  segment-routing mpls
 !
 interface Loopback0
  address-family ipv4 unicast
   prefix-sid index 4
```

```text
router ospf 1
 segment-routing mpls
 area 0
  interface Loopback0
   prefix-sid index 4
```

- In OSPF, `segment-routing mpls` can be set for the process or for one area. In IS-IS, it belongs to the address family.
- `prefix-sid absolute 16004` gives the same SID with the default SRGB. The value must be inside the SRGB.
- IS-IS needs **wide metrics**: the old TLVs have no place for these fields.
- Dynamic adjacency SIDs need no configuration. They change after a reload. A manual one survives it: `adjacency-sid index 10` or `adjacency-sid absolute 15010`, under the interface. It is **unprotected** unless you add `protected`, and it is supported on point-to-point interfaces: a LAN interface between two routers needs `point-to-point` first.

IOS XE works in another order. Segment routing is enabled globally first, and the SID is written in a global map, not under the loopback:

```text
R4(config)# segment-routing mpls
R4(config-srmpls)# connected-prefix-sid-map
R4(config-srmpls-conn)# address-family ipv4
R4(config-srmpls-conn-af)# 10.0.0.4/32 index 4 range 1
R4(config-srmpls-conn-af)# exit-address-family
R4(config)# router ospf 1
R4(config-router)# segment-routing mpls
```

In IS-IS, the last lines are `router isis`, `metric-style wide`, `segment-routing mpls`. Without the global part, the IGP part doesn't start.

> **Exam trap.** `segment-routing mpls` under the IGP makes the router capable. It doesn't create a prefix SID. A router without a SID on its loopback forwards the segments of the others, and nobody can send it a labeled packet by its own node SID.

<!-- section: flags-verification | objectives: 4.2.1 -->
## Read the advertisement and its flags

On IOS XR, `show isis database verbose` shows what R4 announces (two lines kept):

```text
RP/0/RP0/CPU0:R1# show isis database verbose
    Segment Routing: I:1 V:1, SRGB Base: 16000 Range: 8000
      Prefix-SID Index: 4, Algorithm:0, R:0 N:1 P:0 E:0 V:0 L:0
```

The first line belongs to the router, the second to its prefix.

| Flag | Set to 1 | Command on IOS XR |
| --- | --- | --- |
| N | The SID identifies one node. Valid only for a /32 or a /128 | Default; `n-flag-clear` for an anycast SID |
| P | The penultimate router must **not** pop the label | `explicit-null` disables the pop |
| E | The penultimate router replaces the label with explicit null | `explicit-null` |
| R | The prefix comes from another level or protocol | Automatic |
| V and L | A label value with local meaning, not an index. Both 0 for an index | Automatic |

By default P is 0: the penultimate router removes the label. `explicit-null` keeps a label up to the last router, for example to preserve the traffic class marking. When P is 0, the E flag is ignored.

A border router that announces the SID of **another** router into the next area or level sets P and clears E (RFC 8665, RFC 8667). It isn't the end of the path, so it must receive the label. In IS-IS it also sets R. OSPF calls the P flag NP.

Algorithm 0 is the normal shortest path. Values 128 to 255 are flexible algorithms (chapter 49).

| Verification | IOS XR | IOS XE |
| --- | --- | --- |
| Advertisements | `show isis database verbose`, `show ospf database opaque-area` | `show isis segment-routing` for the state and the SRGB |
| Neighbor's range and adjacency SIDs in OSPF | `show ospf neighbor` with the neighbor's ID | `show ip ospf 1 segment-routing` for the local state |
| Forwarding | `show mpls forwarding labels 16004` | `show mpls forwarding-table` |

A router that shares an anycast SID and keeps the N flag still announces it as a node SID. Clear the flag on **every** router that shares it.

<!-- section: bgp-prefix-sid | objectives: 4.2.1 -->
## BGP prefix SID

BGP can also carry the index. It travels as an attribute, with a **labeled unicast** route (RFC 8669). This is the unified MPLS transport of chapter 42, with one difference: each router can derive the same label instead of a dynamic one.

```text
segment-routing
 global-block 16000 23999
!
route-policy SID($SID)
  set label-index $SID
end-policy
!
router bgp 64500
 address-family ipv4 unicast
  network 10.0.0.4/32 route-policy SID(4)
  allocate-label all
```

A receiver that accepts the index uses its own SRGB base plus 4 as its local label. `show bgp 10.0.0.4/32` then displays `Local Label: 16004` and `Label Index: 4`.

| Case | Result |
| --- | --- |
| The route arrives without an index | The local label is dynamic, as in ordinary labeled unicast |
| The index is outside the receiver's SRGB | The attribute is in conflict and ignored: a dynamic label |
| Two prefixes arrive with the same index | Both are in conflict |
| Session in plain IPv4 unicast | No label, so no prefix SID |

Two points are particular to IOS XR:

- The SRGB must be configured **explicitly** for BGP, even if it is the default range.
- If BGP was configured first and segment routing after it, BGP doesn't know the SRGB. It keeps giving labels from the dynamic range, until the BGP process is restarted.

A **BGP peer SID** is another object, with a local meaning. With `egress-engineering` on an eBGP neighbor, the border router gives this neighbor a label: a packet that arrives with it leaves towards the neighbor, whatever the best path is. A manual value, `peer-node-sid index 120`, comes from the **SRLB**: 15120.

> **Exam trap.** The index is visible in the BGP route, but the local label is 24017. The route is good. The router doesn't derive the label: look for a missing explicit `global-block`, or a BGP process that is older than it.

<!-- section: srgb-changes | objectives: 4.2.2 -->
## Change the blocks

On IOS XR, both blocks are global commands:

```text
RP/0/RP0/CPU0:R1(config)# segment-routing global-block 16000 80000
RP/0/RP0/CPU0:R1(config)# segment-routing local-block 30000 30999
```

On IOS XE, the SRGB is set with `global-block`, in the segment routing configuration.

IOS XR reserves the default ranges even before segment routing is configured, so you can enable it later without a reload. An `mpls label range` that overlaps them ends this protection.

A new range is a different matter. Other protocols may already use labels in it, because dynamic labels start at 24000. Then the block can't be allocated:

| Block | What you see | Way out |
| --- | --- | --- |
| SRGB | `%ROUTING-ISIS-4-SRGB_ALLOC_FAIL ... Make sure label range is free` | Reload, to release the labels |
| SRLB | The change is accepted but **pending**; the old block stays active | Reload, or `clear segment-routing local-block discrepancy all` |

```text
RP/0/RP0/CPU0:R1# show segment-routing local-block inconsistencies
SRLB inconsistencies range: Start/End: 30000/30999
```

Here the new SRLB isn't active, and a manual adjacency SID of 30010 can't work yet. The `clear` command disturbs traffic, because it forces the applications that hold these labels to take others. A change of SRGB is also disruptive. Do both in a maintenance window, or better, choose the ranges before the first deployment.

<!-- section: label-calculation | objectives: 4.2.2 -->
## Calculate a label when the SRGBs differ

Cisco recommends the **same SRGB on every router**. Different ones work, but the label changes on the way. The rule: the label of a packet is always calculated with the block of the router that will **receive** it.

The path is R1, R2, R3, R4. R4 announces index 4 and R3 uses another block:

| Router | SRGB | Label received | Label sent |
| --- | --- | --- | --- |
| R1 | 16000–23999 | None | **16004**, from the base of R2 |
| R2 | 16000–23999 | 16004 | **20004**, from the base of R3 |
| R3 | 20000–27999 | 20004 | None: it is the penultimate router and pops |
| R4 | 16000–23999 | Plain packet | Local |

The base of R4 is never used in this example: nobody sends it a labeled packet for this SID.

**The size counts too.** The default block accepts indexes 0 to 7999. An index of 8500 gives no label at all. If the index fits the local SRGB but not that of the next hop, the outgoing label can't be calculated: IOS XE doesn't install it. The path breaks on one router only, the one before the small block. Compare `SRGB Base` and `Range` in the database.

**Several ranges** are read in order, as one list. With 16000–16099 and 20000–20099, index 150 is after the 100 labels of the first range: 20000 + (150 − 100) = 20050.

**Conflicts** come from human error:

| Error | Effect |
| --- | --- |
| Two routers announce their loopbacks with the same index | Only one prefix keeps the SID, the other has no segment routing label. Which one wins depends on the implementation's rule |
| An `absolute` value outside the SRGB | Not a valid prefix SID for this router |
| A manual adjacency SID outside the SRLB | Not a valid value: `absolute` must be inside the SRLB |

A plan avoids all this: one SRGB, one register of indexes, one index per loopback.

<!-- section: key-points -->
## Key points

- The IGP announces indexes, adjacency SIDs and the SRGB. LDP isn't needed.
- IOS XR: `segment-routing mpls` in the IGP and `prefix-sid` under the loopback. IOS XE: global `segment-routing mpls` first, with `connected-prefix-sid-map`.
- Label = base of the SRGB of the **next** router + index. Defaults: SRGB 16000–23999, SRLB 15000–15999 on IOS XR.
- Prefix SIDs use the SRGB, manual adjacency SIDs the SRLB, dynamic adjacency SIDs the dynamic range.
- Clear the N flag for anycast. `explicit-null` stops the pop.
- BGP needs labeled unicast, a label index and, on IOS XR, an explicit SRGB. A dynamic local label shows that BGP ignored the block.
- A new block whose labels are in use waits for a reload or, for the SRLB, a `clear`.
