An antenna adds no power. It decides where the power goes. This chapter explains gain, beamwidth, polarization and the coverage patterns of the antennas used with access points (APs), then how to choose and mount one. The arithmetic of dBi and EIRP is in chapter 12, and the legal limits are in chapter 21.

<!-- section: gain | objectives: 1.4.1 -->
## Gain: the same energy, another shape

Cisco describes an antenna with three properties: **gain**, **direction** and **polarization**.

The reference is the **isotropic antenna**. It is a theoretical point that radiates equally in all directions, like a perfect sphere. Its gain is 0 dBi. A real antenna takes energy from some directions and sends it to others. **Gain** says how much stronger the signal is in the best direction, compared with the reference.

Two units exist:

| Unit | Compared with | Relation |
| --- | --- | --- |
| **dBi** | Isotropic antenna | Used in EIRP calculations and by the US regulator |
| **dBd** | Half-wave dipole | 0 dBd = 2.14 dBi |

Gain is **passive** and works **in both directions**. The antenna concentrates the signal that the AP sends, and it also collects more of the signal that comes from clients in the same direction. This is a real difference with transmit power:

| Change | Client hears the AP | AP hears the client |
| --- | --- | --- |
| +3 dB of transmit power on the AP | Better | No change |
| +3 dB of antenna gain on the AP, client in the main beam | Better | Better |

> **Exam trap.** "A 9 dBi antenna amplifies the signal" is wrong. It focuses the signal. What it gains in one direction, it loses in the others.

> **Exam trap.** An antenna of 11 dBd isn't weaker than one of 12 dBi. Convert first: 11 dBd = 13.14 dBi.

<!-- section: antenna-types | objectives: 1.4.1 -->
## Types of antennas

| Type | Pattern | Typical use |
| --- | --- | --- |
| **Omnidirectional** (dipole, internal antennas of most indoor APs) | 360 degrees in the horizontal plane | AP in the middle of its area |
| **Patch** | One side, a wide cone, sometimes almost a half sphere | Wall of a room, corridor, high ceiling pointing down |
| **Sector** | One side, more focused than a patch, longer reach | Outdoor area, stadium stand |
| **Yagi** | One direction, narrow | Long corridor, outdoor link |
| **Parabolic dish** | One direction, very narrow | Long point-to-point link, needs precise aiming |

The words describe the **horizontal** view. An omnidirectional antenna is not isotropic: a vertical dipole covers 360 degrees around it, but only about 75 degrees in the vertical plane. Its pattern looks like a doughnut, with very little signal directly above and below the antenna.

Gain is usually different in each band. One outdoor omnidirectional antenna from Cisco has 4 dBi in 2.4 GHz and 8 dBi in 5 and 6 GHz. Always read the value of the band that you plan.

<!-- section: beamwidth-patterns | objectives: 1.4.1 -->
## Beamwidth and pattern charts

A data sheet shows two charts:

- The **azimuth** chart is the view from above: the horizontal plane.
- The **elevation** chart is the view from the side: the vertical plane.

This is true for an antenna in its normal position. If you turn the antenna, the two planes turn with it.

**Beamwidth** is the angle of the main lobe between its two **half-power points**, where the signal is 3 dB below the maximum. A beamwidth of 60 degrees means 30 degrees on each side of the axis. The signal doesn't stop there: it is only 3 dB weaker at the edge, and falls faster outside.

More gain means a narrower beam. For an omnidirectional antenna, the horizontal plane is already full, so gain can only come from the **vertical** plane:

| Antenna (Cisco examples) | Gain | Horizontal beamwidth | Vertical beamwidth |
| --- | --- | --- | --- |
| Dipole | 2.14 dBi | 360 degrees | 75 degrees |
| Dual-band omnidirectional, in 2.4 GHz | 4 dBi | 360 degrees | 30 degrees |
| Omnidirectional, 5 GHz | 8 dBi | 360 degrees | 16 degrees |
| Patch, 5 GHz | 14 dBi | 25 degrees | 29 degrees |

The doughnut becomes a thin disc. The signal reaches farther toward the horizon, but there is less of it below. An omnidirectional antenna with high gain on a high mast can miss the clients standing at its foot. Cisco also notes that omnidirectional antennas with high gain tend to have more **nulls**, which are directions with almost no signal.

The **front-to-back ratio** compares the main direction with the opposite one. With 25 dB, the signal behind the antenna is 25 dB weaker than in front. A high value is useful when another AP on the same channel is behind the wall. **Side lobes** are smaller beams beside the main one.

```text
Antenna: directional patch          5 GHz
Gain                                 9 dBi
Azimuth beamwidth (3 dB)             60 degrees
Elevation beamwidth (3 dB)           30 degrees
Front-to-back ratio                  25 dB

On the axis                          9 dBi
30 degrees to the left               9 - 3  =   6 dBi
Directly behind                      9 - 25 = -16 dBi
```

> **Exam trap.** The edge of the beamwidth isn't the edge of the coverage. It is the point where the gain is 3 dB lower, so half the power.

> **Exam tip.** To compare two omnidirectional antennas, look at the elevation chart. In azimuth, both show a circle.

<!-- section: footprint | objectives: 1.4.1 -->
## Estimate the footprint on the floor

A simple triangle links the beamwidth, the height and the width of the zone inside the 3 dB beam. For an antenna that points straight down:

```text
width = 2 x distance x tan(beamwidth / 2)

Antenna at 8 m, devices at 1 m  ->  distance 7 m
Beamwidth 60 degrees            ->  2 x 7 x tan(30) = 8.1 m
Beamwidth 90 degrees            ->  2 x 7 x tan(45) = 14.0 m
```

The same patch at 4 m from the devices, with 60 degrees, covers 4.6 m. Two lessons follow:

- The higher the antenna, the wider the footprint. A narrow beam keeps the cell small when the ceiling is high.
- In a dense place, a small footprint is an advantage: more APs can share the channels without hearing each other.

The result is only geometry. The level at the edge also depends on power, distance and obstacles, so a survey must confirm it.

<!-- section: polarization-mimo | objectives: 1.4.1 -->
## Polarization, diversity and MIMO

**Polarization** is the orientation of the electric field of the wave: **vertical**, **horizontal** or circular. A vertical dipole sends a wave with vertical polarization, and most omnidirectional antennas are vertical by default.

Both ends of a link should use the **same polarization**. If one antenna is turned by 90 degrees, the receiver loses part of the signal. The effect is strong on an outdoor link between two fixed antennas with a clear view. Indoors, reflections change the polarization of the waves, and users hold phones at any angle, so it matters less.

Two point-to-point links side by side can use opposite polarizations, vertical on one and horizontal on the other. Each link then receives less of its neighbor.

Many antennas are **polarization-diverse**: one housing contains vertical and horizontal elements. Modern APs use several radio chains, and each chain needs its own element:

- **MIMO** sends or receives with several antennas (chapter 22). A radio with four chains needs an antenna with four elements for its band, or four separate antennas.
- With **maximal ratio combining (MRC)**, the AP combines what its antennas receive. Four receive antennas can give about 6 dB: 10 x log10(4). This helps the AP to hear weak clients.

All the elements of one radio must cover **the same area**. They work together on one cell. One antenna in the corridor and the other in the meeting room isn't a way to cover two rooms: each room would receive only a part of the chains. The two antennas of a diversity pair (chapter 11) also need the same type and the same gain.

> **Exam trap.** On an outdoor bridge, distance and gain are right but the signal is much lower than calculated. Check the alignment and the polarization at both ends before you raise the power.

<!-- section: choose-mount | objectives: 1.4.1 -->
## Choose and mount an antenna

| Requirement | Choice |
| --- | --- |
| Open office, ceiling at 3 m | Internal omnidirectional antennas, AP flat under the ceiling |
| AP must be on the wall of a classroom | Patch facing the room: about 180 degrees, less signal to the neighbor |
| Warehouse with tall racks | Patch aimed along the aisle, or low-gain omnidirectional antenna above it |
| Very high ceiling | Directional antenna pointing down, or a lower mounting point |
| Stadium stand | Narrow directional antenna for each block of seats |
| Link between two buildings | Two directional antennas aimed at each other, same polarization |

Rules that come back in the Cisco deployment guides:

- **Height.** A usual distance between the AP and its users is 10 to 15 feet (about 3 to 4.5 m). Above 18 feet (5.5 m), Cisco asks you to test the connection during installation.
- **Orientation.** Internal antennas are designed for one position. An indoor AP made for the ceiling radiates down and around. On a wall, its pattern turns by 90 degrees, and part of the signal goes to the floors above and below. Cisco's 9120 guide advises against it without a right-angle mount; Meraki accepts it, if you check the coverage charts first.
- **Tilt.** Tilt a directional antenna on a wall toward the floor, but not straight down: its range would be short.
- **Metal.** A metal object close to the antenna changes its pattern. Keep ducts, cable trays and metal tiles away.
- **Stock.** In a warehouse, survey when the shelves are full. Goods absorb and reflect the signal.
- **Spacing.** Keep APs with internal antennas at least 2 m apart.

A worked choice: a warehouse has racks 9 m high and aisles 40 m long. The first design has one omnidirectional antenna with 8 dBi at 10 m above each aisle. On the floor, the signal is weak under the antenna and strong in the neighboring aisles, over the racks. The antenna sends its energy toward the horizon, where there is no client. A patch at the end of the aisle, aimed along it, puts the energy where the scanners are.

> **Exam trap.** "More gain" isn't an answer to weak signal directly below an omnidirectional antenna. More gain makes the disc thinner and the problem worse.

<!-- section: external-antennas | objectives: 1.4.1 -->
## External antennas, cables and rules

An AP with external antennas gives more choice, and more ways to make a mistake:

- **Cable loss.** Loss grows with length and with frequency. For one 50-foot cable, Cisco lists 3.4 dB in 2.4 GHz and 5.75 dB at 5.8 GHz. A long cable can remove the whole benefit of the antenna. Keep the cable short, and move the AP instead.
- **Power limit.** A higher gain raises the EIRP. The transmit power may have to go down so that the total stays legal in the country.
- **Certified models.** Use the antennas that are certified for the AP. With others, compliance becomes the customer's responsibility.
- **6 GHz.** In the United States, a low-power indoor AP must have a permanently attached antenna. External antennas in 6 GHz need standard power, with frequency coordination (chapter 21).
- **Every port.** Connect all the ports that the radio uses. A missing antenna removes a chain, which lowers MIMO and MRC performance.
- **Declared gain.** A **self-identifying antenna** gives its gain to an AP that supports this function, and nothing has to be configured. For the others, declare the gain. A wrong value can put the EIRP above the limit. On the Meraki dashboard, select the installed antenna model. On a Catalyst 9800, the unit is 0.5 dBi, from 0 to 40, so 16 means 8 dBi:

```text
WLC-1# ap name AP1 dot11 5ghz slot 1 antenna ext-ant-gain 16
```

<!-- section: key-points -->
## Key points

- An antenna focuses energy; it creates none. Gain helps both transmission and reception.
- dBi compares with an isotropic antenna, dBd with a dipole: dBi = dBd + 2.14.
- Azimuth: view from above. Elevation: view from the side.
- Beamwidth is measured between the points at -3 dB.
- More gain means a narrower beam. For an omnidirectional antenna, the vertical beam gets thinner and the area just below gets worse.
- Match the polarization at both ends of a link.
- The elements of one radio cover the same area.
- Patch or sector for one side, dish or Yagi for a link, omnidirectional for the middle of an area.
