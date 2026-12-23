Chapter 48 put one segment in each IPv6 address. Six segments then cost 96 bytes and a routing header. This chapter compresses them into **micro-segments** (uSIDs), computes several topologies on the same links with **Flexible Algorithm**, and joins an SRv6 core to an SR-MPLS core with a **gateway**.

Case: AS 64500, block `2001:db8::/32`. R1 is the ingress and R4 the egress; Rn has node number n, so R4 owns `2001:db8:4::/48`. IOS XR unless stated otherwise.

<!-- section: micro-sid-format | objectives: 4.4.4 -->
## The micro-segment format

The format F3216 uses a 32-bit block and 16-bit identifiers. One IPv6 address, called a **uSID carrier**, holds the block once, then up to six uSIDs: (128 − 32) / 16 = 6.

| Bits | Content of `2001:db8:2:3:4:e002::` |
| --- | --- |
| 0–31 | Block `2001:db8` |
| 32–47 | uSID `0002`: the active one, node R2 |
| 48–63 | uSID `0003`: node R3 |
| 64–79 | uSID `0004`: node R4 |
| 80–95 | uSID `e002`: a service of R4 |
| 96–127 | `0000`: end of the carrier |

The first 16 bits after the block are always the **active** uSID. IOS XR divides the identifiers into two ranges:

| Range | Used for | Routed by the IGP? |
| --- | --- | --- |
| **GIB**, global: up to `0xDFFF` | Nodes (uN) | Yes, as block + node = a /48 locator |
| **LIB**, local: from `0xE000` | Adjacencies (uA), services (uDT4, uDT6) | No: meaningful only on the node that allocated it |

RFC 9800 standardizes the method under the name **NEXT-CSID** (compressed SID). Every router of the domain must use the same format; F3216 is the only one that the IOS XR and IOS XE guides support.

> **Exam trap.** Two routers may use the same LIB value: `e002` on R4 and `e002` on R3 are unrelated. A local uSID must therefore come **after** the uN of its owner in the list.

<!-- section: shift-and-forward | objectives: 4.4.4 -->
## Shift and forward: uN and uA

When a packet reaches the node of the active uSID, the node removes that uSID, shifts the rest 16 bits to the left, fills the end with zeros, and looks up the new destination.

R1 sends an IPv4 packet to R4 through R2 and R3, for the table of `e002`:

| Node | Destination received | Action | Destination sent |
| --- | --- | --- | --- |
| R1 | – | Encapsulates | `2001:db8:2:3:4:e002::` |
| R2 | `2001:db8:2:3:4:e002::` | uN: shift, lookup | `2001:db8:3:4:e002::` |
| R3 | `2001:db8:3:4:e002::` | uN: shift, lookup | `2001:db8:4:e002::` |
| R4 | `2001:db8:4:e002::` | uDT4: removes the outer header, looks up the IPv4 destination | – |

A router between two of these nodes changes nothing: it matches the /48 locator and forwards. It needs no SRv6 support.

| uSID | Full name | After the shift |
| --- | --- | --- |
| **uN** | End with NEXT-CSID | **Lookup** of the new destination: shortest path to the next uSID |
| **uA** | End.X with NEXT-CSID | **Cross-connect**: out of the chosen adjacency, whatever the shortest path says |
| **uDT4, uDT6, uDT46** | End.DT4, End.DT6, End.DT46 | No shift: end of the path, decapsulation and table lookup |

To force the link R2–R3 when the IGP prefers another way, put R2's uA after R2's uN: `2001:db8:2:e000:3:4:e002::`. R2 matches the longer entry `2001:db8:2:e000::` and uses the adjacency. The cost is one more uSID.

<!-- section: usid-encapsulation | objectives: 4.4.4 -->
## Encapsulation with micro-segments

| Segments to carry | Packet | Overhead with H.Encaps.Red |
| --- | --- | --- |
| Up to 6 uSIDs | One carrier, in the destination address: no SRH | 40 bytes |
| 7 to 12 uSIDs | Two carriers: the first in the destination address, the second in an SRH | 40 + 8 + 16 = 64 bytes |

When the first carrier is empty (nothing left but zeros after the active uSID), the node takes the next carrier from the SRH and continues.

| Head-end behavior | Use | System |
| --- | --- | --- |
| **H.Encaps.Red** | New IPv6 header around the customer's packet: services | IOS XR, IOS XE |
| **H.Insert.Red** | Adds segments to a packet that is already IPv6, without a second IPv6 header: TI-LFA repair in the output of the IOS XR guide | IOS XR |

The outer header is set under `segment-routing srv6`, `encapsulation`: `source-address`, `hop-limit` and `traffic-class`. The last two accept `propagate`, which copies the value of the inner packet. Without it, a fixed value is used.

A locator configured with `micro-segment behavior unode psp-usd` gives the uN both flavors of chapter 48: PSP when it is the penultimate endpoint, USD when it is the last one.

An **anycast** locator (`anycast` under the locator) is shared by several routers, for example two gateways. It gets no uA, since an adjacency belongs to one router.

<!-- section: flex-algo-definition | objectives: 4.4.3 -->
## Flexible Algorithm: definition, participation, computation

The usual IGP path is algorithm 0: shortest path on the IGP metric. A **Flexible Algorithm** is a number from **128 to 255** to which you give a metric and constraints. Every router that takes part computes the same constrained topology, and needs no segment list for it: one SID per algorithm is enough.

Three separate things must be true:

| Condition | Configuration (IOS XR, IS-IS) |
| --- | --- |
| A **definition** is advertised, by at least one router of the area, better two | `flex-algo 128`, `advertise-definition` |
| The router **participates** | `flex-algo 128` under `router isis` |
| The destination has a prefix or locator **for this algorithm** | SRv6: `algorithm 128` under the locator. SR-MPLS: `prefix-sid algorithm 128 index <n>` under the loopback |

If routers advertise different definitions, the highest **priority** wins, then the highest system ID (router ID in OSPF), says RFC 9350. A router that doesn't support an element of the winning definition stops participating.

The computation removes, then chooses:

1. Routers that don't participate.
2. Links excluded by affinity (`exclude-any`, `include-any`, `include-all`), by SRLG, or by bandwidth or delay limits.
3. Links that don't advertise the metric of the definition.
4. Shortest path on what is left, with the metric of the definition: IGP by default, otherwise `delay`, `te` or another.

R5 participates in no Flexible Algorithm; R1 to R4 participate in 128 and 129.

| Path from R1 to R4 | IGP | Delay | Remark |
| --- | --- | --- | --- |
| R1–R2–R4 | 10 + 10 = 20 | 18,000 µs | R2–R4 is RED |
| R1–R3–R4 | 20 + 20 = 40 | 6,000 µs | |
| R1–R5–R4 | 10 + 15 = 25 | 2,000 µs | R5 doesn't participate |

| Algorithm | Path | Why |
| --- | --- | --- |
| 0 | R1–R2–R4 | Lowest IGP metric |
| 128: `metric-type delay` | R1–R3–R4 | R5 is removed first, so 2,000 µs isn't available |
| 129: IGP metric, `affinity exclude-any` RED | R1–R3–R4 | The RED link and R5 are removed |

The colors of a definition belong to the IGP: `affinity-map RED bit-position 23` under `router isis`, then `affinity flex-algo RED` under the IS-IS interface.

> **Exam trap.** A router that doesn't participate is never on the path, even if it is the best way. Not every router has to participate, but those that do must form a connected topology to the destination.

Between areas or levels, a router sees only the first part of the path. With `prefix-metric` in the definition, the border routers announce the metric of the algorithm with each prefix, and the ingress compares complete paths.

<!-- section: flex-algo-srv6 | objectives: 4.4.3 -->
## One locator per algorithm

In SRv6, the algorithm is a property of the locator. R4 gets two locators, one per algorithm:

```text
segment-routing
 srv6
  locators
   locator MAIN
    micro-segment behavior unode psp-usd
    prefix 2001:db8:4::/48
   !
   locator LOWDELAY
    micro-segment behavior unode psp-usd
    prefix 2001:db8:84::/48
    algorithm 128
   !
  !
 !
!
router isis CORE
 flex-algo 128
  metric-type delay
  advertise-definition
 !
 address-family ipv6 unicast
  segment-routing srv6
   locator MAIN
   !
   locator LOWDELAY
```

Every packet to `2001:db8:84::/48` follows algorithm 128, at every hop. **Steering** is then simple: the egress allocates the service SID from the locator that matches the intent, and the ingress needs no policy.

```text
route-policy SELECT-LOCATOR
  if destination in (203.0.113.0/24) then
    set srv6-alloc-mode per-vrf locator LOWDELAY
  else
    set srv6-alloc-mode per-vrf locator MAIN
  endif
end-policy
```

This policy is used with `alloc mode route-policy SELECT-LOCATOR` in the BGP address family. `203.0.113.0/24` matches this exact prefix only: write `203.0.113.0/24 le 32` to include the longer ones.

RFC 9352 says that a Flexible Algorithm locator should **not** be advertised as an ordinary IPv6 prefix: routers would then forward it on algorithm 0. A router without the algorithm has no route to the locator and drops the packet, unless a default or summary route covers it. To summarize on IOS XR: `summary-prefix 2001:db8:80::/44 algorithm 128 explicit`, where `explicit` accepts only contributors of the same algorithm.

The delay metric needs measured link delays: `performance-measurement`, then `delay-measurement` under each interface. TI-LFA for an algorithm uses the same constraints as its primary paths, so a backup never takes an excluded link.

**SR-MPLS in a line:** the same definition, with one prefix SID per algorithm and MPLS forwarding only: unlabeled IP packets stay on algorithm 0. An SR policy can ask for these SIDs with `constraints`, `segments`, `sid-algorithm 128`.

| Evidence in `show isis flex-algo 128` | Meaning |
| --- | --- |
| `Definition Source`, `Definition Priority` | Who won the election |
| `Definition Equal to Local: No` | The local definition isn't the one used |
| `Definition Metric Type`, `Exclude Any Affinity Bit Positions` | The metric and the constraint in force |

<!-- section: interworking-gateway | objectives: 4.4.4 -->
## The SRv6 and SR-MPLS interworking gateway

A provider migrates its core in steps. R7 is still a PE of the SR-MPLS side, R4 a PE of the SRv6 side, and the same IPv4 VPN has sites on both. R7 doesn't understand an SRv6 SID and R4 doesn't push a VPN label. The gateway R2 belongs to both cores. It holds the VRF and **re-originates** the routes: with a label toward the MPLS side, with an SRv6 SID toward the SRv6 side.

Two sets of route targets keep the sides apart: the usual ones for MPLS, and the ones marked `stitching` for SRv6.

```text
vrf ACME
 address-family ipv4 unicast
  import route-target
   64500:1
   64500:2 stitching
  !
  export route-target
   64500:1
   64500:2 stitching
!
router bgp 64500
 neighbor 10.0.0.7
  address-family vpnv4 unicast
   import re-originate stitching-rt
   advertise vpnv4 unicast re-originated
 !
 neighbor 2001:db8:4::1
  address-family vpnv4 unicast
   import stitching-rt re-originate
   encapsulation-type srv6
   advertise vpnv4 unicast re-originated stitching-rt
```

This is an excerpt: R2 also has a locator, `segment-routing srv6` and `enable label-mode` in the VRF under BGP.

| Traffic | What R2 receives | What R2 does |
| --- | --- | --- |
| MPLS to SRv6 | Its own VPN label | Removes the label, looks up the VRF, encapsulates toward R4's uDT4 SID |
| SRv6 to MPLS | An IPv6 packet to its own uDT4 SID | Removes the IPv6 header, looks up the VRF, pushes R7's VPN label and transport label |

The gateway joins at the **service** level: each core sees R2 as the egress. It doesn't translate labels into SIDs one by one.

| Need | Function |
| --- | --- |
| PEs of an MPLS side and of an SRv6 side reach each other | Interworking gateway |
| One PE serves the same VRF over MPLS and SRv6 | **Dual-connected PE**: it allocates a label and a SID. The label is sent by default; `encapsulation-type srv6` on a neighbor sends the SID |

> **Exam trap.** The gateway exists on IOS XR. The IOS XE guide lists the interworking gateway between MPLS L3VPN and SRv6 L3VPN as **not supported**.

<!-- section: key-points -->
## Key points

- One carrier = 32-bit block + up to six 16-bit uSIDs, without an SRH.
- uN shifts and looks up; uA shifts and uses its adjacency; uDT decapsulates. Local uSIDs follow the uN of their owner.
- Flexible Algorithm: a definition, participation, and a SID or locator for the algorithm. Non-participants are removed.
- In SRv6, one locator per algorithm; the service SID taken from it does the steering.
- The gateway re-originates VPN routes with two sets of route targets, on IOS XR only.
