A strong signal is not enough. A receiver must also tell the signal apart from everything else on the channel. This chapter explains noise, SNR, interference and rogue access points. The arithmetic of dB and dBm is in chapter 12, and RSSI and receive sensitivity are in chapter 13.

<!-- section: noise-floor-snr | objectives: 1.2.4 -->
## Noise floor and SNR

The **noise floor** is the background energy that a receiver measures on its channel. It is written in dBm. It comes from transmissions that are too far away to be decoded, and from devices that emit on the same frequencies without speaking 802.11.

The **signal-to-noise ratio (SNR)** is the gap between the received signal and the noise floor:

```text
SNR (dB) = received signal (dBm) - noise floor (dBm)

Signal -65 dBm, noise -90 dBm  ->  -65 - (-90) = 25 dB
Signal -65 dBm, noise -80 dBm  ->  -65 - (-80) = 15 dB
```

The signal is the same, but the second place is much worse: RSSI alone never proves that a location is good. The result is in **dB**, not in dBm, because it is a difference between two levels.

Cisco's Meraki documentation gives these targets:

| Use | SNR target |
| --- | --- |
| Data network | 20 dB or more |
| Voice, high density | 25 dB or more |

When the signal comes close to the noise floor, frames arrive damaged. The receiver sends no acknowledgment and the sender transmits again. Retries use airtime, so every device on the channel gets slower. The sender also moves to a simpler modulation, with a lower data rate.

> **Exam trap.** A less negative noise value is worse. A noise floor of -80 dBm is ten times more noise power than -90 dBm, and it takes 10 dB from the SNR.

<!-- section: what-changes-snr | objectives: 1.2.4 -->
## What raises or lowers the SNR

| Change | Signal | Noise floor | SNR |
| --- | --- | --- | --- |
| The client moves away and loses 6 dB | -6 dB | same | -6 dB |
| A video camera raises the noise by 8 dB | same | +8 dB | -8 dB |
| Channel width doubles, same total power | same | +3 dB | -3 dB |
| Access point (AP) power rises by 3 dB, measured at the client | +3 dB | same | +3 dB |
| AP power rises by 3 dB, measured at the AP | same | same | no change |

**Width.** A receiver collects noise over the whole channel. Twice the width means twice the noise power, so 3 dB more. From 20 MHz to 80 MHz there are two doublings: the SNR loses 6 dB if the total transmit power stays the same. In 6 GHz, some power rules let the total power grow with the width and hide this loss (chapter 21).

**Direction.** SNR is measured by a receiver. The value at the client describes the downlink, and the value at the AP describes the uplink. More AP power helps only the downlink. An antenna with more gain helps both directions, because it also collects more signal (chapter 15).

**Several noise sources.** Powers add up, decibels don't. Two independent sources of -95 dBm each give about -92 dBm, not -190 dBm.

A worked case: a client receives -61 dBm on a 20 MHz channel with a noise floor of -94 dBm. The administrator moves to 80 MHz with the same total power. A wireless camera then adds 5 dB of noise.

```text
Start              -61 - (-94)          = 33 dB
80 MHz             noise -94 + 6 = -88  -> 27 dB
Camera             noise -88 + 5 = -83  -> 22 dB
```

The RSSI never changed, but the link lost 11 dB of margin. It is now below the voice target.

<!-- section: interference-types | objectives: 1.2.2 -->
## Three kinds of interference

| Kind | Source | What happens | Usual cure |
| --- | --- | --- | --- |
| **Co-channel** | Wi-Fi devices on the **same** channel that hear each other | They detect each other and take turns: the channel is shared | More distance or less power between APs of the same channel, narrower channels |
| **Adjacent-channel** | Wi-Fi devices on **different but overlapping** channels | They may not detect each other, so they transmit together and frames are damaged | Channels that don't overlap: 1, 6 and 11 in 2.4 GHz |
| **Non-Wi-Fi** | Microwave oven, Bluetooth, cordless phone, video camera, Zigbee, radar | The device ignores the 802.11 rules; the noise rises or the channel looks busy | Find and remove the source, or change channel or band |

**Co-channel interference is mostly contention.** An 802.11 device listens before it transmits (clear channel assessment). When it hears another transmission, it waits. Two APs on channel 36 that hear each other share the capacity of one channel. SNR stays good, but each device waits longer. An AP can announce how busy its channel is in its beacons: the channel utilization of the QBSS load element goes from 0 to 255, so 128 means about 50 %.

**Adjacent-channel interference is mostly corruption.** With channels 1 and 3, a device can miss the other transmission during its check. Both transmit, and part of the energy falls into the other channel. The frames must be sent again. Two APs on channel 1 at least take turns.

In 5 GHz, 20 MHz channels touch each other without overlapping. Radios that are very close can still disturb each other, so Cisco asks for at least 2 m between APs with internal antennas.

**Non-Wi-Fi interference depends on the duty cycle**, the share of time during which the device transmits. A microwave oven disturbs 2.4 GHz for a few minutes. A continuous transmitter can make a channel unusable all day.

> **Exam trap.** Raising the power of every AP doesn't cure co-channel interference. Each cell gets larger, more APs hear each other, and contention grows.

802.11ax adds **BSS coloring**: a number from 1 to 63 marks each cell. A device that hears a frame of another color may ignore it and transmit. This doesn't replace a channel plan.

<!-- section: find-interference | objectives: 1.2.2 -->
## Find what a Wi-Fi radio cannot name

A normal Wi-Fi card decodes 802.11 frames. Naming another source, such as a video camera, needs spectrum analysis.

**On a Catalyst 9800**, CleanAir uses the spectrum hardware of the AP. It identifies the type of the device, its duty cycle and its severity, and gives each channel an **air quality** index from 0 to 100. A perfect channel has 100, and Cisco calls a value above 85 good. Each detected interferer lowers it.

```text
WLC-1(config)# ap dot11 5ghz cleanair
WLC-1(config)# end
WLC-1# show ap dot11 5ghz cleanair summary
WLC-1# show ap dot11 5ghz cleanair air-quality summary
WLC-1# show ap dot11 5ghz cleanair air-quality worst
```

An AP in local mode reports on the channel that it serves. An AP in monitor mode reports on several channels, but serves no client.

CleanAir also helps RRM (chapter 23) to choose channels:

- **Event-driven RRM**, disabled by default, changes the channel of an AP in local mode at once when air quality falls below a threshold: 35 with low sensitivity, 50 with medium, 60 with high.
- **Rogue contribution**, also disabled by default, lets a busy rogue AP trigger the same change. The default threshold is a duty cycle of 80 %. Air quality alone doesn't show this Wi-Fi traffic.
- **Persistent device avoidance** remembers sources that come back regularly, such as a microwave oven, and avoids their channel between two appearances.

**On the Meraki dashboard**, the **RF spectrum** page shows, for APs with a dedicated scanning radio, the channel utilization of each band and the neighboring APs. It separates neighbors on the same channel from those with some overlap.

<!-- section: rogue-access-points | objectives: 1.2.2 -->
## What a rogue access point is

For a Catalyst 9800, a **rogue** is any unauthorized network device: the wireless network detects it but doesn't manage it. Many rogues are simply the neighbors' APs.

| Situation | Risk |
| --- | --- |
| AP of the company next door | Shares the channel; not an attack |
| Personal router plugged into an office socket by an employee | Opens the **wired network** to anyone in range |
| AP that announces your SSID to attract your users ("evil twin") | Theft of credentials, interception |
| AP that copies the MAC address of one of your APs | Impersonation |

A **rogue client** is a client seen with a rogue AP. An **ad hoc rogue** is a network between clients without an AP.

The most serious case is a rogue on the **wired network**. The 9800 then sets the state **Threat** and classifies it as **Malicious** automatically, whatever the rules say. The dashboard separates the same case in **Air Marshal** as **Rogue SSIDs** (seen on the LAN), apart from **Other SSIDs** (interfering networks) and **Spoofs** (impersonation). It also lists **Malicious broadcasts** (sent to clients to keep them away from the real AP) and **Packet floods** (sent to your AP).

<!-- section: classify-contain-rogues | objectives: 1.2.2 -->
## Classify and contain rogues

On the 9800, no classification rule is active at first, so unknown APs are **Unclassified**. Rules are evaluated in priority order and the first match decides. Conditions include SSID, RSSI, encryption, duration and number of clients. A minimum RSSI for rogue detection keeps weak devices out of the list; the default, -128 dBm, accepts them all.

| Class | Use | States to know |
| --- | --- | --- |
| Friendly | Known AP that is not a threat | **Internal**: yours, for example a lab. **External**: a neighbor's |
| Malicious | AP that is a threat | **Alert**: reported only. **Threat**: on your wired network. **Contained** |
| Custom | Class given by your own rule | Can't be chosen by hand |
| Unclassified | No rule matched | **Alert** |

```text
WLC-1# show wireless wps rogue ap summary
WLC-1# show wireless wps rogue ap detailed 0200.5e10.0a01
Rogue BSSID                 : 0200.5e10.0a01
Is Rogue on Wired Network   : No
Classification              : Unclassified
Manually Contained          : No
State                       : Alert
RSSI                        : -48 dBm
```

To find the device, look for the AP that reports it with the **highest RSSI**: it is probably the nearest.

**Containment** sends deauthentication and disassociation frames so that clients leave the rogue. It has limits:

- It can harm a neighbor that did nothing wrong, and its frames use your own airtime. Meraki warns of **legal consequences**. First confirm that the device is in your network and is a risk.
- Protected management frames (PMF) let clients reject forged frames. Meraki says that containment doesn't work in 6 GHz for this reason. On the 9800, a rogue with PMF can stay in **Contained Pending**.
- The 9800 doesn't contain on DFS channels.

For a personal router on an office socket, the real cure is physical: shut the switch port and remove the device.

> **Exam trap.** "Contain every AP that isn't ours" is wrong. Classify first. A neighbor's network is Friendly, External.

<!-- section: read-the-evidence | objectives: 1.2.2, 1.2.4 -->
## Read the evidence together

A clinic reports slow Wi-Fi in four places. All values are measured in 5 GHz, with a 20 MHz channel.

```text
Place       Signal    Noise     SNR    Channel use   Air quality
Reception   -55 dBm   -92 dBm   37 dB  81 %          96
X-ray       -58 dBm   -75 dBm   17 dB  38 %          41
Archive     -80 dBm   -93 dBm   13 dB  12 %          97
Office      -57 dBm   -92 dBm   35 dB  22 %          97
```

- **Reception**: excellent SNR and clean air, but the channel is busy. Too many Wi-Fi devices share it. Work on channel reuse, not on power.
- **X-ray**: strong signal, high noise, poor air quality. A non-Wi-Fi device is active. Identify it with spectrum analysis, or change channel.
- **Archive**: normal noise, weak signal. This is a coverage problem: move or add an AP.
- **Office**: the radio is healthy. Look elsewhere: DHCP, authentication, server or uplink.

| Evidence | First suspect |
| --- | --- |
| Good RSSI, poor SNR | Noise |
| Good SNR, high channel use | Co-channel contention |
| Poor RSSI, normal noise | Coverage |
| Good SNR, low use, still slow | Not the radio |

<!-- section: key-points -->
## Key points

- SNR = signal - noise floor, in dB. Aim for 20 dB for data and 25 dB for voice.
- Noise closer to 0 dBm is worse. RSSI alone proves nothing.
- Twice the channel width: 3 dB more noise.
- More AP power improves the SNR at the client, not at the AP.
- Same channel: devices take turns. Overlapping channels: frames are damaged. Non-Wi-Fi: the source follows no 802.11 rule.
- CleanAir on the 9800 names non-Wi-Fi sources. Air quality goes from 0 (bad) to 100 (perfect).
- A rogue is an unmanaged device, not always an attacker. On the wired network it becomes a Threat.
- Containment is a last step: legal risk, limited by PMF, and not on DFS channels with the 9800.
