A regional provider serves a valley. The villages have old telephone lines, the town has a cable television network, a new district has fiber, and four hills carry 5G antennas. This chapter describes the lines that reach the customers, the optical layer between the sites, the transport of a 5G network, and the architecture that brings the optics into the router.

<!-- section: copper-cable | objectives: 1.1.2 -->
## Copper and cable: xDSL and DOCSIS

**xDSL** (digital subscriber line) sends data over the copper pair of the telephone. The customer has a DSL modem or router. The other end is the **DSLAM** (DSL access multiplexer), which gathers many lines and sends their traffic to the aggregation network. The "x" stands for a family:

| Member | Character | Typical customer |
| --- | --- | --- |
| ADSL, ADSL2+ | Asymmetric: more toward the customer than from the customer | Homes |
| VDSL2 | Faster, on short lines | Homes near a street cabinet that is fed by fiber |
| SHDSL | Symmetric: the same rate both ways | Small offices |

Each customer has a private pair, but the signal weakens with the distance. Two neighbors with the same offer can get different rates, because one line is longer.

**DOCSIS** (Data-Over-Cable Service Interface Specifications) carries IP on a cable television network. This network is **hybrid fiber-coaxial** (HFC): fiber from the head-end to an optical node, then coaxial cable from the node to the homes. The customer has a **cable modem**. In the head-end, the **CMTS** (cable modem termination system) controls the modems and connects them to the IP network. All the modems behind one part of the cable **share** its capacity, so the rate of one home depends on its neighbors' use.

A newer design, Remote PHY, splits the CMTS. The physical layer moves into a device near the customers, and the core functions stay central. Between them, digital Ethernet over fiber replaces the analog optical signal.

> **Exam trap.** DSL and DOCSIS both slow down, but for different reasons. On DSL, look at the length and quality of the customer's own pair. On DOCSIS, look at the number of active homes on the shared segment.

<!-- section: passive-optical | objectives: 1.1.2 -->
## xPON: one fiber shared by passive splitters

A **passive optical network** (PON) brings fiber to many customers without powered equipment between the provider's building and the homes:

```text
                            +--- ONT, home 1
 OLT ------ fiber ------ splitter --- ONT, home 2
 (provider)              (no power)
                            +--- ONT, home 3
```

- The **OLT** (optical line terminal) is the provider's side. It controls the whole tree.
- The **splitter** divides the light. It needs no electricity, hence "passive".
- The **ONT** or **ONU** (optical network terminal or unit) is the customer's side.

The two directions work differently:

| Direction | How the fiber is shared |
| --- | --- |
| Downstream, toward the homes | The OLT transmits once and every ONT receives the light; each ONT keeps only the traffic addressed to it |
| Upstream, toward the provider | The ONTs would collide, so the OLT gives each one a **time slot** |

"xPON" covers several standards: GPON from the ITU-T, EPON from the IEEE, and XGS-PON, a faster and symmetric successor of GPON.

The OLT is traditionally a separate chassis. Cisco's **Routed PON** replaces it with a pluggable module in a router port, so the access router is also the OLT.

> **Exam trap.** PON isn't a private fiber for each customer. The fiber between the OLT and the splitter is shared, as the cable segment of DOCSIS is.

<!-- section: tdm-dwdm | objectives: 1.1.2 -->
## TDM and DWDM: sharing time, sharing colors

**TDM** (time-division multiplexing) gives each circuit a fixed time slot that returns at regular intervals. T1 and E1 lines, and the larger SONET and SDH systems, work this way. The circuit has a constant rate and a very regular delay. But a slot stays reserved when its owner has nothing to send, while a packet network fills these silences with other traffic.

TDM customers still exist, for example power companies and railways with old control equipment. A provider that wants only one network carries their bit stream inside packets, over a pseudowire: this is **circuit emulation**. The receiving side must rebuild the exact clock of the circuit.

**DWDM** (dense wavelength-division multiplexing) sends many signals on one fiber, each on its own wavelength, or color of light. The signals don't share a rate: each wavelength is an independent channel. The ITU-T defines the grid of these channels (G.694.1).

| Element | Role |
| --- | --- |
| Transponder | Receives an ordinary "gray" optical signal, for example from a router, and sends it on a precise "colored" wavelength |
| Muxponder | Does the same after grouping several gray signals into one wavelength, with TDM |
| Multiplexer and demultiplexer | Combine the wavelengths into one fiber, and separate them at the other end |
| Optical amplifier | Strengthens all the wavelengths together, without converting them into electrical signals |
| OADM | Adds or drops some wavelengths at a site and lets the others pass |
| ROADM | The programmable version: software changes which wavelengths are added or dropped |

A wavelength that passes through a ROADM doesn't meet a router at that site. IP sees a direct link between two distant routers. So two links that look separate in the IGP can use the same fiber, and one cut stops both.

<!-- section: transport-compared | objectives: 1.1.2 -->
## Choose the transport technology

| Fact in the stem | Technology |
| --- | --- |
| Existing telephone pair, no works in the street | xDSL |
| Existing cable television network | DOCSIS |
| New fiber to many homes, no powered equipment in the street | xPON |
| Constant rate and exact timing for an old circuit | TDM, or its emulation over packets |
| Much more capacity on an existing long-distance fiber | DWDM |

DSL, DOCSIS and PON are access technologies: they reach the customer. DWDM usually connects the provider's sites. TDM is a way of sharing that also appears inside other technologies, such as the upstream of a PON.

<!-- section: packet-core | objectives: 1.1.3 -->
## The 5G network and its packet core

A 5G system has three parts: the user equipment, the radio access network (**RAN**) with its base stations, named **gNB**, and the core. Two groups of functions in the core matter to the transport network:

| Function | Plane | Role |
| --- | --- | --- |
| AMF (access and mobility management) | Control | Registers the phone and follows it from cell to cell |
| SMF (session management) | Control | Creates the sessions and chooses how the UPF handles them |
| UPF (user plane function) | User | Forwards the user's packets toward the Internet or another data network |

Between the gNB and the UPF, the user's packets travel in a tunnel, GTP-U, over UDP and IP. The routers of the provider see IP packets between a gNB and a UPF, not the phone's own addresses. So a phone can move without a routing change in the transport network.

The control functions usually stay in central data centers. The UPF can move closer to the antennas, which shortens the way of local traffic and lowers the delay: this is the basis of edge computing.

<!-- section: ran-xhaul | objectives: 1.1.3 -->
## Splitting the base station: fronthaul, midhaul, backhaul

5G can split a base station into three units:

```text
 antenna -- RU ==== fronthaul ==== DU ---- midhaul ---- CU ---- backhaul ---- core
        low physical         high physical,        upper               AMF, UPF
        layer, radio         MAC, RLC              protocol layers
```

| Segment | Connects | What the transport must give |
| --- | --- | --- |
| **Fronthaul** | Radio unit (RU) to distributed unit (DU) | The most demanding: much more bandwidth than the user data itself, very low delay, short distance, precise timing |
| **Midhaul** | DU to centralized unit (CU) | IP; less bandwidth than fronthaul, but a lower delay than backhaul |
| **Backhaul** | CU, or a complete base station, to the core | IP; the least strict delay of the three |

**xHaul** is the collective name of the three. The split lets several cells share the processing of one site.

The cut between RU and DU can be made at several places, called **split options**. In option 8, the RU keeps only the radio part, and the digitized signal travels on CPRI, a TDM interface, at a constant high rate. In option 7, the RU does a part of the physical layer: the traffic can travel as Ethernet packets, and its volume falls. The cut between DU and CU is option 2.

Two terms are often mixed:

| Term | Idea |
| --- | --- |
| **vRAN** (virtualized RAN) | The DU, the CU or both are software on general servers |
| **O-RAN** (from the O-RAN Alliance) | The interfaces between the units are open, so that an RU of one vendor works with a DU of another |

O-RAN chose one split for its open fronthaul, named **7-2x**. Its units are called O-RU, O-DU and O-CU.

> **Exam trap.** vRAN and O-RAN answer two different questions. vRAN says where the function runs. O-RAN says how the units speak to each other. A network can have one without the other.

**What the routers must do.** An xHaul network is a packet network with three extra duties:

- **Timing.** Radio systems that send and receive on the same frequency in turn (TDD) need all the cells to agree on the time. **PTP** (IEEE 1588) distributes phase and time. **Synchronous Ethernet** distributes only the frequency, through the physical link. With full timing support (G.8275.1), every router on the way takes part in PTP.
- **Priority.** Fronthaul frames can't wait behind other traffic, so QoS places them first (chapter 49).
- **Separate paths.** Segment routing can keep delay-sensitive traffic on a fast path beside ordinary traffic. EVPN offers the Layer 2 service that frames need, and L3VPN the Layer 3 service for IP.

> **Exam tip.** Frequency and phase aren't the same thing. Two clocks can tick at the same speed and still show different times. If the stem speaks of phase or time of day, Synchronous Ethernet alone isn't enough.

<!-- section: routed-optical | objectives: 1.1.4 -->
## Routed optical networking

In a traditional network, the layers live apart: routers on top, sometimes an optical switching layer (OTN), then DWDM with transponders and ROADMs. Each layer has its own management, planning and protection.

**Routed optical networking** joins them. The key piece is the **digital coherent optic**, a pluggable module of the ZR or ZR+ type. It sits in a router port and creates the colored wavelength itself.

| | Layered network | Routed optical network |
| --- | --- | --- |
| Colored wavelength created by | An external transponder | The pluggable module in the router |
| Traffic in transit at a site | Can pass optically through a ROADM | Goes through the router, which switches at Layer 3 |
| Protection | In each layer | Mainly in the IP layer |
| Private line customers | OTN or DWDM equipment | **Private line emulation** (PLE): the bit stream crosses the packet network, on circuit-style segment routing paths |
| Management | Separate for IP and optics | Common planning and automation |

The gains are fewer devices, less power and less space. The conditions are routers with enough capacity for the transit traffic, and a fiber path that suits the reach of the optics.

> **Exam trap.** Routed optical networking removes the transponder, not DWDM. The routers still use wavelengths, on dark fiber or on a simplified DWDM line with multiplexers and amplifiers. It can also work with existing ROADMs.

<!-- section: key-points -->
## Key points

- xDSL uses a private copper pair, and distance limits it. DOCSIS shares a coaxial segment between the homes.
- PON: OLT, passive splitter, ONT. Downstream reaches everyone, upstream uses time slots.
- TDM reserves time slots; DWDM separates wavelengths on one fiber.
- A transponder turns a gray signal into a colored one; a ROADM adds or drops wavelengths by software.
- Fronthaul: RU to DU. Midhaul: DU to CU. Backhaul: CU to core. Fronthaul is the strictest.
- vRAN is software on servers; O-RAN is open interfaces, with split 7-2x for the fronthaul.
- PTP gives phase and time, Synchronous Ethernet only frequency.
- Routed optical networking puts coherent optics in the router and removes the external transponder.
