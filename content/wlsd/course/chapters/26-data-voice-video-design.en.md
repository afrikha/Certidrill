Chapter 12 says what an application asks of a cell. This chapter chooses the radio and WLAN settings that give it. The three services pull in different directions: data wants throughput, voice wants a quiet channel and a second access point within reach, video wants both or neither, according to its direction. Most sites carry all three on the same radios. So the useful question is not "how do I design for voice?" but "what must change in this data design before the first phone arrives?". Location is in chapter 27, and the length of a roam in chapter 34.

<!-- section: compare | objectives: 2.4.1, 2.4.2 -->
## The same network, three sets of choices

| Decision | Data | Voice | Video |
| --- | --- | --- | --- |
| What sizes the cell | Rate that clients need at the edge | −67 dBm, SNR of 25 dB and overlap | Conference: as voice. Streaming: airtime |
| Width in 5 GHz | 40 MHz in an ordinary office, 20 MHz in high density | What channel reuse permits: a call needs little throughput | What channel reuse permits |
| Band | 5 and 6 GHz first | One good band everywhere, usually 5 GHz | 5 and 6 GHz |
| DFS channels | Useful: more channels | Advised against by Cisco's phone guide | Accept them if the interruption is tolerable |
| Aggressive load balancing, band select | Possible | **No** | **No** for interactive video |
| QoS profile | Silver (default) | Platinum (9821 guide) | Gold |

A setting that is good for one column can break another. Band select, for example, makes some clients wait before they get an answer in 2.4 GHz. A laptop doesn't care. A phone that roams during a call does.

> **Exam trap.** A wider channel is a data answer. For voice, it adds almost nothing and takes channels away from the neighbors.

<!-- section: data-design | objectives: 2.4.1 -->
## Designing for data: throughput where people sit

Data is tolerant, so its design is a balance between coverage, airtime and cost. Work in this order:

1. **Edge of the cell.** Cisco's guide for the 9800 surveys 5 GHz with −67 dBm. The same section of this guide calls an SNR of 25 or better the sign of a good radio link. A better SNR gives a higher rate, so each client uses less airtime.
2. **Number of radios.** Calculate from the active clients (chapter 11), not from the surface.
3. **Channels.** 40 MHz is a safe choice in an ordinary company. Stay at 40 MHz at most in a building shared with other tenants. Keep 80 MHz and more for places without overlapping cells. Give neighboring access points the same width.
4. **Overhead.** One to three SSIDs per band. Use RADIUS to give users their VLAN instead of adding SSIDs. Remove the 802.11b rates if no client needs them.
5. **Bands.** Put the clients that can use 6 GHz there. It leaves airtime in 5 GHz for the others.

Aggressive load balancing refuses a client at first, so that it tries another access point. It makes sense only where a second access point gives a good signal too. In a place with poor coverage, it only delays the connection. Cisco asks for a window of five clients or more, to prevent association errors.

A case. A law firm in a shared tower has 90 users on one floor and 6 access points. Speed is good at night and poor at 11:00.

```text
At 11:00, 5 GHz        Value
Signal at the desks    -55 to -64 dBm
SNR                    30 to 37 dB
Channel width          80 MHz
Channel utilization    64 %, of which 35 % from other tenants
```

The signal needs nothing. With 80 MHz, each radio covers four 20 MHz channels, so it meets more neighbors. Reduce the width to 40 or 20 MHz, and let RRM choose the quieter channels. More power would only make the firm louder in the offices of the neighbors, and they will answer.

> **Exam trap.** "The speed test at night gives 600 Mbps, so the design is right" measures an empty channel. Data problems appear when the channel is shared.

<!-- section: voice-radio | objectives: 2.4.2 -->
## Designing the radio for voice

The targets come from the phone's guide. For the Cisco Wireless Phone 9821: −67 dBm, 25 dB of SNR, 15 to 20 % of overlap, and channel utilization below 40 % on the connected access point and its neighbors. The design turns them into choices:

| Target | Choice that gives it | Choice that breaks it |
| --- | --- | --- |
| Overlap | More access points with moderate power | Fewer access points at full power |
| Balanced link | Maximum power close to what the phone can answer | 20 dBm against a phone at 12 dBm |
| Low utilization | One SSID for phones, narrow enough channels, no low rates | Visitors' films on the same radio |
| No sudden channel change | Channels without DFS, DCA at long intervals | DCA every 10 minutes, radar channels |
| Roaming | 802.11r, the same settings on all access points | A stairway on another design |

For access points with three bands, the same guide advises 2.4 GHz at the lowest power, then 5 GHz, then 6 GHz, with 3 to 5 dB between bands. Its example is 3, 8 and 13 dBm. The losses grow with the frequency, so equal powers give unequal cells.

If phones use Bluetooth headsets, 2.4 GHz isn't a good band for them: Bluetooth works there too.

> **Exam trap.** A voice cell isn't a strong cell. It is a **balanced** cell with a neighbor. Raising the access point's power improves the downlink on the drawing and leaves the uplink where it was.

<!-- section: voice-wlan | objectives: 2.4.2 -->
## The WLAN for phones, and the path behind it

| Setting | Choice for voice | Reason |
| --- | --- | --- |
| SSID | Its own, if the phones need another security or band than the rest | A different need, not a different department |
| 802.11r | On, over the air | Shorter roam with 802.1X |
| WMM | Required | Without it, no priority on the air |
| Peer-to-peer blocking | **Off** | Two phones on the same WLAN talk to each other directly |
| DHCP required | **Off** | A phone that roams must not wait for DHCP |
| Session timeout | Long | A new authentication during a call is a risk, and costs battery |
| Admission control | As the phone's guide says | Some phones use it, and then 12 Mbps must be enabled. The guide of the 9821 disables it |

Admission control shows how to read a question. It protects the calls in progress: the radio refuses a new call when its share for voice is full. It helps only if the phones ask for permission. It doesn't add capacity.

The priority must survive the whole path. The design gives each part a task:

- **Phone**: marks voice with DSCP 46.
- **Access point**: keeps this DSCP toward the network (DSCP trust, the default since IOS XE 17.4).
- **Switches and WAN**: trust DSCP and have a priority queue. Otherwise, the call waits behind a backup.
- **FlexConnect with local switching**: the predefined metal policies aren't sent to the access points, so the design needs a custom policy.

For softphones on laptops, a separate SSID isn't possible: voice and mail come from the same device. The WLAN stays shared, and the marking or the recognition of the application separates the packets.

> **Exam trap.** QoS decides who goes first. It doesn't create airtime or repair a weak signal. If all the phones suffer on the same staircase, look for a signal. If they suffer at noon, look at utilization. If they suffer only between two sites, look at the WAN.

<!-- section: video-design | objectives: 2.4.2 -->
## Video: conference, individual streaming, common stream

| Kind | Behaves like | Design |
| --- | --- | --- |
| Conference | Voice with throughput, both directions | Voice cell, then airtime for each participant |
| Film that each person starts | Data, with a high constant rate | Airtime only: one copy per viewer |
| One live picture for many | One packet for all, or one copy per viewer | Choose between multicast and conversion to unicast |

**Conference case.** Thirty people in a room each send 1.5 Mbps and receive 1.5 Mbps. One radio gives about 101 Mbps to these clients. The customer also has phones there, and asks for less than 40 % of utilization.

```text
Need           30 x (1.5 + 1.5)          =  90 Mbps
One radio      101 x 0.40                =  40.4 Mbps that may be used
Radios         90 / 40.4 = 2.23          -> 3 radios, on 3 different channels
```

Counting one direction only gives 45 Mbps, thus 2 radios, and a room that fails.

**Common stream case.** A lecture is sent at 5 Mbps. Multicast leaves the access point at the lowest mandatory rate, once for everybody. After conversion, each viewer has a copy at their own rate, about 101 Mbps of throughput here.

```text
Multicast at 12 Mbps       5 / 12    = 42 % of the airtime, for any number of viewers
Multicast at 24 Mbps       5 / 24    = 21 %
Unicast, 3 viewers         15 / 101  = 15 %
Unicast, 10 viewers        50 / 101  = 50 %
Unicast, 25 viewers       125 / 101  -> impossible on one radio
```

The multicast lines ignore the overhead, so the reality is worse. The comparison still decides:

| | Multicast | Converted to unicast (Media Stream) |
| --- | --- | --- |
| Lost frame | Never sent again | Acknowledged and sent again |
| Cost | Fixed, high at a low rate | Grows with each viewer |
| Good for | Many viewers on one radio, with a high mandatory rate | Few viewers per radio, and a picture without defects |
| Watch | Every client must receive the mandatory rate | Admission control exists with central switching only, not in FlexConnect local switching |

> **Exam trap.** "Raise the mandatory rate to 24 Mbps" repairs the airtime of the lecture and shrinks the cell. Without a new survey, the last row loses the network.

<!-- section: add-voice | objectives: 2.4.1, 2.4.2 -->
## Adding voice to a data design

A regional hospital has 14 access points on a floor, installed for data. It buys phones that transmit at 12 dBm, with the targets of the 9821 guide.

```text
                              Measured        Target for voice
Power of the access points    17 dBm          About 12 dBm
Signal at the cell edge       -67 dBm         -67 dBm
Second access point there     -81 dBm         Overlap of 15 to 20 %
SNR at the edge               27 dB           25 dB
Utilization at 10:00          52 %            Below 40 %
SSIDs in 5 GHz                6               1 to 3
```

At first sight, signal and SNR pass. Now lower the power to 12 dBm, to balance the link: the edge falls to −67 − 5 = **−72 dBm**. The target is lost, and the overlap was already missing. The conclusions are:

1. New access points are necessary. A new survey gives their number and places.
2. The six SSIDs become three or fewer. This reduces the utilization before any purchase.
3. The new radios need free channels. Without DFS, reduce the width to 20 MHz.
4. Ports, power and cables follow (chapters 21 and 22).

"Set the WLAN to Platinum" is part of the project, but it answers none of the failed lines.

**Validation.** Prove voice with a call, on the real phone, while walking the paths of the users, at a busy hour. Measure both directions. Prove data with the number of clients that was agreed. Prove video with all the viewers at the same time.

<!-- section: key-points -->
## Key points

- Data: throughput at the edge, active clients, 40 MHz in an ordinary office, few SSIDs.
- Voice: balanced power, a second access point, a quiet channel, no DFS, no band select or load balancing.
- Voice WLAN: 802.11r, WMM required, no peer-to-peer blocking, no DHCP required. Admission control follows the phone's guide.
- QoS orders the packets. It gives neither signal nor airtime.
- Conference: count both directions. Common stream: multicast has a fixed cost, unicast copies grow with the viewers.
- A data design becomes a voice design with more access points at lower power, not with a new QoS profile.
