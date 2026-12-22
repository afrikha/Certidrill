EIGRP converges very fast when a router already knows a loop-free backup path. When it doesn't, the router must ask its neighbors, who may ask theirs. Good EIGRP design therefore has two goals: give routers a feasible successor wherever possible, and stop queries early everywhere else. This chapter covers topic 1.3: where EIGRP fits, feasible successors, query scope, summarization, stub routers, metrics and authentication.

<!-- section: when-eigrp-fits | objectives: 1.3.1 -->
## When EIGRP fits

| Requirement | EIGRP's answer |
| --- | --- |
| Large hub-and-spoke WAN, including DMVPN | Strong fit: stub routers and summaries on any interface keep spokes simple |
| Summarize at several levels, wherever the topology suggests it | Strong fit: any router, any interface, no areas |
| Unequal-cost load sharing | Supported with `variance`, among loop-free paths only |
| Several vendors | Poor fit: RFC 7868 is an informational description of Cisco's protocol, not an IETF standard. Choose OSPF or IS-IS |
| A flat network with no summary points | Risky: it works until a failure triggers a query storm |

EIGRP has no areas, so nothing forces a hierarchy. That is its freedom and its main risk: **the designer must create the boundaries**.

<!-- section: feasible-successors | objectives: 1.3.1 -->
## Designing for feasible successors

A neighbor is a feasible successor if its **reported distance is lower than the local feasible distance**. The backup is then used at once, without a query, when it offers the lowest remaining total distance. The condition guarantees that the path has no loop, but it also rejects some paths that have none.

| Neighbor | Reported distance | Total distance | Role |
| --- | --- | --- | --- |
| A | 2,000 | 3,000 | Successor (feasible distance 3,000) |
| B | 2,800 | 4,200 | Feasible successor: 2,800 is below 3,000 |
| C | 3,100 | 4,500 | Not feasible: 3,100 isn't below 3,000 |

If A fails, B takes over immediately: it is feasible and has the lowest remaining total. If B fails too, the router can't use C without going active. With `variance 2`, the router shares load between A and B (4,200 is below 6,000) and never uses C, although 4,500 is also below 6,000.

| Topology | Convergence after a link failure |
| --- | --- |
| Two equal-cost uplinks | Two successors: local decision, no query |
| Triangle with a slightly worse second path | Usually a feasible successor |
| Ring, or square without a diagonal | The neighbor on the long side is often farther from the destination than you are: no feasible successor, so queries go around the ring. Two neighbors can't be feasible successors of each other, so tuning delay never protects both |
| Single uplink | No alternative: queries go to every remaining neighbor that isn't a stub |

> **Exam trap.** Raising `variance` never makes a path eligible. If a path isn't a feasible successor, change the topology or the **delay** values, not the variance.

<!-- section: query-scope | objectives: 1.3.1 -->
## Query scope and stuck-in-active routes

Without a feasible successor the route goes active, and the router queries its neighbors. It can't finish until **every** queried neighbor has replied, so convergence is as slow as the slowest router reached.

Cisco's active time is three minutes. After 90 seconds without a reply, the router sends an SIA-query. A neighbor that doesn't answer it in time is declared stuck, and the **whole adjacency is reset**, which withdraws all routes learned from it. A slow branch can therefore disturb healthy parts of the network.

| Mechanism | Effect on queries |
| --- | --- |
| Summarization | The neighbor beyond the summary doesn't know the lost component and replies "unreachable" at once: the query stops one hop beyond the boundary |
| Stub routing | Stub neighbors are not queried at all |
| Distribute lists | The filtering router replies "unreachable" for the filtered route |
| Feasible successors | No query is sent when the best remaining path is feasible |
| **A second autonomous system** | **Doesn't contain queries**: the redistributing router replies, then starts a new query in the other AS |
| A longer active timer | Doesn't reduce anything: it hides the symptom and delays recovery |

> **Exam trap.** "Split the network into two EIGRP autonomous systems to limit queries" is a classic wrong answer. It adds redistribution and another set of failures, and the query continues on the other side.

<!-- section: summarization | objectives: 1.3.1 -->
## Summarization: where and at what price

Summarize where the topology narrows: the distribution layer toward the core, WAN hubs toward the spokes, a data center or campus toward the rest. In a routed-access campus, Cisco combines stub access switches with a distribution summary toward the core. Queries then stay within one hop in every direction, and Cisco's design guide reports convergence under 200 ms for access uplink failures.

| Consequence of a summary | Design response |
| --- | --- |
| Two routers advertise the same summary; one loses its link to a component subnet and drops that traffic | Link the two summarizing routers at Layer 3 and exchange the specific routes over that link |
| A discard route to Null0 with administrative distance 5 is installed on the summarizing router | Correct for normal summaries. Dangerous for 0.0.0.0/0, because it replaces the real default route learned from another neighbor |
| The summary takes the best component metric; when that component changes, the summary is sent again | Fix the metric with `summary-metric` where components change often |
| Paths to one component are no longer optimal | Advertise that component as well with a `leak-map` |

**Default route toward spokes.** There are two ways to send only a default route, and they fail differently:

| Method | When the hub loses the core |
| --- | --- |
| Summary 0.0.0.0/0 on the spoke interface, with a high distance such as 250 (floating summary) | The hub **keeps advertising** the default and drops the traffic. Cisco recommends it only for sites with one exit |
| Filter that passes only a real 0.0.0.0/0 learned from the core | The hub withdraws the default, so a dual-homed spoke uses the other hub |

Don't rely on automatic classful summarization. Its default has changed between releases, and it breaks discontiguous networks. Design manual summaries and keep `no auto-summary`.

<!-- section: stub-routing | objectives: 1.3.1 -->
## Stub routers

A stub tells its neighbors not to query it, and by default it advertises only its connected and summary routes.

| Stub routing does | Stub routing doesn't |
| --- | --- |
| Remove the router from the query scope | Reduce the routes the hub sends: summarize or filter on the hub |
| Prevent the site from becoming a **transit path** between two hubs | Advertise static or redistributed routes, unless you add the `static` or `redistributed` keyword. Static routes also still need `redistribute static` |
| Simplify dual-homed spokes: no filters needed on them | Help a router that has other routers behind it |

Use it on every access switch and branch router that isn't meant to carry other sites' traffic. On a shared segment or multipoint network, every router except the hub must be a stub.

The restriction that decides many questions: **a stub should have no EIGRP neighbors other than its distribution routers**. A branch with two routers breaks this rule, because each router must pass on to the other what it learned from the WAN.

| Branch | Design |
| --- | --- |
| One router, one or two uplinks | `eigrp stub` |
| Two routers, or routers behind the WAN router | `eigrp stub-site` (named mode) with `stub-site wan-interface` on the WAN side: hubs treat the site as a stub, while routes flow normally inside it |
| Two routers, `eigrp stub` kept | A `leak-map` between the two: works, but must be maintained by hand |
| A regional hub with sites behind it | Not a stub: summarize toward the core |

```text
router eigrp WAN
 address-family ipv4 unicast autonomous-system 100
  eigrp stub-site 100:21
  af-interface Tunnel10
   stub-site wan-interface
```

A site ID marks the routes received from the WAN, so the site never sends them back to the WAN as a transit path. `eigrp stub` and `eigrp stub-site` can't be used together, and enabling the second resets the WAN neighbors.

<!-- section: metrics-timers-security | objectives: 1.3.1 -->
## Metrics, timers and security

**Steer with delay, not bandwidth.** By default the metric uses the lowest bandwidth and the total delay of the path. The bandwidth value also limits EIGRP to 50 % of the link, and QoS uses it, so a false value has side effects. Leave the K values alone: routers whose K values differ don't become neighbors.

**Use named mode in fast networks.** Classic mode has a 32-bit metric and a minimum delay of 10 microseconds, so a 10 Gigabit link or an EtherChannel looks like one Gigabit link. The result can be equal-cost load sharing over unequal links. Named mode's 64-bit wide metrics support links up to about 4.2 Tbps.

**Failure detection.** Hellos are sent every 5 seconds with a 15-second hold time (60 and 180 on slow NBMA links). Two needs pull in opposite directions:

| Need | Design |
| --- | --- |
| Fast detection on a campus or core link | Point-to-point links that lose carrier, BFD, or shorter timers |
| A DMVPN hub with very many spokes | **Longer** timers: Cisco's design used 20 and 60 seconds, identical on hub and spokes |

**Security.**

| Control | Design rule |
| --- | --- |
| Authentication | Per interface. HMAC-SHA-256 is configured in named mode; MD5 with key chains is for routers still in classic mode. Both ends must match |
| Passive interfaces | Passive by default; enable EIGRP only on links to routers |
| Route filters | At WAN and partner borders, accept only the prefixes that each site owns |

Authentication proves who sent an update; it doesn't hide its content or check that an authenticated branch advertises only its own prefixes. That is the job of filters.

<!-- section: worked-example | objectives: 1.3.1 -->
## Worked example: a grocery chain

**Requirements.** A grocery chain connects 400 stores, each with one router and one link to each of two hubs. The hubs learn a default route from the core. (a) The loss of a data center prefix must never generate a query to a store. (b) A store must never carry traffic between the hubs. (c) If a hub loses the core, stores must use the other hub. (d) Store routers must receive a single route.

| Option | a | b | c | d | Verdict |
| --- | --- | --- | --- | --- | --- |
| Active timer raised to 10 minutes | No | No | Yes | No | Hides slow replies, changes nothing else |
| Stores in a second EIGRP AS, redistributed on the hubs | No | No | Yes | No | New queries start in the store AS, and stores remain possible transit paths |
| Stub stores only | Yes | Yes | Yes | No | Stub doesn't filter what the hub sends |
| Stub stores and a floating 0.0.0.0/0 summary (distance 250) on the hubs | Yes | Yes | No | Yes | An isolated hub keeps attracting traffic |
| **Stub stores and a hub filter that passes only the learned default** | Yes | Yes | Yes | Yes | Chosen |

**Limits.** Stores know only a default route, so they can't prefer one hub for one data center. If that becomes a requirement, add the data center prefixes to the filter. **Toward the core**, each hub summarizes the store block, and an L3 link between the hubs carries the specific routes, so that a hub that has lost one store link can still deliver its traffic. When a second router is added to a store, that store moves from `eigrp stub` to `eigrp stub-site`.

<!-- section: key-points -->
## Key points

- EIGRP has no areas: summaries, stubs and filters are the boundaries, and the designer must place them.
- Feasible successor: reported distance below the local feasible distance. Equal-cost pairs and triangles converge locally; rings and squares often query.
- Summaries stop queries one hop beyond the boundary; stubs are never queried. A second AS or a longer active timer doesn't contain anything.
- Routers that share a summary need a link between them that carries the specific routes.
- A default summary with a high distance suits single-exit sites only. For dual-homed sites, pass a learned default through a filter.
- `eigrp stub` doesn't summarize or filter what it receives. A branch with several routers needs `eigrp stub-site` or a leak map.
- Tune delay, not bandwidth; use named mode for links above 1 Gbps and for HMAC-SHA-256.
- Shorter timers for a few critical links, longer timers for hubs with very many spokes.
