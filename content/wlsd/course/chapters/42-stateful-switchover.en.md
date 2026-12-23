Stateful switchover (SSO) joins two controllers into one. The first works, the second holds a copy of everything that matters and takes over in under a second when the first fails. No other technique in this module keeps the clients connected through the loss of a controller. The price is a list of strict conditions, a second controller that does no work, and a few failures against which the pair can do nothing. This chapter covers objective 4.1.2: when to choose SSO, what it requires, how to place its links, and what a failover keeps or loses.

<!-- section: when-to-choose | objectives: 4.1.2 -->
## When SSO is the right choice

An SSO pair has one **active** controller and one **standby**. They share one management address. The access points build one tunnel, to the active controller, and don't know that there are two. When the active controller fails, the standby announces the address as its own. The access points don't search for a controller, and the clients don't reconnect.

| Requirement in the case | SSO | N+1 (chapter 43) |
| --- | --- | --- |
| Calls and sessions survive the loss of a controller | **Yes** | No, the access points join another controller |
| Controllers of different models or releases | No | **Yes** |
| The backup is behind a routed network, in another city | No | **Yes** |
| One backup for several controllers | No | **Yes** |
| No second configuration to maintain | **Yes**, it is copied | No, nothing is synchronized |
| Software upgrade in service (ISSU) | **Yes** | Another method |

The two can be combined: an SSO pair in the main data center, and an N+1 controller at the recovery site. The pair handles the failure of a box, the third controller handles the loss of the site.

**Capacity.** The standby carries no access point and no client. A pair of controllers that support 2,000 access points each supports 2,000, not 4,000.

> **Exam trap.** SSO isn't load sharing. If a case needs more access points than one controller supports, a pair of the same model doesn't help. It needs a larger model, or more controllers.

<!-- section: requirements | objectives: 4.1.2 -->
## The requirements

| Element | Requirement |
| --- | --- |
| Model | Identical hardware. A 9800-L with copper ports can't pair with a 9800-L with fiber ports |
| Virtual controller | The same size template on both sides |
| Software | The same release, and the same boot mode; Cisco recommends install mode |
| Link between the redundancy ports | At most 80 ms round trip, at least 60 Mb/s, MTU of at least 1,500 bytes |
| Redundancy port | Copper on both sides or fiber on both sides, never a mix |
| Direct copper cable | At most 30 m. Beyond that, fiber |
| Management network | The same VLAN and the same gateway for both controllers |

The last line is often forgotten. Either controller can hold the shared address, so the management VLAN must exist at both places. Plan the VLANs of the centrally switched clients there too, because these clients keep their addresses. "Two buildings, 5 ms apart" isn't enough information. Ask whether the same **Layer 2** networks reach both buildings, and what else the buildings share.

Two virtual controllers on **one** physical server respect every line of the table, and still fail together. Place them on two hosts, with a dedicated network card for the redundancy link.

> **Exam trap.** 80 ms is a limit for the redundancy link, not a permission to put the standby anywhere. A pair in one room is lost with the room. If the requirement is to survive a fire in the data center, the answer includes a controller elsewhere.

<!-- section: links | objectives: 4.1.2 -->
## Two links between the controllers: RP and RMI

If the standby hears nothing, is the active controller dead, or only the cable between them? With one link, it can't know. Current designs use two paths:

| Path | What it is | Role |
| --- | --- | --- |
| **RP**, redundancy port | A dedicated port on each controller | Synchronization and keepalives |
| **RMI**, redundancy management interface | An extra address of each controller in the management VLAN | Second path to see the other controller; source of the gateway check |

Cisco recommends RP **with** RMI. On the CW9800M, CW9800H1 and CW9800H2, it is the only method. For the address plan, a pair therefore needs **three** addresses in the management VLAN: the shared management address and one RMI address per controller. Declare all three on the RADIUS server.

**Where to connect the redundancy ports.** The deployment guide recommends a direct cable, with the uplinks of each controller spread over two switches that act as one (chapter 41). If the controllers are too far apart for a cable, use a dedicated Layer 2 network. The goal is always the same: **one failure must not cut RP and RMI together**.

If both are lost, each controller believes that it is alone. Two active controllers then use the same address. This double fault is the worst case of SSO:

| RP | RMI | Result, with the gateway reachable from both |
| --- | --- | --- |
| Up | Up | Normal |
| Up | Down | No switchover. The pair works without its second path |
| Down | Up | No switchover. The standby goes into **recovery** and can't take over until RP is repaired; it then restarts |
| Down | Down | **Two active controllers** are possible, with an address conflict |

> **Exam trap.** After the loss of RP alone, users see nothing. But the redundancy is gone: a failure of the active controller would no longer be covered. Monitor the state of the pair, not only the service. The standby answers at its own RMI address, with SSH, SNMP, NETCONF or RESTCONF. Its web interface isn't available there.

<!-- section: gateway | objectives: 4.1.2 -->
## The gateway check

A controller can be in perfect health and useless, because its uplinks are cut. The redundancy ports still work, so the standby sees a living partner and does nothing. The **gateway check** covers this case. Both controllers test the default gateway every second from their RMI address. By default, the gateway is declared lost after 8 failures, so after about 8 seconds.

| Who loses the gateway | Result |
| --- | --- |
| The active controller only | **Switchover**. The active restarts, the standby takes over |
| The standby only | No switchover. The standby goes into recovery, and returns without a restart when the gateway answers |
| Both | No switchover: the standby is no better placed |

Two consequences for the design:

- The failover is stateful, but it isn't as fast as for a dead controller, because the detection takes longer.
- The check must be **enabled**, it needs RMI, and it needs a static route that names the gateway. Without it, the loss of all the uplinks of the active controller isn't covered.

It also needs a real difference between the two controllers. If both are connected to the same single switch, both lose the gateway together, and no switchover helps.

<!-- section: what-is-kept | objectives: 4.1.2 -->
## What a failover keeps, and what it loses

| Object | After the switchover |
| --- | --- |
| Configuration | Kept, synchronized all the time |
| Access points in local mode or FlexConnect | Kept. They stay joined |
| Clients in the **RUN** state | Kept. No new authentication |
| Clients still authenticating or waiting for an address | **Lost**: they start again |
| Mesh access points (**MAPs**) | **Disconnect and join again**. Only root access points keep their state |
| Application recognition (AVC, NBAR) in local mode | The state of the flows is lost |
| TCP sessions of the controller itself, for example an administration session | Closed, to be opened again |
| Statistics | Not synchronized |
| Mobility tunnels | Kept **if** the mobility MAC address was set explicitly. Otherwise they go down |

There is **no preemption**. When the failed controller returns, it becomes the standby. The service doesn't move back, so there is no second interruption. The chassis priority changes nothing here: it only counts in an election, when no controller is active yet.

The standby also needs time. After it starts, it copies the configuration and all the states before it is ready ("standby hot"). A failure during this time isn't covered: if a key process of the active controller crashes, both controllers restart. Don't plan two maintenance operations in a row without checking the state in between.

> **Exam trap.** "All clients survive an SSO failover" is false. Only clients in RUN do. For a warehouse whose yard is covered by a mesh, the MAPs and their clients are interrupted, whatever the quality of the pair.

What SSO **doesn't** protect against: a wrong configuration, which is copied to the standby at once; the loss of a room or a network that both controllers share; and a lack of capacity.

<!-- section: design-case | objectives: 4.1.2 -->
## Worked case: a hospital with two technical rooms

```text
Need          Calls of nurses must survive the failure of a controller or of a switch
Need          If the main building burns, the clinic across the city keeps its Wi-Fi
Site          900 access points in local mode, 60 more at the clinic in FlexConnect
Rooms         R1 and R2, same building, 120 m apart by cable, same Layer 2 networks
Switches      One StackWise Virtual pair, one switch in each room
Controllers   Budget for three; the model chosen supports 2,000 access points
```

**The choice.** The calls exclude N+1 alone: the access points would join another controller. An SSO pair, one controller in each room, meets the first need. 960 access points fit on one controller. The third controller goes to another site, as N+1 for the second need.

**The links.** 120 m exceed the 30 m of a direct copper cable, so the redundancy ports use fiber, on both sides. Each controller has a port channel with links to both switches. RMI and the gateway check are enabled, with three addresses in the management VLAN. The RP fiber doesn't pass through the two switches, so the loss of a switch can't cut RP and RMI together.

**What was missing?** Two questions had to be asked: do the client and management VLANs exist in both rooms, and does the fiber between the rooms follow another path than the links of the switches? If a digger cuts both at once, the pair is in the double fault described above.

| Other proposal | Requirement that it breaks |
| --- | --- |
| Three controllers in N+1 | Calls are cut when a controller fails |
| SSO pair with one controller in the main building and one across the city | Works only if the same Layer 2 networks are extended across the city, which the case doesn't offer |
| SSO pair of two different models, to reuse an old one | Identical hardware is mandatory |
| SSO pair without RMI | Loss of the uplinks of the active controller isn't covered |

**Validation.** Test each failure separately, with a call in progress: power off the active controller, disconnect its uplinks, disconnect RP alone. After each test, wait until the standby is ready again. Then check the mobility tunnels, which only a real switchover can prove.

<!-- section: key-points -->
## Key points

- SSO: one active, one standby, one address. Failover in under a second for a dead controller; clients in RUN stay connected.
- Same hardware, release and boot mode; the same Layer 2 networks; 80 ms, 60 Mb/s and an MTU of 1,500 bytes between the redundancy ports.
- RP synchronizes, RMI gives the second path and the gateway check. Losing both can give two active controllers.
- The gateway check covers an active controller that is alive but isolated. It must be enabled.
- Lost: clients not yet in RUN, MAPs, application recognition, statistics. No preemption.
- The pair has the capacity of one controller, and doesn't survive the loss of what both share.
