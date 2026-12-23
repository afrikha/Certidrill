A client walks to an access point that belongs to another controller. Does it keep its IP address? Where does its traffic enter the wired network? How much of it crosses a tunnel all day? The answers come from the VLAN plan, drawn long before the first roam. This chapter deals with the address and the path of the traffic. The time that the roam takes is the subject of chapter 34, and the roles of anchor and foreign are defined in chapter 32.

<!-- section: vlan-decides | objectives: 3.2.1 -->
## The VLAN decides the kind of roam

Three situations exist:

| Move | What happens to the client entry | Client traffic |
| --- | --- | --- |
| Between two access points of **one controller** | Updated with the new access point | Leaves at the same controller as before |
| Between two controllers, **same client VLAN** (Layer 2 roam) | **Moves** to the new controller | Leaves at the new controller |
| Between two controllers, **different client VLANs** (Layer 3 roam) | Stays on the first controller, marked anchor. The new one has a copy, marked foreign | Goes through the tunnel to the anchor, and leaves there |

In the three cases, the client keeps its IP address.

The controllers don't compare subnets. Cisco's best practices are clear: on a Catalyst 9800, **only the VLAN matters** in deciding the kind of roam. The administrator is responsible for giving the same VLAN the same subnet everywhere. Compare the four possible plans:

| VLAN on both controllers | Subnet | Kind of roam | Result |
| --- | --- | --- | --- |
| Same | Same | Layer 2 | Correct: the traffic leaves at the new controller |
| Different | Different | Layer 3 | Correct: the traffic returns to the anchor |
| Different | Same | Layer 3 | Avoid: a tunnel without any benefit |
| **Same** | **Different** | Layer 2 | **Fault**: the client keeps an address that doesn't exist behind the new controller |

The last line is a classic design flaw. Two sites were built with the same template: VLAN 100 for staff in each. In site A, VLAN 100 is 10.1.0.0/20. In site B, it is 10.2.0.0/20. As long as nobody roams between the two, nothing is wrong. On the day when a bridge joins the buildings, clients roam, stay associated, and lose their traffic.

> **Exam trap.** Signal, authentication and tunnel are all good, but the client has no traffic after a roam between controllers. Compare the VLAN **numbers** with the **subnets**. If the same number hides two subnets, renumber one of the VLANs. The roam then becomes a Layer 3 roam, and works.

<!-- section: cost-of-layer3 | objectives: 3.2.1 -->
## What a Layer 3 roam costs

A Layer 3 roam isn't a fault. It lets each building keep its own subnets, with routing between them. But the traffic takes a longer way, and both controllers work for the same client.

Here is a campus with two buildings. The employees arrive through building A, where their phones connect to WLC-1. Outdoor coverage is continuous, so the phones roam while people walk to building B.

```text
Employees who enter through building A         1,200
Share that works in building B                  70 %
Clients anchored on WLC-1, attached to WLC-2   1,200 x 0.70 = 840
Average traffic for each client                 0.5 Mb/s
Traffic in the tunnel                           840 x 0.5 = 420 Mb/s
```

These 840 clients are in building B, yet their traffic still leaves the network at building A. Three consequences:

- the link between the two controllers carries 420 Mb/s that a Layer 2 roam or a single controller would avoid;
- WLC-1 still works for clients that are no longer near it, so its size must include them;
- clients of building B also depend on WLC-1 and on the path between the buildings, although their own controller is healthy.

Compare the figure with the link. On a 10 Gb/s campus link, 420 Mb/s is little. On a 500 Mb/s leased line, it is 84 % of the capacity, and the same design is wrong.

> **Exam trap.** "Layer 3 roaming gives the client a new address" is false, and so is "the traffic leaves at the nearest controller". The client keeps its address, and this is exactly why its traffic must go back to the anchor.

<!-- section: choose-the-plan | objectives: 3.2.1 -->
## Choosing the plan

The best roam between controllers is the one that doesn't happen. Cisco advises giving all the access points of one RF space to **one controller**. A mix of access points from two controllers on the same floor ("salt and pepper") is supported, but almost every roam then costs messages between them.

Work in this order:

1. **Draw the roaming areas**: the zones where people walk while they use the network. A building, a hospital with its corridors, a yard with its warehouses.
2. **Give each area to one controller**, if its capacity allows it.
3. **Place the border where few people cross** while they use an application: a street, a car park, not the middle of a corridor.
4. **Choose Layer 2 or Layer 3** for the borders that remain.

| Requirement or constraint | Choice for the border | Reason |
| --- | --- | --- |
| Client VLAN already present in both buildings, short distance | Same VLAN and same subnet: Layer 2 | The traffic leaves at the new controller, no tunnel for data |
| Routed campus: no VLAN may extend between buildings | Different VLANs: Layer 3 | The tunnel replaces the extended VLAN |
| Each building has its own subnets for its firewall rules | Different VLANs: Layer 3 | The client keeps the address and the exit of its first building |
| Two towns, no continuous coverage | No roam to design | The client connects again and gets a local address |
| Busy border inside one building | One controller for the building | Removes the roam between controllers |

Don't extend a VLAN across a routed campus only to obtain Layer 2 roams: it creates a large broadcast domain. The Layer 3 roam exists to avoid this.

**During a migration** between AireOS and Catalyst 9800 controllers, every roam between the two is a Layer 3 roam. Cisco recommends different VLAN numbers and subnets on the two sides.

<!-- section: what-breaks-it | objectives: 3.2.1 -->
## What prevents a roam from keeping the address

The VLAN plan can be perfect and the client can still start again as a new client. Look for these conditions in the case:

| Condition | Effect |
| --- | --- |
| The controllers aren't mobility peers | No exchange: the client is new, with a new address if the VLAN is another one |
| **WLAN profile** differs between the controllers | Roaming isn't supported |
| Policy profiles of the two controllers have another name and another VLAN | **No problem**: this is a normal Layer 3 roam |
| Policy profiles lead to **different anchors** | No seamless roaming |
| The client changes controller **during** web authentication | It is a new client on the other one. Keep the login area on one controller |
| The access points announce another SSID | A new connection, not a roam |
| **FlexConnect local switching** between two controllers | No seamless roaming: the client authenticates again |
| Firewall or router that filters on the **source address** of a subnet | Cisco warns of lost connectivity after the handoff |

**FlexConnect.** With local switching, the traffic goes from the access point to the switch of the site, not through a controller. A controller has nothing to tunnel. The answer is one controller for all the access points of the site, and one client VLAN across its roaming area. In a branch, this is simple. In a large site, it is a reason to prefer local mode.

**One controller, two policy profiles.** If one SSID uses a different policy profile on two floors, the default behavior is a full authentication and a new DHCP exchange. Use the same policy profile in the whole roaming area. If the floors need different VLANs, `wireless client vlan-persistent` accepts profiles that differ in the VLAN, the ACL or the session timeout. The client keeps its first address, but all the other settings come from the new profile: its ACL must permit that address. This function isn't supported in FlexConnect.

> **Exam trap.** The rules aren't the same inside a controller and between controllers. Between two controllers, policy profiles with other names and VLANs are allowed. On one controller, a second policy profile for the same SSID breaks the seamless roam, unless VLAN persistence is configured.

<!-- section: fixed-addresses | objectives: 3.2.1 -->
## Machines with a fixed address

Printers, scales and old scanners sometimes have an address typed by hand. When such a machine starts in a building where its subnet doesn't exist, there is no roam at all: it connects for the first time, with an address that belongs elsewhere.

**Static IP client mobility** answers this need. The controller sees that the address isn't in its own subnets, and tunnels the client to a peer that has the right subnet. The conditions are strict:

- all the peers are in the same mobility group, and all of them have the function;
- at least one peer has an interface (SVI) in the subnet of the client;
- the WLAN has **no** mobility anchor;
- no FlexConnect, no IPv6 and no web authentication.

If one of them isn't met, correct the cause instead: give the machine a DHCP reservation. This is usually the simpler design.

<!-- section: case | objectives: 3.2.1 -->
## Worked case: a factory with three halls

A factory has three halls with a routed network between them. Forklift tablets move through hall 1 and hall 2 all day. Hall 3 is 4 km away, without coverage on the way. Each controller has room for 500 access points. The halls have 180, 210 and 60. No VLAN may cross a router.

| Proposal | Test | Result |
| --- | --- | --- |
| A. One controller for each hall, VLAN 50 everywhere, a subnet for each hall | Same VLAN, different subnets | Fails: tablets lose their traffic between halls 1 and 2 |
| B. One controller for each hall, VLAN 51, 52, 53 | Layer 3 between halls 1 and 2 | Works, but forklifts cross this border all day |
| C. One controller for halls 1 and 2, one for hall 3 | 180 + 210 = 390, below 500 | **Best**: the busy border disappears |
| D. One VLAN extended to all the halls | Breaks a constraint | Fails |

Proposal C has a point to check. The access points of both halls work in local mode, so the client traffic goes to the controller in CAPWAP, and all tablets use one VLAN on this controller. The router between the halls carries CAPWAP, not a client VLAN: the constraint is respected.

Hall 3 needs no roaming. A tablet that arrives there connects as a new client, and nobody notices, because it was offline for 4 km.

**Validation.** Drive a tablet from hall 1 to hall 2 with an application open. Note its address before and after, and the controller where it is attached. For a design with a border, also check the role of the client:

| Observation after the move | Reading |
| --- | --- |
| Same address, role Local on the new controller | Layer 2 roam |
| Same address, role Foreign on the new controller, Anchor on the first | Layer 3 roam |
| New address, role Local | The client was treated as new: peers, WLAN profile or FlexConnect |
| Same address, no traffic | Same VLAN number on two subnets, or data path of the tunnel (chapter 36) |

<!-- section: key-points -->
## Key points

- Same VLAN on both controllers: Layer 2, the entry moves. Different VLAN: Layer 3, anchor and foreign. The address is kept in both cases.
- The controller compares VLAN numbers, not subnets. Same number on two subnets: associated clients without traffic.
- A Layer 3 roam sends the traffic back to the first controller. Calculate this traffic, and compare it with the link.
- First choice: one controller for each roaming area. Avoid salt and pepper. Put borders where few people cross.
- Between controllers, the WLAN profile must be the same. The policy profile may have another name and VLAN.
- FlexConnect local switching, different anchors, or controllers that aren't peers: no seamless roam.
- A fixed address in the wrong building needs static IP client mobility or, better, a DHCP reservation.
