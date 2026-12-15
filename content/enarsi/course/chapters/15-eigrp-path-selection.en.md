Once neighbors are up, EIGRP troubleshooting is about numbers: why a path was not chosen, why there is no backup, why one of two links carries no traffic, why a route went stuck in active. This chapter covers metrics, DUAL and load balancing with one topology: R1 reaches the branch LAN 10.40.1.0/24 behind R4 through R2, R3 or R5.

<!-- section: classic-metric | objectives: 1.9.6 -->
## The classic composite metric

EIGRP takes the **minimum bandwidth** along the path and the **sum of the delays**, then combines them with the K values. Cisco's classic formula:

`metric = 256 * ((K1 * Bw) + (K2 * Bw) / (256 - Load) + (K3 * Delay)) * (K5 / (Reliability + K4))`

- `Bw` = 10^7 divided by the lowest bandwidth on the path, in kbps.
- `Delay` = the total delay in tens of microseconds.
- If K5 is 0, the last factor is treated as 1 rather than 0.
- Default K values: K1 = 1, K2 = 0, K3 = 1, K4 = 0, K5 = 0. With them the formula reduces to `256 * (Bw + Delay)`.

Each router uses the bandwidth and delay of the interface **through which it reaches its next hop**. Load and reliability are measured but not used by default.

| Item | Detail |
| --- | --- |
| `bandwidth 100000` (interface) | Sets the bandwidth in kbps; also drives EIGRP packet pacing (EIGRP uses up to 50 percent of it by default, `ip bandwidth-percent eigrp`) |
| `delay 10` (interface) | Sets the delay in tens of microseconds: `delay 10` = 100 microseconds |
| `metric weights 0 1 0 1 0 0` | `tos k1 k2 k3 k4 k5`; tos is always 0. Named mode adds k6 |
| Offset lists | Add to the metric of selected routes in or out; IPv4 only |

Because bandwidth also sets the rate at which EIGRP sends packets, Cisco says to **always influence path selection with delay**. At low bandwidths the bandwidth term dominates; at high bandwidths, delay does.

Worked example (classic AS 100, every link Gigabit Ethernet at 1,000,000 kbps and 10 microseconds, except R1's Gi0/0/1 toward R3, configured with `bandwidth 100000` and `delay 10`):

| Path from R1 | Minimum Bw term | Delay sum | Total metric | Reported distance |
| --- | --- | --- | --- | --- |
| via R2 (R2, R4) | 10^7 / 10^6 = 10 | 1 + 1 + 1 = 3 | 256 * 13 = **3328** | 256 * 12 = 3072 |
| via R3 (R3, R4) | 10^7 / 10^5 = 100 | 1 + 1 + 10 = 12 | 256 * 112 = **28672** | 3072 |
| via R5 (R5, R6, R4) | 10 | 4 | 256 * 14 = **3584** | 256 * 13 = 3328 |

> **Exam trap.** K values must match for an adjacency, so `metric weights` is never the fix for a path problem on one router: changing it on R1 alone drops every neighbor with `K-value mismatch`. Change delay instead.

<!-- section: wide-metrics | objectives: 1.9.6 -->
## Wide metrics and RIB scaling

The classic metric is a 32-bit value and the lowest configurable delay is 10 microseconds. Cisco's consequence: 10 Gigabit interfaces or Gigabit EtherChannel bundles appear to EIGRP as a single Gigabit interface, which causes undesirable equal-cost load balancing. **Wide metrics** fix this:

- 64-bit calculations, **named mode only**; classic mode stays 32-bit. On a named-mode instance, `show eigrp protocols` shows `Metric version 64bit`.
- Delay is measured in **picoseconds**, and a wide-scale constant of 65536 replaces the classic factor of 256: throughput = 10^7 * 65536 / Bw. Above 1 Gbps the latency is computed from the bandwidth, so faster interfaces keep getting lower metrics, up to about 4.2 terabits.
- **K6** is added for extended attributes, reserved for future use, default 0.
- The routing table still needs a 32-bit metric, so the wide metric is divided by the **RIB scale**: `metric rib-scale` (1 to 255, default 128) under the address family. The topology table therefore shows two values, and they differ by design.

Cisco's sample: `FD is 82329600, RIB is 643200`, which is 82329600 / 128. The topology table and DUAL use the FD; `show ip route` shows the RIB value. Changing `metric rib-scale` clears the EIGRP routes from the RIB and reinstalls them with new values.

```text
R1# show eigrp protocols
EIGRP-IPv4 VR(CAMPUS) Address-Family Protocol for AS(100)
  Metric weight K1=1, K2=0, K3=1, K4=0, K5=0 K6=0
  Metric rib-scale 128
  Metric version 64bit
  NSF-aware route hold timer is 240
  Router-ID: 10.255.0.1
  Topology : 0 (base) 
    Active Timer: 3 min
    Distance: internal 90 external 170
    Maximum path: 4
    Maximum hopcount 100
    Maximum metric variance 1
    Total Prefix Count: 12
    Total Redist Count: 0
```

> **Exam trap.** The number in `show ip route` for a named-mode route is not the FD in `show ip eigrp topology`. Compare FDs and reported distances in the topology table, never route-table metrics, when you check the feasibility condition.

<!-- section: dual-feasibility | objectives: 1.9.3 -->
## DUAL: successors and feasible successors

| Term | Definition |
| --- | --- |
| Reported distance (RD) | The neighbor's own metric to the destination, as it advertises it |
| Feasible distance (FD) | The best total metric to the destination: RD plus the cost to reach that neighbor |
| Successor | The neighbor on the lowest-metric loop-free path; installed in the routing table |
| Feasibility condition | A path's RD is strictly lower than the current FD |
| Feasible successor | A non-successor that meets the feasibility condition: a guaranteed loop-free backup |

A neighbor whose RD is lower than my best metric is closer to the destination than I am, so its path cannot loop back through me. In the example, R1's FD is 3328 via R2:

- **R3**: RD 3072, lower than 3328, so it is a feasible successor, even though its total metric (28672) is much worse.
- **R5**: RD 3328 equals the FD. The condition is strictly lower, so R5 is **not** a feasible successor, even though its total metric (3584) is close to the best one.

```text
R1# show ip eigrp topology all-links
EIGRP-IPv4 Topology Table for AS(100)/ID(10.255.0.1)
Codes: P - Passive, A - Active, U - Update, Q - Query, R - Reply,
       r - reply Status, s - sia Status 
P 10.40.1.0/24, 1 successors, FD is 3328, serno 21
        via 10.0.12.2 (3328/3072), GigabitEthernet0/0/0
        via 10.0.13.3 (28672/3072), GigabitEthernet0/0/1
        via 10.0.15.5 (3584/3328), GigabitEthernet0/0/2, serno 25
```

Each entry is `(total metric/reported distance)`. Plain `show ip eigrp topology` lists only successors and feasible successors, so the R5 path appears only with `all-links`. `show ip eigrp topology zero-successors` lists entries with no successor, for example a prefix that another protocol with a lower administrative distance owns.

When the successor fails, DUAL acts in one of two ways:

1. **A feasible successor exists**: it becomes the successor at once. The route stays **passive** (P) and no query is sent: R1 switches to R3 locally.
2. **No feasible successor**: the route goes **active** (A) and R1 queries all its neighbors. R5 may well be loop-free, but R1 cannot prove it until the replies arrive.

> **Exam tip.** To make a backup path a feasible successor, lower the neighbor's reported distance below the FD, for example with a lower delay on the neighbor's own path to the destination. Raising the primary path's metric is not a reliable fix: the FD is the lowest distance since the route last went passive (RFC 7868), so it does not rise with the successor's metric. Variance does nothing for a path that fails the feasibility condition.

<!-- section: active-sia | objectives: 1.9.3 -->
## Active routes and stuck in active

A router in the active state for a prefix waits for a reply from **every** neighbor it queried. A neighbor without an alternative queries its own neighbors in turn, so a query can travel deep into the network. RFC 7868 states that Cisco implements the active (SIA) time as **3 minutes**, and `show eigrp protocols` shows `Active Timer: 3 min`:

- After half of it (90 seconds), the router sends an **SIA-query** to each neighbor still owing a reply. A neighbor still working on the query answers with an **SIA-reply**, and the timer restarts; up to three SIA-replies are accepted.
- A neighbor that answers neither the query nor the SIA-query is declared **stuck in active**: the router resets that adjacency and logs both events.

```text
%DUAL-3-SIA: Route 10.100.1.1/32 stuck-in-active state in IP-EIGRP(0) 1.  Cleaning up
%DUAL-5-NBRCHANGE: IP-EIGRP(0) 1: Neighbor 192.168.1.6 (Serial3/0) is down:
 stuck in active
```

Because of the SIA-query exchange, the reset happens on the router next to the problem rather than anywhere along the query path. To find that router, run `show ip eigrp topology active` hop by hop and follow the lowercase `r`, which marks a neighbor that still owes a reply:

```text
R1# show ip eigrp topology active
EIGRP-IPv4 Topology Table for AS(100)/ID(10.255.0.1)
Codes: P - Passive, A - Active, U - Update, Q - Query, R - Reply,
       r - reply Status, s - sia Status
A 10.40.1.0/24, 1 successors, FD is Inaccessible
    1 replies, active 00:01:01, query-origin: Successor Origin
        via 10.0.12.2 (Infinity/Infinity), GigabitEthernet0/0/0
        via 10.0.15.5 (Infinity/Infinity), r, GigabitEthernet0/0/2, serno 31
        via 10.0.13.3 (Infinity/Infinity), GigabitEthernet0/0/1, serno 30
```

Here R4's LAN has failed, R2 (R1's successor) has queried R1, and R1 waits only for R5. On R5 the same command shows whom R5 waits for, and so on, until you reach a router that is not active for the prefix. The problem is on the link between that router and the last one waiting.

- **Causes listed by Cisco**: flapping or bad links, flapping routes, congested links, a large network diameter (long query range), memory shortage, high CPU, and misconfiguration such as a wrong bandwidth value.
- **Fixes listed by Cisco**: fix the link problem; summarize (manually or automatically) in networks with many prefixes or a deep query range; use distribute lists to decrease the query range; define remote routers as stubs.

`show ip eigrp traffic` reveals many SIA-queries and SIA-replies. `timers active-time` changes the active timer, in minutes, under `router eigrp` (classic) or `topology base` (named); `disabled` lets a route stay active indefinitely. Its command reference entry says the command is disabled by default, which contradicts the 3 minutes above: base answers on the `Active Timer` line of the exhibit, not on a remembered default. Tuning the timer hides the cause instead of fixing it.

> **Exam trap.** Summarization bounds queries because a router that holds only the summary has no knowledge of the failed subnet: it replies "unreachable" at once instead of querying further. Distribute lists and AS boundaries also bound queries. A longer active timer bounds nothing.

<!-- section: load-balancing | objectives: 1.9.5 -->
## Equal and unequal cost load balancing

| Command (classic: `router eigrp`; named: `topology base`) | Effect |
| --- | --- |
| `maximum-paths number-of-paths` | Number of parallel routes installed; Cisco's EIGRP tech note says up to four equal-cost routes by default, and `show eigrp protocols` shows `Maximum path: 4` |
| `variance multiplier` | 1 to 128, default 1 (equal cost only) |
| `traffic-share balanced` | Default: traffic distributed in proportion to the metric ratios; higher-metric paths get less |

A path is installed with `variance` only if **both** hold:

1. It is a **feasible successor** (RD lower than FD).
2. Its metric is **lower than** the successor's metric multiplied by the variance.

In the example: `variance 8` gives 3328 * 8 = 26624, lower than R3's 28672, so R3 is not installed. `variance 9` gives 29952, so R3 is installed beside R2. No variance value ever installs R5, which fails the feasibility condition.

```text
R1(config)# router eigrp 100
R1(config-router)# variance 9
```

EIGRP does not forward traffic itself: it only installs the routes, and the forwarding plane of the router shares the traffic across them. With `traffic-share balanced`, R2 (metric 3328) carries far more traffic than R3 (28672).

| Symptom | Cause |
| --- | --- |
| Two paths with equal metrics, only one installed | `maximum-paths 1`, or the second path has a different metric than it seems (check `all-links` values, not the bandwidth) |
| Variance set, backup path still not installed | Path is not a feasible successor, or metric not lower than best * variance |
| High-speed links or EtherChannel bundles of different capacity load-share as equals | Classic 32-bit metric; named mode brings wide metrics |

> **Exam tip.** For "make EIGRP use both links" questions, compute the ratio of the two metrics and pick the smallest variance strictly above it, after checking that the backup's RD is lower than the FD.

<!-- section: key-points -->
## Key points

- Classic metric with default K values: `256 * (Bw + Delay)`, from the interfaces toward the next hop. Tune with `delay` (tens of microseconds), never `bandwidth` or `metric weights`.
- Wide metrics: named mode, 64-bit, picoseconds, K6. RIB value = FD / `metric rib-scale` (default 128).
- Feasibility condition: RD strictly lower than FD. Equal is not enough.
- Feasible successor: instant switch, route stays passive. No feasible successor: active, queries.
- Active timer: `Active Timer: 3 min` in `show eigrp protocols` (RFC 7868), SIA-query at half, then the stuck neighbor is reset. Follow the `r` in `show ip eigrp topology active`; fix with links, summaries, filters, stubs.
- Unequal cost: feasible successor and metric lower than best * variance. Default variance 1, default four paths, traffic in proportion to metrics.
