In local mode, all the traffic of the building passes through the cables between the controller and the network. One cable, one optical module or one switch is then enough to stop the Wi-Fi of a whole campus. Link aggregation is the first and cheapest level of availability: several links act as one, and the loss of a link isn't an event for the clients. This chapter covers objective 4.1.1: what link aggregation protects, how to place its links on the switches, how many links to plan, and what it doesn't replace.

<!-- section: what-it-protects | objectives: 4.1.1 -->
## What link aggregation protects

A **link aggregation group (LAG)**, or port channel, joins several ports of the controller into one logical link. If a port fails, its traffic moves to the ports that still work. Access points stay connected, and clients keep sending. The controller works as long as one port of the group works.

Cisco calls LAG the preferred mode of operation when several links go to the same uplink switch, for redundancy and for bandwidth. But it is one level among several. Match the failure to the technique:

| What fails | What protects | Chapter |
| --- | --- | --- |
| A cable, an optical module, a port of the controller | **LAG** | 41 |
| A switch next to the controller | LAG **with links on two switches that act as one** | 41 |
| The controller itself | SSO, or N+1 | 42, 43 |
| The default gateway, seen from the active controller | SSO with the gateway check | 42 |
| The whole site of the controller | N+1 with a controller elsewhere | 43 |

> **Exam trap.** "Four links in a LAG, so the wireless network has no single point of failure" is wrong twice. The four links may end on one switch, and the controller is still alone.

<!-- section: conditions | objectives: 4.1.1 -->
## The conditions of a good port channel

WLCOR covers the configuration. A designer must check that the two teams, wireless and network, plan the **same** thing on both sides:

| Point | Rule | If it is forgotten |
| --- | --- | --- |
| Mode | LACP with LACP, at least one side **active**; PAgP with PAgP; static `on` only with `on` | The group doesn't form. With a badly configured static group, packets are lost or a loop appears |
| VLANs | The same list on all the member ports, and on the switch | Part of the VLANs doesn't pass |
| Allowed VLANs | The wireless management VLAN and the VLANs of centrally switched clients, no other | Useless work for the controller, and a risk of loops |
| Speed | Ports with the same capability | The group can't mix 2.5 Gb/s and 10 Gb/s ports |
| Spanning tree | The controller doesn't take part. PortFast trunk on the switch ports | Slow return of a link |
| Load balancing | `src-dst-mixed-ip-port`, the same on both sides | The links are used unequally |

**LACP or static?** Both are supported on a standalone controller, and on an SSO pair of physical controllers with current releases. A static group negotiates nothing: each side assumes that the other one is ready. LACP exchanges messages, so a mistake or a dead link is discovered. Choose LACP, unless the switch can't do it.

**Load balancing** deserves a second look. The switch computes a value from the addresses of each frame, and this value selects **one** link. Some Catalyst switches use only the source MAC address by default. If the access points are behind a router, all their tunnels arrive with the MAC address of this router. They then take the same link: one is full, the others are empty. A computation with IP addresses and ports separates the tunnels.

> **Exam trap.** "One of the four links runs at 95 %, so add a fifth link" doesn't treat the cause. Uneven use points to the load-balancing method. A LAG shares out conversations, it doesn't cut one conversation into four parts.

<!-- section: switches | objectives: 4.1.1 -->
## The switches at the other end

The links protect against the loss of a switch only if they end on two switches, and if these two behave as **one** for the port channel.

| Topology | Loss of a link | Loss of a switch | Use |
| --- | --- | --- | --- |
| One LAG to one switch | Covered | **Not covered** | Small site, accepted risk |
| One LAG to one modular switch, on two line cards | Covered | Loss of a card covered | Existing chassis |
| One LAG spread over a **stack**, or over a **StackWise Virtual** pair | Covered | **Covered**, with the links of the other member | The usual choice for a campus |
| Two LAGs to two independent switches (**multi-LAG**) | Covered inside each LAG | **Not covered** for the VLANs of the lost LAG | Separate two kinds of traffic |

**StackWise Virtual** joins two Catalyst switches into one virtual switch. A port channel with links on both is a **multichassis EtherChannel**. If one switch fails, the port channel continues on the links of the other one. Cisco recommends spreading the ports evenly over the two switches. Two ordinary core switches that share a gateway address with HSRP aren't one switch: a single port channel can't end on both.

**Multi-LAG** is the misunderstood option. A controller can have several port channels, each to one switch. The rules:

- **Different VLANs on each LAG.** The same VLAN can't be on two of them.
- The wireless management VLAN is on **one** LAG only.
- At least two ports in each LAG.
- **No automatic failover** from one LAG to the other.

Its purpose is separation. Guest traffic can leave by a different switch, toward a different network, from the traffic of employees. It isn't redundancy between switches.

> **Exam trap.** "Connect two ports to switch A, two ports to switch B, in two LAGs, so that B takes over when A fails" is the classic wrong answer. If the management VLAN is on the LAG of switch A, the loss of A isolates the controller from its access points, although the two other links are up.

<!-- section: sizing | objectives: 4.1.1 -->
## How many links?

Redundancy without capacity is an illusion. The question isn't "do all the links carry the traffic?" but "do the **remaining** links carry it?"

First, count the traffic correctly. With central switching, each packet of a client uses the port channel **twice**: once inside the tunnel of the access point, once in the client VLAN. A download enters from the network and leaves toward the access point. An upload enters from the access point and leaves toward the network. So the traffic in **each direction** of the port channel is the sum of downloads and uploads.

**Worked case.** A 9800-40 has four data ports of 10 Gb/s. At the busy hour, the clients download 11 Gb/s and upload 3 Gb/s. Load in each direction: 11 + 3 = 14 Gb/s, plus the tunnel headers.

| Plan | All links up | One link lost | One switch lost |
| --- | --- | --- | --- |
| 2 links, one per switch | 20 Gb/s | 10, **too little** | 10, **too little** |
| 3 links, two on A and one on B | 30 Gb/s | 20, enough | 10 if A is lost, **too little** |
| **4 links, two on each switch** | 40 Gb/s | 30, enough | 20, **enough** |

Only the third plan accepts the loss of a switch at the busy hour. Traffic is never shared out perfectly, so a margin is necessary: 14 of 20 Gb/s is 70 % on average, and one link can be busier than the other.

The rest of the path must follow. Four links of 10 Gb/s to switches whose own uplink is a single 10 Gb/s port only move the narrow point.

<!-- section: sso-pair | objectives: 4.1.1 -->
## Link aggregation and an SSO pair

LAG and SSO complete each other: one protects the links, the other the controller. In an SSO pair (chapter 42), **each controller has its own port channel**. The switches therefore have **two** port channels, one per controller, with the same VLANs. One port channel shared by both controllers would be a design error, because the two are separate devices with separate links.

The topology that Cisco's SSO deployment guide recommends has three elements:

- two upstream switches that act as one;
- for each controller, one port channel with its links spread over both switches;
- a direct cable between the redundancy ports of the controllers.

LACP brings one more advantage here. The links of the standby controller can be monitored **before** they are needed. Without monitoring, a dead uplink on the standby is discovered on the day of the failover.

<!-- section: review-case | objectives: 4.1.1 -->
## Worked case: reading an existing design

A university asks for a review before the start of term. Requirement: the loss of **any one** switch or link must not reduce the service at the busy hour, 16 Gb/s in each direction. The document says "four links of 10 Gb/s with LACP, spread over the StackWise Virtual pair". Ports `Te0/0/0` and `Te0/0/1` go to switch 1, ports `Te0/0/2` and `Te0/0/3` to switch 2. The engineer checks:

```text
WLC-1# show etherchannel summary
Group  Port-channel  Protocol    Ports
------+-------------+-----------+--------------------------------
1      Po1(SU)       LACP        Te0/0/0(P)  Te0/0/1(P)
                                 Te0/0/2(D)  Te0/0/3(D)
```

`P` means bundled in the port channel, `D` means down. The port channel itself is in use, so the clients notice nothing and no user complains.

- **Today**: 2 × 10 = 20 Gb/s for 16. It works.
- **Loss of a link**: 10 Gb/s for 16. The requirement fails.
- **Loss of switch 1**: no link left. The controller is isolated.

The design on paper is right, and the installation doesn't match it. The answer isn't a new design, a second LAG or SSO. The two links to switch 2 must be repaired, then the claim must be **tested**: disconnect the links to switch 1 during a maintenance window, and watch the access points and a client in a call.

| Proposal | Verdict |
| --- | --- |
| Replace LACP by static mode | Repairs no link that is down |
| Put the two failed links in a second LAG with the same VLANs | Not allowed: a VLAN is on one LAG only |
| Add an SSO pair and leave the links | Protects against another failure, and the active controller still depends on switch 1 |
| **Repair the two links and test the loss of a switch** | Meets the requirement: 20 Gb/s remain for 16 |

> **Exam tip.** A working network proves nothing about redundancy. Ask when the loss of each element was last tested.

<!-- section: key-points -->
## Key points

- LAG protects against the loss of a link. The controller works while one port of the group works.
- For the loss of a switch, spread **one** LAG over a stack or a StackWise Virtual pair.
- Multi-LAG separates VLANs between switches. The management VLAN is on one LAG, and there is no automatic failover between LAGs.
- Same mode, same VLANs, same load-balancing method on both sides. LACP discovers errors that a static group hides.
- Size the remaining links, not all the links. With central switching, each direction carries downloads plus uploads.
- An SSO pair needs two port channels on the switches, one per controller.
