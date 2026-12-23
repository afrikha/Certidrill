A second controller arrives: a new building, a merger, a guest anchor in the DMZ. Somebody must then decide which controllers know each other, and how closely. A **mobility list** lets controllers exchange clients. A **mobility group** adds fast roaming between them. This chapter designs both: who belongs where, how large, and where to draw the border. The roles of anchor and foreign are in chapter 32, what happens to the address in chapter 33, fast roaming methods in chapter 34, and ports and tunnels in chapters 35 and 36.

<!-- section: three-relations | objectives: 3.1.1 -->
## Three relations between two controllers

| Relation | How it is made | What a moving client gets |
| --- | --- | --- |
| **Strangers** | No peer configured | Nothing is shared. The client is new on the second controller, with a new address if the VLAN differs |
| **Same mobility list, different group names** | Each controller has the other as a peer, with its group name | Mobility: the client entry or the traffic follows. **No fast roaming**: the keys aren't shared |
| **Same mobility group** | Peers, with the **same group name** | Mobility **and** fast roaming |

The group name is the discriminator: it says which controllers share the cache of fast roaming information (802.11r, OKC, CCKM). The best practices guide insists on one point: don't confuse the mobility group with the mobility domain, which is another name for the list.

| Limit on a Catalyst 9800 | Value |
| --- | --- |
| Members of one mobility group | 24 |
| Entries in the mobility list | 72 |

A phone in a call shows the difference. With 802.1X and two group names, it changes controller and repeats the full authentication with the RADIUS server. The session continues, but the call has a gap. With one group name, the key is already there.

> **Exam trap.** "The two controllers are in the mobility list, so voice roams well" is half true. The list gives mobility. Fast roaming needs the same group name.

<!-- section: group-size | objectives: 3.1.1 -->
## Size: as small as the walk of a client

The rule of Cisco's guide is about people, not about organization: a mobility group should contain **only controllers that have access points in the area where a client can physically roam**, for example all the controllers of one building. When several buildings are separated, make several groups.

A group that is too large has a cost. Each controller keeps lists of clients, rogues and access points for the whole group. It uses memory and processor time for places that can never meet.

The peers have a cost for the people too. Each controller must have the others as peers, and the work is done on both sides:

```text
Controllers that all know each other     n
Peers to enter on each one               n - 1
Tunnels in total                         n x (n - 1) / 2

 4 controllers      3 peers each       6 tunnels
 8 controllers      7 peers each      28 tunnels
12 controllers     11 peers each      66 tunnels
```

Twelve controllers in one group stay far below the limit of 24, but why 66 tunnels, if clients walk between two buildings only?

Decide with this table:

| Situation | Design |
| --- | --- |
| Two controllers in one hospital, corridors between their areas | One group |
| Two cities, or two buildings without Wi-Fi between them | No relation, or two groups if another need exists |
| Two buildings joined by a footbridge, with voice calls | One group |
| A guest anchor in the DMZ | In the list, with **another group name** |
| 30 controllers in an airport | More than one group (30 is over 24), all in one list if clients pass between them |

> **Exam trap.** "One group for the whole company, it is simpler" isn't justified by the limit of 24. A limit says what is possible, not what is useful.

<!-- section: borders | objectives: 3.1.1 -->
## Borders: where no call is in progress

There are two kinds of borders:

- **Between two controllers of one group.** The client crosses it quickly, but the controllers exchange messages, and perhaps traffic, for each roam.
- **Between two groups.** An 802.1X client crosses it with a full authentication.

So place the borders in this order of preference:

1. **One roaming area, one controller.** All the access points of the same RF space belong to a single controller. Its roams need no other controller.
2. If the area is too large for one controller, put the border **where few people walk**: a fire door, a floor slab, a yard. Not in the middle of a hall.
3. Put a border between **groups** only where clients lose the Wi-Fi anyway, or where a full authentication disturbs nobody.

The opposite design is called **salt and pepper**: neighboring access points belong to different controllers, one out of two. Cisco supports it, but it costs more processor time and more exchanges. Every few meters, a client changes controller.

```text
Corridor of 100 m, 6 access points, a nurse who walks from end to end

Salt and pepper     A  B  A  B  A  B     5 roams, 5 between controllers
One border          A  A  A  B  B  B     5 roams, 1 between controllers
One controller      A  A  A  A  A  A     5 roams, 0 between controllers
```

Salt and pepper is sometimes proposed for availability: "if controller A fails, one access point out of two remains". The access points of A can join another controller by themselves. Give them a primary and a secondary controller (chapters 43 and 45), and keep the areas whole.

> **Exam trap.** A wall between two departments isn't a border for radio waves or for people. If the cells overlap and staff walk through, both sides belong to one roaming area.

<!-- section: conditions | objectives: 3.1.1 -->
## What a group doesn't do by itself

The same name isn't enough. Check these conditions in every design:

| Condition | If it isn't met |
| --- | --- |
| Management interfaces reach each other by IP | The peer stays down (chapter 35) |
| **Same WLAN profile** on both controllers | The client can't roam between them |
| The peer is configured on **both** sides | No tunnel |
| **Mobility MAC address** set explicitly on an SSO pair | The tunnel goes down after a switchover |
| The key hash of a virtual controller (9800-CL), when it is a peer | The secure tunnel isn't built |
| **Same release**, as a recommendation | Roaming between releases is supported, but behavior may differ |
| Central switching | With **FlexConnect local switching**, there is no seamless roaming between controllers, whatever the group |

Two things may differ inside a group: the name of the policy profile and the client VLAN. With different VLANs, the roam is a Layer 3 roam (chapter 33).

**The default name.** On a new 9800, the group is called `default`. Choose a name for each roaming area. If two companies merge and both kept `default`, their controllers don't join each other by themselves: a peer must be added. But when somebody adds it, for example for guest access, two networks that share nothing find themselves in the same group.

**A controller that leaves.** If a controller is removed for good, Cisco recommends deleting it from the mobility configuration of **all** its peers. The entry doesn't disappear by itself.

> **Exam trap.** A chain of 40 shops uses FlexConnect with local switching, and two controllers at headquarters. A shop has half of its access points on each controller, "in the same mobility group". Roaming isn't seamless. The answer isn't in the group: put all the access points of a shop on the same controller.

<!-- section: other-groups | objectives: 3.1.1 -->
## Other objects with a similar name

| Object | What it joins | Purpose | Chapter |
| --- | --- | --- | --- |
| **Mobility group** | Controllers | Clients that move, with fast roaming | This one |
| **Mobility list** | Controllers of one or more groups | Clients that move, guest anchors | This one |
| **RF group** | Controllers | Radio: one calculation of channels and power | 24 |
| **Site tag** | Access points of one controller | Roaming in FlexConnect, load of the processes | 37 |
| **High availability pair** | Two controllers that act as one | Failure of a controller | 42 |

The mobility group and the RF group often have the same members, because both follow the building. They answer different questions. Two controllers in neighboring buildings may hear each other's access points through the windows, although nobody walks from one to the other. They need a common RF group, not a common mobility group.

The reverse exists too. Two halls without radio contact, joined by a covered passage with its own access points, belong to one roaming area.

An **N+1 backup controller** should have the same mobility group as the controllers that it replaces. When the access points arrive there, their clients still walk to the neighbors (chapter 43).

> **Exam trap.** "The access points of the two controllers use the same channels and disturb each other" is an RF group question. "Calls are cut when staff change buildings" is a mobility group question.

<!-- section: hospital-case | objectives: 3.1.1 -->
## Worked case: a hospital group

```text
WLC-MAIN     Main building, wards, 802.1X phones
WLC-EMERG    Emergency building, joined to the main one by a corridor with Wi-Fi
WLC-LOG      Logistics center, 8 km away
WLC-DMZ      Guest anchor for all sites

Requirements Calls continue between main building and emergency
             Guests of the three sites leave through the DMZ
Proposal     The four controllers in one group, named "default"
```

The proposal works on paper: four is under 24. Test it against the requirements:

| Pair | Do clients walk with a session? | Relation |
| --- | --- | --- |
| MAIN and EMERG | Yes, in a call | Same group, HOSPITAL |
| LOG and the others | No, 8 km | Own group, LOGISTICS. No tunnel to MAIN or EMERG is needed |
| DMZ and the three others | No. It has no access point where clients roam | Own group, DMZ, as a peer of the three controllers |

```text
Proposal   4 x 3 / 2 = 6 tunnels, one group
Design     MAIN-EMERG, MAIN-DMZ, EMERG-DMZ, LOG-DMZ = 4 tunnels, three groups
```

The design also limits the rules of the firewall: only three controllers talk to the DMZ, and LOG never talks to the hospital.

A year later, a shuttle bus with Wi-Fi links the two sites, and drivers want their terminals to keep a session. This new requirement changes the relation between LOG and the hospital: a peer in the list first. Add the same group name only if the terminals need fast roaming.

**Missing information** that would change the design: do the main and emergency buildings use the same release and the same WLAN profile? Is switching central everywhere? Who walks through the corridor, and with which application?

Validation: check that each peer is `Up` on **both** controllers. Then walk through the corridor during a call, in both directions, and read the roam type and its duration on the client.

> **Exam tip.** When a question shows several controllers, draw the walks of the clients first, then the groups. The organization chart and the IP plan come after.

<!-- section: key-points -->
## Key points

- List: mobility. Group: mobility and fast roaming. The same group name makes the difference.
- 24 members in a group, 72 entries in a list.
- A group contains the controllers whose access points a client can reach on foot, no more.
- One RF space, one controller. If a border is necessary, put it where few people walk. Salt and pepper is supported, but costly.
- A guest anchor is in the list, with another group name.
- A group doesn't replace the same WLAN profile, peers on both sides, or the mobility MAC address of an SSO pair.
- FlexConnect local switching: no seamless roaming between controllers.
- RF group: radio decisions. Mobility group: movement of clients.
