OSPF meets a common set of requirements: an open standard that works across vendors, fast convergence, and a hierarchy that limits how far a failure spreads. The price is rigidity. Areas must connect to area 0, and routes can be summarized only at area borders and at the routers that redistribute. This chapter covers the decisions that make a design stable, scalable and secure (1.4.1): ABR placement, area types, summarization, LSA scaling and protection.

<!-- section: requirements-and-limits | objectives: 1.4.1 -->
## What OSPF gives and what it costs

| Requirement | OSPF answer | Limit or cost |
| --- | --- | --- |
| Several vendors | IETF standard (RFC 2328, and RFC 5340 for OSPFv3) | None |
| Contain topology changes | Areas: router and network LSAs stay in their area | Inter-area traffic must pass through area 0 |
| Small routing tables | Ranges on ABRs, external summaries on ASBRs, stub areas | Needs contiguous addresses in each area |
| Small routers at the edge | Totally stubby area or totally NSSA | Edge routers lose the choice of the best exit |
| Summarize at any router | Not possible | Every router in an area holds the same database; EIGRP can summarize on any interface |

Inside an area, every router knows every link and runs SPF when one changes. Between areas, an ABR announces prefixes and costs, not topology: a changed type 3 LSA only updates the affected prefixes, without a full SPF run. Areas therefore help even without summarization, and much more with it.

There is no universal maximum number of routers per area. Flapping links, the number of LSAs, neighbors per router and the smallest CPU in the area matter more.

<!-- section: backbone-abr-placement | objectives: 1.4.1 -->
## Backbone and ABR placement

Rules that the topology must respect:

- Every area connects to area 0, and area 0 must be **contiguous**. A partitioned nonbackbone area keeps working as two areas, as long as its ranges are not split. A partitioned backbone makes destinations unreachable, even if another area joins the two parts: an ABR with an active backbone connection examines only the inter-area routes received in area 0 (RFC 3509).
- Inter-area traffic crosses area 0. A direct link between two areas doesn't carry their traffic unless it is in area 0 or in one of the areas.
- OSPF prefers intra-area over inter-area routes **whatever the cost**.

Place the ABRs where three things coincide: the addressing hierarchy changes, redundant paths exist, and the hardware is strong enough to hold several databases. In a campus this is usually the distribution layer; in a WAN, the hub. Use **two ABRs per area**: one ABR is a single point of failure for the whole area. Avoid many areas on one router: it keeps a database and runs SPF for each.

**The link between the two ABRs** is the detail that breaks many designs. Suppose both ABRs summarize area 1 as 10.1.0.0/16, the user subnets sit directly on them, and their interconnection is in area 0 only. ABR1 loses its interface in 10.1.7.0/24:

1. ABR1 still has other subnets of area 1, so it still advertises 10.1.0.0/16 and attracts traffic for 10.1.7.0/24.
2. ABR2 sends only the summary to ABR1, never the /24.
3. ABR1's best match is its own discard route for the range, to Null0. The packets are dropped.

With routed access the packets survive, but detour through another access router of the area. The fix is a direct intra-area path between the ABRs: a link in area 1, or a **multiarea adjacency**, which runs a second area over the same physical link. IOS XE requires a point-to-point network type for it:

```text
interface TenGigabitEthernet1/0/1
 ip ospf network point-to-point
 ip ospf 1 area 0
 ip ospf multi-area 1
```

A **virtual link** connects an area, or repairs a split backbone, through a transit area. The transit area can't be stub or NSSA, and the link depends on that area's health.

> **Exam trap.** A virtual link is a temporary repair or a merger measure, never the target design. When an option adds a physical link to area 0 and the stem allows it, prefer that option.

<!-- section: area-types-choice | objectives: 1.4.1 -->
## Choosing the area type

| The area needs | Area type | What enters | What you accept |
| --- | --- | --- | --- |
| Best exit for each external and internal destination | Normal | Types 3, 4 and 5 | Largest database |
| Best exit for internal destinations only | Stub | Type 3 and a default | No ASBR, no transit virtual link |
| Only a way out | Totally stubby | One type 3 default | No ASBR, possible suboptimal exit with two ABRs |
| A way out, and a local redistribution point | Totally NSSA | One type 3 default; type 7 created inside | External routes from elsewhere are hidden |
| Internal routes, local redistribution | NSSA | Type 3; type 7 created inside | No default unless you configure it (`area 1 nssa default-information-originate`) |

RFC 2328 gives the criterion for a stub area: a single exit, or no need to choose the exit for each external destination. If the network has no external routes, a plain stub area brings nothing; only `no-summary` or a range reduces the database.

Design consequences to remember:

- Stub and NSSA flags must match on **all** routers of the area. Changing the type drops the adjacencies, so plan a window.
- With two ABRs, both send a default. The area shares or prefers by cost, but can't know that ABR2 is closer to one destination. Tune with `area 1 default-cost`, or go back to a stub area.
- In an NSSA with several ABRs, one is elected to translate type 7 into type 5 LSAs.

> **Exam trap.** "The branch must not receive external routes, but it redistributes routes from a partner" rules out stub and totally stubby areas, because an ASBR can't sit in them. The answer is an NSSA, or a totally NSSA when the branch needs only a default.

<!-- section: summarization-design | objectives: 1.4.1 -->
## Summarization

| Point | Tool | Result |
| --- | --- | --- |
| ABR, routes leaving an area | `area 1 range 10.1.0.0 255.255.0.0` | One type 3 LSA for the range |
| ABR, selected prefixes | `area 1 filter-list prefix NAME {in \| out}` | Type 3 filtering |
| ASBR, redistributed routes | `summary-address 172.16.0.0 255.240.0.0` | One external LSA |

Benefits: smaller tables and stability. While one component of the range stays up, the summary stays, and a flapping access link isn't seen in other areas. Summarize toward the backbone, which then passes the aggregates to the other areas.

Costs and failure modes:

- **Loss of precision.** Remote routers choose an ABR by the metric of the summary, not of the subnet. That metric comes from one component: the largest cost in RFC 2328, the smallest in RFC 1583, with which IOS XE is compatible by default. It can therefore change when a component fails; the `cost` keyword of `area range` fixes it.
- **Black holes**, as in the ABR case above. IOS XE installs a discard route to Null0 for each active summary. It prevents loops, and it also drops traffic for components the router can't reach.
- **Discontiguous addressing.** If 10.1.7.0/24 lives in another area, its more specific route wins, but each exception weakens the plan. The addressing plan (chapter 11) comes before the area plan.

> **Exam tip.** The ranges must be identical at every ABR of an area. If only one of the two ABRs summarizes, the other announces the longer prefixes and attracts all traffic. Only the fixed `cost` may differ on purpose, to prefer one ABR for one range.

<!-- section: lsa-scaling-convergence | objectives: 1.4.1 -->
## LSA scaling and convergence

| Problem | Design answer |
| --- | --- |
| Two routers on an Ethernet link still elect a DR and create a type 2 LSA | `ip ospf network point-to-point` |
| Transit link prefixes fill the routing table | Prefix suppression (RFC 6860) hides transit prefixes; keep loopbacks and user subnets announced |
| Hundreds of branches in one area behind a hub | Every branch receives every other branch's LSAs, and no summarization is possible inside the area. Split branches into several areas, make them totally stubby, or choose EIGRP stub or BGP |
| Full BGP table redistributed by mistake | Never redistribute it. As a safeguard, `redistribute maximum-prefix` on each redistributing router stops adding routes at the limit; with `warning-only`, it only logs |
| One router floods too many LSAs | `max-lsa` limits LSAs that the router did not originate |
| Router reloads and attracts traffic before BGP is ready | `max-metric router-lsa on-startup wait-for-bgp` |

`max-lsa` is a circuit breaker, not a scaling tool. If the count stays above the limit, the process drops **all** its adjacencies and ignores OSPF for 5 minutes by default; after repeated episodes (5 by default) it stays down until someone acts. Size it well above the normal count, and use the warning (75 % by default) to act earlier. With `warning-only`, it only logs and protects nothing.

The stub router (RFC 6987) announces its transit links with the maximum metric, 0xFFFF. Neighbors route around it but still reach its own prefixes. This helps only if another path exists.

**Convergence** is detection, flooding, SPF, then table update. Detection usually dominates: hellos take up to 40 seconds by default on Ethernet, while loss of signal is immediate and BFD covers the links where the signal stays up (chapter 21). SPF and LSA throttling start quickly, then back off when the network is unstable. IOS XE has used an initial delay of 50 ms, a hold of 200 ms and a maximum of 5,000 ms since 16.5.1, against 5,000 and 10,000 ms before.

> **Exam trap.** Different SPF timers on old and new routers can cause transient loops. During a migration, the design answer is the same explicit timers on every router, not faster timers on a few.

<!-- section: ospf-security-dual-stack | objectives: 1.4.1 -->
## Security and dual stack

| Threat or need | Control |
| --- | --- |
| Rogue router on a user VLAN | `passive-interface default`, then activate only the routed links |
| Forged packets | Cryptographic authentication; HMAC-SHA with a key chain (RFC 5709) rather than MD5; never plain text. It limits replay but doesn't exclude it |
| Key change without an outage | Key chain with overlapping lifetimes |
| Partner injects routes | No OSPF adjacency with partners: BGP or static routes, and a filtered redistribution |
| OSPFv3 protection | IPsec, or the authentication trailer (RFC 7166), which needs no IPsec |

Authentication proves who sent the packet. It doesn't encrypt OSPFv2, and it doesn't stop an authenticated router from announcing a wrong prefix.

For dual stack, two designs exist: OSPFv2 for IPv4 with OSPFv3 for IPv6, or OSPFv3 address families for both. In both cases each protocol keeps its own database and adjacencies, so IPv4 and IPv6 can fail separately. Keep the same areas and summary points for both, so that operations have one model to learn.

<!-- section: ospf-worked-example | objectives: 1.4.1 -->
## Worked example: a hospital campus

**Requirements.** Six buildings, each with two distribution switches and a contiguous /16. (1) An access link that flaps must not trigger SPF in other buildings. (2) Access routers have little memory and need only a way out. (3) Building 4 connects a laboratory partner through redistributed routes, and all buildings must reach it. (4) The failure of one distribution switch or one uplink must neither isolate a subnet nor send traffic through another access router.

| Option | Verdict |
| --- | --- |
| A. One area 0 for everything | Fails 1 and 2: every router holds and recalculates the full topology |
| B. One normal area per building, ranges on the ABRs | Meets 1, fails 2: type 3 and type 5 LSAs reach the access routers |
| C. Six totally stubby areas, ranges on the ABRs | Fails 3: building 4 has an ASBR |
| D. Five totally stubby areas and a totally NSSA for building 4, the same range on both ABRs, and an intra-area path between each ABR pair | **Meets all** |

In option D, the last clause meets requirement 4: without it, one failed uplink creates the detour or the black hole described above. The accepted cost: access routers can't choose the better distribution switch for each destination, which is harmless when both are equally far from the core.

<!-- section: key-points -->
## Key points

- Areas limit flooding and SPF; summarization at ABRs limits the effect of prefix changes. Both need an addressing plan with contiguous blocks.
- Area 0 must be contiguous, every area touches it, and virtual links are repairs.
- Two ABRs per area, the same ranges on both, and an intra-area path between them.
- Stub: no external choice needed. Totally stubby: only a way out. NSSA: an ASBR in the area. Plain NSSA has no automatic default.
- Many branches in one area flood each other: split areas or change protocol.
- `max-lsa` protects the router by stopping OSPF; a stub router (maximum metric) keeps transit traffic away.
- Passive interfaces by default, HMAC-SHA key chains, no adjacency with partners.
