SRv6 is segment routing without MPLS: a segment is an **IPv6 address**, and the segment list travels in the IPv6 header or in an extension header. There is no label, no LDP, no SRGB. This chapter covers the two halves: how routers advertise their segments (control plane), and what happens to the packet at each hop (data plane). Micro-segments, Flexible Algorithm and the gateway to SR-MPLS follow in chapter 49.

Case: AS 64500, IS-IS, ingress R1, egress R6. Customers behind R6 use 203.0.113.0/24, and the core forwards IPv6 only.

<!-- section: sid-structure | objectives: 4.4.1 -->
## The SID: locator, function, argument

RFC 8986 splits the 128 bits of a SID into three parts:

| Part | Meaning | Example, SID `2001:db8:bbbb:6:d4::` |
| --- | --- | --- |
| **Locator** | Where: the node. It is a prefix that the IGP routes. It is itself a block (common to the domain) and a node number | `2001:db8:bbbb:6::/64` (block `2001:db8:bbbb::/48`, node 6) |
| **Function** | What: the behavior that this node executes | `00d4` |
| **Argument** | Optional data for the behavior | None: the remaining bits are zero |

The locator brings the packet to the node; the function tells the node what to do. Other routers need a route to the **locator** only. They don't install the individual SIDs of their neighbors: a SID is reachable because a locator covers it.

The function value says nothing by itself: `00d4` on R6 and `00d4` on R5 can be different behaviors. That is why the **behavior code** is advertised with the SID.

| Behavior | Action | SR-MPLS counterpart |
| --- | --- | --- |
| End | Go to the next segment, then look up the new destination | Prefix SID of a node |
| End.X | Go to the next segment and send it over a given adjacency | Adjacency SID |
| End.DT4 | Remove the outer header, look up the IPv4 packet in a table | Per-VRF VPN label |
| End.DT6 | The same for IPv6 | Per-VRF VPN label |
| End.DT46 | The same for both | Per-VRF VPN label |

A SID isn't an interface address. A packet whose destination is an ordinary interface address isn't processed as a segment: if other segments are left, the router discards it (RFC 8754).

> **Exam trap.** Locator against function: if a remote router has no route, look at the locator in the IGP. If the packet reaches the right node and is then handled wrongly, look at the function.

<!-- section: locator-configuration | objectives: 4.4.1 -->
## Configuring a locator

On IOS XR, SRv6 needs a locator under `segment-routing srv6`, then its name under the IGP:

```text
segment-routing
 srv6
  encapsulation
   source-address 2001:db8:6::1
  !
  locators
   locator MAIN
    micro-segment behavior unode psp-usd
    prefix 2001:db8:6::/48
   !
  !
 !
!
router isis CORE
 address-family ipv6 unicast
  segment-routing srv6
   locator MAIN
```

`micro-segment behavior unode psp-usd` selects the compressed format of chapter 49, with a 32-bit block and a 16-bit node: here block `2001:db8::/32` and node `0006`. The IOS XR and IOS XE guides used here support only this format. The principles of this chapter are the same with it; only the length of the parts changes.

| Item | IOS XR | IOS XE |
| --- | --- | --- |
| Format | `micro-segment behavior unode psp-usd` | `format usid-f3216` |
| Source address of the outer header | `encapsulation source-address`; by default, one of the loopback addresses | Same command; by default, from the lowest loopback with a global address |
| Hop limit of the outer header | A value or `propagate` | A value or `propagate` |
| Under IS-IS | `segment-routing srv6`, then `locator <name>` | Same, after `router-id Loopback0` in the address family |

```text
RP/0/RP0/CPU0:R6# show segment-routing srv6 locator MAIN sid
SID                         Behavior          Context                           Owner               State  RW
--------------------------  ----------------  ------------------------------    ------------------  -----  --
2001:db8:6::                uN (PSP/USD)      'default':1                       sidmgr              InUse  Y
2001:db8:6:e000::           uA (PSP/USD)      [Hu0/0/0/0, Link-Local]:0         isis-1              InUse  Y
2001:db8:6:e002::           uDT4              'default'                         bgp-64500           InUse  Y
```

Three SIDs, three owners. The SID manager creates the node SID when the locator is up. IS-IS asks for one adjacency SID per adjacency. BGP asks for the service SID. In this format the names start with `u`: uN is End, uA is End.X, uDT4 is End.DT4, each with the compression of chapter 49.

> **Exam trap.** On IOS XR, one IS-IS address family carries SR-MPLS **or** SRv6, not both. A network that needs both uses the IPv4 address family for SR-MPLS and the IPv6 one for SRv6.

<!-- section: isis-advertisement | objectives: 4.4.1 -->
## What IS-IS advertises

RFC 9352 adds these elements:

| Information | Where in the LSP |
| --- | --- |
| Locator, with its metric and algorithm | **SRv6 Locator TLV** (type 27) |
| End SIDs of the node | Sub-TLV inside the Locator TLV |
| End.X SIDs | Sub-TLV of the **neighbor** advertisement, since they belong to an adjacency |

An SRv6 router that receives a locator installs a route to it, as it does for any IPv6 prefix. For the default algorithm, the locator should also be sent as an ordinary IPv6 prefix. Routers that know nothing about SRv6 then have the route as well.

This is a strong point of SRv6: a **transit** router only needs IPv6 forwarding. It looks up the destination address, finds the locator, and forwards. Only the nodes that start, process or end a segment must support SRv6.

A locator is a prefix, so it can be summarized between levels; MPLS labels can't. On IOS XR, use `summary-prefix` under the IPv6 address family. The summary must cover the locators.

OSPFv3 has equivalent extensions in RFC 9513. BGP-LS reports locators and SIDs to a controller, with `distribute link-state` under IS-IS as in chapter 47.

<!-- section: bgp-service-sids | objectives: 4.4.1 -->
## What BGP advertises: service SIDs

The IGP carries the locators and the topological SIDs. The SIDs of **services** (End.DT4, End.DT6) travel in BGP, with the customer route (RFC 9252). The egress says: "to reach 203.0.113.0/24, send me the packet inside an IPv6 packet to this SID." One SID does two jobs: its locator reaches the egress, and its function selects the table. In SR-MPLS, two labels are needed.

IPv4 Internet routes over an SRv6 core, on R6 (IOS XR):

```text
router bgp 64500
 address-family ipv4 unicast
  segment-routing srv6
   locator MAIN
   alloc mode per-vrf
  !
 !
 neighbor 2001:db8:1::1
  remote-as 64500
  update-source Loopback0
  address-family ipv4 unicast
   encapsulation-type srv6
```

Two parts, two effects. `locator` with `alloc mode` allocates the SID. `encapsulation-type srv6` advertises it to this neighbor. With this command alone, routes that have no SRv6 SID aren't advertised to the neighbor; add `relax-sid` to send routes with and without a SID on the same session.

If no locator is configured for BGP, or inherited from a higher level, no service SID is allocated. The most specific level wins: the VRF address family, then all VRFs, then the global level.

On the ingress side, R1 must have a route to the SID, through the locator of R6. If it can't resolve the SID, the route isn't usable for the best path (RFC 9252).

<!-- section: headers-forwarding | objectives: 4.4.2 -->
## The segment routing header

When one address isn't enough, the list travels in the **segment routing header** (SRH, RFC 8754), an IPv6 routing header of type 4.

| Field | Content |
| --- | --- |
| Segment List | The SIDs, 16 bytes each, in **reverse order**: entry 0 is the last segment |
| Segments Left (SL) | Index of the active segment. It decreases at each endpoint |
| Last Entry | Index of the last element of the list |

The active segment is always in the **destination address** of the IPv6 header. An endpoint decrements SL, copies `Segment List[SL]` into the destination, and forwards.

Follow a packet from R1 with three segments: End at R2, End.X at R4, End.DT4 at R6 (classic 64-bit locators, R4's SID with PSP).

| After | Destination address | SL | Action |
| --- | --- | --- | --- |
| R1 | `2001:db8:bbbb:2:1::` | 2 | Adds the IPv6 header and the SRH |
| R2 | `2001:db8:bbbb:4:100::` | 1 | End: SL 2 to 1, new destination, lookup |
| R3 (transit) | Unchanged | 1 | Plain IPv6 forwarding |
| R4 | `2001:db8:bbbb:6:d4::` | 0, then SRH removed | End.X: sends on its adjacency; PSP removes the SRH |
| R6 | Outer header removed | – | End.DT4: looks up the IPv4 destination |

Three flavors change the end of the journey:

| Flavor | Effect |
| --- | --- |
| **PSP** (penultimate segment pop) | The endpoint that brings SL to 0 removes the SRH. The IPv6 header stays |
| **USP** (ultimate segment pop) | The last endpoint removes the SRH |
| **USD** (ultimate segment decapsulation) | The last endpoint removes the outer IPv6 header and forwards the inner packet. Used by TI-LFA repair paths |

> **Exam trap.** PSP isn't MPLS penultimate hop popping. It happens at the penultimate **segment endpoint**, not at the last router before the egress, and it removes the SRH only: the packet still travels to the egress SID in its IPv6 header.

<!-- section: headend-encapsulation | objectives: 4.4.2 -->
## What the head-end adds

| Behavior | Packet sent for segments S1, S2, S3 |
| --- | --- |
| **H.Encaps** | New IPv6 header with destination S1, SRH with S3, S2, S1, then the original packet (only its TTL or hop limit decreases) |
| **H.Encaps.Red** (reduced) | The same, but S1 is only in the destination address: SRH with S3, S2 |

Overhead, with 40 bytes for the IPv6 header, 8 for the fixed part of the SRH and 16 per SID:

| Segments | H.Encaps | H.Encaps.Red |
| --- | --- | --- |
| 1, SRH omitted | 40 | 40 |
| 3 | 40 + 8 + 48 = 96 | 40 + 8 + 32 = 80 |

With a single segment, the SRH may be omitted. A service without traffic engineering is therefore a plain IPv6 packet to the service SID: no SRH at all. IOS XE supports only H.Encaps.Red as head-end behavior.

The core MTU must allow for this overhead, since the head-end adds it to every packet.

**Protect the SIDs.** Anyone who can send a packet to a SID activates it, even without an SRH. RFC 8754 therefore asks for a filter on each external interface of the domain, which drops the incoming packets with a destination in the SID block.

<!-- section: troubleshooting | objectives: 4.4.1, 4.4.2 -->
## Finding the fault

Go in the order of the packet: locator, route, service SID, encapsulation.

| Evidence | Cause | Fix |
| --- | --- | --- |
| Locator absent or not `Up` in `show segment-routing srv6 locator` on R6 | Prefix or format missing | Complete the locator |
| Locator `Up` on R6, no route on R1 | Locator not named under IS-IS, or a summary or filter hides it | `segment-routing srv6`, `locator MAIN` in the IPv6 address family |
| Route to the locator, no uDT4 SID on R6 | No locator for BGP | `segment-routing srv6` in the BGP address family |
| uDT4 SID on R6, route missing or without a SID on R1 | `encapsulation-type srv6` missing toward this neighbor | Add it |
| Small packets pass, large ones don't | Core MTU too small for the overhead | Raise the core MTU |

`show bgp vpnv4 unicast local-sids` and `received-sids` do the same check for VPN routes: what the egress allocated against what the ingress received.

<!-- section: key-points -->
## Key points

- SID = locator (where, routed by the IGP) + function (what) + argument.
- IS-IS carries the locators and the End and End.X SIDs; BGP carries the service SIDs with the routes.
- Transit routers need plain IPv6 only.
- The active segment is the destination address; the SRH lists the segments in reverse, and SL decreases at each endpoint.
- PSP removes the SRH at the penultimate endpoint, USD removes the outer header at the last one.
- Reduced encapsulation leaves the first SID out of the SRH; one segment needs no SRH.
