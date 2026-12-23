A clinic has just opened its new wing: 42 access points, all green in the controller. On the first day, calls drop in a corridor and the canteen is slow. Does the network meet the requirements? The **post-deployment survey**, also called validation survey, answers with measurements. This chapter covers what to check, how to measure, and how to go from a bad value to the right correction.

<!-- section: purpose | objectives: 1.5.1 -->
## What the validation proves

A design is a promise. The validation compares three things: the **requirements**, the **design**, and the **network as installed**. Cisco's survey guide also makes it cover interference sources, equipment placement and rogue devices. An unknown access point on the company's network is reported for investigation. If no business reason justifies it, it is disconnected immediately.

| Question | Earlier surveys | Post-deployment survey |
| --- | --- | --- |
| Will the signal travel as planned? | Predictive (16), then access point on a stick (17) | Measured for every cell |
| Do the final cells disturb each other? | Estimated only | Measured: all the access points transmit |
| Can a phone roam from cell to cell? | Not proved | Measured with the real phone |
| Does it hold at the busiest hour? | Calculated | Measured under load |

Without written requirements, there is no verdict. For the clinic, the contract says:

```text
Voice on 5 GHz, 20 MHz channels, everywhere including corridors and stairs
Signal from the best access point        -67 dBm or better
Signal from a second access point        -70 dBm or better
SNR                                      25 dB or more
Channel utilization at the busy hour     below 40 %
Retransmissions                          below 20 %
```

Repeat the survey when the building or its use changes: new walls, other stock, another access point model, voice added to a data network.

<!-- section: as-built | objectives: 1.5.1 -->
## First check: is this the network that was designed?

Before anyone walks, compare the installation with the drawing.

| Check | Typical surprise |
| --- | --- |
| Position, height, orientation | Moved 6 m because of a duct; a ceiling model fixed flat on a wall |
| Antenna | Wrong type, or the patch aimed at the wrong side |
| Surroundings | Metal close by, or a unit hidden above the tiles |
| Power received | Low or medium power: some radios reduced or off (chapter 21) |
| Radios | A band disabled, another channel width, a low data rate still active |
| Channel and transmit power | At the limits set for RRM, a sign that it lacks room to work |
| Tags | Access point with the default tags, so with the wrong radio settings |

Wait until **all** the access points are on and their channels and power are stable. Record the channel and power of every access point on the day of the survey: RRM can change them later.

> **Exam trap.** One zone is weak, and the report asks for an additional access point. The as-built check shows that the existing one runs on reduced power, with its 5 GHz radio limited. Correct the installation first, then measure again.

<!-- section: method | objectives: 1.5.1 -->
## Measuring: listen, connect, then observe the load

Use three sources:

| Source | Gives | Doesn't give |
| --- | --- | --- |
| **Passive survey** | Signal of every access point, noise, SNR, channels, neighbors, rogues | Uplink, retransmissions, limits of the data rates, roaming |
| **Active survey** | Real rates, retransmissions, loss, delay, roaming of the test client | The access points that the client doesn't use |
| **Controller and access points** | Utilization, clients per radio, signal of the clients as the access point hears them, over hours or days | What a client receives in a place where nobody stands |

For the active part, the **SSID method** is the more common one after deployment: the client is free to roam, as a user does. The BSSID method locks it to one radio, to examine one cell. Use the customer's own phone or scanner for the critical paths. If you measure with a professional receiver, correct the threshold with its offset (chapter 17).

The conditions belong to the result:

- **Path and building.** Walk where the users walk, stairs and lift lobbies included, with doors closed and furniture in place. A color drawn where nobody walked is an estimate.
- **People.** An empty hall has stronger signals at the seats, and access points that hear each other more. A result for a full hall needs a full hall, or a stated margin (chapter 14).
- **Time.** Coverage can be measured at night. Utilization can't: at 22:00 it describes an empty clinic.

> **Exam trap.** "Validated on Sunday, channel utilization 6 %" proves nothing about capacity. Read the utilization again on a working day, at the busiest hour.

<!-- section: metrics | objectives: 1.7.2 -->
## The metrics, one by one

| Metric | Question it answers | What it hides |
| --- | --- | --- |
| **RSSI**, best access point | Is the signal strong enough here? | Noise, load, uplink |
| **RSSI**, second access point | Can a client roam, or survive a failure? | Whether both are on the same channel |
| **SNR** | How far is the signal above the noise? | How busy the channel is |
| **Overlap** | Does the next cell begin before this one ends? | Speed of the roam (chapter 34) |
| **Channel utilization** | How busy is the channel? | Who fills it, and whether frames arrive |
| **Retries** | How many frames must be sent again? | The cause |
| **Loss, delay, jitter** | Does the application work? | Where the problem is: air or wire |

**SNR is calculated from two measures.** It is signal minus noise, in dB:

```text
Ward        -58 - (-93) = 35 dB
Radiology   -60 - (-78) = 18 dB    signal 2 dB lower, SNR 17 dB lower
```

At the voice threshold, -67 dBm with 25 dB of SNR leaves a limit for the noise: -67 - 25 = -92 dBm.

**Channel utilization** may appear as a number from 0 to 255: it is the load that the access point announces in its beacons. Divide by 255. A value of 102 is 40 %, and 153 is 60 %. For voice, Cisco's guide for the Wireless Phone 9821 asks for less than 40 %, on the access point in use and on its neighbors. Older Cisco guides accept about 41 % or 50 %: apply the limit of the contract.

**Retries.** An older Cisco voice guide asks to stay under 20 %. Every retry takes airtime again, so retries also raise the utilization.

**The number of access points heard** has two readings. Two or three on **different** channels are good for roaming. Five on the **same** channel share one airtime.

> **Exam trap.** No metric is enough alone. An answer that says "RSSI is -55 dBm, so the zone is valid" ignores noise, load and the uplink.

<!-- section: reading | objectives: 1.5.1, 1.7.2 -->
## Reading the results of the clinic

Measured on a Tuesday at 11:00, with the phone of the customer:

```text
Zone         Best AP    2nd AP     Noise      SNR     Utilization  Retries
Ward A       -58 dBm    -65 dBm    -93 dBm    35 dB   31 %          6 %
Corridor B   -63 dBm    -79 dBm    -93 dBm    30 dB   24 %          7 %
Radiology    -60 dBm    -64 dBm    -78 dBm    18 dB   35 %         28 %
Canteen      -55 dBm    -57 dBm    -92 dBm    37 dB   68 %         15 %
Staircase    -72 dBm    -80 dBm    -93 dBm    21 dB   12 %         18 %
```

| Zone | Fails on | Diagnosis | Next step |
| --- | --- | --- | --- |
| Ward A | Nothing | Accepted | Record it |
| Corridor B | Second access point, by 9 dB | Coverage is good, **overlap** is missing: the call drops while walking | Move or add an access point near the end of the corridor |
| Radiology | SNR by 7 dB, retries | The noise is 15 dB higher than in the ward: a non-Wi-Fi source | Spectrum analysis (chapter 15), remove the source or change channel |
| Canteen | Utilization | Strong signals, clean air, no free airtime | See which access points share the channel |
| Staircase | Signal by 5 dB, second access point, SNR by 4 dB | Normal noise, weak signal: **coverage** | Access point in or near the stairs |

"More power" is right in none of the four failed zones. In the staircase, it would strengthen only the downlink: the access point would still hear the phone as badly as before.

<!-- section: interference-after | objectives: 1.5.1, 1.7.2 -->
## Interference between your own cells

In the canteen, the passive survey lists:

```text
Access point   Floor   Channel   Signal in the canteen
AP-21          1       44        -55 dBm
AP-22          1       44        -57 dBm
AP-14          0       44        -71 dBm
AP-23          1       149       -74 dBm
```

Three access points use channel 44. AP-14 is on the floor below: the signal crosses the slab. They hear each other, so they take turns: this is **co-channel** contention.

| | Co-channel | Adjacent-channel |
| --- | --- | --- |
| Situation | Same channel, cells that hear each other | Different channels that overlap, such as 1 and 3 in 2.4 GHz |
| Effect | Devices wait: utilization rises, SNR can stay good | Transmissions collide: damaged frames, retries |
| Correction | Another channel, less power, narrower channels, fewer radios on this channel | Channels that don't overlap |

Here, AP-22 needs another channel, then a lower transmit power if the cells still hear each other too well. Access points placed one above the other hear each other through the slabs: Cisco recommends to stagger them between floors.

**High utilization with few clients** has other causes: neighbors on the channel, low data rates that make beacons long, too many SSIDs, or distant frames. Cisco's guide for large venues treats more than 10 % without clients as a reason to work on the reception threshold, RX-SOP (chapter 25).

> **Exam trap.** A new access point on channel 44 would share the same airtime. Capacity comes from another **channel**, not from another access point.

<!-- section: correction | objectives: 1.5.1 -->
## From the finding to an accepted network

**Correct in the order of the cost.** First the errors of installation, then channels, power, rates and SSIDs, then the position of an access point, and finally new access points. **Change one thing, measure again** in the same place, with the same device, under similar conditions. After several changes at once, nobody knows which one worked.

| Evidence | First suspect | Not the answer |
| --- | --- | --- |
| Low signal, normal noise | Distance, wall, misplaced access point | Another channel |
| Good signal, low SNR | Non-Wi-Fi source | More access points |
| Good SNR, high utilization | Shared channel, low rates, too many clients | More power |
| Good SNR, low utilization, many retries on one client model | This client, its driver, its weak transmitter | A new channel plan |
| Good downlink, poor uplink | Access point louder than the client | More access point power |
| Everything good, application slow | Speed of the switch port, DHCP, server, WAN, wired QoS | Any radio setting |

Don't judge by an average: strong points near the access points hide a weak corner. The final report contains the requirements, the as-built plan with channel and power, the measuring device with its offset, the date, the paths, the results, the corrections, and the areas that weren't measured. It says **pass** or **fail** for each zone.

> **Exam tip.** In a results table, compare each column with its requirement before you read the options. The column that fails often names the diagnosis.

<!-- section: key-points -->
## Key points

- The validation compares requirements, design and installed network. Without thresholds there is no verdict.
- Check the installation first: position, antenna, power received, channel, tags.
- Passive for the radio environment, active with the real client for the uplink, retries and roaming, controller for the load over time.
- Measure coverage at any hour, utilization at the busiest one. Say whether the place was full or empty.
- SNR = signal - noise. Utilization from 0 to 255: divide by 255.
- Voice: -67 dBm, 25 dB, overlap, utilization below 40 %.
- Weak second access point: overlap. High noise: Layer 1. Good SNR and busy channel: airtime.
- Co-channel makes devices wait; adjacent-channel damages frames.
- Fix one thing at a time, then measure again.
