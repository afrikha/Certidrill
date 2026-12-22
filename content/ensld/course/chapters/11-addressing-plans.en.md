An addressing plan is the first routing decision of a network. If prefixes follow the topology, every boundary router can replace hundreds of routes with one, failures stay local and access lists stay short. If they don't, no routing protocol can repair it later without renumbering. This chapter covers topic 1.1: hierarchy, block sizes and alignment for IPv4, prefix sizes and allocation for IPv6, the choice of address space, and growth.

<!-- section: hierarchy | objectives: 1.1.1 -->
## What a structured plan must deliver

| Requirement | What the plan must do | Failure if it doesn't |
| --- | --- | --- |
| Small routing tables, local failures | Give each region, site and block one contiguous, aligned range | Component routes leak everywhere, and each flap is seen by the whole network |
| Growth without renumbering | Leave free space next to each block, not only at the end | The second block of a site lands elsewhere and the summary breaks |
| Simple security policy | Put the same role at the same position in every site | Access lists list every subnet |
| Mergers, partners, cloud | Avoid overlaps, record what is allocated | NAT between overlapping networks, or renumbering |
| Easy operation | Use few prefix sizes and a rule people can compute | Errors, and a plan that exists only in a spreadsheet |

The hierarchy follows the points where you can **summarize**: region, then site or campus building block, then VLAN. The distribution layer, the WAN hub and the area border router are typical summary points. Everything behind one of them should come from one block, **including point-to-point links and loopbacks**. A link numbered from another range adds its own route upstream.

The cost of hierarchy is unused addresses. In IPv4 that is a real trade-off; in IPv6 it almost disappears.

Two addresses need more care than the rest. Loopbacks used as tunnel endpoints or BGP next hops may have to stay visible as host routes: SD-Access, for example, requires a /32 route to each fabric node loopback and doesn't accept the default route. Put them in their own range, so that you can summarize user subnets and still advertise loopbacks.

<!-- section: ipv4-blocks | objectives: 1.1.1 -->
## IPv4: size, align, summarize

A summary covers 2^n equal subnets **and** starts on a multiple of its own size. Contiguous isn't enough.

| Subnets | Single summary? | Why |
| --- | --- | --- |
| 10.1.8.0/24 to 10.1.15.0/24 | 10.1.8.0/21 | 8 subnets, and 8 is a multiple of 8 |
| 10.1.6.0/24 to 10.1.13.0/24 | None that is exact | 8 subnets, but 6 isn't a multiple of 8: needs 10.1.6.0/23, 10.1.8.0/22 and 10.1.12.0/23 |
| 10.1.0.0/24 to 10.1.11.0/24 | None that is exact | 12 isn't a power of two: 10.1.0.0/21 and 10.1.8.0/22, or 10.1.0.0/20 if the last four subnets are reserved for this site |

An oversized summary attracts traffic for subnets that don't exist there. This is harmless when the extra space is reserved for the same site: the summarizing router discards the packets. It is a fault when another site uses that space, because that site's traffic depends on a more specific route being present.

Size blocks from the largest expected site, not from the average:

| Use | Usual IPv4 size | Reason |
| --- | --- | --- |
| Router-to-router link | /31 | Two addresses, no broadcast address needed on a point-to-point link; /30 wastes half |
| Loopback | /32 | One address per device |
| User or voice VLAN | /24 to /26 | Matches a wiring closet and limits the broadcast domain |
| Site | Power of two that holds all VLANs plus growth | One summary per site |
| Region | Power of two that holds all sites plus growth | One summary per region |

RFC 1918 space (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) is the normal choice inside the enterprise. Two warnings:

- **Mergers.** Most companies start at 10.0.0.0 or 192.168.0.0, so merged networks overlap. RFC 1918 itself advises picking sub-blocks at random for this reason. Until one side is renumbered, NAT hides the overlap, at the price of broken applications and difficult troubleshooting.
- **100.64.0.0/10** isn't additional private space. It is shared space for service provider networks (RFC 6598), and a provider may already use it on your access link.

> **Exam trap.** "The subnets are contiguous, so one summary covers them" is a classic wrong answer. Check the count (power of two) and the starting address (multiple of the block size), then check who owns the extra addresses.

<!-- section: ipv6-prefix-sizes | objectives: 1.1.1 -->
## IPv6: prefix sizes

In IPv6 you count **subnets**, not hosts, and RFC 7381 calls plans based on address conservation shortsighted.

| Use | Prefix | Design reason |
| --- | --- | --- |
| Any segment with hosts | /64 | Required by SLAAC, privacy extensions and Secure Neighbor Discovery |
| Point-to-point router link | /127 (or /64 for uniformity) | RFC 6164: prevents neighbor cache exhaustion and packets looping on the link |
| Infrastructure segment with several devices | /64 or /124 | More than two addresses, for example two routers and a firewall |
| Loopback | /128 | Identifies one device |
| Site | /48 or /56 | 65,536 or 256 subnets of /64 |
| Provider-independent assignment | /48 or shorter | /48 is the longest prefix most providers accept |

- A /126 works on a link but keeps two unused addresses, so it doesn't fully remove the looping risk on media without Neighbor Discovery.
- With /127 links, avoid addresses whose last 64 bits are all zeros or fall in the highest 128 values: they are reserved for anycast.
- Many teams **reserve a /64 per link and configure a /127 in it**, which keeps the plan uniform.
- A /48 for every site is simple but no longer a rule: RFC 6177 withdrew the "/48 for everyone" default and asks for enough space for several years of growth. RFC 7381 still mentions at least a /48 per site, as historical guidance. Use a /56 when the assigned block can't hold a /48 for every planned site, as in the worked example.

**Stay on nibble boundaries** (multiples of 4 bits: /44, /48, /52, /56, /60, /64). Each level then matches one hexadecimal digit, prefixes can be read by eye, and reverse DNS zones, which are delegated per digit, align with the prefixes.

| Block | Contains |
| --- | --- |
| /40 | 256 × /48, or 16 × /44 |
| /44 | 16 × /48, or 4,096 × /56 |
| /48 | 16 × /52, 256 × /56, or 65,536 × /64 |
| /52 | 16 × /56, or 4,096 × /64 |
| /56 | 256 × /64 |

> **Exam trap.** A /120 or /126 on a user VLAN "to save addresses" or "to match the IPv4 mask" breaks SLAAC. The host segment is always a /64, even with ten hosts.

<!-- section: ipv6-structure | objectives: 1.1.1 -->
## IPv6: which bits mean what

| Model | Strength | Limit |
| --- | --- | --- |
| Translate IPv4 (second and third octets become the subnet) | Quick, familiar to staff | Inherits IPv4's faults; variable-length masks don't map well |
| **Topology first**: region, site, then VLAN | One summary per region and per site | Role isn't visible in the first digits |
| Organization or function first | Short access lists per role | Each department or role exists at many sites, so nothing summarizes |
| Topology first, function **inside** the site | Summaries and a readable role digit | Uses more bits, which IPv6 has |

The last model is the usual answer. In 2001:db8:RRRS:SFxx::/64, for example, the region and site digits come first, then a function digit (data, voice, wireless, management).

**Growth.** Leave gaps: give a site every second or fourth block, so that it can double in place and keep a single summary. The free block must complete an **aligned pair**: block 4 grows with 5, and block a with b, never 1 with 2. RFC 3531 spreads the assignments in the same spirit: leftmost bits first for the first level (0, 8, 4, c...), rightmost bits first for the last level and center bits first between them. RFC 7381 suggests planning for about twice the current size, and twice that again where growth is fast.

**Which address space?**

| Space | Choose it when | Price |
| --- | --- | --- |
| Provider-independent (PI) from a registry | Several providers, or freedom to change provider without renumbering | Fee and administration; providers must agree to announce it |
| Provider-assigned (PA) | One provider, small site | Renumbering when the provider changes; several prefixes per host when multihomed |
| Unique local (ULA), a random /48 from fd00::/8 | Internal stability, devices that never leave the network | No internet reachability; must be filtered at the border |

Multihoming with one PI prefix is the enterprise standard. ULA is an addition to global addresses, not the IPv6 version of RFC 1918 plus NAT: prefix translation (NPTv6, RFC 6296) is still experimental.

ULA also changes which address hosts choose. Under RFC 6724, a dual-stack host prefers IPv4 to ULA, so internal IPv6 may stay unused. RFC 10076 (November 2026) reverses this: ULA ranks above IPv4, and a ULA prefix known to be local ranks above global addresses. Until host systems implement it, expect both behaviors and test.

> **Exam tip.** "Two providers, no renumbering when changing provider" points to PI space. "Internal addresses that survive a provider change, with no internet access needed" points to ULA.

<!-- section: worked-example | objectives: 1.1.1 -->
## Worked example: a retailer with three regions

**Requirements.** A retailer has 3 regions of 200 stores and expects 400 stores per region. Each store has 12 VLANs of at most 50 hosts, plus links and a loopback. Each region must be advertised as one IPv4 and one IPv6 prefix, each store as one prefix in its region, and growth must never force a renumbering. The registry assigned 2001:db8:4000::/40; IPv4 uses 10.0.0.0/8.

**IPv6 options.**

| Option | Result |
| --- | --- |
| One /48 for all stores, a /56 per store in opening order | Fails: 256 stores at most, and regions are mixed, so no regional summary |
| A /48 per store | Fails: the /40 holds only 256 × /48, and 1,200 stores are planned |
| A /44 per function, then region and store | Fails: every region and every store needs one prefix per function |
| **A /44 per region, a /56 per store** | Meets all: 4,096 stores per region, 256 VLANs per store, 13 of the 16 × /44 left for headquarters, data centers and growth |

**IPv4 sizing.** Fifty hosts need a /26 (62 usable addresses). Twelve /26 fit in a /22 (sixteen /26), with four left for links, loopbacks and growth; a /23 holds only eight. Four hundred /22 need 9 bits, so a region is a /13 (512 × /22).

```text
Region   IPv4 summary    IPv6 summary           Store 5 (IPv4)   Store 5 (IPv6)
Shared   10.0.0.0/13     2001:db8:4000::/44     -                -
1        10.8.0.0/13     2001:db8:4010::/44     10.8.20.0/22     2001:db8:4010:500::/56
2        10.16.0.0/13    2001:db8:4020::/44     10.16.20.0/22    2001:db8:4020:500::/56
3        10.24.0.0/13    2001:db8:4030::/44     10.24.20.0/22    2001:db8:4030:500::/56
```

Store number 5 can be computed in both protocols (5 × 4 = 20; 5 in hexadecimal is 05). Regions start on multiples of 8 in the second octet, so each /13 is aligned.

**Limits of the choice.** A store that moves to another region must be renumbered or advertised as an exception. The IPv4 plan has 112 spare /22 per region, about 28 % growth beyond the forecast; IPv6 has ten times the need.

<!-- section: key-points -->
## Key points

- Prefixes follow the topology: region, site, VLAN. Links belong inside the block that is summarized; loopbacks get their own range if they must stay visible as host routes.
- An IPv4 summary needs a power of two **and** an aligned start. An oversized summary is acceptable only if the extra space is reserved for the same site.
- IPv4: /31 for links, /32 for loopbacks. IPv6: /64 for every host segment, /127 for links, /128 for loopbacks, /48 or /56 for sites.
- Nibble boundaries make IPv6 plans readable and align reverse DNS.
- Topology bits before function bits: the reverse order prevents summarization.
- Leave a gap next to each block, so that the two form an aligned pair. It costs nothing in IPv6 and avoids a second, non-contiguous block.
- PI space for multihoming and provider independence, PA for simple sites, ULA as an internal addition. Check host address selection when ULA and IPv4 coexist.
