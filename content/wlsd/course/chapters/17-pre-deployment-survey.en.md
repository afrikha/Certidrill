The model of a distribution center promises 24 access points. Cabling at 9 m, with a lift and night work, costs more than the equipment. Before the customer signs, an engineer raises **one** access point to the planned position, walks through the aisles and compares. This is the pre-deployment survey, often called **AP on a stick**. This chapter covers what it decides, how to prepare the temporary access point, when to listen and when to connect, how to walk, and how to read the difference between a prediction and a measurement. The installed network belongs to chapter 18.

<!-- section: purpose | objectives: 1.4.1 -->
## What this survey decides

It answers three questions before the money is spent: does the signal travel as predicted, does the antenna cover the intended area, and are the number and the positions right?

| Situation | Is it worth it? |
| --- | --- |
| Voice while walking, medical or production devices | Yes: the cost of a failure is high |
| High ceilings, racks, directional antennas | Yes: the model is least certain there |
| Old building, unknown walls, wrong plans | Yes |
| Expensive installation: lifts, asbestos, night work | Yes: each wrong position costs a second installation |
| Forty identical shops | One or two typical shops, then the model corrected by the results |
| Building not yet built | Impossible: model now, survey when the walls and racks are in place |

It can check the positions that a model proposes. Hamina also presents it as an alternative to a model: one access point moves from place to place, and the measured cells form the design.

<!-- section: preparation | objectives: 1.4.1 -->
## Before the walk

Cisco's survey guides ask for the same preparation:

1. **Requirements**: applications, client devices, their minimum signal, SNR and transmit power.
2. **Diagram** of the site: likely obstacles, scale checked.
3. **Visual inspection**: metal racks, elevators, ducts, possible mounting points, cable paths.
4. **Areas**: the ones that people use a lot, the ones that they don't use, the difficult ones, unexpected walking routes such as a tunnel or an outdoor passage.
5. **Preliminary positions**, with power, network access, cell overlap and channels in mind.
6. **Spectrum analysis** (chapter 15).

Also prepare the conditions of the day. Doors closed (Cisco's guide asks for it), racks filled with a representative stock, access to locked rooms, safety rules around forklifts.

> **Exam trap.** The survey is technically perfect, but it was done before the racks were delivered. Its result describes an empty hall. The next step is to survey again with the stock, not to order the access points.

<!-- section: survey-ap | objectives: 1.4.1 -->
## The survey access point: the same as the final one

The survey tests a design, so the temporary access point must **be** the design.

| Setting | Rule | If you ignore it |
| --- | --- | --- |
| Model | The one that will be installed | Another model has another range and antenna pattern |
| Antenna | Same type, same orientation | An omnidirectional test proves nothing for a directional design |
| Height and mounting | Planned height, ceiling or wall as planned | At 2 m, the racks hide what a position at 9 m would see |
| Power | Planned power, **never above what the clients can transmit** | Cells that are too large, with an uplink that doesn't follow |
| Band, channel width | Those of the design | SNR and rates that will not exist |
| Power source | Enough watts for all the radios | Radios reduced or off during the test (chapter 21) |

**The power trap in numbers.** The final design uses 14 dBm. The engineer leaves the test access point at 20 dBm and marks the edge of the cell where the device shows -67 dBm.

```text
Measured at 20 dBm, at the marked edge      -67 dBm
Production at 14 dBm, same place             -67 - 6 = -73 dBm
Correction in free space                     6 dB = half the distance
```

Every position in this design is too far from the next one. The survey must be corrected or repeated.

**An access point without a controller.** The Catalyst 9136 introduced a **site survey mode**, which later models such as the CW9176 also have. The access point works alone, broadcasts a survey SSID, gives addresses to the clients, and has its own web page for channel, width, power, SSID and data rates. It can run on a battery. The CW9176 guide adds a condition: the access point must have joined a Catalyst 9800 at least once, and it keeps the country code received there. Straight from its box, it can't enter this mode. Prepare it in the office, with a controller set for the country of the site. Meraki access points have an equivalent mode.

> **Exam trap.** In 6 GHz in the United States, standard power requires the approval of an AFC system. Meraki's documentation says that a rig on battery isn't a fixed installation: it must not be used to represent the final standard power performance. Site survey mode can only check there the satellite reception that standard power needs.

<!-- section: passive-active | objectives: 1.4.1 -->
## Passive or active: listen or connect

| | Passive survey | Active survey |
| --- | --- | --- |
| The device | Listens only, associates with nothing | Associates and exchanges data |
| Measures | Signal of every access point heard, noise, neighbors, rogues | Real rates, retransmissions, loss, delay, throughput, roaming |
| Misses | The **uplink**, the limits of the data rates, retransmissions | The access points that it isn't connected to |
| One walk gives | The whole radio environment | The behavior of **one** client |
| Use before deployment | Cell shape, wall losses, channels in use | Proof with the real phone or scanner |

An active survey has two methods:

- **BSSID method**: the client is locked to one radio and can't roam. It follows this cell to its limit: the natural choice with one temporary access point.
- **SSID method**: the client roams between the access points of the SSID. It shows roaming, so it is used mostly after deployment (chapter 18).

A passive survey gives the map. A short active test at the critical points, with the customer's **own device**, shows whether this device can work there. If several models exist, use the weakest one.

**The survey device isn't the client.** Cisco's guide warns that an adapter with a better receiver than the clients' gives inaccurate results. Measure both at the same spot:

```text
Same point, same moment     survey device -61 dBm     scanner -66 dBm
Offset                      5 dB
Requirement on the scanner  -67 dBm  ->  threshold on the survey device: -62 dBm
```

A map drawn at -67 dBm with the survey device would accept places where the scanner sees -72 dBm.

> **Exam trap.** "The passive survey shows -65 dBm everywhere, so voice will work" forgets the uplink. With 14 dBm at the access point, 11 dBm at the phone and the same path, the access point hears the phone 3 dB lower, at -68 dBm.

<!-- section: walk | objectives: 1.4.1 -->
## Walking the cell

1. Place the access point at the first planned position. An outer corner or a difficult zone is a good start: the rest depends on it.
2. Walk where people walk, at a steady pace, with the device at the height of the clients. Don't draw a path through a wall.
3. Measure **both sides** of walls and racks.
4. Find the edge required by the design, for example -67 dBm for voice.
5. Continue beyond it. Hamina's guide stops when the signal comes close to -82 dBm. The area beyond the edge isn't coverage, but it shows how far the channel is heard, which helps to plan its reuse.
6. Record position, height, orientation, channel, power and a photo.
7. Move the access point so that the next cell overlaps the first. For voice, Cisco's current phone guide asks for 15 to 20 %. Then repeat.

| Way of measuring | Suits |
| --- | --- |
| Point by point, standing still | Small rooms, crowded or dangerous places. Few data |
| Continuous walk | Large areas, long aisles. Many data, if every stop and turn is marked |

Paths that are too far apart leave gaps, which the tool fills with estimates. A smooth heat map can therefore hide an aisle where nobody walked. Ask to see the **path** together with the colors.

> **Exam tip.** To check a survey file, look at four things before the colors: the path, the power of the access point, the device used, the date with the state of the building.

<!-- section: compare | objectives: 1.4.1 -->
## Reading the difference between model and measurement

Back to the distribution center. The model gave each row of racks a loss of 4 dB. The access point is at 9 m with its directional antenna, 14 dBm, above one aisle:

```text
Point                            Predicted   Measured   Difference
P1  same aisle, 10 m             -52 dBm     -53 dBm     -1 dB
P2  same aisle, 30 m             -61 dBm     -62 dBm     -1 dB
P3  next aisle, 1 row, 15 m      -60 dBm     -69 dBm     -9 dB
P4  third aisle, 2 rows, 20 m    -66 dBm     -84 dBm    -18 dB
```

- P1 and P2 agree within 1 dB: model, antenna, height and power are right.
- The error is 9 dB **per row crossed**. One row costs 4 + 9 = 13 dB, not 4.
- The next aisle misses -67 dBm by 2 dB, before any correction for the scanner.

The conclusion isn't "add power". It is: correct the loss of the rows to 13 dB, calculate again, and expect one line of access points per aisle instead of one for two. The 24 access points of the budget are no longer enough, and nobody has pulled a cable yet.

| Pattern of the differences | Likely cause |
| --- | --- |
| Same difference everywhere | Power, antenna or measuring device different from the model |
| Difference only behind one material | Loss of this material |
| Difference that grows with distance | Scale, or a building denser than the model |
| Good signal, poor active test | Interference, retries, or the client itself |

<!-- section: limits-deliverable | objectives: 1.4.1 -->
## What it can't prove, and what it delivers

One temporary access point can't show the co-channel interference between the final cells, the load of the real users, the work of RRM or the roaming between all the access points. That is the task of the post-deployment survey. A perfect pre-deployment survey never replaces it.

The report contains the final positions with height and orientation, the model and antenna, the power and channels used, the measured edges and wall losses, the device and its offset, the state of the building, the differences from the model, and the zones that nobody could enter. With it, an installer who never saw the site can mount the design.

<!-- section: key-points -->
## Key points

- The survey tests the design on site before cabling: propagation, antenna, number and positions.
- Same model, antenna, height, band and power as the final design. Power never above what the clients can send.
- Site survey mode works without a controller, but the access point must have joined a 9800 once.
- Passive: every access point, no uplink, no retransmissions. Active: real behavior of one client.
- BSSID method: one cell, no roaming. SSID method: roaming, mostly after deployment.
- Correct the threshold by the offset between the survey device and the real client.
- Measure both sides of obstacles, past the cell edge, with doors and stock as in normal operation.
- Constant difference: power or antenna. Difference behind a material: its loss. Difference that grows with distance: scale.
- Installed network, load and roaming: only the post-deployment survey proves them.
