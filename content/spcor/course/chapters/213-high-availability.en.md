At two in the morning, a provider upgrades the active route processor of PE1. The bank's traffic must not stop. An hour later, a fiber between P1 and P2 is cut, and this time the traffic must move at once. The first event asks the neighbors to stay calm, the second one asks them to react. Graceful restart and NSR serve the first, BFD and link aggregation the second.

<!-- section: two-events | objectives: 2.8.1, 2.8.2, 2.8.3, 2.8.4 -->
## Stay calm or react

In a large router, the **route processor** (RP) runs the routing protocols and builds the forwarding table. The **line cards** hold a copy of this table and forward the packets. So the RP can restart while packets still flow, if nobody removes the routes in the meantime.

| Event | What is really broken | Good reaction | Tool |
| --- | --- | --- | --- |
| A routing process restarts | The control plane only | Keep the routes | NSF with graceful restart |
| The active RP fails, a standby RP takes over | The control plane only | Keep the routes | NSR, or NSF with graceful restart |
| The path is dead, the interface stays up | The data plane | Leave the path now | BFD |
| One of several parallel links fails | A part of the capacity | Continue on the others | Link aggregation |

The change from the active RP to the standby RP is a **switchover**.

<!-- section: graceful-restart | objectives: 2.8.1 -->
## NSF and graceful restart: the neighbors help

**NSF** (nonstop forwarding) is Cisco's name: forward with the last known table while the control plane returns. **Graceful restart** is the name in the RFCs for the protocol extension that makes the neighbors cooperate. Two roles exist:

- the **restarting router** keeps its forwarding table, then asks for the routing information again;
- the **helper** is its neighbor. It keeps the routes, and it sends the information again. A router able to help is **NSF-aware**.

With BGP, PE1 restarts and PE2 helps:

1. When the session opened, both routers announced the graceful restart capability, with a restart time.
2. PE1's BGP process restarts. PE2 sees the TCP session fall, keeps PE1's routes, marks them **stale**, and still uses them.
3. The session returns before the end of the restart time that **PE1** announced. If it doesn't, PE2 deletes the stale routes.
4. PE1 sends its routes again, then a marker, **End-of-RIB**: "I have finished". PE2 deletes what is still marked as stale. It waits for the marker no longer than its **own** stale path time (`bgp graceful-restart stalepath-time`).

| Protocol | How the restart is announced | What ends the help early |
| --- | --- | --- |
| BGP (RFC 4724) | Capability in the OPEN message | The timers |
| OSPF (RFC 3623) | Grace LSA, with a grace period | A change of topology, or the end of the period |
| IS-IS (RFC 8706) | Restart option in the hellos | The timers |
| LDP | Negotiated when the session opens | The timers |

Configuration on IOS XR:

```text
router bgp 64496
 bgp graceful-restart
!
router ospf CORE
 nsf ietf
!
router isis CORE
 nsf ietf
```

On IOS XE, BGP has the same command, `bgp graceful-restart`. BGP graceful restart isn't on by default. Configure both ends, then reset the sessions during a maintenance window.

An OSPF neighbor helps only if the adjacency is full, the topology hasn't changed since the restart, and it isn't restarting itself.

For OSPF and IS-IS on IOS XR, the keyword matters:

| | `nsf ietf` | `nsf cisco` |
| --- | --- | --- |
| IS-IS | The neighbors must be NSF-aware | The router saves its own state; the neighbors need no support |
| OSPF | The neighbors must be NSF-aware | The neighbors must be NSF-aware too |

If IOS XR also synchronizes LDP and IS-IS (chapter 31), IS-IS NSF needs `graceful-restart` under `mpls ldp`.

> **Exam trap.** Graceful restart configured on one end only is no graceful restart. If the helper doesn't support it, it deletes the routes and announces the failure to everybody, although the line cards of PE1 still forward.

<!-- section: nsr | objectives: 2.8.2 -->
## NSR: the neighbors notice nothing

With **NSR** (nonstop routing), the active RP copies the state of the protocol to the standby RP: TCP session, adjacencies, databases. After a switchover, the standby continues the same sessions. The neighbor sees no interruption and needs no configuration.

| | Graceful restart | NSR |
| --- | --- | --- |
| The session | Falls, then returns | Stays up |
| The neighbor | Must help | Doesn't know |
| The router needs | A forwarding table that survives | Two RPs, and more memory to synchronize them |
| Choose it when | Neighbors support it and memory is short, or a process restarts | You don't control the neighbor, for example a customer's router |

| Protocol | IOS XR | IOS XE |
| --- | --- | --- |
| BGP | On by default; `nsr disable` turns it off | `neighbor 192.0.2.2 ha-mode sso` |
| OSPF | On by default; `nsr disable` turns it off | `nsr` under `router ospf` |
| IS-IS | `nsr` under `router isis` | Not covered here |
| LDP | `nsr` under `mpls ldp` | Not covered here |

On IOS XE, the two RPs must be in **SSO** mode (stateful switchover), in which the standby is synchronized and ready. For BGP, Cisco's page (IOS XE 26) asks for this mode, but one of its notes says that NSR with SSO isn't supported: check your release first. An edge router can combine both tools: graceful restart toward the route reflectors, which support it, and NSR toward the customer routers that don't.

**Process restart or switchover?** For IS-IS on IOS XR, NSR covers the RP switchover, and NSF the restart of the process on the same RP. Configure both:

```text
router isis CORE
 nsr
 nsf cisco
```

In global configuration, `nsr process-failures switchover` turns the failure of a process into a switchover, which NSR covers. BGP needs this line to keep NSR when a process fails.

> **Exam trap.** "The customer's router doesn't support graceful restart, and we can't change it" leads to NSR. A router with a single RP can't use NSR: there is nobody to copy the state to.

Before a planned switchover, check on the standby that **each** neighbor is synchronized: BGP can report NSR as ready before that. A switchover too early resets the sessions that aren't ready.

<!-- section: bfd-principle | objectives: 2.8.3 -->
## BFD: detect fast, and only detect

When a fiber is cut between two routers, the interface goes down and the protocols know at once. With an Ethernet switch between them, the interface stays up, and the protocol waits for its hold time: many seconds for an IGP, minutes for BGP.

**BFD** (Bidirectional Forwarding Detection, RFC 5880) exchanges small packets at a high rate between two routers. A protocol, its **client**, asks for the session: OSPF, IS-IS, BGP or a static route. It can detect a failure in less than a second.

When the packets stop, BFD informs its client, and its work ends there. The protocol must still react. For a fast repair, a backup path must be ready before the failure: chapters 29, 33 and 36.

**The detection time.** Each router announces three values. A router waits for:

*multiplier of the neighbor × the larger of (interval at which I accept to receive, interval at which the neighbor wants to send)*

| | Wants to send every | Accepts to receive every | Multiplier |
| --- | --- | --- | --- |
| P1 | 150 ms | 150 ms | 3 |
| P2 | 100 ms | 100 ms | 5 |

- P1 detects in 5 × max(150, 100) = **750 ms**.
- P2 detects in 3 × max(100, 150) = **450 ms**.

The slower interval wins.

With **echo** packets, a router sends packets that the forwarding path of the neighbor returns. IOS XR uses BFD in asynchronous mode only, with or without echo; it doesn't support the demand mode. A **multihop** session, for example between two loopbacks, uses no echo.

<!-- section: bfd-configuration | objectives: 2.8.3 -->
## BFD on both systems

On IOS XR, BFD is configured inside each client. `bfd fast-detect` creates the session; the two other lines set the timers (extracts).

```text
router isis CORE
 interface GigabitEthernet0/0/0/1
  bfd minimum-interval 150
  bfd multiplier 3
  bfd fast-detect ipv4
!
router bgp 64496
 neighbor 192.0.2.2
  bfd fast-detect
  bfd minimum-interval 300
  bfd multiplier 3
```

On IOS XE, the timers are on the interface, and each protocol registers:

```text
interface GigabitEthernet0/0/1
 bfd interval 150 min_rx 150 multiplier 3
 ip ospf bfd
!
router bgp 64496
 neighbor 192.0.2.2 fall-over bfd
```

Under `router ospf`, `bfd all-interfaces` registers all the OSPF interfaces, and `ip ospf bfd disable` excludes one of them.

| Symptom | Cause |
| --- | --- |
| No BFD session on IOS XR, the timers are configured | `bfd fast-detect` is missing |
| No BFD session on IOS XE, `ip ospf bfd` is present | `bfd interval` is missing on the interface |
| The session never comes up | BFD on one router only, or a filter on its UDP packets (port 3784) |
| Echo packets refused on an IOS XR interface with uRPF | Not supported together: `echo disable` for this interface, under `bfd` |

> **Exam trap.** BFD and graceful restart can work against each other. If BFD runs on the processor that restarts, it fails too, and the neighbors leave the path that graceful restart wanted to keep. When BFD runs in the forwarding plane, it survives the restart, and its failure proves that packets are lost.

<!-- section: link-aggregation | objectives: 2.8.4 -->
## Link aggregation: several links, one interface

P1 and P2 are connected by three links of 10 Gbps. Joined in a **bundle**, they are one interface with one address and one adjacency. If a link fails, the interface stays up, and the routing protocols see no change.

**LACP** (Link Aggregation Control Protocol) checks that both ends agree on each link, and that all the links end on the same two routers.

| End A | End B | Result |
| --- | --- | --- |
| `active` | `active` or `passive` | LACP bundle |
| `passive` | `passive` | No bundle: nobody starts |
| `on` | `on` | Bundle without LACP: a wrong cable isn't detected |
| `on` | `active` or `passive` | Mismatch: only one end speaks LACP |

```text
interface Bundle-Ether12
 ipv4 address 10.0.12.1 255.255.255.252
 bundle minimum-active links 2
!
interface TenGigE0/0/0/1
 bundle id 12 mode active
!
interface TenGigE0/0/0/2
 bundle id 12 mode active
```

| Function | IOS XR | IOS XE |
| --- | --- | --- |
| Logical interface | `Bundle-Ether12` | `Port-channel12` |
| Add a member | `bundle id 12 mode active` | `channel-group 12 mode active` |
| Mode if you write none | **`on`**, no LACP | The mode is part of the command |
| Minimum of active links | `bundle minimum-active links 2` | `lacp min-bundle 2` |
| Maximum, the others wait in standby | `bundle maximum-active links 2` | `lacp max-bundle 2` |
| Check | `show bundle` | `show etherchannel summary` |

With a maximum, the ports with the **lowest** priority number are active. A port in standby replaces an active one that fails.

**Why a minimum?** The three links carry 18 Gbps, and two fail. The bundle is still up, with 10 Gbps, and by default its IS-IS metric hasn't changed: 8 Gbps are lost while another path is free. With a minimum of two, the bundle goes **down**, and the IGP uses the other path.

```text
RP/0/RP0/CPU0:P1#show bundle Bundle-Ether 12
  Status:                                    Up
  Local links <active/standby/configured>:   2 / 0 / 3
  Minimum active links / bandwidth:          2 / 1 kbps

  Port          Device        State        Port ID         B/W, kbps
  Te0/0/0/1     Local         Active       0x8000, 0x0001  10000000
  Te0/0/0/2     Local         Active       0x8000, 0x0002  10000000
  Te0/0/0/3     Local         Negotiating  0x8000, 0x0003  10000000
```

The third link hasn't finished its LACP negotiation: check its configuration on P2. One more failure takes the bundle down. Other states: `Configured` (port down, or wrong configuration), `Standby` (ready to replace a link), `BFD Running` (the BFD session of the link isn't up).

**One flow uses one link**, so that its packets stay in order. A single flow never exceeds 10 Gbps here.

**BFD and bundles.** One BFD session for the whole bundle can't watch every member. **BFD over bundle** (RFC 7130) runs one session per member, removes a bad member, and lets the minimum decide for the interface. It uses UDP port 6784.

<!-- section: key-points -->
## Key points

- Restart: keep the routes. Failure: leave the path. Read which event the stem describes.
- Graceful restart needs the help of the neighbor; NSR needs a second RP and nothing from the neighbor.
- BGP graceful restart: capability on both ends, stale routes, End-of-RIB.
- IS-IS on IOS XR: `nsr` for the switchover, `nsf` for the process restart.
- BFD detects, its client reacts. Detection time: the neighbor's multiplier × the slower interval.
- IOS XR: `bfd fast-detect` in the protocol. IOS XE: `bfd interval` on the interface, then the protocol.
- LACP needs one `active` end; `on` is the default of `bundle id` on IOS XR.
- The minimum of active links turns a weak bundle into a clear failure.
