Two events threaten a provider network, and they need opposite answers. When a **path** fails, the routers must notice at once and reroute. When only the **control plane** of a router restarts, its line cards still forward packets, so the neighbors should change nothing. BFD and the timers serve the first case (1.7.a, 1.7.d), NSF and NSR the second (1.7.b, 1.7.c).

Situation used below: in AS 64500, R1 (IOS XR) and R2 (IOS XE) run IS-IS on 10.0.12.0/30, R1 being .1. The link crosses the Ethernet switch of another operator. When the far half of the path breaks, the interface of R1 stays up.

<!-- section: detection | objectives: 1.7.1 -->
## What BFD adds, and what it doesn't

If the interface goes down, the router already knows. BFD is useful when the signal stays up and the packets no longer arrive: a switch in the path, a tunnel, a multihop session. Without BFD, R1 waits for the IS-IS holding time: hello interval 10 seconds × multiplier 3 by default on IOS XR, so 30 seconds.

BFD (RFC 5880) exchanges small packets with one neighbor. It has no discovery: a **client** protocol gives it the address to watch, and both ends must run it. When the packets stop, BFD tells the client. The client then drops the adjacency and calculates a new path.

> **Exam trap.** BFD detects, it doesn't repair. With BFD alone, the outage still includes the flooding, the SPF calculation and the programming of the forwarding table. Precomputed backups remove that part: LFA (chapter 113) or BGP PIC (chapter 114).

IOS XR supports only the **asynchronous** mode, with or without echo packets. Demand mode isn't supported.

| | Control packets | Echo packets |
| --- | --- | --- |
| UDP destination port | 3784 (single hop) | 3785 |
| Who answers | The BFD process of the neighbor sends its own packets | Nobody: the forwarding path of the neighbor loops them back |
| Limits on IOS XR | None listed here | Not for IPv6, multihop paths, or with uRPF |

On IOS XR, echo is on by default for IPv4 on a physical interface when the interval is under two seconds. The echo packets then do the fast detection, and the control packets slow down to one every two seconds.

**Detection time.** In asynchronous mode, each router calculates its own:

*multiplier received from the peer × the larger of (my required receive interval, the peer's desired transmit interval)*

| | Desired transmit | Required receive | Multiplier |
| --- | --- | --- | --- |
| R1 | 50 ms | 50 ms | 3 |
| R2 | 300 ms | 300 ms | 4 |

Without echo, R1 detects a failure in 4 × max(50, 300) = **1,200 ms**. R2 needs 3 × max(300, 50) = **900 ms**. The two directions can differ, and the slower side decides the interval: tuning R1 alone brings nothing.

<!-- section: bfd-configuration | objectives: 1.7.1 -->
## Configure and check BFD

On IOS XR, BFD is configured inside the client protocol. `bfd fast-detect` turns it on; it is off by default. The interval and the multiplier only tune it.

```text
RP/0/RP0/CPU0:R1(config)# router isis CORE
RP/0/RP0/CPU0:R1(config-isis)# interface GigabitEthernet0/0/0/1
RP/0/RP0/CPU0:R1(config-isis-if)# bfd minimum-interval 100
RP/0/RP0/CPU0:R1(config-isis-if)# bfd multiplier 3
RP/0/RP0/CPU0:R1(config-isis-if)# bfd fast-detect ipv4
RP/0/RP0/CPU0:R1(config-isis-if)# commit
```

| Client | IOS XR | IOS XE |
| --- | --- | --- |
| Timers | In each protocol, as above | On the interface: `bfd interval 100 min_rx 100 multiplier 3` |
| IS-IS | `bfd fast-detect ipv4` under the interface | `isis bfd` on the interface, or `bfd all-interfaces` under `router isis` |
| OSPF | `bfd fast-detect` under the interface, in its area | `ip ospf bfd`, or `bfd all-interfaces` |
| BGP | `bfd fast-detect` under the neighbor | `neighbor 10.0.255.2 fall-over bfd` |
| Static route | `10.9.0.0/16 10.0.12.2 bfd fast-detect` in the address family | `ip route static bfd`, plus the route |

On IOS XR, an OSPF interface inherits `bfd fast-detect` from its area or its process; `bfd fast-detect disable` on the interface overrides it. When several clients share one session, the shortest interval is used, then negotiated with the peer.

`show bfd session` on R1 (extract), with echo in use:

```text
Interface            Dest Addr           Local det time(int*mult)      State
                                           Echo            Async
-------------------- --------------- ---------------- ---------------- ---------
Gi0/0/0/1            10.0.12.2       300ms(100ms*3)   6s(2s*3)         UP
```

Read both columns. Echo detects in 300 ms; the 6 seconds of the control packets aren't a fault. If the echo column shows `0s(0s*0)`, echo isn't in use and the async column gives the real detection time. `show bfd session detail` adds the parameters sent and received, and the client under "Session owner information". On IOS XE, use `show bfd neighbors details`.

| Symptom | Likely cause |
| --- | --- |
| No session at all | `bfd fast-detect` missing (only the timers were typed), or no client adjacency yet |
| Multihop session, between loopbacks, never up on IOS XR | No line card hosts it: `multipath include location` missing under `bfd` |
| Session down, routing adjacency up | BFD absent or filtered on the other side |
| Detection slower than planned | The peer asks for a larger interval |

By default, BGP can come up before BFD. On IOS XR, `bfd fast-detect strict-mode` holds the BGP session down until BFD is up.

**Bundles.** One session on a bundle can't watch each member. BFD over Bundle (RFC 7130) runs one session per member link: `bfd mode ietf` and `bfd address-family ipv4 fast-detect` on the bundle interface. A member whose session fails is removed from the bundle. If fewer links remain than `bundle minimum-active links` requires, the whole bundle goes down.

<!-- section: timers | objectives: 1.7.4 -->
## Timers: which one to change

The convergence time is a sum: detect, announce, calculate, install. Each timer acts on one part.

| Part | Timer | Default |
| --- | --- | --- |
| Detect | IS-IS `hello-interval`, `hello-multiplier` (IOS XR) | 10 s, 3 |
| Detect | OSPF `hello-interval`, `dead-interval` (IOS XR, broadcast) | 10 s, four times the hello |
| Detect | BGP keepalive and hold time | 60 s, 180 s |
| Announce | IS-IS `lsp-gen-interval`; OSPF `timers throttle lsa all` | 50, 200, 5000 ms |
| Calculate | IS-IS `spf-interval`; OSPF `timers throttle spf` | 50, 200, 5000 ms |

The announce and calculate defaults are the same on IOS XR and on IOS XE 16.5.1 and later. The three values form a **throttle**:

- the first event is handled after the initial wait, so an isolated failure gets a fast answer;
- the second wait is longer, and it doubles while events continue;
- the wait never exceeds the maximum, so an unstable link can't occupy the processor.

```text
RP/0/RP0/CPU0:R1(config)# router isis CORE
RP/0/RP0/CPU0:R1(config-isis)# address-family ipv4 unicast
RP/0/RP0/CPU0:R1(config-isis-af)# spf-interval initial-wait 50 secondary-wait 200 maximum-wait 5000
```

Two other timers matter:

- **LSP refresh interval** (IS-IS, 15 minutes by default): it must stay below the LSP lifetime, 20 minutes, or the LSP expires before its refresh.
- **BGP next-hop tracking on IOS XR**: critical events (the next hop is lost, or becomes reachable, connected or local) are reported at once, changes of its IGP metric in batches every 3 seconds.

Cisco's advice for IOS XR:

- **Detect with BFD, not with aggressive hellos.** With BFD, the hello interval can even be raised.
- **Leave the LSP and SPF timers at their defaults** unless you have a precise need, and never set an initial wait under 50 ms.
- **Use the same values on every router.** If R1 calculates after 50 ms and R2 after 5 seconds, they disagree for that time and packets can loop between them.

The last point explains a classic migration fault. Before IOS XE 16.5.1, OSPF waited 5,000 ms before the first SPF. An upgrade changes the default without a line in the configuration. Set explicit values on all the routers before the upgrade, or keep the old ones with `no routing-default-optimize`.

> **Exam trap.** Short hellos and NSF or NSR contradict each other. During a switchover the router can't send hellos for a moment, and a neighbor with a very short hold time declares it dead. Cisco recommends the default hello interval when NSF or NSR is used.

<!-- section: nsf | objectives: 1.7.2 -->
## NSF: forward on old routes while the neighbors help

NSF (graceful restart in the RFCs) covers the restart of a routing process, or a switchover to the standby route processor. The line cards keep the last forwarding table. The new process has lost its adjacencies or its database, so **the neighbors must cooperate**: they keep announcing the router and send it their database again.

| Protocol | Signal | What the helper does |
| --- | --- | --- |
| OSPF (RFC 3623) | Grace-LSA | Announces the adjacency as Full during the grace period, unless the topology changes |
| IS-IS (RFC 8706) | Restart TLV in the hellos | Keeps the adjacency up and sends its database |
| BGP (RFC 4724) | Capability in the OPEN message | Keeps the routes, marked stale, until the End-of-RIB marker or a timer |

For BGP, `bgp graceful-restart` is off by default on both systems. Its default timers are 120 seconds for `restart-time` and 360 for `stalepath-time`. The capability travels in the OPEN message: configure both ends, then reset the session. The restarted router waits for the End-of-RIB marker of its peers, selects its best paths, then sends its routes and its own marker. The peers delete what is still stale.

**IS-IS on IOS XR has two modes.**

| Command | How it recovers | Neighbors |
| --- | --- | --- |
| `nsf ietf` | Asks the neighbors to resend their database | Must support the IETF restart. The adjacency flaps with those that don't; if none does, the restart is a cold start |
| `nsf cisco` | Reads adjacencies and LSP information saved on the router (checkpoint) | No special support: the choice for a mixed network |

```text
RP/0/RP0/CPU0:R1(config)# router isis CORE
RP/0/RP0/CPU0:R1(config-isis)# nsf cisco
RP/0/RP0/CPU0:R1(config-isis)# commit
```

Don't transfer this rule to OSPF: there, `nsf cisco` also needs NSF-aware neighbors, and one unaware neighbor cancels NSF for its segment, or for the whole process with `nsf cisco enforce global`.

> **Exam trap.** NSF isn't fast convergence: it hides a restart. If the topology really changes during the grace period, OSPF helpers leave helper mode and normal convergence resumes.

**BFD with NSF.** If BFD runs on the processor that restarts, its session fails too and the client may announce the failure that NSF wanted to hide. Independent BFD, running in the forwarding plane, survives the restart; a BFD failure then proves that packets are really lost (RFC 5882). For R1, Cisco asks for a total detection time above 50 ms, to avoid a BFD flap during an RP failover.

<!-- section: nsr | objectives: 1.7.3 -->
## NSR: the standby processor already knows

With NSR, the active route processor synchronizes the protocol state to the standby one. After a switchover, the sessions continue. The neighbors see nothing, need no feature and send nothing again.

| Question | NSF | NSR |
| --- | --- | --- |
| Do the neighbors help? | Yes (except IS-IS `nsf cisco`) | No |
| Is a second route processor needed? | Not for a process restart | Yes |
| Cost | Low | More memory and processor load |
| Typical requirement | Restart of a process; partners that support it | Customer or peer routers that you don't control |

| Protocol | IOS XR | IOS XE |
| --- | --- | --- |
| OSPF | On by default; `nsr disable` stops it | `nsr` under `router ospf` |
| IS-IS | `nsr` under `router isis` | Not covered here |
| BGP | On by default; `nsr disable` stops it | `neighbor 10.0.255.2 ha-mode sso` |

**NSR on IOS XR has a limit**: for IS-IS, it covers the switchover of the processor, not the restart of the process. Cisco says to configure NSF **in addition** for process restarts, so many designs carry both lines:

```text
RP/0/RP0/CPU0:R1(config)# router isis CORE
RP/0/RP0/CPU0:R1(config-isis)# nsr
RP/0/RP0/CPU0:R1(config-isis)# nsf cisco
RP/0/RP0/CPU0:R1(config-isis)# commit
```

`nsr process-failures switchover`, in global configuration, turns the failure of a process into a switchover, so that NSR can protect the sessions.

**Check before the maintenance.** On R1, `show isis nsr status` must report `HA Ready`, and `show isis nsr adjacency` lists the adjacencies on the standby. On IOS XE, `show ip ospf nsr` must say that the standby is synchronized, and `show ip bgp sso summary` shows whether NSR is enabled for each peer.

<!-- section: key-points -->
## Key points

- BFD detects a dead path and informs a client; it repairs nothing. Asynchronous mode only on IOS XR, with echo by default for fast IPv4 sessions.
- Detection time = the peer's multiplier × the slower interval. `bfd fast-detect` enables BFD on IOS XR.
- Throttle timers: 50, 200, 5000 ms on IOS XR and recent IOS XE. Same values everywhere, or temporary loops.
- NSF keeps forwarding while helpers rebuild the state; NSR keeps the state on the standby processor, without helpers.
- `nsf ietf` needs IS-IS helpers, `nsf cisco` doesn't. For OSPF, both need aware neighbors.
- BGP graceful restart is off by default; BGP and OSPF NSR are on by default on IOS XR.
