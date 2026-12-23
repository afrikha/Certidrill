A signal that leaves an access point (AP) with 100 mW can reach the client a billion times weaker, and Wi-Fi still works. What matters is why the signal loses strength: distance, walls, metal, people. This chapter describes what happens to a radio wave between two antennas, and how to recognize each phenomenon from a symptom. The calculations with decibels are in chapter 12, noise and interference in chapter 14, antennas in chapter 15.

<!-- section: waves | objectives: 1.1.1 -->
## Frequency, wavelength and amplitude

Three words describe a radio wave:

- **Frequency**: the number of cycles per second, in hertz. Wi-Fi uses the 2.4, 5 and 6 GHz bands.
- **Wavelength**: the distance that the wave travels during one cycle. It is the speed of light divided by the frequency, so a higher frequency has a shorter wavelength.
- **Amplitude**: the height of the wave, in other words its strength. Losses reduce the amplitude. They don't change the frequency.

| Channel frequency | Wavelength |
| --- | --- |
| 2.437 GHz (channel 6) | 12.3 cm |
| 5.5 GHz (channel 100) | 5.5 cm |
| 6.5 GHz | 4.6 cm |

The effect of an object depends on its size compared with the wave: a large flat wall reflects it, while leaves, a mesh or a rough surface scatter it.

**Phase** is the position of the wave in its cycle. Two copies of the same signal that arrive in phase add up. Two copies that arrive in opposite phase cancel each other. This is the key to multipath, later in this chapter.

<!-- section: free-space-path-loss | objectives: 1.1.1 -->
## Free space path loss

A wave spreads as it travels. The same energy covers a larger and larger surface, so an antenna of a given size collects less and less of it. This is **free space path loss** (FSPL). It needs no obstacle: it exists in an empty field.

The ITU gives this formula, with the frequency in MHz and the distance in km:

```text
FSPL (dB) = 32.4 + 20 log10(frequency) + 20 log10(distance)
```

Two behaviours matter more than the formula:

1. **Each time the distance doubles, the loss grows by 6 dB**, on every band.
2. **A higher frequency loses more from the start.** Cisco's best practices give about 2 dB more at 6 GHz than at 5 GHz in the first meter. After that, the 6 dB rule applies in the same way to both.

| Distance | 2.437 GHz | 5.5 GHz | 6.5 GHz |
| --- | --- | --- | --- |
| 1 m | 40 dB | 47 dB | 49 dB |
| 10 m | 60 dB | 67 dB | 69 dB |
| 20 m | 66 dB | 73 dB | 75 dB |
| 40 m | 72 dB | 79 dB | 81 dB |
| 80 m | 78 dB | 85 dB | 87 dB |

Down a column, each doubling from 10 m adds 6 dB. Across a row, the gap between two bands is the same at every distance. Two consequences:

- At the same power, a 6 GHz cell is smaller than a 5 GHz cell, and both are smaller than a 2.4 GHz cell.
- Going from 1 m to 2 m costs 6 dB, and so does going from 40 m to 80 m: far from the antenna, one more meter changes almost nothing.

> **Exam trap.** Free space path loss isn't absorption. The energy isn't destroyed; it is spread out. An option that explains the loss in an open field by "absorption" is wrong.

<!-- section: obstacles | objectives: 1.1.1 -->
## What obstacles do to the wave

**Attenuation** is any loss of strength, whatever the cause. Five phenomena matter:

| Phenomenon | What happens | Typical places |
| --- | --- | --- |
| **Absorption** | The material takes energy from the wave and turns it into heat; the rest goes through, weaker | Concrete, brick, water, stored liquids, human bodies |
| **Reflection** | The wave bounces off a large, smooth surface and leaves in another direction | Metal doors, elevators, shelves, coated glass |
| **Refraction** | The wave changes direction when it passes from one medium to another of different density | Glass, layers of air on long outdoor links |
| **Diffraction** | The wave bends around the edge of an obstacle; a weaker signal reaches the area behind it | Corners, pillars, the edge of a building or a hill |
| **Scattering** | The wave breaks into many weak reflections in many directions | Rough walls, foliage, wire mesh, dust |

Real objects do several things at once: a coated window reflects a part of the wave, absorbs a part and lets the rest through.

Cisco's RF reference guide gives typical losses for one wall:

| Material | Typical loss |
| --- | --- |
| Drywall | 3 dB |
| Brick | 10 dB |
| Concrete | 12 dB |

The real loss depends on metal, moisture and thickness: only a site survey proves it. Walls also attenuate higher frequencies more: a room that receives 2.4 GHz through two walls can have no usable 6 GHz.

Losses in dB simply add up. One brick wall and two drywalls cost 10 + 3 + 3 = 16 dB, on top of the free space path loss. Two concrete walls cost 24 dB, as much as doubling the distance four times in free space.

**People are obstacles.** Cisco's voice design guide counts about 5 dB for the head and body of a user, and 9 dB for a phone held against the head with the hand over the antenna. A lecture hall that was surveyed empty behaves differently when it is full. A ceiling AP keeps a clearer path over the crowd than a wall AP.

> **Exam trap.** Reflection, refraction and diffraction all change the direction of the wave. Look at the verb: it *bounces off* a surface (reflection), it *bends while going through* a material (refraction), it *bends around* an edge (diffraction).

<!-- section: multipath | objectives: 1.1.1 -->
## Multipath

Indoors, the receiver never gets one single wave. It gets the direct wave and several copies that were reflected, diffracted or scattered on the way. This is **multipath**. Each copy travels a longer path, so it arrives later, weaker and with another phase.

The copies combine at the antenna:

| Copies arrive | Effect | Name in Cisco's guide |
| --- | --- | --- |
| In phase | The signal is stronger than with one path alone | Increased signal amplitude |
| Partly out of phase | The signal is weaker | Decreased signal amplitude |
| In exactly opposite phase, with similar strength | The signal disappears at this point: a **null** | Signal nulling |

A null is a very small area. A few centimeters are enough to leave it: a laptop with no connection at one place on a desk can work a hand's width away. Another channel, with another wavelength, moves the null.

Multipath also causes a second problem, in time. The **delay spread** is the time between the arrival of the main signal and the arrival of the last important copy. When it is too long, a late copy of one symbol arrives during the next symbol. The symbols overlap, the receiver can't read them (**data corruption**), and the frame must be sent again.

> **Exam trap.** Multipath can give a **high signal strength with poor quality**. If a stem shows a strong RSSI, a normal noise floor, many retries and a place full of metal, the cause is multipath. More transmit power doesn't help: the reflections become stronger too.

What the equipment does about it:

- **Antenna diversity**: two antennas for the same radio, close to each other, cover the same area. The radio uses the one that receives better. A null on one antenna is rarely a null on the other.
- **OFDM**: data is spread over many slow subcarriers. Long symbols, with a guard interval between them, tolerate late copies.
- **Maximal ratio combining (MRC)**: the receiver combines the signals of all its antennas and obtains a better SNR.
- **MIMO**: since 802.11n, different data streams travel at the same time over different paths. Multipath, an enemy of older radios, helps to separate the streams. See chapter 22.

Diversity antennas must cover the **same** area: two antennas of one radio that point at two different rooms aren't diversity.

<!-- section: indoor-outdoor | objectives: 1.1.1 -->
## Indoors, corridors and outdoor links

Real buildings don't follow the 6 dB rule exactly. An ITU recommendation for indoor planning describes how fast the loss grows with distance:

| Environment | Loss when the distance doubles | Reason |
| --- | --- | --- |
| Line of sight, large open rooms | About 6 dB | Free space behaviour |
| Corridors, long aisles | A little less than 6 dB | The walls guide the energy along the corridor |
| Offices in general | About 9 dB | Partitions, furniture and people |
| Paths through walls and around obstacles | Up to about 12 dB | Several losses add up |

The corridor line explains a classic mistake. APs in a row along a hallway hear each other very well, while the rooms behind the walls receive little. The result is co-channel interference in the hallway and weak coverage where people work.

On outdoor links, one more notion counts. The **Fresnel zone** is an ellipse around the straight line between two antennas. Seeing the other antenna isn't enough: trees or roofs inside this zone weaken the link. The best is no obstacle at all; Cisco's guides say that a link can still work when 60 to 70 % of the zone is free. The zone is widest in the middle of the path, and it grows with distance and with wavelength. For one mile, its largest radius is about 15 feet at 5.8 GHz and 23 feet at 2.4 GHz.

Rain, fog and snow cost little on a stable link. They matter when the link has no margin.

> **Exam tip.** "The two buildings can see each other, but the link became unstable when the trees grew" is a Fresnel zone question. The answer is to raise the antennas or clear the path.

<!-- section: symptoms | objectives: 1.1.1 -->
## From the symptom to the phenomenon

A logistics company moves its scanners to 5 GHz. All its APs radiate the same power, and the survey reports:

```text
Zone  Observation                                          RSSI
A     Empty hall, 40 m from the AP, nothing in between     -62 dBm
B     Aisle of bottled water, 15 m from the AP             -79 dBm
C     Metal racks on all sides, 10 m, many retries         -52 dBm
D     Behind a concrete pillar, 12 m from the AP           -71 dBm
```

- **Zone A** is only far away: free space path loss.
- **Zone B** is closer but much weaker: the water absorbs the signal.
- **Zone C** has the best level and the worst quality: metal reflects, so multipath is the likely cause.
- **Zone D** has no direct path. What arrives comes around the edges of the pillar (diffraction) and from reflections.

The remedy differs each time. Zone B needs an access point in the aisle, not a stronger one outside it. Zone C needs another antenna position, or a directional antenna that lights fewer metal surfaces. Zone D needs coverage from another angle.

| Words in the stem | Think of |
| --- | --- |
| "open field", "twice as far", "no obstacle" | Free space path loss |
| "elevator", "metal cabinet" | Reflection |
| "aquarium", "crowd", "concrete", "weaker after the wall" | Absorption |
| "behind the corner", "shadow of a pillar" | Diffraction |
| "foliage", "wire mesh", "rough surface" | Scattering |
| "strong signal but many retries", "works a few centimeters away" | Multipath |

<!-- section: key-points -->
## Key points

- A higher frequency has a shorter wavelength, a higher path loss and more loss through walls.
- Doubling the distance costs 6 dB in free space on every band, and about 9 dB in a typical office.
- Free space path loss is spreading; absorption is energy lost in a material.
- Reflection bounces, refraction bends through, diffraction bends around, scattering breaks the wave up.
- Typical walls: drywall 3 dB, brick 10 dB, concrete 12 dB. Losses in dB add up, and bodies count.
- Multipath raises, lowers or cancels the signal (null), and creates a delay spread that makes symbols overlap: a strong signal can be a bad one.
- Diversity, OFDM, MRC and MIMO fight multipath or use it; more power doesn't.
- Outdoors, a clear view isn't enough: the Fresnel zone must be mostly free.
