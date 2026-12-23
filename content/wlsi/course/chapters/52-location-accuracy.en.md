A warehouse tracks its forklifts with Wi-Fi tags. The map works, but a forklift parked in the north-east corner is drawn 19 meters away, in the middle of an aisle. Topic 5.3 asks you to troubleshoot this kind of error: a device that is **on the map, but in the wrong place**. A device that is missing is another problem, treated in chapter 42. Here you learn what result to expect, how to measure the error, and how to find its cause in the placement of the access points, in the map, in the controller or in the device itself.

<!-- section: expected | objectives: 5.3.1 -->
## What result to expect

An engine that uses **RSSI** estimates distances from signal strength. Walls, racks and bodies change that strength, so the result is an estimate. Before you search for a fault, compare the result with the method in use:

| Method | What is measured | What Cisco documents |
| --- | --- | --- |
| **RSSI** | Signal strength, mostly of probe requests | A good test result is about 10 meters |
| **FastLocate** | RSSI of **data** packets too | More frequent updates for connected clients. It doesn't improve the 10-meter result as such, but the frequent samples of an active device can bring it below 10 meters |
| **Hyperlocation** | Also the angle of arrival, with a special antenna array | An average error of about one meter |

So "the dot is eight meters off" isn't a fault on an RSSI network. "We must know which shelf the tool is on" isn't a troubleshooting ticket either: it is a requirement that RSSI can't meet.

Two different complaints are often mixed:

- **Wrong place**: the device doesn't move, and its dot is far away. Think of geometry: placement, map, floor.
- **Late place**: the dot is where the device was a few minutes ago. Think of **refresh**: probe frequency, FastLocate.

A phone in standard RSSI mode typically probes every 30 seconds to one minute, and less when it saves power. At 1.4 meters per second, a person walks 84 meters in one minute.

> **Exam trap.** FastLocate answers "the position of connected clients is refreshed too slowly". It isn't the answer to "the test result of a static client is 10 meters and we want 3".

<!-- section: accuracy-test | objectives: 5.3.1 -->
## Measure first: the location accuracy test

Don't judge accuracy by looking at the map. CMX and Cisco Spaces: Detect and Locate both have a **location accuracy test** that compares the calculated position with the real one.

1. Take a client that is **associated** and stays **still**. In Cisco Spaces, search its MAC address and check that its source is **COMPUTE**.
2. Start the test, name it, and put the marker at the **real** position of the client.
3. Wait for at least **20 samples**, then stop. CMX documentation recommends 25 to 50 samples per point.
4. Move to another point and repeat. One point says nothing about a floor.
5. Read the report.

On CMX, the report gives error distances by percentage. The 50 % value is the error that half of the readings don't exceed. The 100 % value covers all readings. It also gives **Measurements on Correct Floor**, which should be **100 %**.

Rules that make a test valid:

- Choose test points **inside** the area surrounded by access points.
- The test doesn't run on access points with **external antennas**. Clients are still located there.
- The sample counter in Cisco Spaces is only an estimate.

> **Exam trap.** The test **measures**, it doesn't **calibrate**. Its results aren't used to correct later positions. Running it ten more times improves nothing.

<!-- section: placement | objectives: 5.3.1 -->
## First cause: where the access points are

A network designed for coverage often has its access points in a line along the corridor. Clients connect well, and location is poor. Accuracy needs a device to be heard by several access points from **different directions**.

| Rule | Reason |
| --- | --- |
| Put access points along the **perimeter** and in the **corners**, not only in the center | The device must be *between* access points. Those in the center still help: they separate places at the same distance from the others |
| **Stagger** them in long, narrow areas; avoid a straight line | In a line, the two sides look the same |
| At least **three** access points on the **same floor** hear the device; four or more is better | Fewer distances leave several possible places |
| Higher density helps | Shorter distances, stronger signals |

The area formed by joining the outer access points is the **convex hull**. Outside it, accuracy deteriorates.

Back to the warehouse. The floor measures 60 by 40 meters, and four access points stand at X and Y coordinates (5, 5), (55, 5), (55, 35) and (5, 35). The team tests three points:

```text
Point             Real X,Y    Calculated X,Y   Error    Correct floor
A  center aisle   30, 20      34, 16            5.7 m   100 %
B  north-east     58, 38      46, 23           19.2 m   100 %
C  under gallery  12, 30      20, 24           10.0 m    55 %
```

- **A** is inside the hull, with a normal error for RSSI.
- **B** has X = 58 and Y = 38, beyond the last access point (55, 35). It is **outside the hull**. No setting repairs that: an access point must go into the corner.
- **C** looks acceptable by its distance, but nearly half of the measurements came from another floor.

> **Exam trap.** More transmit power isn't the answer for point B. Coverage is already sufficient, since the tag is heard. Its position relative to the access points is the problem.

<!-- section: map | objectives: 5.3.1 -->
## Second cause: the map doesn't match the building

The engine knows the access points only from the map (chapter 41). If the map is false, the calculation starts from false data. Check, in this order:

1. **Right access point, right place.** Two access points exchanged during installation are easy to miss: coverage is normal, and positions near both are wrong. Compare the name or MAC address on the ceiling with the map.
2. **Scale.** The width and length of the floor must be the real ones. For a PDF plan, they are entered by hand.
3. **Height and antenna.** Enter the height, the antenna type, and the **azimuth** and **elevation** of a directional antenna. Catalyst Center measures the azimuth clockwise from the X axis: 0 degrees points to the right, 90 degrees down. An omnidirectional antenna with an elevation of 0 doesn't need an azimuth.
4. **Unplaced access points.** The engine doesn't know where a connected but unplaced access point is. Devices heard mostly by such access points can be lost.
5. **Regions.** An inclusion region drawn too small keeps devices out of real rooms. An exclusion region keeps them out of voids (chapter 51).

Corrections are made in the **source** of the maps, for example Catalyst Center, then sent again to CMX or Cisco Spaces. This includes the regions, which the Activity Map of CMX only displays.

Catalyst Center can also propose positions with **AP Auto Locate**, which uses distances measured between access points. An access point that isn't heard by at least three others gives no ranging data, and Cisco recommends a manual check after the automatic placement.

An error that touches **a few devices around one access point** suggests that access point's place or label. An error on the **whole floor** suggests scale, or a plan replaced without its access points.

<!-- section: wrong-floor | objectives: 5.3.1 -->
## Third cause: the wrong floor

Point C of the warehouse is under a gallery open to the level above. With atriums and open ceilings, access points of another floor hear the client well, and the algorithm can choose the wrong floor. Look at **Measurements on Correct Floor**: below 100 %, treat this before anything else.

What you can do:

- Check that each access point is placed on the map of the **floor where it really is**.
- Make sure that at least three access points of the **right** floor hear the device near the opening.
- In Cisco Spaces: Detect and Locate, use the **RSSI Cutoff** of the **Location Setup** page: measurements weaker than the threshold are discarded.

Two settings have the same name, on two pages:

| Setting | What it discards |
| --- | --- |
| **RSSI Cutoff** in *Location Setup* | Weak **measurements** of an access point, for the calculation |
| **RSSI Cutoff** in *Filtering* | Weak **probing clients**, as a whole; connected clients aren't affected |

*Location Setup* also discards **old** measurements. The *relative discard RSSI time* compares the age of a sample with the most recent sample. The *absolute discard RSSI time* is a fixed age, whatever arrives later.

> **Exam trap.** Raising the RSSI Cutoff of the *Filtering* page doesn't correct the position of a *connected* laptop. That filter acts on probing clients only.

<!-- section: controller | objectives: 5.3.1 -->
## Fourth cause: what the controller sends

The Catalyst 9800 prepares the measurements before NMSP carries them. The defaults favor accuracy, so look for a setting that somebody changed:

| Setting | Default | Effect of a change |
| --- | --- | --- |
| `wireless probe filter` | On | With `no`, probes that weren't acknowledged are forwarded too, and accuracy falls |
| `location algorithm` | `rssi-average` | `simple` uses less CPU and is less accurate |
| `wireless probe limit` | 2 probes per 500 ms and client | Limits the probes reported by the access point |
| `location notify-threshold` | 0 dB | A higher value sends an update only after a bigger change of signal |
| `nmsp notification interval rssi` | See chapter 41 | A long interval makes positions late |

To return to the accurate settings and refresh clients more often:

```text
WLC-1(config)# wireless probe filter
WLC-1(config)# location algorithm rssi-average
WLC-1(config)# nmsp notification interval rssi clients 5
WLC-1(config)# end
WLC-1# show nmsp notification interval
```

During a CPU incident, an engineer entered `location algorithm simple`. Since then, every site complains, and no access point has moved. When **all** floors became worse on the same day, look for a change on the controller or on the engine, not on the maps.

<!-- section: fastlocate | objectives: 5.3.1 -->
## FastLocate and Hyperlocation: enabled, but no effect

FastLocate and Hyperlocation use the same switch, in the **AP join profile**. The access points must also share an exact time, so they need **NTP**, set in the same profile:

```text
WLC-1(config)# ap profile WAREHOUSE-JOIN
WLC-1(config-ap-profile)# hyperlocation
WLC-1(config-ap-profile)# ntp ip 10.10.0.5
```

Then **Fast Locate** is enabled in Cisco Spaces: Detect and Locate, or **Enable Hyperlocation / FastLocate** in CMX. If nothing changes:

| Check | What it tells you |
| --- | --- |
| `show ap hyperlocation summary` | State of each profile, with the reason when it is down. An access point whose site tag uses another join profile isn't covered |
| `show ap ntp status` | `Synced`, or a problem such as `AuthFail` (authentication with the NTP server). Without NTP, Hyperlocation is disabled |
| `show ap hyperlocation cmx summary` | The location servers that joined correctly |
| Details of a client in Cisco Spaces | **Compute_Type** `Fastlocate_RSSI`: it works. `RSSI`: this client still uses the standard method |

One client that stays on `RSSI` isn't proof of a fault: it may be inactive, and some phones and tablets behave this way. Test with a client that transmits data.

Two conflicts are documented. If CMX and Cisco Spaces share a controller, disable Hyperlocation on CMX so that Cisco Spaces receives the FastLocate stream. And the detection, trigger and reset thresholds can't be modified while Hyperlocation is enabled. The reset threshold must also stay lower than the current trigger threshold.

<!-- section: method | objectives: 5.3.1 -->
## From symptom to cause

| Symptom | First cause to check |
| --- | --- |
| Large errors only at the edges of the floor | Edges outside the convex hull |
| Errors around one access point | Its place, label, height or antenna on the map |
| Whole floor shifted or stretched | Scale or plan |
| Device drawn on the level above | Correct floor percentage, atrium, access point on the wrong map |
| Correct place, several minutes late | Few probes: device asleep, no FastLocate, long NMSP interval |
| All sites worse since one date | Algorithm, probe filter or cutoff changed |
| Mirror errors in a narrow corridor | Access points in a straight line |

After each correction, repeat the accuracy test at the **same points**. Change one thing at a time.

<!-- section: key-points -->
## Key points

- RSSI: about 10 meters is a good result. FastLocate refreshes connected clients faster. Hyperlocation needs an antenna array.
- Accuracy test: static, associated client, real position, 20 samples or more, several points. It measures and never calibrates.
- Access points on the perimeter and in the corners, staggered, at least three on the same floor. Outside the convex hull, accuracy falls.
- The map is an input: place, label, scale, height, antenna. Correct it at the source.
- Measurements on Correct Floor below 100 %: think of atriums and open ceilings.
- Keep `wireless probe filter` and `rssi-average`.
- FastLocate: join profile, NTP, then the location engine. Check **Compute_Type**.
