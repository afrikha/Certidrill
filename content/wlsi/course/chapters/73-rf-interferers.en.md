The scanners of a warehouse freeze every afternoon near the packing area. The signal is strong, the configuration hasn't changed, and no rogue access point is in sight. Something that doesn't speak Wi-Fi is using the channel. This chapter shows how to manage RF interferers from two consoles: detect, name, measure and avoid them on the controller (objective 7.3.1), then see and prove their effect in Cisco Catalyst Center (objective 7.3.2). Chapter 43 covers the position of an interferer on a CMX or Cisco Spaces map, and chapter 72 covers rogue access points.

<!-- section: is-it-interferer | objectives: 7.3.1, 7.3.2 -->
## First question: is it an interferer at all?

Slow Wi-Fi with a good signal has three common radio causes. Separate them first.

| Evidence | Cause | Where to continue |
| --- | --- | --- |
| Channel very busy, air quality good, no interferer listed | Too many Wi-Fi devices on the channel | Channel plan, channel width |
| Foreign BSSID and SSID, strong signal | Rogue or neighbor access point | Chapter 72 |
| Air quality low, a device type and a duty cycle listed | **RF interferer** | This chapter |

An ordinary Wi-Fi radio notices only "energy that I can't decode". To give it a name, the access point needs a function that recognizes its signature:

| | CleanAir | Spectrum Intelligence (SI) |
| --- | --- | --- |
| Works with | Dedicated spectrum hardware in the access point | Software, on the radios that serve clients |
| Recognizes | A long list: microwave oven, video camera, jammer, continuous transmitter, DECT-like phone, Bluetooth, ZigBee... | Three families: microwave, continuous wave (such as a video bridge or a baby monitor), frequency hopping (Bluetooth, some DECT phones) |
| Bands | 2.4, 5 and 6 GHz, depending on the access point | 2.4 and 5 GHz |
| Cisco's advice | Leave it on: in general, no effect on performance | Leave it off, and turn it on where and when you need it |

`show ap dot11 5ghz cleanair summary` answers the first practical question: what can this access point do? Its type column says **CA-Pro**, **CA** (CleanAir) or **SI**, next to the administrative and operational states.

> **Exam trap.** "The controller lists no interferer" is not "there is no interferer". The access point may have only SI, which has no type for a video camera or a jammer: at best, it reports a continuous wave. Or the interferer may be on a channel that this radio doesn't serve.

<!-- section: enable-cleanair | objectives: 7.3.1 -->
## Enabling detection and choosing what to report

CleanAir is enabled for each band. You then choose which types are reported, and which ones raise an alarm.

```text
WLC-1(config)# ap dot11 24ghz cleanair
WLC-1(config)# ap dot11 5ghz cleanair
WLC-1(config)# no ap dot11 24ghz cleanair device ble-beacon
WLC-1(config)# ap dot11 5ghz cleanair alarm air-quality
WLC-1(config)# ap dot11 5ghz cleanair alarm air-quality threshold 50
WLC-1(config)# ap dot11 5ghz cleanair alarm device jammer
WLC-1(config)# snmp-server enable traps wireless SI
```

| Line | Effect |
| --- | --- |
| `cleanair` | Detection on the band |
| `cleanair device <type>` | This type is **reported** to the controller; `no` removes it |
| `cleanair alarm device <type>` | This type raises an **alarm** |
| `alarm air-quality threshold` | Alarm on the air quality index, from 1 to 100 |
| `snmp-server enable traps wireless SI` | Sends the air quality traps to the SNMP server |

Two types reveal modified Wi-Fi equipment that ordinary radios can't decode: `inv` (inverted spectrum) and `nonstd` (non-standard channels).

Cisco advises removing BLE beacons in one case only: so many beacons that performance suffers.

**Limits to remember:**

- A **local** or **FlexConnect** access point reports on its **current channel** only. A **monitor** mode access point reports on several channels but serves no client.
- CleanAir isn't supported on channels of **160 MHz**.
- In 6 GHz, CleanAir must be on **twice**: globally for the band, and on the 6 GHz radio of the access point.
- The channels examined by a scanning CleanAir Pro radio are chosen with `ap dot11 rrm monitor channel-list`: `dca`, `country` or `country all`.

<!-- section: read-reports | objectives: 7.3.1 -->
## Reading the interferer list

`show ap dot11 5ghz cleanair device type all` lists every interferer of the band. Here is the packing area at 15:00 (some columns are left out):

```text
DC   = Duty Cycle (%)
ISI  = Interference Severity Index (1-Low Interference, 100-High Interference)
PD   = Persistent Device

DevID   Type           PD   AP Name   ISI   RSSI   DC    Channel
------------------------------------------------------------------
0x0011  Video Camera   No   PACK-AP1  48    -58    100   149
0x0011  Video Camera   No   PACK-AP2  21    -73    100   149
0x0014  DECT-like      No   DOCK-AP3  4     -62    3     44
```

Read the columns in this order:

1. **ISI**, the severity. It already combines the other evidence into one number. The video camera matters; the phone doesn't.
2. **DC**, the duty cycle. At 100 %, the camera never leaves the channel free. At 3 %, the phone can stay.
3. **RSSI**, the distance. `PACK-AP1` hears the camera 15 dB better than `PACK-AP2` (−58 against −73 dBm): start the search near `PACK-AP1`.
4. **Channel**. It tells which radios suffer.

The two camera lines are probably one device. The controller groups such reports in a **cluster** with one cluster ID (chapter 43).

To see one type only, replace `all` with `mw-oven`, `video`, `jammer` or `cont-tx`. On an access point that has only SI, use `show ap dot11 5ghz SI device type`.

> **Exam trap.** ISI and air quality go in **opposite** directions. An ISI of 100 is the worst interferer. An air quality of 100 is a perfect channel.

<!-- section: air-quality | objectives: 7.3.1 -->
## Air quality: the channel in one number

The **air quality index** starts at 100. The severity of each detected interferer lowers it. For Cisco, 0 is poor and more than **85** is good.

```text
WLC-1# show ap dot11 5ghz cleanair air-quality worst
AP Name        Channel  Avg AQ  Min AQ  Interferers  DFS
--------------------------------------------------------
PACK-AP1       149      58      52      1            No
```

- `worst` shows the worst access point of the band: a good first command when you don't know where the problem is. `summary` shows them all.
- Compare **average** and **minimum**. An average of 96 with a minimum of 40 suggests a short event. Here, 58 and 52 are close: the source works all the time.
- Air quality reports arrive every **15 minutes** in normal mode, and every **30 seconds** in rapid mode. An interferer that appeared two minutes ago may not be in the average yet.

Air quality says nothing about Wi-Fi traffic. A channel shared by 60 laptops can be clean and still slow.

<!-- section: avoid | objectives: 7.3.1 -->
## Avoiding the interferer: two automatic reactions

You can't always remove the device. RRM can then move the access point. Two functions use CleanAir data, for two kinds of source:

| | Event-driven RRM (ED-RRM) | Persistent device avoidance |
| --- | --- | --- |
| For | A sudden, severe interferer | A source that comes back: microwave ovens, outdoor Ethernet bridges, WiMAX, Motorola Canopy |
| Reacts | In about 30 seconds, without waiting for the normal channel calculation | In the channel plan: the channel becomes less attractive |
| Trigger | Air quality falls below a threshold | The device is marked **PD** |
| Default | **Off**, sensitivity Low | **Off** |
| Command | `ap dot11 24ghz rrm channel cleanair-event` | `ap dot11 24ghz rrm channel device` |

Persistent device avoidance is local: only the access points around the source avoid the channel. In the web interface, the option is **Avoid Persistent Non-WiFi Interference**. The line `Device Aware` of `show ap dot11 24ghz channel` shows its state.

ED-RRM has a sensitivity. The number is the air quality below which the access point leaves its channel:

| Sensitivity | Threshold | Effect |
| --- | --- | --- |
| Low | 35 | Moves only when the channel is almost unusable |
| Medium | 50 | Between the two |
| High | 60 | Moves earliest |
| Custom | Yours | |

```text
WLC-1(config)# ap dot11 5ghz rrm channel cleanair-event
WLC-1(config)# ap dot11 5ghz rrm channel cleanair-event sensitivity medium
```

Apply it to `PACK-AP1`: its air quality is 58, with a minimum of 52. With **Low** or **Medium**, it stays on channel 149. With **High**, it moves, because 58 is below 60. The exact word decides.

**Conditions.** Only CleanAir access points in **local mode** trigger ED-RRM. Enable CleanAir first.

**Rogue contribution.** ED-RRM can also react to a rogue access point that fills the channel. This option is off by default, with a duty cycle of 80 %. Cisco advises against it in a building with many tenants and many overlapping networks.

> **Exam trap.** ED-RRM isn't "faster RRM for everything". It changes the channel of **one** access point after an event. If the interferer covers every channel, no change helps: find the device.

<!-- section: catalyst-center | objectives: 7.3.2 -->
## The same interferer in Catalyst Center

The access points detect; Catalyst Center adds history, comparison and a live view. Three screens answer three questions.

**Which access points suffer, and since when?** In the **Device 360** window of an access point, the **RF** tab gives charts for each radio: channel utilization, interference, noise and air quality. Choose 3 hours, 24 hours or 7 days. A drop every day from 14:00 to 17:00 gives the working hours of the device. The **Event Viewer** gives the time of each channel change. To see whether one corner or the whole floor suffers, **Map and Comparison View** compares up to **five** radios.

The health score of the access point uses the same measurements. Each sub-score is 10 (good) or 1, and the radio values are averaged between the radios. The score of the access point is the **lowest** of its sub-scores.

| Sub-score | 2.4 GHz: good if | 5 and 6 GHz: good if |
| --- | --- | --- |
| Channel (radio) utilization | below 70 % | below 70 % |
| Interference | 50 % or less | 20 % or less |
| Noise | below −81 dBm | below −83 dBm |
| Air quality | 60 % or more | 75 % or more |

**What is on the air now?** Use **spectrum analysis**, a part of **Intelligent Capture**. You start it from the window of the access point:

| Chart | Shows |
| --- | --- |
| **Persistence** | Which signal levels are frequent on each frequency. Blue: few signals overlap. Red: many. The older the data, the more transparent |
| **Waterfall** | The same spectrum over time |
| **Interference and Duty Cycle** | Each interferer as a circle: position = frequency and severity (0 to 100), radius = its bandwidth |

A session lasts **10 minutes**, and at most 10 sessions run at the same time. The timeline shows the data of the last **two weeks**. The access point must support the function. It uses its own link to Catalyst Center: a firewall between them must allow TCP 443 and TCP **32626**. If the message "GRPC link is not ready (CONNECTING)" appears, check this firewall, and the Intelligent Capture port on the controller, which must also be 32626.

**Where is it?** In the 3.1 guide of Catalyst Center, the view options of the 2D floor map have an **Interferers** switch, with **Show Zone of Impact** below it, off by default. This needs an integrated **CMX** or **Cisco Spaces**.

> **Exam trap.** In the rogue management application of Catalyst Center, *Interferer* is a class of **rogue access point** (chapter 72). If the question shows an SSID, it isn't the subject of this chapter.

<!-- section: which-tool | objectives: 7.3.1, 7.3.2 -->
## Requirement to answer

| Requirement | Answer |
| --- | --- |
| Name the device that disturbs channel 149 now | Interferer list on the controller |
| Find the worst access point of the band | `cleanair air-quality worst` |
| Prove that the problem happens every afternoon | RF tab of Device 360, 7 days |
| Leave a channel quickly when it becomes unusable | ED-RRM |
| Avoid the channel of an oven that works at noon | Persistent device avoidance |
| See the device on the floor plan | CMX or Cisco Spaces, integrated with Catalyst Center |

**The end of the case.** The list names a video camera, with a duty cycle of 100 %, near `PACK-AP1`. The RF tab shows that air quality falls at 14:00 and returns at 17:00: the hours of the afternoon team. The team uses an analog wireless camera above the packing table. A channel change repairs the network quickly, but the camera still occupies its channel in this area. A wired camera removes the cause.

Then verify: the camera leaves the list, the air quality of `PACK-AP1` rises above 85, and the scanners work at 15:00.

<!-- section: key-points -->
## Key points

- Separate three causes: busy channel, foreign access point, RF interferer. Only the last one has a type and a duty cycle.
- CleanAir uses dedicated hardware and names many types. SI is software and knows three families.
- Local and FlexConnect access points report on their current channel only. No CleanAir at 160 MHz.
- ISI: 100 is the worst. Air quality: 100 is the best, above 85 is good.
- ED-RRM: about 30 seconds, thresholds 35, 50 and 60. Persistent device avoidance: for sources that come back. Both are off by default.
- Catalyst Center: RF tab for history, spectrum analysis for 10 minutes of live view, kept for two weeks, map with CMX or Cisco Spaces.
