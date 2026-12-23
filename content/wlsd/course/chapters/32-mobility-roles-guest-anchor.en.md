Two controllers can share the work for one client: one holds the radio side, the other holds the place where the traffic enters the wired network. This chapter gives a name to each role, then uses the roles to design guest access. When is an anchor the right answer? Where does it stand, what must it be able to carry, and which settings have to be the same on both sides? WLCOR explains the configuration. Here, the subject is the choice.

<!-- section: roles | objectives: 3.1.2 -->
## Two points, two roles

Cisco describes a client with two points in the network:

- the **point of attachment**, where the traffic of the client is first processed when it enters the network;
- the **point of presence**, where the network sees the client. Its IP address belongs there.

For an ordinary client that hasn't changed controller, both points are on the same one. Its role is **local**. When the two points separate, a tunnel joins them, and each controller has a role:

| Role | Point it holds | What it does |
| --- | --- | --- |
| **Foreign** | Attachment | Has the access point and the radio side, sends the traffic into the tunnel |
| **Anchor** | Presence | Receives the tunnel, puts the traffic into the client VLAN |

The separation has two very different causes:

| | Roaming anchor | Guest anchor |
| --- | --- | --- |
| Who chooses the anchor | Nobody: it is the controller that the client left in a Layer 3 roam | The administrator, in the policy profile of **each** foreign controller |
| When | During the session, for the clients that roam | From the first connection, for every client of the WLAN |
| Purpose | Keep the IP address (chapter 33) | One controlled exit for the traffic |
| Names shown for the roles | Anchor, Foreign | Export Anchor, Export Foreign |
| Mobility group | The same one, for fast roaming | May be another one |

Read the stem with this table. "The client walked to building B" describes a roaming anchor. "All visitors leave in the DMZ" describes a guest anchor.

> **Exam trap.** "Foreign" doesn't mean "guest" or "outside". The foreign controller is normally **yours**, inside the campus, with your access points. The guest anchor is the one that stands in the DMZ.

<!-- section: when-an-anchor | objectives: 3.1.2 -->
## When a guest anchor is the right choice

A guest network can be separated from the internal network in several ways. The requirement decides:

| Requirement in the case | Design that fits | Why |
| --- | --- | --- |
| Guest traffic must not enter any campus VLAN, and must leave from the DMZ | **Guest anchor** | The traffic stays in the mobility tunnel until the DMZ |
| Several controllers, one exit and one place to filter and log guests | **Guest anchor** | All the foreign controllers send to the same place |
| One controller, and a guest VLAN that goes straight to the firewall is accepted | Guest VLAN on the controller | An anchor would add a controller for nothing |
| Branches with local internet access, and the guests must not use the WAN | FlexConnect with local switching | An anchored guest would cross the WAN |
| Guests must use the same address after a walk between buildings | Roaming design, chapter 33 | This is a mobility need, not a separation need |

The fourth line is a frequent flaw. Anchoring needs **central switching** in the policy profile: the access point sends the guest traffic to its controller, and this controller sends it to the anchor. In a branch, the traffic therefore crosses the WAN, goes through the data center, reaches the DMZ, and only then the internet. If the case says "the WAN link is full" or "each branch has its own internet access", the anchor breaks a constraint.

An anchor separates the traffic, but it isn't a complete guest solution. You still need a firewall in front of its guest VLAN, a large enough address range, and a method to let visitors in.

> **Exam trap.** "Install an anchor so that guests are authenticated" mixes two subjects. The anchor decides **where the traffic leaves**. The authentication is another choice, and it works with or without an anchor.

<!-- section: place-and-size | objectives: 3.1.2 -->
## Where the anchor stands, and what it must carry

**Place.** The usual place is a DMZ, close to the internet exit. The firewall between campus and DMZ must allow the mobility tunnel between the controllers, on UDP 16666 and 16667 (chapter 35). Access points don't talk to the anchor: their tunnels end on the foreign controller.

**Model.** The 17.18 guide lists the Catalyst 9800-40, 9800-80, 9800-L and 9800-CL as anchor and as foreign. It excludes the controller embedded in a Catalyst switch and the one embedded in access points, for both roles.

**Dedicated or shared.** Take a controller that only does this work. A policy profile with Export Anchor can't serve a WLAN that the controller broadcasts on its own access points, and Cisco advises against a second, local policy profile for the same WLAN. An anchor that also manages the access points of the lobby is therefore a design to question.

**Size.** The anchor doesn't need capacity for access points. It needs capacity for clients, for traffic, and for its peers: the mobility list has 72 entries at most, so more foreign controllers need more anchors. A calculation for three campuses:

```text
Guests at the busiest hour     1,800 + 1,200 + 600   = 3,600 clients
Guests active at one moment    20 % of 3,600         =   720 clients
Traffic, 2 Mb/s for each       720 x 2               = 1,440 Mb/s

Model A   3,000 clients, 5 Gb/s     fails on the clients
Model B   5,000 clients, 1 Gb/s     fails on the traffic
Model C   5,000 clients, 5 Gb/s     meets both
```

Three remarks:

1. Count the **connected** guests, not the active ones. Each has an entry and an address on the anchor.
2. The traffic goes through the anchor twice. What arrives from the internet in the guest VLAN leaves again in the tunnel. The link of the anchor receives 1.44 Gb/s and sends 1.44 Gb/s.
3. The traffic also goes through the foreign controller. An anchor doesn't reduce the load of the campus controller.

If a single anchor fails, all guests lose the service. When the customer can't accept this, plan a second anchor, each one large enough for the load that remains. The order between them is the subject of chapter 44.

> **Exam trap.** A model chosen for its number of access points says nothing about its value as an anchor. Compare clients and throughput.

<!-- section: what-must-match | objectives: 3.1.2 -->
## What must be the same, and what may differ

The foreign controller sends the name of the WLAN and the name of the policy profile to the anchor. The anchor looks for the same ones in its own configuration. If it doesn't find them, or if the security differs, it refuses the client.

| Element | Foreign and anchor |
| --- | --- |
| WLAN profile: name, SSID, security | The same |
| Policy profile: name | The same |
| Policy profile: settings such as AAA override, NAC, DHCP required | The same |
| **VLAN** in the policy profile | May differ: the VLAN of the **anchor** counts |
| Mobility group name | May differ |
| Controller model | May differ |

This is stricter than for roaming between two campus controllers, where the policy profile may have another name (chapter 33).

**The VLAN on the foreign controller deserves a thought.** Normally no guest traffic uses it. But if a mistake sends guests out locally and the profile names an internal VLAN, visitors are inside the company. Cisco advises a **dummy VLAN** on the foreign, one that leads nowhere: traffic that doesn't reach the anchor is lost instead of leaking.

**Group names.** The two controllers must be mobility peers, but they don't need the same group name. Cisco recommends **different** names when no client roams between them, which is the normal case for an anchor. The campus controllers share a group for fast roaming. The anchor joins their mobility **list** under its own group name. Chapter 31 gives the limits of groups and lists.

> **Exam trap.** "The anchor is in group DMZ, the campus controllers are in group CAMPUS: that is why guests fail" is a wrong diagnosis. Different names are allowed, and advised, for guest anchoring. The error would be a peer entry that gives the wrong group name for the other controller (chapter 35).

<!-- section: several-foreigns | objectives: 3.1.2 -->
## Several foreign controllers, one anchor

A guest walks from the library, on WLC-A, to the restaurant, on WLC-B. Both controllers send guests to the same anchor.

- **Same WLAN profile on both foreign controllers, same anchor**: the guest can roam without interruption. The point of presence doesn't change, so the address doesn't change.
- **Different anchors behind the two policy profiles**: no seamless roaming. The client would need another point of presence. Cisco doesn't support this case: the client needs a new full authentication.

Some customers ask for the opposite: guests of each site in their own subnet, with one common anchor, so that the firewall can apply a rule for each site. The 9800 does this with a **foreign map**: each foreign controller has its own WLAN profile and policy profile, and the anchor has all of them, each with its VLAN.

| Requirement | Design | Price |
| --- | --- | --- |
| Guests roam between the sites without interruption | One WLAN profile for all foreign controllers | One guest configuration for all sites: no foreign map |
| One subnet for the guests of each site | Foreign map: one WLAN profile for each foreign controller | No seamless roaming between the sites |

You can't have both. With the same WLAN profile on both foreign controllers, the foreign map doesn't work. For two cities, the loss of roaming costs nothing. For two halves of one building, it is a visible fault.

<!-- section: case | objectives: 3.1.2 -->
## Worked case: a design to review

A hospital has two campus controllers, WLC-A and WLC-B, in the mobility group `HOSPITAL`. Both serve one building, and visitors walk through all of it. Requirements:

1. Visitor traffic must never use an internal VLAN.
2. Visitors walk through the building without a new login.
3. 2,500 visitors are connected at the busiest hour.

An integrator proposes this:

```text
Element                WLC-A          WLC-B          Anchor (DMZ)
Mobility group         HOSPITAL       HOSPITAL       DMZ-GUEST
WLAN profile           VISITOR-A      VISITOR-B      both
Policy profile         VISIT-A        VISIT-B        both
VLAN in the profile    20 (staff)     20 (staff)     910 / 911
Client capacity        -              -              3,000
```

Test each line against the requirements:

- **Group names**: different for the anchor. Correct.
- **Capacity**: 2,500 is below 3,000. Correct, with 500 places of margin.
- **WLAN profiles**: a foreign map. Each half of the building has its own subnet, which nobody asked for, and requirement 2 fails. Use one WLAN profile and one policy profile everywhere.
- **VLAN 20 on the foreign**: requirement 1 isn't guaranteed. An error in the anchor setting would put visitors in the staff VLAN. Use a dummy VLAN.

A missing fact remains: does the hospital accept that visitors lose the service when the anchor fails? The answer decides whether to buy a second one.

**Validation.** After the correction, connect a visitor device near WLC-A: its address belongs to the guest VLAN of the anchor. The client is seen as Export Foreign on WLC-A and as Export Anchor in the DMZ. Walk to the area of WLC-B with a download in progress: same address, no new login. Finally, try to reach an internal server: the firewall of the DMZ must refuse.

<!-- section: key-points -->
## Key points

- Foreign: point of attachment, radio side. Anchor: point of presence, address and exit.
- A roaming anchor results from a walk. A guest anchor results from a decision.
- Choose a guest anchor for one controlled exit in the DMZ. It needs central switching, so it is a poor choice for branches that must spare the WAN.
- Size it in connected clients, traffic and peers, not in access points. The embedded controllers aren't supported.
- WLAN and policy profiles match in name and settings. Only the VLAN may differ, and the one of the anchor counts. Put a dummy VLAN on the foreign.
- Different mobility group names are fine, and advised, between campus and guest anchor.
- One WLAN profile on all foreign controllers: guest roaming. One for each foreign: a subnet for each site. Never both.
