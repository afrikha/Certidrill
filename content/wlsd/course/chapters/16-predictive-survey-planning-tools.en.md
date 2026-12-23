A company signs the lease of a building that won't be finished for eight months. It wants a budget, a number of access points and cable positions now. Nobody can walk through the floor with a measuring device, so the designer builds a **model**: plan, walls, antennas, clients. This is the **predictive survey**. It is fast and cheap, and it is exactly as good as what you put into it. This chapter covers when to use it, the data it needs, how to read its result, what it can't know, and which planning tool serves which need.

<!-- section: when | objectives: 1.6.1 -->
## When a predictive survey is the right choice

Cisco's survey guide separates three kinds of survey: passive, active and predictive. The predictive one uses software, usually without any measurement on site. The guide sees it as best in three cases: the building doesn't exist yet, a budget estimate is needed, or the roaming requirements are less strict.

| Situation | Is a model enough? |
| --- | --- |
| Building under construction, budget wanted | Yes, for the budget. Validate when the walls are up |
| Ordinary offices, known materials, data only | Often, with a site visit and a validation after installation |
| Voice for nurses who walk through a hospital | No: measure on site before you cable (chapter 17) |
| Warehouse, high ceiling, directional antennas | No: antenna, height and stock must be tested |
| Large public venue | No: for Cisco, a visit by a wireless architect is "the bare minimum" |

> **Exam trap.** A predictive survey is never the proof that a network works. An option that goes from the model to the acceptance, without a measurement on site, is wrong whenever the stem contains a performance requirement.

<!-- section: input-data | objectives: 1.6.1 -->
## The input data: what the model must receive

| Input | Why it matters | What happens if it is wrong |
| --- | --- | --- |
| Current floor plan | Positions of walls and rooms | Access points planned in rooms that no longer exist |
| **Scale** | Path loss depends on distance | Every cell on the floor has the wrong size |
| **Wall types and losses** | Subtracted at each crossing (chapter 14) | Coverage promised behind walls that stop it |
| Racks and machines | Loss per meter crossed | Aisles green on the map, dead on site |
| Ceiling height, number of floors | Distance to the client, bleed-through | Cells too large, floors that interfere |
| Access point **model and antenna**, height, tilt | The tool applies this antenna's pattern | A good map for equipment that nobody will install; an access point entered above the slab |
| Transmit power, channel width, bands | Size of the cell, SNR | Cells that the clients can't match; antenna gain counted twice if you enter the EIRP in a tool that adds the gain itself |
| Client: transmit power, height | Uplink, realistic level | A map that is true for the access point only |
| Requirements: signal, SNR, second access point, number of clients | They become the pass or fail thresholds | A colored picture without a verdict |

**The scale deserves a check.** Never set it on a door: a small error on a short object grows over the whole plan. Use the longest wall or corridor that you can measure. A worked case: a building is 100 m long, but the plan says 80 m.

```text
Two access points, 20 m apart in the model
Real distance           20 x 100 / 80      = 25 m
Extra free space loss   20 log10(25 / 20)  = 1.9 dB
Real floor area         (100 / 80)^2       = 1.56 times the model
```

The area is the bigger problem: the floor is 56 % larger than the design believes, with the same number of access points.

**Automatic help is a draft.** Tools can detect walls and scale from an image. They see a line, not a material. Confirm the scale and choose the material yourself.

> **Exam tip.** When a stem asks for the missing information before a predictive survey, look first for the scale, the wall materials, the ceiling height, the client devices and the requirements. The brand of the switches isn't an input.

<!-- section: model | objectives: 1.6.1 -->
## How the model calculates

At each point of the floor, the tool takes the power and the antenna pattern in this direction, then subtracts the free space path loss and the losses of the walls and objects on the way. That is the core. Some tools add reflection and diffraction as an option.

Three ways to describe the building, from the weakest to the strongest:

1. **A type of environment** ("office", "warehouse"), without walls: the tool only makes the signal fall faster with distance. Use it for a rough estimate when nothing else exists.
2. **Walls and objects** with typical losses: the usual predictive design.
3. **Walls corrected by measurements** from the site: each wall type gets its measured loss, or the tool learns the losses from survey data.

Moving from 2 to 3 is **calibration**. It needs a visit, a transmitter, and readings on both sides of each wall type. Use the same visit to look at the possible mounting points and at the neighbors' channels. If the tool learns the losses from a survey, enter every room and check the position of each measured access point on the plan first: a wrong position teaches wrong losses.

The order of the work:

1. Collect the requirements and the client devices (chapters 11 and 12).
2. Import the plan, set and verify the scale, align the floors.
3. Draw the walls and the racks, with measured losses if possible.
4. Enter the thresholds and the client.
5. Place access points, with the real model, antenna, height and power.
6. Read the maps in both directions, correct, repeat.
7. Verify on site, before or after installation.

<!-- section: read-prediction | objectives: 1.6.1, 1.7.1 -->
## Reading the result: a color isn't a verdict

A **heat map** colors each point by a value and a threshold. The same floor is green with a threshold of -70 dBm and red with -65 dBm. So ask "green for which value, which threshold and which direction?".

| Map | Question it answers |
| --- | --- |
| Primary signal | How strong is the loudest access point here? |
| Secondary signal | Is there a second one, for roaming and redundancy? |
| Tertiary signal | Is there a third one, for location? |
| SNR | How far is the signal above the noise that the model assumes? |
| Data rate | Which rate does this SNR allow in theory? It isn't the speed of a file copy |
| Channel overlap or interference | How many access points share the channel here? |
| Uplink | How does the **access point** hear the client? |

An office floor with voice, in 5 GHz. The customer requires -67 dBm in both directions, a second access point at -70 dBm, and an SNR of 25 dB. The model assumes a noise of -92 dBm, 18 dBm for the access points and 14 dBm for the phones:

```text
Zone            Primary   Second    SNR     Uplink
Open space      -58 dBm   -63 dBm   34 dB   -62 dBm
Meeting rooms   -64 dBm   -69 dBm   28 dB   -68 dBm
Staircase       -66 dBm   -78 dBm   26 dB   -70 dBm
Archive         -71 dBm   -82 dBm   21 dB   -75 dBm
```

- **Open space**: every requirement is met.
- **Meeting rooms**: the usual downlink maps are all green. The uplink misses by 1 dB, because the phone transmits 4 dB less than the access point.
- **Staircase**: a caller has signal but nowhere to go: the second access point is 8 dB too weak. The uplink fails too.
- **Archive**: nothing passes. Ask first whether voice is required in the archive.

The correction is closer or additional access points. A lower transmit power on the access points wouldn't improve the uplink.

> **Exam trap.** Coverage isn't capacity. A map can be perfect at -60 dBm everywhere with one access point for 200 active users. The number of clients and their airtime need their own calculation (chapters 11 and 28).

<!-- section: limits | objectives: 1.6.1 -->
## What the model can't know

| Unknown to the model | Found by |
| --- | --- |
| The neighbors' networks and their channels | Passive survey |
| Cameras, ovens, radar | Layer 1 survey (chapter 15) |
| A wall that isn't what the plan says; a room rebuilt since the drawing | Visit, measurement on both sides |
| A duct or a beam in front of the planned position | Visit |
| The stock of the season, the audience of the evening | Questions to the customer, survey in real conditions |
| How a given phone roams, retries, chooses its rate | Active survey with this phone |

If the first measurements disagree with the model, look for the reason before you move an access point. All points wrong by about the same value suggest a wrong power, antenna or height. Points wrong only behind one kind of wall suggest the loss of that wall. An error that grows with distance can come from the scale. Correct the input, then calculate the whole floor again.

> **Exam trap.** Adding access points until the predictive map is green doesn't repair a wrong wall value. It produces a floor with too many access points where the walls are weaker, and still holes where they are stronger.

<!-- section: planning-tools | objectives: 1.7.1 -->
## The planning tools: which one for which need

The exam topics name four.

| Tool | Purpose | Needs |
| --- | --- | --- |
| **Ekahau** | A family: predictive design (AI Pro), survey on site (Survey), spectrum and packet analysis (Analyzer) | For measurements, its device, the Sidekick 2 |
| **Hamina** | Predictive design in the browser (Network Planner), passive survey on site (Onsite) | For measurements, a survey device such as the Hamina Clip |
| **Chanalyzer** | Layer 1 view of 2.4, 5 and 6 GHz: interference, busy channels, recording | Wi-Spy spectrum hardware |
| **Spectrum analyzer** | A kind of tool, not a product: energy on each frequency. Portable, inside a survey device, or in Cisco access points (CleanAir) | Dedicated radio hardware |

From the requirement to the tool:

| Requirement | Tool |
| --- | --- |
| Count access points for a building that doesn't exist | Predictive design: Ekahau or Hamina |
| Prove the coverage of an installed floor on its plan | Survey tool with its measuring device |
| Identify a camera that disturbs channel 149 | Spectrum analyzer, such as Chanalyzer |
| Catch an interferer that works once a day | Spectrum analyzer with a recording |
| List the SSIDs and channels of the neighbors | Wi-Fi scanner or passive survey |
| Know the real throughput of a scanner model | Active test with this scanner |

Two limits decide many questions. A **design license alone**, such as Ekahau Plan, **doesn't measure**: it only predicts. And a **spectrum tool alone doesn't design**: it shows energy, not where to put access points.

**The link with operations.** Catalyst Center can import an Ekahau project, with its obstacles and access points. Its heat maps are predictions too. Check what an export contains: in December 2026, Hamina's has the floor plan and the access points, but not the walls. Draw them in Catalyst Center before you compare the maps.

> **Exam trap.** "Use Chanalyzer to predict the coverage" and "use a predictive design to find the interferer" exchange the roles. One listens to the real air, the other calculates an imaginary one.

<!-- section: key-points -->
## Key points

- Predictive survey: software, without measurement. Good for a future building, a budget, simple needs. Always verified on site.
- Inputs that decide: scale, wall losses, height, real antenna, real power, weakest client, thresholds.
- Set the scale on the longest known distance. If the plan says 80 m for 100 m, the real floor is 56 % larger than the model.
- The calculation is path loss plus losses on the way. Measured wall losses calibrate it.
- Read a map with its value, its threshold and its direction. The uplink can fail where the downlink is green.
- Second access point: roaming. Third: location. Coverage isn't capacity.
- The model ignores neighbors, interferers, hidden materials, stock and real client behavior.
- Ekahau and Hamina design and survey; Chanalyzer, with Wi-Spy, shows Layer 1. Measuring needs a survey device.
