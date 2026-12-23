The radio plan of a factory is approved: 24 access points inside, three in the yard. Then the installer calls. One cable would be 109 m long, the switch has only eight fast ports, the ceiling is a metal grid, and the pole in the yard is taller than the roof. None of this was on the heat map. This chapter gives the physical part of the design: port speed, cable, uplink, mounting and grounding. Power is in chapter 21, and the choice of the antenna is in chapter 13.

<!-- section: port-speed | objectives: 2.1.2 -->
## The speed of the port

The port must carry what the radios can really deliver together, not the sum of the rates on the box. For a busy access point of the factory, the design estimates:

```text
2.4 GHz      50 Mbps
5 GHz       450 Mbps
6 GHz       900 Mbps
Total     1,400 Mbps   -> 1 Gbps port: too small
                       -> 2.5 Gbps port: sufficient
```

| Expected peak of the access point | Port |
| --- | --- |
| Clearly under 1 Gbps: scanners, voice, a few laptops | 1 Gbps |
| Between 1 and 2.5 Gbps | Multigigabit, 2.5 Gbps |
| Above | 5 or 10 Gbps, if the access point, the cable **and** the switch support it |

The link runs at the speed of its weakest element. An access point with a 10 Gbps port on a 1 Gbps switch gets 1 Gbps. Power counts too: some models reduce their port to 2.5 Gbps on 802.3at (chapter 21), and many injectors limit it to 1 Gbps.

Check the switch port by port. On many models, only **some** of the 48 ports are multigigabit. A design with 24 fast access points and eight such ports needs another switch, or a decision: the fast ports go to the busiest areas.

> **Exam trap.** The clients have excellent signal and SNR, the channel isn't busy, and the total of one access point never goes above about 900 Mbps. The radio is fine: the link is at 1 Gbps. A wider channel would change nothing.

<!-- section: cable | objectives: 2.1.2 -->
## The cable: category and length

Cisco's guides for Catalyst switches give these limits:

| Speed | Cat5e | Cat6 | Cat6a |
| --- | --- | --- | --- |
| 1 and 2.5 Gbps | 100 m | 100 m | 100 m |
| 5 Gbps | Yes, but no more than 45 m of the route in a bundle with other cables | Check the guide of the switch | 100 m, recommended |
| 10 Gbps | No | Up to 55 m | 100 m |

- **Existing Cat5e building**: 2.5 Gbps works without new cables. Replacing everything "because the access points are Wi-Fi 7" is a cost without a requirement.
- **New building**: Cat6a. The next generation of access points will use the same cable.
- **60 W on four pairs** is possible on Cat5e or better. For new 90 W installations, Cisco recommends Cat6a or better, because heat in large bundles becomes a limit.
- **Above a ceiling used for air circulation**, the cable needs a plenum rating.

**The length is the length of the route.** The limit of 100 m includes the patch cords: typically 90 m of fixed cable and 10 m of cords. Cables follow trays, not the diagonal of the drawing. In the factory, the closet is in a corner:

```text
Access point   Along x  Along y  Up and down  Cords   Route    Straight line
AP-05            40 m     20 m       4 m       10 m    74 m      45 m
AP-11            60 m     15 m       4 m       10 m    89 m      62 m
AP-17            75 m     20 m       4 m       10 m   109 m      78 m
```

AP-05 and AP-11 are valid at 2.5 Gbps. For 10 Gbps, both need Cat6a, since Cat6 stops at 55 m. AP-17 is too long at **every** speed, even if its straight line looks safe. Solutions:

- a second closet nearer, linked by fiber;
- another position for the access point, if the survey accepts it;
- fiber to the access point, for a model with a fiber port, with a local power source.

A power injector in the middle doesn't restart the count: Cisco's guide for an outdoor model gives 100 m **from the switch to the access point**, injector included. A Wi-Fi mesh link avoids the cable, at a price in capacity (chapter 29).

> **Exam trap.** "The access point is 78 m from the closet on the plan, so Cat6a is fine." The plan shows a straight line. Ask for the route, with the vertical parts and the cords.

<!-- section: ports-uplinks | objectives: 2.1.2 -->
## Ports and uplinks of the switch

Count four things for each closet: the ports, the fast ports, the watts, and the **uplink**.

```text
Factory: 24 access points on one floor switch, 2.5 Gbps ports
Sum of the ports              24 x 2.5       = 60 Gbps
Expected at the busy hour     24 x 250 Mbps  =  6 Gbps
Uplink 1 x 1 Gbps    too small
Uplink 1 x 10 Gbps   sufficient, no redundancy
Uplink 2 x 10 Gbps   sufficient, and 10 Gbps remain if one link fails
```

An uplink of 60 Gbps isn't necessary: all the access points never reach their peak at the same moment. The planning value, here 250 Mbps per access point, must come from the requirements (chapter 11). Two uplinks to two different upstream switches also cover the loss of one of them.

The architecture changes the traffic on this uplink:

| Mode | What crosses the uplink of the access switch |
| --- | --- |
| Local mode, or FlexConnect with central switching | **All** the client traffic, in tunnels to the controller. Two clients on the same floor also talk through it |
| FlexConnect with local switching | Traffic that leaves the site or the VLAN; local exchanges can stay on the access switch |

In a branch behind a slow WAN link, this line can decide the mode of the access points. In local mode on a campus, the links of the controller are sized with the same calculation (chapter 41).

An access point with two Ethernet ports takes two switch ports, two cables and perhaps two reservations of power. Plan it only if a requirement asks for it: redundancy of the link, or more throughput.

> **Exam trap.** New multigigabit switches, new Cat6a, new access points, and the old 1 Gbps uplink. The bottleneck has only moved from the access point to the closet.

<!-- section: indoor-mounting | objectives: 2.1.3 -->
## Mounting indoors

A mounting is right when the antenna keeps the pattern that the design assumed, and when the unit stays in place.

| Situation | Choice | Reason |
| --- | --- | --- |
| Office, tiled ceiling | Under the tiles, clip on the rail, low-profile bracket | Internal antennas are made for a horizontal surface |
| Electrical box, wall, or space needed for the cable | Universal bracket | It leaves a gap behind the unit |
| Hard ceiling | Four fasteners that resist the weight, no plastic wall anchors | Cisco's instruction for ceilings |
| Small meeting room, data only | Wall possible | Coverage is the main concern |
| Voice, location, rogue detection | Ceiling | Cisco strongly recommends it for these functions |
| High hall | Directional antenna, tilted down | Chapter 13 |
| Public place | Cable lock, padlock on the bracket | Theft, unplugging |

**Hidden above the tiles?** Cisco accepts it only when mounting below the ceiling isn't an option, and warns that it can disturb voice, location and other functions. Ducts, cables and pipes surround the antenna there. If the architect refuses visible equipment, look first at external antennas below the ceiling.

**Two distances** protect the pattern:

- away from metal: beams, ducts and grids create dead zones and deform the pattern;
- at least 2 m between an access point with internal antennas and any other radio.

**Environment.** Many indoor models work from 0 to 50 °C. A cold room, a kitchen or the space under a metal roof in summer can be outside this range: the data sheet decides, not the word "indoor".

**Access.** Someone must reach the unit to replace it. An access point at 12 m above a production line needs a lift and a stop of the machines. If two positions give the same coverage, choose the one that can be reached.

> **Exam trap.** The survey was done with the access point flat under the ceiling. The installer fixed it vertically on a wall, "at the same place". The antenna pattern turned by 90 degrees: the survey no longer describes this installation.

<!-- section: outdoors | objectives: 2.1.3 -->
## Outdoors: weather, water, support

Outdoors, every element is chosen for the weather, not only the access point:

| Element | Requirement |
| --- | --- |
| Access point | Outdoor model; temperature range checked **with the sun**. One Cisco outdoor model accepts 65 °C, but 55 °C in full sun |
| Ethernet cable | Shielded, rated for outdoor use |
| Connectors | **Drip loop**: the cable goes down before it comes up to the connector, so water falls off |
| Metal parts | Stainless steel when possible |
| Support | Pole or wall able to hold the unit in the wind. To serve clients on the ground, one Cisco outdoor model must hang no higher than 12 m |
| Injector | Indoors, unless the model is made for outdoors |
| Orientation | As the guide says: on a vertical support, one Cisco outdoor model must have its LED pointing down |

An indoor access point in a plastic box is a frequent proposal. The box stops the rain, keeps the heat, and doesn't make the unit suitable for frost.

<!-- section: grounding | objectives: 2.1.3 -->
## Grounding and lightning protection

Grounding gives unwanted energy a path other than the electronics and the network. Three cases:

| Installation | Grounding |
| --- | --- |
| Indoor access point, antennas indoors | Not required in general. Do it near a strong source of electromagnetic interference, which can make the unit restart or damage it |
| Indoor access point with antennas **outside** | Required |
| Outdoor access point | Required, and **before** power is applied, PoE included |

**The lightning arrestor** is a second protection. It goes where the cable is about to enter the building, and it is connected to ground with a short, thick wire. There is one kind for coaxial antenna cables and another for Ethernet.

- **What it protects**: first the building and the network equipment inside. The outdoor unit comes second.
- **What it can't do**: no protection saves the equipment from a direct strike.
- **What it doesn't replace**: the grounding. Without a ground connection, an arrestor has nowhere to send the energy.

The local electrical code always applies: a qualified electrician validates the grounding.

Review of the first proposal for the yard:

```text
Outdoor model on a steel pole, 6 m high
Route from the closet, cords included      130 m
Cable                                      Cat6, unshielded
Injector                                   Indoor type, in a box at the foot of the pole
Grounding                                  "After commissioning"
Lightning arrestor                         None
```

Five faults: the route is above 100 m; the cable isn't shielded; the injector isn't protected; the ground comes after the power; nothing protects the closet. A valid design uses a unit with a fiber port, fiber from the closet, a suitable power source, and the ground first. A fiber cable without metal parts also removes one electrical path between the pole and the closet. The local power cable still needs its own protection.

> **Exam trap.** "The pole is metal, so the access point is grounded" isn't a design. The guide asks for a ground wire on the grounding point of the unit, connected to earth according to the code.

<!-- section: key-points -->
## Key points

- Port speed: the real peak of the radios. The slowest of access point, cable, injector and switch decides.
- 2.5 Gbps on existing Cat5e; 10 Gbps up to 55 m on Cat6, 100 m on Cat6a.
- 100 m is the whole route: vertical parts, cords and injector included.
- Count ports, multigigabit ports, watts and uplink for each closet. Local mode sends all client traffic to the controller.
- Internal antennas: horizontal, under the ceiling, away from metal, 2 m from other radios.
- Above the tiles: last resort, with plenum-rated cable where the code asks for it.
- Outdoors: outdoor model, shielded cable, drip loop, ground **before** power.
- The arrestor protects the building first, needs a ground, and doesn't stop a direct strike.
