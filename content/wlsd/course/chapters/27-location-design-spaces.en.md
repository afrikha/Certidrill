"We want to locate things" can mean four different networks. A shop counts visitors, a hospital looks for a pump, a museum guides a person to a painting, a factory follows a pallet. Each one needs another precision, another radio and another number of access points. This chapter goes from the requirement to the technology, then to the placement and the signal, then to Cisco Spaces, which calculates the positions in the cloud. Connecting a controller to Cisco Spaces and correcting a wrong position are WLSI subjects. Here you decide what must be installed so that the position can be right.

<!-- section: requirement-technology | objectives: 2.4.3 -->
## From the requirement to the technology

Ask what somebody will **do** with the position. The action gives the precision.

| Requirement | Technology | What it needs |
| --- | --- | --- |
| "How many visitors in this site today?" | Presence: a device is heard | The access points that already exist, assigned to a place |
| "In which wing is the laptop?" | Wi-Fi signal strength (RSSI) | Three access points or more around the device |
| "In which ward is the pump, which has no Wi-Fi radio?" | Bluetooth Low Energy (BLE) tag | Access points with a BLE radio, three or more that hear the tag |
| "Guide the visitor to the right door" | Ultra-wideband (UWB) and Wi-Fi fine time measurement (FTM), called AnyLocate by Cisco | Recent access points, high density, compatible devices |

What the documents say about precision:

- **RSSI**: Cisco calls about 10 meters a good test result. A wall or a body changes the signal, so the distance is an estimate.
- **BLE**: in Meraki's own controlled test, half of the positions were within 2.2 meters, and about 90 % within 4.1 meters. More access points gave a smaller error. Your building isn't that laboratory.
- **FTM and UWB**: they measure time or distance instead of strength, and improve on RSSI. Cisco's guide gives no guaranteed figure.

If the customer needs a figure, write it in the requirements with a test method: "within 10 meters, for 9 points out of 10, on the ward floors".

> **Exam trap.** "On which shelf is the box?" can't be met by RSSI, whatever the number of access points. Change the technology or the requirement, not the transmit power.

<!-- section: placement | objectives: 2.4.3 -->
## Placement: around the device, not above the corridor

A client needs one good access point. A position needs several, from different sides.

| Rule | Reason |
| --- | --- |
| Access points along the **perimeter** of the area | The device must be inside the figure that they draw. Outside, precision falls |
| Some in the **center** | They separate places that are equally far from the others |
| **Staggered** in long, narrow areas | In a straight line, the left side and the right side look the same |
| Same height, 2.5 to 3.5 meters if possible (Meraki guide) | Distances are comparable |
| Omnidirectional antennas preferred, never above ceiling tiles or behind solid objects (Meraki guide) | Strength must depend on distance, not on an obstacle |

A data design starts from the users, often along the central corridor. It isn't a bad design. It answers another question. For one office of about 30 by 70 meters, Meraki shows a location plan with **more than four times** the access points of the voice and data plan.

**The case of this chapter.** A hospital floor in the United States measures 60 by 40 meters. It has 12 access points, all in the two corridors. Two densities come from Cisco documents: 1,000 to 1,500 square feet for each access point in a standard network, and 800 to 1,000 for UWB.

```text
Surface            60 x 40 = 2,400 m2 = about 25,800 square feet
Standard density   25,800 / 1,500 = 17.2   to   25,800 / 1,000 = 25.8   -> 18 to 26
UWB density        25,800 / 1,000 = 25.8   to   25,800 / 800   = 32.3   -> 26 to 33
Installed          12, none on the perimeter
```

Even the standard density isn't reached. For RSSI, the existing access points can stay, and new ones go to the perimeter. For UWB, the floor needs at least 26, of the right models.

> **Exam trap.** Density alone isn't enough. Twenty access points in two straight corridors can be dense **and** badly placed: every outside room is outside the figure.

<!-- section: signal | objectives: 2.4.3 -->
## The signal: read the third access point

For Wi-Fi location, Meraki's guide asks for **−67 dBm and an SNR of 25 dB from three access points**, at every point of the floor. A usual coverage map shows only the strongest one. Ask the survey tool for the third strongest signal.

```text
Place               1st      2nd      3rd     Remark
Ward 1             -52      -60      -65      Three sides
Corner room        -50      -71      -78      One access point in the corridor
Long corridor      -58      -60      -63      Three access points in a line
Atrium             -55      -58      -62      Two of the three are on the floor above
```

- **Ward 1** meets the target.
- **Corner room** has the best signal of the table and fails: the third one is at −78 dBm.
- **Long corridor** passes the number and fails the geometry. Stagger the access points.
- **Atrium** passes too, but the engine may choose the wrong floor. Three access points of the **right** floor must hear the device.

**Think in the direction of the device.** The access points measure what the device transmits. A survey adapter often hears better than a phone. Compare them at one point, and move the target:

```text
Survey adapter   -58 dBm        Phone at the same place   -64 dBm
Difference         6 dB
Target on the map of the adapter     -67 + 6 = -61 dBm
```

Raising the power of the access points makes a nicer map and doesn't make a tag louder.

> **Exam trap.** A site validated for voice has a first signal at −60 dBm and a second at −66 dBm everywhere. The report says nothing about the third one. The missing information is the third signal, and where it comes from.

<!-- section: coexistence | objectives: 2.4.3 -->
## When location shares the radios with voice and data

More access points mean more cells on the same channels. Solve this in the design:

- **Channels.** Use 20 MHz where the density is high.
- **Radios that only listen.** If interference is too high, some access points can observe without offering an SSID (Meraki guide). On a Catalyst 9800, monitor mode has this role.
- **Listening time.** A device is heard only when it transmits. A sleeping phone is drawn at its last place. If the requirement is "where is it **now**", a tag that transmits regularly suits better than a phone in a pocket.
- **RX-SOP.** A high threshold makes a radio ignore weak frames (chapter 25). Location wants several access points to hear the same frame. Test the two together before you accept such a threshold.

The strictest service decides in each area. A ward with calls and pumps takes the number and the positions from location, and SNR, overlap and utilization from voice.

> **Exam trap.** "Turn off every second radio to reduce interference" is a sound data correction, and it can remove the third access point of the location design.

<!-- section: spaces-architecture | objectives: 2.4.3 -->
## What Cisco Spaces adds to the design

Cisco Spaces runs in the cloud. The design must bring it three things: the measurements, the maps, and the exact place of each access point.

| Constraint of the site | Design choice |
| --- | --- |
| Production network, several controllers, or controllers without internet access | **Connector**: a virtual machine on the site or in the data center. Plan a second instance if positions must survive the loss of one machine |
| Small site, the controller itself can reach the internet | Direct Connect: no server, but no FastLocate and limited positions |
| Existing CMX server, kept during a migration | CMX tethering |
| BLE or UWB services | Connector. The access points keep a gRPC connection to it |
| No location data outside the company | Cisco Spaces doesn't suit. Ask for the rule before you draw the network |

Maps are a deliverable, not a detail. Name in the project who gives the plan of each floor, its true dimensions, the height of the access points, and the direction of the antennas. If two access points are exchanged on the map, positions are wrong while the radio is perfect.

**Automatic placement** of access points in Cisco Spaces uses FTM distances between them. It saves work, and it adds conditions:

- IOS XE 17.12.1 or later, and a model on Cisco's list;
- a **site tag for each floor**, and never the default site tag;
- access points dense enough to hear their neighbors at maximum power;
- a few access points placed by hand on each floor, if satellites can't be received;
- a quiet moment, because the measurement disturbs the service.

The first condition can conflict with another requirement. In FlexConnect, fast roaming doesn't cross a border between site tags (chapter 37). If phones roam by the stairs from floor to floor, place the access points by hand, or accept slower roams there.

> **Exam trap.** The controller, the connector and the access points are all green, and the third floor is empty. Check first that its access points are on the map. A second connector changes nothing.

<!-- section: uwb-design | objectives: 2.4.3 -->
## Designing for UWB with AnyLocate

UWB is a radio inside some access points, separate from Wi-Fi. Check all these points before you promise it:

| Point | Fact from the IOS XE 17.18 guide |
| --- | --- |
| Models | Catalyst 9176, 9178 and 9179 series |
| Country | The UWB radio works only in the listed countries |
| Density | One access point for 800 to 1,000 square feet |
| Anchors | With fewer than **four** in an area, the position is degraded or wrong |
| Map | Accurate position, height and floor of each access point, with geographic coordinates |
| Connection | Cisco Spaces Connector |

Two methods exist, and the choice touches privacy:

- **The device calculates its own position** (downlink). The network doesn't calculate or store it. It suits visitors who want to find their way.
- **The network locates a tag** (uplink). It suits assets: the hospital wants to know where the pump is.

An access point that fails takes an anchor away. If an area has exactly four, one failure is enough to lose precision there. Plan five where the position matters.

> **Exam trap.** A plan keeps the present Wi-Fi 6 access points and promises UWB after a software update. UWB is supported on three recent series only. The promise needs new access points.

<!-- section: case | objectives: 2.4.3 -->
## The case, decided

The hospital's requirements: know in which wing each of 300 pumps is; the pumps have no Wi-Fi; calls on Wi-Fi phones already work; the controllers have no internet access; no new model of access point this year. The installed access points have a BLE radio.

| Proposal | Verdict |
| --- | --- |
| UWB tags | Needs other models |
| RSSI location of the pumps by Wi-Fi | The pumps have no Wi-Fi radio |
| BLE tags with Direct Connect | The controllers have no internet access |
| BLE tags, connector, same 12 access points | The outside rooms are outside the figure |
| **BLE tags, connector, new access points on the perimeter, new channel plan** | Meets every requirement |

**Validation.** Put a tag at known points, corners included, and compare the real position with the calculated one. Then repeat the voice validation: the new radios have changed the channels.

<!-- section: key-points -->
## Key points

- The action decides the precision, and the precision decides the technology.
- With RSSI, about 10 meters is a good result. Objects without Wi-Fi can carry a BLE tag. UWB needs certain models and countries.
- Perimeter first, some in the center, staggered, on the same floor and at the same height.
- Wi-Fi location: −67 dBm and 25 dB from **three** access points. Read the third signal, corrected for the weakest device.
- UWB: four anchors, 800 to 1,000 square feet for each access point.
- Cisco Spaces needs a connector in production, true maps, and every access point on them.
- After you add access points for location, validate voice again.
