A clinic changes nothing but one wall: a partition that everybody calls drywall contains old concrete. On the plan, one access point covers four rooms. In the building, it covers two. **Attenuation** is the loss of signal in a material, in dB. This chapter turns it into design decisions: how many walls a cell can cross, how to measure one, how to treat stock and people. WLCOR covers absorption, reflection and free space path loss. Chapter 16 puts these losses in a model.

<!-- section: wall-budget | objectives: 1.2.1 -->
## The wall budget: how many walls a cell can cross

How many dB may the building take before the requirement fails? Call the answer the **wall budget**.

The clinic needs voice at -67 dBm, in 5 GHz, on phones held against the head. The data:

```text
Access point   transmit power 14 dBm, antenna 4 dBi
Phone          transmit power 12 dBm, antenna 0 dBi
Distance       10 m, free space path loss at 5.5 GHz: 67 dB
Head and body  5 dB
Requirement    -67 dBm, at the phone and at the access point

Downlink before walls   14 + 4 - 67 + 0 - 5 = -54 dBm
Wall budget, downlink   -54 - (-67) = 13 dB
Uplink before walls     12 + 0 - 67 + 4 - 5 = -56 dBm
Wall budget, uplink     -56 - (-67) = 11 dB
```

The wall costs the same in both directions. The antenna gain also helps both. Only the transmit power differs, so the weaker transmitter, here the phone, has the smaller budget. **The design uses 11 dB, not 13.**

With the typical losses of Cisco's RF guide (drywall 3 dB, brick 10 dB, concrete 12 dB), the same access point at 10 m gives:

| Path | Walls | Downlink | Uplink | Voice? |
| --- | --- | --- | --- | --- |
| Same room | 0 dB | -54 dBm | -56 dBm | Yes |
| One drywall | 3 dB | -57 dBm | -59 dBm | Yes |
| One brick wall | 10 dB | -64 dBm | -66 dBm | Yes, with 1 dB left |
| One concrete wall | 12 dB | -66 dBm | -68 dBm | **No**: the uplink fails |
| Two brick walls | 20 dB | -74 dBm | -76 dBm | No |

In the concrete row, a coverage map of the downlink is green, and the caller's voice is still lost.

At 20 m, free space takes 6 dB more, so the uplink budget falls to 5 dB: one drywall, no more. A real building usually loses more than free space, so this is a best case. It tells you what can't work; only a measurement tells you what does.

> **Exam trap.** "Raise the power of the access point by 3 dB" repairs the downlink of the concrete room, not its uplink. The phone still transmits at 12 dBm. Move or add an access point.

<!-- section: measure-wall | objectives: 1.2.1 -->
## A typical value is a hypothesis: measure the wall

Books and tools give typical values, and they don't agree with each other: a tool can propose 5 dB for a brick wall where Cisco's guide says 10. Moisture, metal inside the wall, thickness and age change the result. Ekahau gives three examples:

- a wall that sounds hollow, taken for a drywall of 2 or 3 dB, and measured at 12 dB;
- interior glass between 1 and 3 dB, but special glass up to 16 dB;
- a floor planned with 3 access points that needed 7, because its walls were close to 16 dB.

The measurement is short:

1. Put a 5 GHz transmitter **several meters** from the wall, in line of sight. Hamina says 3 to 5 m, Ekahau at least 5 m. Closer, the level changes too fast.
2. Stay on one channel, and keep the measuring device turned toward the transmitter.
3. Measure on the near side, just in front of the wall. Take several readings and average them.
4. Do the same on the far side, just behind the wall.
5. The difference is the loss of the wall.

```text
Wall between consulting rooms    readings (dBm)     average
Near side                        -51  -52  -53      -52
Far side                         -63  -64  -65      -64
Loss                             -52 - (-64)     =  12 dB
Value assumed on the plan (drywall)                  3 dB
```

In the table of the previous section, a room "behind one drywall" is in fact a room behind concrete: its uplink fails.

You don't measure every wall. Identify the wall **types** of the building, three to five as a rule, and measure each one.

> **Exam tip.** If a stem says "the walls were assumed to be drywall" or "the plan doesn't show the materials", the missing information is the **measured attenuation** of each wall type.

<!-- section: shelves-stock | objectives: 1.2.1 -->
## Shelves and stock: dB per meter, and a building that changes

A wall is thin: you give it one loss in dB. A rack, a machine or a pile of goods is thick: the loss depends on the distance that the signal travels **inside** it. Give it a loss in **dB per meter**:

```text
Loss per meter = (near side - far side) / meters through the object

Bottled water    (-55 - (-67)) / 2 m = 6 dB/m
Boxes of paper   (-55 - (-57)) / 2 m = 1 dB/m
```

A warehouse has rows that are 2 m deep. A signal that crosses three rows loses:

| Stock | Through one row | Through three rows |
| --- | --- | --- |
| Bottled water, 6 dB/m | 12 dB | 36 dB |
| Boxes of paper, 1 dB/m | 2 dB | 6 dB |

With paper, one access point can serve several aisles. With water, each aisle is a separate room and needs its own signal (chapter 13 chooses the antenna).

Three consequences for a design:

- **The stock is an input of the design.** Ask what is stored, how high, and how the level changes during the year. A survey in empty racks describes another building. Survey with a representative stock, or keep a margin and write it down.
- **A change of stock is a change of building.** When the customer moves water into the paper zone, the design is no longer valid there.
- **The angle counts.** An access point above an aisle sees this aisle directly, and the next one through the depth of a rack.

Metal is a special case. A metal door, an elevator or a cabinet reflects the wave more than it absorbs it, so expect both a shadow behind it and reflections in front of it. Metal very close to the antenna also changes the antenna's own pattern: Cisco warns against it, and Meraki advises against mounting a survey access point next to metal or concrete walls.

> **Exam trap.** A warehouse surveyed before the goods arrive passes every test, then the scanners fail in season. The stock has changed, not the radio. More transmit power isn't the answer: the scanners must also be heard through the racks.

<!-- section: people | objectives: 1.2.1 -->
## People are a material

Cisco's design guide for large public networks says that a human body is very efficient at attenuating a radio signal, and that propagation through a crowd is always poor. Two scales matter:

| Scale | Effect | Design decision |
| --- | --- | --- |
| One user | An older Cisco voice guide counts about 5 dB for the head and body, and 9 dB for a phone against the head with the hand over the antenna | Put it in the budget of a voice design |
| A crowd | The cell shrinks when the place fills, mostly for devices at waist level, in pockets and bags | Antennas above the crowd, pointing down |

A full place and an empty place are therefore two different radio environments:

- **Empty**, nothing stops the signal: access points hear each other more, so there is more interference between cells.
- **Full**, the same signals are weaker at the seats, while the demand is at its highest.

A design for an auditorium keeps a margin for the audience, and its validation says whether the room was full or empty (chapters 18 and 28).

> **Exam trap.** A measurement of -65 dBm in an empty hall doesn't prove -65 dBm during the event. If the requirement applies to a full hall, the empty result needs a margin, or a second measurement with the audience.

<!-- section: bands-and-floors | objectives: 1.2.1 -->
## Bands and floors

**Bands.** In general, materials attenuate high frequencies more. The jump is large between 2.4 and 5 GHz, and small between 5 and 6 GHz: Cisco's RF guide calls those two similar, and planning tools add only a little to a wall at 6 GHz. Free space adds its part: at the same distance, 6.5 GHz loses about 1.5 dB more than 5.5 GHz, and 5.5 GHz about 7 dB more than 2.437 GHz.

| Situation | What to conclude |
| --- | --- |
| Coverage was proven in 2.4 GHz, the new network uses 5 GHz | The old result proves nothing: redo the budget and measure |
| 6 GHz radios replace 5 GHz radios at the same positions | Often close, but a room with 1 or 2 dB of margin fails first. Check the power allowed in the region too (chapter 12) |
| A wall was measured in 5 GHz | A tool can derive 2.4 and 6 GHz from it, if the material is chosen correctly |

**Floors.** A slab is a wall that lies flat. Signals from the floors above and below create **bleed-through**, which adds co-channel interference. Cisco's survey guide advises staggering the access points from one floor to the next, instead of placing them exactly one above the other. An atrium is a hole in the slab: treat the floors together there.

<!-- section: strong-weak-walls | objectives: 1.2.1 -->
## Strong walls, weak walls: two opposite designs

Attenuation isn't only an enemy. A wall that stops your signal also stops the interference.

| | Weak partitions (open space, about 3 dB) | Strong walls (about 12 dB and more) |
| --- | --- | --- |
| One access point serves | Several rooms | One room, perhaps two |
| Main risk | Access points on the same channel hear each other | Holes in coverage, late roaming at doors |
| Channel reuse | Difficult: distance is the only separation | Easier: the walls separate the cells |
| Position | Spread over the floor, at moderate power | Inside the rooms that need service |
| Wrong reflex | Add access points for coverage | Raise the power in the corridor |

In a hotel with concrete walls, access points in the corridor have a clear view of each other and an obstacle toward every guest. Access points in the rooms use the walls as separation.

Return to the clinic. Its walls measured 12 dB, and the uplink budget at 10 m is 11 dB. The options:

- **Raise the access point to 17 dBm.** The downlink passes, the uplink stays at -68 dBm. Rejected.
- **Change to phones that transmit at 14 dBm.** This gives 2 dB, so -66 dBm. It passes on paper, with 1 dB of margin, if the customer accepts new phones.
- **Reduce the distance to 5 m.** Free space gives back 6 dB: uplink -62 dBm through one wall. Accepted, with more access points.

Before you draw, ask the customer for five facts: the plan with its **materials**, the ceiling and shelf **heights**, the **stock** and its seasons, the number of **people** at the busiest hour, and planned **building works**.

<!-- section: key-points -->
## Key points

- Wall budget = signal before walls - required signal. Compute it in both directions, and keep the smaller one.
- Losses in dB add up: walls, body and free space.
- Typical values (drywall 3 dB, brick 10, concrete 12) start a design. Measurements of each wall type finish it.
- Measure on both sides of the wall, with the transmitter several meters away, one channel, several readings.
- Walls: dB. Racks, stock and machines: dB per meter crossed.
- The stock and the crowd change the building. Survey with a representative stock, and keep a margin for the audience.
- From 2.4 to 5 GHz, redo the budget. From 5 to 6 GHz, little changes, but thin margins disappear.
- Strong walls make coverage harder and channel reuse easier. Weak walls do the opposite.
- More access point power never repairs the uplink.
