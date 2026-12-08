Objective 3.2.a compares the two interior routing protocols of a Cisco enterprise network. EIGRP is an advanced distance vector protocol: a router knows its neighbors' distances, not the topology, and DUAL keeps the result loop-free. OSPF is a link-state protocol: every router of an area holds the same database and runs SPF on it. Exam items give a topology with metrics and ask which path is installed, whether a backup path exists, how traffic is shared, or which area type keeps a branch's routing table small. EIGRP is not configured in depth in ENCOR; OSPF configuration is in the next chapter.

<!-- section: protocol-families | objectives: 3.2.1 -->
## Advanced distance vector versus link state

| Aspect | EIGRP | OSPF |
| --- | --- | --- |
| Family | Advanced (Cisco: "enhanced") distance vector | Link state |
| Algorithm | DUAL (Diffusing Update Algorithm) | SPF (Dijkstra) on the link-state database |
| What a router learns | Each neighbor's reported distance to each prefix | Every router's and link's description (LSAs) inside its areas |
| Updates | Sent only when something changes, to the affected neighbors | LSAs flooded inside the area on change, and refreshed periodically |
| Hierarchy | None required; summarization on any interface | Areas around backbone area 0; summarization only on ABRs and ASBRs |
| Transport | IP protocol 88; multicast 224.0.0.10 (IPv4), FF02::A (IPv6) | IP protocol 89; 224.0.0.5 (all OSPF routers), 224.0.0.6 (DR/BDR); FF02::5 and FF02::6 for OSPFv3 |
| Hello / hold (dead) timers | 5 / 15 seconds; 60 / 180 seconds on low-speed NBMA links | 10 / 40 seconds on broadcast and point-to-point networks |
| Neighbor must match | Autonomous system number, K values | Area, subnet (OSPFv2), hello and dead timers, area type, MTU for the database exchange |
| Administrative distance | 90 internal, 170 external, 5 for a local summary route | 110 for every OSPF route type |
| Standard | Cisco, published as informational RFC 7868 | IETF standard (RFC 2328 for OSPFv2, RFC 5340 for OSPFv3) |

> **Exam trap.** EIGRP neighbors with different K values never become neighbors (the log says K-value mismatch). Changing `metric weights` on one router to "tune" path selection therefore breaks every adjacency of that router: change K values everywhere or not at all.

<!-- section: metrics | objectives: 3.2.1 -->
## Metrics

**EIGRP classic metric** (32-bit), with the default K values K1 = 1, K3 = 1 and K2 = K4 = K5 = 0:

```text
metric = 256 * ( 10^7 / minimum bandwidth in kbps  +  sum of delays in tens of microseconds )
```

Only the **lowest bandwidth** along the path and the **total delay** count. Load and reliability are ignored by default. The `delay` that `show interfaces` prints in microseconds must be divided by 10 before entering the formula.

**EIGRP wide metrics** (named mode only) use 64-bit values: throughput is derived from bandwidth and latency is counted in picoseconds, so high-speed interfaces whose classic metrics would be almost identical are told apart. A sixth weight, K6 (default 0), covers extended attributes. Because the routing table stores 32-bit metrics, the value is scaled down by `metric rib-scale` (default 128).

**OSPF cost** = reference bandwidth / interface bandwidth, with a default reference of 100 Mbps (`auto-cost reference-bandwidth`, in Mbps, set identically on every router). The path cost is the sum of the outgoing interface costs; `ip ospf cost` overrides the computed value.

| Requirement | EIGRP | OSPF |
| --- | --- | --- |
| Prefer one path without touching bandwidth used by QoS | Raise delay on the other path | `ip ospf cost` on the outgoing interface |
| Distinguish 1, 10 and 100 Gbps links | Named mode (wide metrics) | `auto-cost reference-bandwidth 100000` on every router |
| The metric must reflect a slow link in the middle of the path | Minimum bandwidth does it automatically | Cost sums every interface: the slow link adds its own cost |

<!-- section: path-selection | objectives: 3.2.1 -->
## Path selection: successors, feasible successors and OSPF route types

EIGRP terms, as RFC 7868 and Cisco define them:

- **Reported distance (RD)**: the neighbor's own distance to the destination, as it advertises it.
- **Feasible distance (FD)**: the lowest total metric to the destination since the route last became passive; normally the metric of the current best path.
- **Feasibility condition**: a neighbor qualifies if its **RD is lower than the FD**. A neighbor that meets it cannot be routing through this router, so using it cannot create a loop.
- **Successor**: the neighbor that meets the feasibility condition with the lowest total metric; its route is installed.
- **Feasible successor**: any other neighbor that meets the feasibility condition. It is a precomputed backup, used immediately if the successor fails, without any query.

Example: R1 reaches 10.50.0.0/24 through three neighbors. Gigabit links have a bandwidth of 1,000,000 kbps and a delay of 10 microseconds; the R1–R3 metro link has 100,000 kbps and 100 microseconds.

| Path | Reported distance | Total metric | Role |
| --- | --- | --- | --- |
| via R2 (two Gigabit hops) | 256 × (10 + 1) = 2816 | 256 × (10 + 2) = **3072** | Successor, FD = 3072 |
| via R3 (metro link, then Gigabit) | 2816 | 256 × (100 + 11) = 28416 | Feasible successor: 2816 is lower than 3072 |
| via R4 (Gigabit, then three Gigabit hops) | 256 × (10 + 3) = 3328 | 256 × (10 + 4) = 3584 | **Not** a feasible successor: 3328 is not lower than 3072 |

Extract of `show ip eigrp topology` on R1:

```text
P 10.50.0.0/24, 1 successors, FD is 3072
         via 10.0.12.2 (3072/2816), GigabitEthernet0/0/0
         via 10.0.13.3 (28416/2816), GigabitEthernet0/0/1
```

Each `via` line shows (total metric/reported distance). The R4 path has a much better total metric than the R3 path, yet it is not a feasible successor: if R2 fails, R1 switches to R3 at once, without a query, even though R4 offers the lower metric.

If no feasible successor exists when the successor fails, the route goes **active**: the router queries its neighbors and waits for every reply. A neighbor that does not answer in time leaves the route **stuck in active** (Cisco implements the timer as 3 minutes), and the adjacency with that neighbor is reset. Bounding queries is the job of summarization and stub routers (next sections).

**OSPF** chooses by route type first, then by cost, and the order cannot be changed:

1. Intra-area (`O`)
2. Inter-area (`O IA`)
3. External type 1 (`O E1`, or `O N1` from an NSSA): external cost plus the internal cost to the ASBR
4. External type 2 (`O E2`, or `O N2`): external cost only, the same everywhere in the domain; the default type for redistributed routes

> **Exam trap.** A lower total metric does not make an EIGRP path a feasible successor: only RD lower than FD does. And an OSPF intra-area route with cost 200 beats an inter-area route with cost 20 to the same prefix: type before cost.

<!-- section: load-balancing | objectives: 3.2.1 -->
## Load balancing

| | EIGRP | OSPF |
| --- | --- | --- |
| Equal-cost paths | Yes; up to four by default, `maximum-paths` to change | Yes, up to `maximum-paths` |
| Unequal-cost paths | Yes, with `variance` | No |
| Rule | A path is used if it is a **feasible successor** and its metric is **lower than the best metric × variance** | Only paths with the same lowest cost |
| Share of traffic | Proportional to the metrics by default (`traffic-share balanced`) | Equal |

With the example above, `variance 10` installs the R3 path too (28416 is lower than 3072 × 10 = 30720); `variance 9` does not (27648). No variance value ever installs the R4 path, which fails the feasibility condition. The default variance is 1: equal-cost load balancing only.

```text
R1(config)# router eigrp 100
R1(config-router)# network 10.0.0.0 0.255.255.255
R1(config-router)# variance 10
R1(config-router)# maximum-paths 4
```

Named mode places the same commands under the topology of an address family, where wide metrics apply:

```text
R1(config)# router eigrp CAMPUS
R1(config-router)# address-family ipv4 autonomous-system 100
R1(config-router-af)# topology base
R1(config-router-af-topology)# variance 10
R1(config-router-af-topology)# maximum-paths 4
```

> **Exam tip.** For "use both WAN links in proportion to their speed" the answer is EIGRP with `variance`; OSPF can only share between equal-cost paths, so with OSPF you would make the costs equal.

<!-- section: area-types | objectives: 3.2.1 -->
## Area types and their EIGRP counterparts

OSPF limits LSAs with area types. LSA types involved: 3 (summary, inter-area prefixes from an ABR), 4 (ASBR summary, how to reach an ASBR in another area), 5 (AS external, from an ASBR), 7 (NSSA external, translated to type 5 by the NSSA ABR).

| Area type | Type 3 | Types 4 and 5 | Type 7 | Default route | Command |
| --- | --- | --- | --- | --- | --- |
| Backbone (area 0) and normal | Yes | Yes | No | Only if originated | none |
| Stub | Yes | No | No | Type 3 default from the ABR | `area 2 stub` on every router of the area |
| Totally stubby | Only the default | No | No | Type 3 default from the ABR | `area 2 stub no-summary` on the ABR, `area 2 stub` on the others |
| NSSA | Yes | No | Yes | Not by default: `area 3 nssa default-information-originate` on the ABR | `area 3 nssa` on every router of the area |
| Totally NSSA | Only the default | No | Yes | Type 3 default from the ABR | `area 3 nssa no-summary` on the ABR, `area 3 nssa` on the others |

Rules that decide the answer:

- Every area attaches to area 0; inter-area traffic crosses the backbone. A virtual link can repair a missing attachment, but never through a stub area.
- A stub area cannot contain an ASBR: external routes are type 5. Use an NSSA when a branch must redistribute (a connection to a partner, static routes) and still block the core's external routes.
- All routers of the area must agree on the stub or NSSA setting, or they do not become neighbors.
- The cost of the default route injected into a stub or NSSA is 1, changed with `area 2 default-cost` on the ABR.

EIGRP has no areas. It reaches the same goals with:

- **Summarization on any interface** (`ip summary-address eigrp 100 10.20.0.0 255.255.0.0` on the interface, or `summary-address` under `af-interface` in named mode). The summary hides component changes and bounds queries.
- **Stub routing** (`eigrp stub` under the process): by default a stub router advertises only its connected and summary routes, and answers queries with "inaccessible", which bounds the query and helps prevent stuck-in-active routes.

| Requirement | Answer |
| --- | --- |
| OSPF branch area must receive only a default route | Totally stubby area |
| OSPF branch must redistribute local static routes and receive no external routes from the core | NSSA |
| Same branch must also receive no inter-area routes | Totally NSSA |
| EIGRP hub must not query dual-homed branch routers | `eigrp stub` on the branches |
| Hide a /16 of branch prefixes behind one route | EIGRP: summary on the hub-facing interfaces; OSPF: `area range` on the ABR |

> **Exam trap.** A plain NSSA receives **no** default route automatically, unlike stub, totally stubby and totally NSSA areas. If branch routers in an NSSA lose Internet access after the change, add `default-information-originate` to the `area nssa` command on the ABR, or use `no-summary`.

<!-- section: key-points -->
## Key points

- EIGRP: advanced distance vector, DUAL, protocol 88, 224.0.0.10, hello 5 s / hold 15 s, AD 90/170/5, K values must match.
- OSPF: link state, SPF, protocol 89, 224.0.0.5/6, hello 10 s / dead 40 s, AD 110, areas around area 0.
- EIGRP classic metric = 256 × (10^7 / min bandwidth + total delay / 10); wide metrics in named mode, picoseconds, `metric rib-scale` 128. OSPF cost = 100 Mbps / bandwidth by default.
- Feasibility condition: RD lower than FD. Successor = best; feasible successor = loop-free backup, no query needed.
- `variance`: unequal-cost load balancing over feasible successors whose metric is below best × variance. OSPF: equal cost only.
- OSPF route preference: O, O IA, E1/N1, E2/N2; E2 default for redistribution.
- Stub blocks 4/5; totally stubby also 3 (default only); NSSA allows 7, no automatic default; totally NSSA adds the default.
- EIGRP equivalents: summarization anywhere, `eigrp stub` (connected and summary by default).
