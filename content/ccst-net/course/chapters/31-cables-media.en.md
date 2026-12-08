A support technician must name a cable or connector at a glance, pick the right one for a link, and explain why a link is slow or unstable: distance, interference or the wrong medium. The exam covers copper twisted pair, coaxial cable and fiber with their connectors (RJ-45, RJ-11, coax, fiber connectors), then compares wired, Wi-Fi (802.11, unlicensed 2.4, 5 and 6 GHz bands) and cellular (licensed) technologies and their sources of interference.

<!-- section: twisted-pair | objectives: 3.1.1 -->
## Copper twisted pair and RJ-45

Ethernet cable has **four pairs** of copper wires, each pair **twisted** to cancel interference. Two families:

- **UTP** (unshielded twisted pair): the usual office cable, cheap and flexible.
- **STP** (shielded twisted pair): adds a metal shield around the pairs for noisy places such as factories; the shield must be grounded.

Cables are graded by **category**:

| Category | Typical Ethernet use | Maximum length |
| --- | --- | --- |
| Cat 5e | 1 Gb/s (1000BASE-T) | 100 m |
| Cat 6 | 1 Gb/s; 10 Gb/s only on short runs | 100 m at 1 Gb/s; 55 m at 10 Gb/s in Cisco's Catalyst 9200 installation guide |
| Cat 6a | 10 Gb/s (10GBASE-T) | 100 m |

The **100 m (328 ft)** limit applies to the whole copper channel, patch cords included, whatever the category: the Catalyst 9200 guide counts at most 90 m of solid-core cable plus two patch cords of up to 5 m each. For 10 Gb/s over 100 m, choose Cat 6a, the category the table gives for 10GBASE-T at full length. Beyond it, use a switch in between or fiber.

The connector is the **RJ-45** (8 positions, 8 contacts). Wires follow the **T568A** or **T568B** color order:

- **Straight-through** cable: the same standard on both ends. It connects **different** device types: PC to switch, router to switch, access point to switch.
- **Crossover** cable: T568A on one end, T568B on the other. It was needed between **like** devices (switch to switch, PC to PC).
- **Auto-MDIX**, on most current switch ports, detects the cable type and adjusts, so a straight-through cable works everywhere. 1000BASE-T uses all four pairs.

> **Exam trap.** The 100 m limit does not grow with the category: Cat 6a is faster than Cat 5e, not longer. A 120 m run fails on any category; add a switch or use fiber.

<!-- section: coax-rj11 | objectives: 3.1.1 -->
## Coaxial cable and RJ-11

**Coaxial cable** has one copper center conductor, an insulator, a braided shield and a jacket. Today it brings **cable internet** and TV to homes, from the provider to the **cable modem**, with a screw-on **F-type** connector. The **BNC** connector appears on older Ethernet and on video equipment.

**RJ-11** is a smaller connector, 6 positions, usually with 2 contacts (one pair), for **analog telephone lines** and **DSL** modems. It looks like a narrow RJ-45.

| Connector | Cable | Where you see it |
| --- | --- | --- |
| RJ-45 | Twisted pair, 4 pairs | Ethernet: PCs, switches, routers, access points, IP phones |
| RJ-11 | Telephone wire, 1 or 2 pairs | Analog phone, fax, DSL modem to wall jack |
| F-type | Coaxial | Cable modem, TV |
| BNC | Coaxial | Legacy Ethernet, video |

> **Exam trap.** A user plugs a laptop into the phone jack and gets no link: the cable is an RJ-11 phone cord or the jack is a phone line. Ethernet needs an RJ-45 cable on an Ethernet port.

<!-- section: fiber | objectives: 3.1.1 -->
## Fiber optic cable and connectors

**Fiber** carries light in a glass core. It reaches much farther than copper, carries high speeds and is **immune to electromagnetic interference**. A link normally uses **two strands**: one to transmit, one to receive. Switches take fiber through **SFP** transceiver modules, which must match the fiber type.

| | Multimode (MMF) | Single-mode (SMF) |
| --- | --- | --- |
| Core | Large: 50 or 62.5 µm | Small: about 9 µm |
| Light source | Usually 850 nm (LED or VCSEL laser) | Laser, 1310 or 1550 nm |
| Distance | Hundreds of meters | Kilometers |
| Typical use | Inside a building or data center | Between buildings, campus, provider links |
| Example (Cisco SFP data sheet) | 1000BASE-SX: 220 m to 1,000 m depending on fiber grade | 1000BASE-LX/LH: 10 km (on multimode, up to 550 m only with a mode-conditioning patch cord) |

Fiber connectors:

| Connector | Look | Use |
| --- | --- | --- |
| **LC** | Small square, latch; usually a duplex pair | The most common today, on SFP modules |
| **SC** | Larger square connector | Patch panels, provider equipment |
| **ST** | Round connector | Older installations |
| **MPO** | Rectangular, 12 fibers in one connector (MPO-12) | 40 and 100 Gb/s parallel optics in data centers |

> **Exam tip.** Choose fiber when the requirement says **long distance** (beyond 100 m), **electrical noise** (factory floor, elevator shaft), **between buildings** (no electrical connection between them) or **very high speed**. Choose single-mode for kilometers, multimode for runs inside a building.

<!-- section: wired-interference | objectives: 3.2.1 -->
## Interference on copper and fiber

Copper carries electrical signals, so it suffers from:

- **EMI** (electromagnetic interference): motors, elevators, fluorescent lights, generators and power cables running alongside the data cable.
- **Crosstalk**: the signal of one pair leaks into another, worse with untwisted wire at a badly terminated connector.
- **Attenuation**: the signal weakens with distance, hence the 100 m limit.

Symptoms are errors and retransmissions, a link that renegotiates to a lower speed, or a link that goes up and down. Fixes: route data cable away from power cable, use STP near heavy machinery, re-terminate connectors, or move to fiber.

**Fiber** is not affected by EMI, but it is fragile: tight bends, dirty connector ends, a crushed cable and swapped transmit and receive strands are its classic faults.

<!-- section: wireless | objectives: 3.2.1 -->
## Wi-Fi: 802.11 in unlicensed bands

Wi-Fi (IEEE **802.11**) uses **unlicensed** radio bands: anyone may transmit there within the power limits set by each country's regulator, without buying spectrum. That is why Wi-Fi is cheap to deploy, and why neighbors and other devices share the same air.

| Band | Range and penetration | Channels and congestion | Standards |
| --- | --- | --- | --- |
| **2.4 GHz** | Longest range, best through walls | Only 3 non-overlapping channels (1, 6, 11); crowded | 802.11b/g/n/ax |
| **5 GHz** | Shorter range | Many more channels; some must avoid radar (DFS) | 802.11a/n/ac/ax |
| **6 GHz** | Shortest range | Widest and cleanest band; Wi-Fi 6E and Wi-Fi 7 devices only; WPA2 not permitted (WPA3 or Enhanced Open) | 802.11ax (Wi-Fi 6E), 802.11be (Wi-Fi 7) |

Wi-Fi names: Wi-Fi 4 = 802.11n, Wi-Fi 5 = 802.11ac, Wi-Fi 6 and 6E = 802.11ax, Wi-Fi 7 = 802.11be.

**Sources of wireless interference:**

- Non-Wi-Fi devices: **microwave ovens** and baby monitors in the 2.4 GHz band, and the **Bluetooth** devices, cordless phones and wireless cameras that Meraki lists among common sources of interference.
- **Other Wi-Fi networks** on the same or overlapping channels (co-channel and adjacent-channel interference), common in apartment buildings.
- **Obstacles** that absorb or reflect the signal: concrete and brick walls, **metal** (elevators, filing cabinets, metal-coated glass), **water** (aquariums, people in a crowd). Higher frequencies are weakened more.
- Radar on 5 GHz DFS channels forces the access point to change channel.

> **Exam trap.** A laptop whose Wi-Fi 6 adapter is not 6E-capable (it supports only 2.4 and 5 GHz) cannot see a network offered only on 6 GHz. Clients on 6 GHz must support WPA3: WPA2 is not permitted in 6 GHz operation, even when the access point offers a WPA2/WPA3 transition SSID that uses WPA2 on 2.4 and 5 GHz only. Higher frequency also means **less** range, not more.

<!-- section: cellular | objectives: 3.2.1 -->
## Cellular technologies

Cellular networks (**4G LTE**, **5G**) use **licensed** spectrum: a mobile operator buys exclusive rights to its frequencies, so no stranger can transmit on them. Access requires a **SIM** or **eSIM** and a data plan from the operator.

- Coverage depends on the distance to the cell tower and on the building: basements and metal structures weaken the signal.
- Uses: phones and tablets, mobile hotspots, sites with no wired internet, and **backup WAN links** that take over when the wired connection fails. Cisco Meraki **MG** cellular gateways, managed from the Meraki dashboard, provide such a cellular uplink for a site.
- Speed and latency vary with signal strength and the number of users on the cell; data plans may have caps.

<!-- section: choose-medium | objectives: 3.2.1 -->
## Choosing wired, Wi-Fi or cellular

| Requirement | Best choice |
| --- | --- |
| Desktop PC or server needing stable, full speed | Wired Ethernet (copper) |
| Link between two buildings 2 km apart | Single-mode fiber |
| Cable run through a factory full of motors | Fiber (or STP copper) |
| Laptops and phones moving around an office | Wi-Fi (5 or 6 GHz where clients support it) |
| Old barcode scanner that only supports 802.11g | 2.4 GHz Wi-Fi |
| Remote kiosk with no wired internet, or backup if the internet line fails | Cellular (4G LTE or 5G) |
| Avoid interference from neighbors' Wi-Fi and devices | Wired, or cellular in licensed spectrum |

<!-- section: key-points -->
## Key points

- Twisted pair: UTP or STP, RJ-45, 100 m maximum per copper channel; Cat 5e 1 Gb/s, Cat 6a 10 Gb/s at 100 m.
- Straight-through between different devices, crossover between like devices; auto-MDIX makes the choice automatic on most current ports.
- Coax with F-type for cable modems, BNC for legacy; RJ-11 for phone lines and DSL.
- Fiber: immune to EMI; multimode for hundreds of meters, single-mode for kilometers; connectors LC, SC, ST, MPO; SFP modules must match the fiber.
- Copper interference: EMI, crosstalk, attenuation. Wi-Fi interference: microwaves, Bluetooth, other networks, walls, metal, water.
- 802.11 is unlicensed: 2.4 GHz (range, 3 channels, crowded), 5 GHz (more channels), 6 GHz (Wi-Fi 6E/7 only, no WPA2). Cellular is licensed and needs a SIM or eSIM.
