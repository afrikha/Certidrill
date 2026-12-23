At Layer 3, redundancy is natural: several routed paths, all used, no blocked link. The design work is elsewhere. How many paths are needed so that the loss of one is bearable? How fast is a failure **detected**? And when only the control plane restarts, should the neighbors route around the switch or **keep using it**? This last question opposes two families of tools. Fast detection (BFD) removes a neighbor quickly; graceful restart keeps it. This chapter explains when each one is right, and how they disturb each other.

<!-- section: ecmp | objectives: 1.4.2, 1.4.3 -->
## Equal-cost paths: how many, and how large

In a leaf-spine fabric, each leaf has one or more links to every spine, and all paths have the same cost. Equal-cost multipath (ECMP) spreads the flows over them. The loss of a spine removes `1/n` of the capacity:

```text
Leaf with 4 x 100 Gb/s of uplinks; measured peak 280 Gb/s

Spines   Uplinks per spine   After the loss of one spine   Load
2        2 x 100G            200 Gb/s                      140 %  too small
4        1 x 100G            300 Gb/s                       93 %  fits
```

The number of ports and the total bandwidth are the same in both rows. Only the **width** changes the result. More spines also leave more capacity during maintenance.

| Point to check | Reason |
| --- | --- |
| Number of paths allowed | OSPF on NX-OS installs 8 equal paths by default, 16 at most |
| Equal costs | A path with a different cost isn't used |
| Few large flows | The hash places each flow on one path; an average load of 93 % leaves no margin |
| Flows moved after a failure | With ordinary hashing, flows of the healthy paths may move too; **resilient hashing** (off by default) moves only those of the lost path |

At the border, prefer two point-to-point routed links to two routers over one VLAN shared by all. A link failure is then seen directly by both ends, and each path is independent.

<!-- section: detection | objectives: 1.4.3 -->
## Detecting the failure

Convergence is the sum of detection, calculation and programming of the new path. When another equal-cost path already exists, the last two are short, and **detection dominates**.

| Mechanism | Order of magnitude | Sees |
| --- | --- | --- |
| Interface goes down | Very short, no protocol timer | A cut link between two directly connected devices |
| **BFD** | 50 ms x 3 = **150 ms** with the NX-OS default values | Loss of the path between two neighbors, for all protocols that subscribe |
| OSPF dead interval | 40 s (hello 10 s) | A silent neighbor |
| BGP hold time | 180 s (keepalive 60 s) | A silent peer |

BFD earns its place when the link can stay **up** although the path is dead: a Layer 2 switch or a provider network between the routers, a VLAN interface, a fault in one direction. On a direct point-to-point cable, the interface often tells the story first: NX-OS then closes a direct eBGP session at once (fast external fallover, on by default).

BFD has limits that a design must state:

- It **detects**, it doesn't repair. The routing protocol must have another path.
- It serves several protocols with one session, and costs less than very short hellos. Cisco recommends keeping the default OSPF timers and using BFD.
- Timers that are too short turn a brief disturbance into a failure. Over a long or shared path, choose larger values.
- On a Layer 3 port channel, NX-OS requires LACP for BFD. The default is one session for the bundle; a mode with one session per link exists.
- On a VLAN interface that a vPC carries, NX-OS doesn't support BFD. Use direct routed links there.

If OSPF carries the addresses of the BGP peers, give BFD to **OSPF**. The IGP repairs the path below, and the BGP sessions stay up. RFC 5882 gives this advice: the lowest protocol of the stack should react first.

> **Exam trap.** "The provider link stays up when the remote router fails, and traffic is lost for three minutes" describes the BGP hold time. The answer is BFD, supported by both ends, not graceful restart, which would keep the dead path longer.

<!-- section: after-detection | objectives: 1.4.3 -->
## Repairing quickly, and coming back quietly

| Situation | Tool | Effect |
| --- | --- | --- |
| One of several equal paths fails | ECMP | The remaining paths are already programmed |
| Thousands of BGP prefixes share a next hop whose path changes | **BGP PIC core** | One shared entry is updated instead of each prefix |
| The best BGP exit fails and a second one exists | **BGP PIC edge** | A backup path is installed in advance (IPv4 on Nexus 9000) |
| A restarted router attracts traffic before BGP is ready | OSPF **stub router** advertisement at startup, or "wait for BGP" | Others avoid transit through it for a time |
| Planned work on a switch | **Graceful insertion and removal** (maintenance mode) | Traffic leaves the switch before the work |

Cisco limits both PIC functions to purely Layer 3 designs.

The last two rows are often the right answer when the stem speaks of maintenance. Moving the traffic away **before** the work costs less than any fast detection. This needs a second path with enough capacity.

<!-- section: graceful-restart | objectives: 1.4.2 -->
## Graceful restart, NSF and NSR

In a modern switch, the control plane (routing processes) and the forwarding plane (hardware tables) are separate. When a routing process restarts, the hardware can go on forwarding with its last table. The danger comes from the neighbors: if they see the adjacency disappear, they remove the routes, although the path works.

| | Graceful restart / NSF | NSR (stateful restart) |
| --- | --- | --- |
| Idea | The restarting router asks its neighbors to be patient | The router restores its own state; the neighbors see nothing |
| Neighbors | Must support the **helper** role | No support needed |
| State kept | Forwarding table; the protocol state is learned again | Protocol state and forwarding table |
| Weak point | Any change of topology during the restart | Needs a saved state, or a second supervisor for a switchover |
| NX-OS, OSPFv2 | Second attempt, if the process fails again within 4 minutes, and manual restart of the process | First attempt after a process failure, and planned supervisor switchover |

NSF is the behavior: forwarding doesn't stop. Graceful restart is the protocol extension that makes the neighbors cooperate. Cisco uses the two names together.

Conditions and limits:

- **OSPF** (RFC 3623): the restarting router sends a grace LSA with a grace period, 60 seconds by default on NX-OS. For a planned restart, it sends it before the restart. It leaves its other LSAs in place, and flushes the grace LSA at the end. The helpers keep it in the topology as if it were adjacent. If the topology changes in the meantime, a helper ends its help, because the frozen table could create a loop. A periodic refresh with the same content doesn't count as a change. Two NX-OS options restrict the function: a switch can refuse the helper role, or use graceful restart for planned restarts only.
- **BGP** (RFC 4724): the capability is announced when the session opens. The helper keeps the routes as *stale* until the peer has sent its updates again. On NX-OS, the default stale-path time is 5 minutes. With many peers and routes it may be too short, and Cisco advises raising it.
- The mechanism assumes that the **hardware still forwards**. If the whole switch has lost power, patient neighbors send traffic into a hole until a timer ends or another signal arrives.

**Hardware matters.** Only modular chassis have two supervisors, with a stateful switchover. A fixed leaf has one: its redundancy is **another leaf**. For its upgrade, the design relies on the vPC peer, on a non-disruptive upgrade where the model allows it, or on maintenance mode. During such an upgrade, forwarding continues, but the control plane stops for 90 to 120 seconds with standard ISSU, and for 3 to 6 seconds with **enhanced ISSU**.

> **Exam trap.** "The neighbors belong to a partner and don't support any restart extension" excludes graceful restart and leaves NSR. "The neighbors are helpers, and the process restarts" is the case for graceful restart.

<!-- section: bfd-and-restart | objectives: 1.4.2, 1.4.3 -->
## When BFD and graceful restart meet

One tool says "remove the neighbor", the other says "wait". RFC 5882 separates two cases, according to whether BFD **shares the fate** of the control plane:

| BFD runs | During a restart of the control plane | Meaning of a BFD failure | Correct reaction |
| --- | --- | --- | --- |
| Independently, on both systems | The BFD session stays up | The forwarding is really broken | **Abort** the graceful restart and reroute |
| With the control plane, on one side at least | The session may fail because of the restart | Ambiguous | Don't abort a restart that was announced in advance |

For an unplanned restart in the second case, BFD usually expires first. The neighbors then change their routes before the restart is signaled, and graceful restart serves nothing.

Decide by the role of the device:

| Device | Priority | Reason |
| --- | --- | --- |
| Spine, one of four | Fast detection | Other paths exist: leaving is cheap |
| Leaf of a vPC pair | Fast detection toward the spines | The peer takes over |
| Modular border switch, single exit to a partner | Graceful restart or NSR | No other path: patience is the only option |

> **Exam tip.** Look for the sentence about other paths. "Redundant paths exist" favors quick removal. "This is the only path, and the supervisors are redundant" favors restart mechanisms.

<!-- section: worked-example | objectives: 1.4.2, 1.4.3 -->
## Worked example: the exit of a payment platform

```text
R1  Failure of a provider path: repaired in less than 1 second
R2  The provider's Ethernet service keeps the interface up when the far end fails
R3  A restart of the BGP process in a border switch must not remove its routes at the provider
R4  The provider supports BFD and is a helper for BGP graceful restart
R5  After the loss of one border switch, 60 Gb/s must still pass
```

| Option | Verdict |
| --- | --- |
| One modular switch, two supervisors, 2 x 100G | Fails R5: the loss of the chassis stops everything |
| Two switches, 100G each, BGP with default timers, graceful restart | Meets R3 and R5; fails R1: a dead path is seen after up to 180 s |
| Two switches, 100G each, BFD, graceful restart disabled | Meets R1 and R5; fails R3: the provider removes the routes as soon as the session closes |
| **Two switches, 100G each, BFD and graceful restart** | Meets all: 150 ms of detection, a second path ready, and a patient neighbor when only BGP restarts |

BFD and graceful restart can live together here because BFD sessions run on the modules of the switch, not in the BGP process. R3 speaks only of this process. If the customer adds "and the failure of a supervisor", the design changes: two modular switches are needed, and the behavior of BFD during a switchover must be **tested**, because the NX-OS guide announces only *stateless* restarts for BFD.

<!-- section: key-points -->
## Key points

- More spines, same total bandwidth: a smaller loss at each failure. Calculate the load after the failure.
- With equal paths ready, detection dominates. Direct link: the interface. Link that stays up: BFD.
- BFD detects in about 150 ms with the default values, against 40 s for OSPF and 180 s for BGP. It doesn't repair.
- Give BFD to the IGP when BGP depends on it.
- Graceful restart/NSF needs helper neighbors, a stable topology and hardware that still forwards. NSR needs nothing from the neighbors.
- A BFD failure that is independent of the control plane should abort a graceful restart.
- Other paths exist: leave quickly. Single path with redundant supervisors: restart mechanisms.
- For planned work, move the traffic away first; on return, delay transit until routing is ready.
