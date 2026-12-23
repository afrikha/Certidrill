"Wi-Fi everywhere" isn't one requirement. An e-mail waits half a second and nobody notices. A conversation with half a second of delay is painful. A tag on a wheelchair sends almost nothing, but three access points must hear it. This chapter says what real-time applications ask of a cell, compares the four deployment types (data, voice, video, location), and adds a constraint that depends on the country: the power allowed in 6 GHz. The radio and WLAN settings that give these results are in chapter 26, and the placement for location is in chapter 27.

<!-- section: real-time | objectives: 1.1.2 -->
## What makes an application real-time

A real-time application plays data as it arrives. A packet that comes too late is as useless as a lost packet. Three measures describe its needs:

- **Latency**: the time that a packet takes from one end to the other.
- **Jitter**: the variation of this time.
- **Loss**: the share of packets that never arrive, or arrive too late.

A file copy sends the missing packet again: slower, but right. A call can't wait for the second copy.

Cisco's tutorial on quality of service for video gives these targets:

| Application | Latency | Jitter | Loss | Throughput |
| --- | --- | --- | --- | --- |
| Voice | 150 to 300 ms at most | 50 ms at most | 1 % at most | Low: 16 to 320 kbps |
| Video conference, two-way | 150 to 300 ms at most | 50 ms at most | 0.5 % at most | Medium: 1 to 3 Mbps |
| Streaming video, one-way | 4 to 5 seconds at most | Almost no effect | 5 % at most | High: from about 1 Mbps to 20 Mbps in 4K |
| Data | No fixed target | No fixed target | Repaired by the protocol | Depends on the user's patience |

The throughputs are Meraki's planning figures. Test the real application.

Two lessons decide many questions:

1. **Throughput and real time are different needs.** A call uses little throughput and tolerates almost no delay. A film uses much more and tolerates seconds, because the player keeps a buffer.
2. **"Video" isn't precise enough.** Treat a conference like voice, with more throughput. A film isn't interactive. Ask which one the customer means.

These targets cover the whole path, WAN included. The cell may use only a part of them.

> **Exam trap.** "The link gives 200 Mbps, so voice will work" is false reasoning. Voice fails on delay, jitter, loss and slow roaming, and a speed test measures none of them.

<!-- section: voice-cell | objectives: 1.1.2, 1.1.4 -->
## What a voice deployment asks of a cell

A person walks while they talk. The phone must therefore find the next access point **before** it loses the first one. Voice needs good cells, and good borders between them.

Cisco's guide for the Wireless Phone 9821 gives current values:

| Requirement for voice | Value | Why |
| --- | --- | --- |
| Signal at the edge of the cell | −67 dBm or better | Below it, the phone raises its transmit power |
| SNR | 25 dB or more | A strong signal near a source of noise isn't enough |
| Overlap with the neighboring cells | 15 to 20 % | Time to roam during a call. Cisco's survey guidelines ask for **two** access points at −67 dBm or better at all times |
| Channel utilization | Below 40 %, on the access point in use **and** on its neighbors | A busy channel adds delay and loss |

Add two conditions that a drawing doesn't show:

- **Both directions.** Meraki's voice guide asks that the access point also hears the phone at −67 dBm or better. A phone transmits with less power than an access point can. If the access point is much louder, the user hears and isn't heard.
- **Every place where people walk.** Stairs, corridors, the lift lobby and the parking entrance are part of the voice area.

The phone's own guide is a source of constraints. For the 9821, it advises against DFS channels, recommends 802.11r fast transition, and prefers 5 or 6 GHz when a Bluetooth headset is in use, because Bluetooth works in 2.4 GHz. Another phone has another guide. If the stem gives a threshold, it replaces the usual value.

Here is a survey of a data network where a customer wants to add phones. The site uses the values of the table above.

```text
Place            Best signal   Second signal   SNR     Channel utilization
Open office      -58 dBm       -66 dBm         34 dB   28 %
Corridor         -64 dBm       -79 dBm         29 dB   25 %
Stairs           -75 dBm       -83 dBm         16 dB   12 %
Meeting rooms    -55 dBm       -65 dBm         35 dB   61 %
```

- **Open office**: ready for voice.
- **Corridor**: a call works, but the second access point is far too weak. Overlap is missing.
- **Stairs**: signal and SNR are both too low. Coverage is missing.
- **Meeting rooms**: the signal is excellent and the channel is too busy. Another access point on the **same** channel would make it worse. Capacity is missing (chapter 11).

> **Exam trap.** "−67 dBm everywhere, so the site is ready for voice" skips three requirements: SNR, overlap and channel utilization. Look for the second access point at −67 dBm.

<!-- section: video-cell | objectives: 1.1.2, 1.1.4 -->
## Video: first the direction, then the airtime

For a **video conference**, start from the voice requirements. Then add throughput, in both directions, for every active participant. For **streaming**, the delay is easy and the airtime is hard: many viewers receive a high rate at the same time.

Example: a school wants 30 tablets per classroom to watch a film at 4 Mbps, each at its own moment. The tablets have Wi-Fi 6 and two streams, so one 20 MHz radio gives about 101 Mbps (chapter 11).

```text
30 tablets x 4 Mbps       = 120 Mbps
120 / 101                 = 1.19      -> 2 radios for one classroom
Same film at 2 Mbps       = 60 Mbps   -> 0.59 of one radio
```

At 4 Mbps, one radio per classroom fails, even with a perfect signal. The designer has three choices: a second radio on another channel, a lower rate, or one common stream if all the pupils watch the same picture at the same time. The last one depends on multicast (chapter 26).

Meraki's advice is simple: things that don't move should be wired. A fixed conference system then uses no airtime.

<!-- section: four-types | objectives: 1.1.4 -->
## Data, voice, video, location: four designs

| | Data | Voice | Video | Location |
| --- | --- | --- | --- | --- |
| Main question | Is there enough airtime? | Can the user walk and talk? | How many flows, in which direction? | How many access points hear the device, and from where? |
| Signal at the edge | −67 dBm in the example of Cisco's guide for the 9800 (5 GHz) | −67 dBm | Conference: as voice | −67 dBm from **three** access points (Meraki guide) |
| SNR | Better when higher: it gives the rate | 25 dB | Conference: as voice | 25 dB (Meraki guide) |
| Where access points go | Where the users are | Overlap along every path | Where the viewers are | On the **perimeter** and inside, around the device |
| Typical failure | Slow when full | Calls cut while walking | Frozen picture at busy hours | Position far from the real one |

A network with perfect coverage can be useless for location. In a data design, access points often follow the central corridor, and one of them is enough to serve a client. A position needs several distances, from different sides. Meraki compares two plans of the same office: the design for location uses more than four times as many access points as the design for voice and data. If they interfere with each other, some may only listen.

Before you accept a location requirement, ask four questions:

1. **Which accuracy?** With an estimate based on signal strength, Cisco documents about 10 meters as a good result. "In which wing is the bed?" is realistic. "On which shelf is the box?" isn't.
2. **Which devices?** Phones, laptops, Wi-Fi tags or Bluetooth tags. The radio that hears them differs.
3. **How fresh?** A device that rarely transmits is drawn where it was, not where it is.
4. **Where?** The whole building, or only the emergency ward?

> **Exam trap.** A survey for voice shows one strong access point and one acceptable neighbor everywhere. The customer now wants to locate equipment. The design isn't ready: location needs three, placed around the device.

<!-- section: mixed-site | objectives: 1.1.4, 1.1.2 -->
## One building, several types

Work by area, and keep the **strictest** requirement in each one:

| Area of a hospital | Uses | What decides the design |
| --- | --- | --- |
| Wards and corridors | Calls, records, location of pumps | Location for the number and position of access points, voice for SNR, overlap and utilization |
| Stairs, underground passage | Calls | Voice coverage and overlap |
| Offices | Data, conferences | Voice values, and throughput |
| Waiting room | Visitors, films | Airtime |
| Archives | One scanner a day | Basic coverage |

If every area follows the rule of the wards, the extra radios cost money and create co-channel interference. If every area follows the rule of the offices, the pumps can't be located.

A customer who says "data today, voice next year" has given you a requirement. The access points for voice may be installed later, but the cables, the ports and the power must be planned now (chapters 21 and 22). The overlap must then be measured, and new access points are often needed.

<!-- section: six-ghz-constraint | objectives: 1.1.4 -->
## The region as a constraint: power in 6 GHz

In 6 GHz, the regulator defines classes of access points. The class decides the place and the power.

| Class | United States | European Union | Where |
| --- | --- | --- | --- |
| **Low power indoor (LPI)** | 5 dBm/MHz, 30 dBm EIRP at most | 23 dBm EIRP | Indoors only, no coordination |
| **Standard power (SP)** | 23 dBm/MHz, 36 dBm EIRP at most, in part of the band | Not available | Indoors or outdoors, under **AFC** |
| **Very low power (VLP)** | 14 dBm EIRP | 14 dBm EIRP | Very short distances |

**AFC** (Automated Frequency Coordination) is a service that tells each access point which channels and which power it may use at its position. It protects older licensed links. With the US limit for LPI, the allowed power depends on the width of the channel:

```text
20 MHz    5 + 10 x log10(20)   = 18 dBm
40 MHz                           21 dBm
80 MHz                           24 dBm
160 MHz                          27 dBm
Standard power, any of these     36 dBm
```

Consequences for a design:

- **Outdoors in the United States**, an access point needs standard power in 6 GHz, so AFC. **Outdoors in the European Union**, plan the service in 5 GHz.
- **AFC needs a position.** At least some access points must receive satellites (GNSS). Cisco recommends one with a GNSS module per switch, plus one spare.
- **The grant is refreshed every 24 hours.** If this fails, Meraki documents the result: an indoor access point goes back to low power, and an outdoor one turns its 6 GHz radio off.
- **The cell is smaller** than in 5 GHz at the same power. Check a 5 GHz plan again.

> **Exam trap.** "Use 6 GHz on the car park" has no answer without the region. United States: possible with standard power and AFC. European Union: no. Cisco's guide limits 6 GHz to indoor use outside the United States and Canada.

<!-- section: key-points -->
## Key points

- Voice and conferences fear delay, jitter and loss. Streaming fears missing throughput. Data repairs itself.
- Voice, by Cisco's phone guide: −67 dBm, SNR of 25 dB, 15 to 20 % of overlap, channel utilization below 40 %. The threshold in the stem comes first.
- Check the uplink, the stairs and the second access point, not only the best signal.
- Streaming is a calculation of airtime. A fixed screen belongs on a cable.
- Location needs three access points around the device, and an accuracy that the customer accepts.
- In a mixed site, decide by area, with the strictest requirement of each.
- 6 GHz: indoors at low power in both regions; outdoors only with standard power and AFC, in the United States and not in the European Union.
