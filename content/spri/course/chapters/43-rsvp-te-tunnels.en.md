An RSVP-TE tunnel is a labeled path that one router, the **headend**, asks for: to this destination, with this bandwidth, under these constraints. Troubleshooting it means answering three questions in order. Did the headend find a path? Did the signaling set it up? Does any traffic use it? This chapter follows them. The case: R1 is the headend, R4 the tail, and the loopbacks are 10.0.0.1 to 10.0.0.4.

<!-- section: life-of-a-tunnel | objectives: 4.1.5 -->
## Four stages, four places to look

| Stage | Who works | What is needed | Seen in |
| --- | --- | --- | --- |
| 1. Flood | OSPF or IS-IS | Traffic engineering (TE) enabled in the IGP and on each link | `show mpls traffic-eng topology` |
| 2. Compute | Headend only | A path that satisfies every constraint | `show mpls traffic-eng tunnels`: `Path` |
| 3. Signal | RSVP, hop by hop | The Path message reaches the tail, the Resv message returns with the labels | Same command: `Signalling`; `show rsvp session` |
| 4. Steer | Headend routing | A route that points into the tunnel | `show mpls traffic-eng autoroute`, `show route` |

The path computation is a shortest path first with constraints (CSPF). The headend first removes the links that fail a constraint, then takes the shortest path in what is left. It works on the TE topology that the IGP flooded. OSPF floods it in opaque LSAs with **area** scope, and IS-IS in its wide-metric TLVs, inside a level. So R1 doesn't see the links of another area.

The tunnel is **unidirectional**. Traffic from R4 to R1 needs another tunnel, configured on R4, or follows the IGP.

<!-- section: configuration | objectives: 4.1.5 -->
## The minimum configuration

Every router on the path needs TE on its links, in the IGP, and an RSVP bandwidth. On IOS XR with IS-IS:

```text
mpls traffic-eng
 interface GigabitEthernet0/0/0/0
!
rsvp
 interface GigabitEthernet0/0/0/0
  bandwidth 1000000
!
router isis 1
 net 49.0001.0000.0000.0001.00
 address-family ipv4 unicast
  metric-style wide
  mpls traffic-eng level-2-only
  mpls traffic-eng router-id Loopback0
```

With OSPF, `mpls traffic-eng` goes under the area, and `mpls traffic-eng router-id` under the process. Only the headend has the tunnel:

```text
interface tunnel-te1
 ipv4 unnumbered Loopback0
 signalled-bandwidth 300000
 destination 10.0.0.4
 autoroute announce
 path-option 10 explicit name VIA-R3
 path-option 20 dynamic
```

- `destination` is the **TE router ID** of the tail, not any address of it.
- The bandwidths are in kbps: 300000 is 300 Mb/s.
- The path option with the **lowest number** is preferred. `dynamic` lets the CSPF choose; `explicit` follows a list of addresses.
- `ipv4 unnumbered` lends the address of Loopback0 to the tunnel.

| IOS XR | IOS XE |
| --- | --- |
| `mpls traffic-eng`, then the interfaces | `mpls traffic-eng tunnels`, globally **and** on each interface |
| `rsvp`, `interface`, `bandwidth` | `ip rsvp bandwidth` on each interface |
| `mpls traffic-eng level-2-only` (or under the OSPF area) | `mpls traffic-eng level-2` (or `mpls traffic-eng area 0`) |
| `interface tunnel-te1` | `interface Tunnel1` and `tunnel mode mpls traffic-eng` |
| `signalled-bandwidth` | `tunnel mpls traffic-eng bandwidth` |
| `autoroute announce` | `tunnel mpls traffic-eng autoroute announce` |

> **Exam trap.** On IOS XE, a tunnel interface without `tunnel mode mpls traffic-eng` isn't a TE tunnel, whatever its path options say.

<!-- section: path-not-valid | objectives: 4.1.5 -->
## Path not valid: the headend found nothing

This output comes from an IOS XE headend (shortened):

```text
R1# show mpls traffic-eng tunnels tunnel 1
Name: R1_t1                               (Tunnel1) Destination: 10.0.0.4
  Status:
    Admin: up         Oper: down   Path: not valid   Signalling: Down
    path option 1, type dynamic
  Config Parameters:
    Bandwidth: 1200000  kbps (Global)  Priority: 7  7   Affinity: 0x0/0xFFFF
  Shortest Unconstrained Path Info:
    Path Weight: 20 (TE)
    Explicit Route: 10.1.12.2 10.1.24.4 10.0.0.4
  History:
    Path Option 1:
      Last Error: PCALC:: No path to destination, 0000.0000.0004.00
```

Two lines decide. `Path: not valid` says that the fault is at the headend's computation: no RSVP message left. `Shortest Unconstrained Path Info` shows that a path exists **without** the constraints. So the topology is good and a constraint is too strict. Here the tunnel asks for 1.2 Gb/s, and no link offers it.

| Cause | Evidence |
| --- | --- |
| Not enough reservable bandwidth | An unconstrained path exists, the constrained one doesn't |
| Affinity excludes the links | Same, with a non-default affinity in the parameters |
| A link without TE, or TE missing from the IGP on one router | The link is absent from the TE topology |
| Tail in another area or level | The tail isn't in the TE topology of the headend |
| `destination` isn't the TE router ID of the tail | Compare it with the `MPLS TE Id` of the topology |
| Explicit path with an address that no longer exists | `Explicit path has unknown address` in the last error (IOS XE) |
| No destination configured (IOS XR) | `Reason for the tunnel being down: No destination is configured` |

For a tail in another area, the documented form is an explicit path with **loose** hops (`next-address loose`) through the area border routers.

Now the calculation that the exam likes. All links can reserve 1,000,000 kbps.

| Link | TE metric | Already reserved |
| --- | --- | --- |
| R1–R2 | 10 | 100,000 |
| R2–R4 | 10 | 800,000 |
| R1–R3 | 20 | 0 |
| R3–R4 | 20 | 200,000 |

A dynamic tunnel asks for 300,000. On R2–R4 only 200,000 are left, so this link is removed. The path is R1–R3–R4, with a cost of 40, although the shortest path costs 20. With 100,000, the tunnel would take R1–R2–R4. With 900,000, R2–R4 and R3–R4 both fail, and the path isn't valid.

**Priority** changes the count. Each tunnel has a setup and a holding priority, from 0 (best) to 7 (the default for both). A new tunnel can take the bandwidth of a tunnel whose **holding** priority is worse than its own **setup** priority. If the 800,000 on R2–R4 belong to tunnels that hold at 7, a tunnel with setup priority 3 sees 1,000,000 available there. It takes the short path, and other tunnels can be preempted. The IGP floods the unreserved bandwidth for each of the eight priorities, which makes this possible.

> **Exam tip.** The available figure is the configured pool minus the **reservations**. It isn't the measured load. An idle link can refuse a tunnel, and a congested link can accept one. Automatic bandwidth is the function that adjusts the request to measured traffic.

<!-- section: signaling-fails | objectives: 4.1.5 -->
## The path is valid, but the tunnel stays down

The headend has a path and sends an RSVP Path message along it. Each router checks its own resources. The tail answers with a Resv message, which comes back through the same routers and carries the labels.

```text
RP/0/RP0/CPU0:R1# show rsvp session
Type Destination Add DPort  Proto/ExtTunID  PSBs  RSBs  Reqs
---- --------------- ----- --------------- ----- ----- -----
LSP4        10.0.0.4     1        10.0.0.1     1     0     0
```

A PSB is the state of a Path message, an RSB the state of a Resv message. A session with **one PSB and no RSB** means one of two things, says the IOS XR guide: the Path message doesn't reach the tail, or the Resv message doesn't come back. Run the same command on each router of the path. The first one without a PSB marks where the Path message was lost.

| Check on each hop (IOS XR) | What it proves |
| --- | --- |
| `show rsvp session` | Path and Resv states exist here |
| `show rsvp interface` | The pool (`MaxBW`), the limit for one flow (`MaxFlow`), the part in use (`Allocated`) |
| `show mpls traffic-eng link-management admission-control` | The reservations that this router admitted |

Two configuration points explain many cases:

- **RSVP bandwidth missing on an interface.** On IOS XR, a tunnel with a bandwidth other than zero needs it on the interfaces. With zero bandwidth, no RSVP configuration is needed. So "the test tunnel works, the production tunnel doesn't" points to a missing `rsvp` interface.
- **RSVP authentication.** The keychain must exist before you refer to it, or the signaling fails. Only HMAC algorithms are supported on IOS XR.

`bandwidth 1000000 200000` sets two limits: 1 Gb/s in total and 200 Mb/s for **each** flow. A 300 Mb/s tunnel doesn't respect the second.

<!-- section: no-traffic | objectives: 4.1.5 -->
## Tunnel up, no traffic

```text
RP/0/RP0/CPU0:R1# show mpls traffic-eng tunnels 1
Name: tunnel-te1  Destination: 10.0.0.4  Ifhandle:0x8007d34
  Status:
    Admin:    up Oper:   up   Path:  valid   Signalling: connected
  Config Parameters:
    AutoRoute: disabled  LockDown: disabled   Policy class: not set
    Forwarding-Adjacency: disabled
    Autoroute Destinations: 0
```

The tunnel is healthy, and nothing points to it. **A tunnel that is up attracts no traffic by itself.** The headend needs one of these:

| Method | Which routes enter the tunnel | Who knows about the tunnel |
| --- | --- | --- |
| `autoroute announce` | The tail and the destinations **behind** it, by the SPF of the headend | Headend only |
| `autoroute destination` (IOS XR) | The addresses that you list, as static routes | Headend only |
| Static route: `router static`, `address-family ipv4 unicast`, `172.16.0.1/32 tunnel-te 1` | That prefix | Headend only |
| Forwarding adjacency | What the SPF of any router sends over the "link" | The whole IGP area: the tunnel is announced as a link |

By default, autoroute gives the tunnel the metric of the shortest IGP path to the tail, even if the tunnel takes a longer one. `autoroute metric relative` (from -10 to 10) or `absolute` changes it. The metric only compares the route through the tunnel with other routes to the same prefix.

Three cases to separate:

- Traffic to a prefix behind R4 uses the tunnel, traffic to R2 doesn't. This is normal: R2 isn't behind the tail.
- Another router, R5, should prefer the tunnel of R1, and ignores it. Autoroute stays inside R1. This requirement needs a forwarding adjacency.
- The forwarding adjacency is configured on R1 and no router uses it. The IGP needs a tunnel in **both** directions, R1 to R4 and R4 to R1, each with a forwarding adjacency. Otherwise it is announced and not used. On IOS XE, don't add `autoroute announce` to such a tunnel. The IOS XR guide names IS-IS as the supported IGP.

> **Exam trap.** For a tunnel that is up with `AutoRoute: disabled`, more bandwidth, a new path option or a check of LDP changes nothing. The fix is a steering method.

<!-- section: failures-and-protection | objectives: 4.1.5 -->
## When a link fails

| Function | Who repairs | What must be configured |
| --- | --- | --- |
| New path option | Headend, after it learns of the failure | A second `path-option`, often `dynamic` |
| Path protection | Headend, with a second LSP signaled in advance | IOS XE: `path-option protect 10 explicit name` |
| Fast reroute | The router next to the failure, with a backup tunnel | **Two** places: see below |

For fast reroute on IOS XR, the headend has `fast-reroute` under the tunnel, and the router before the protected link has a backup tunnel attached to it:

```text
mpls traffic-eng
 interface GigabitEthernet0/0/0/1
  backup-path tunnel-te 2
```

If one of the two is missing, the tunnel is up and unprotected, and nobody notices before the failure. Check with `show mpls traffic-eng fast-reroute database`. The backup tunnel can't pass through the interface that it protects, and a tunnel with `fast-reroute` can't be a backup tunnel. BFD (chapter 112) can detect the failure faster.

A tunnel can also stay on a long path after the repair of the link. The headend looks for a better path at intervals: the IOS XR output shows `Periodic reoptimization: every 3600 seconds`. Affinity and shared risk link groups (SRLG) are only further constraints here; chapters 46 and 47 use them in segment routing.

<!-- section: key-points -->
## Key points

- Order: TE topology, path at the headend, RSVP hop by hop, steering.
- `Path: not valid`: look at the headend and the constraints. An unconstrained path that exists accuses a constraint.
- Path valid but not connected: follow the PSB and the RSB from router to router.
- Bandwidth is a pool of reservations in kbps, not a measure. Priority 0 is best, 7 is the default.
- The destination is the TE router ID of the tail. IS-IS needs wide metrics.
- Up without `autoroute announce`, a static route or a forwarding adjacency: no traffic.
- Autoroute is local to the headend. A forwarding adjacency is announced in the IGP and needs both directions.
- Fast reroute: `fast-reroute` at the headend **and** `backup-path` on the router next to the link.
