A wide channel makes one access point fast. A whole floor needs many channels, so that neighbors don't wait for each other. This chapter shows how to choose the width, then how Radio Resource Management (RRM) sets channel, width and power on a Catalyst 9800 (IOS XE 17.18) and on the Meraki dashboard. EIRP limits are in chapter 21, SNR and interference in chapter 14, and the cloud version, AI-RRM, in chapter 74.

<!-- section: width-tradeoff | objectives: 2.3.2 -->
## What a wider channel gives, and what it costs

A wide channel is made of adjacent 20 MHz channels used as one: 40, 80, 160 or, with Wi-Fi 7 in 6 GHz only, 320 MHz. Each doubling has one benefit and two costs.

| Doubling the width | Effect |
| --- | --- |
| Data rate, same modulation and streams | About twice as high |
| Noise collected by the receiver | +3 dB, because the receiver listens to twice the spectrum |
| Number of separate channels | Divided by two, or a little more |

From 20 to 80 MHz, the noise rises by 6 dB. At the same received power, an SNR of 30 dB becomes 24 dB (chapter 14).

6 GHz is different when the limit is a **power density**. The US limit for a low-power indoor access point is 5 dBm per MHz: the allowed EIRP also rises by 3 dB for each doubling, up to the cap of 30 dBm, reached at 320 MHz.

> **Exam trap.** A wider channel never improves coverage in 5 GHz. At equal power it lowers the SNR, so clients at the edge of the cell change to slower modulations.

<!-- section: channel-count | objectives: 2.3.2 -->
## How many channels remain

The country and band decide the number. In the United States:

| Width | 5 GHz, channels 36 to 165 | 5 GHz without DFS channels | 6 GHz, whole band |
| --- | --- | --- | --- |
| 20 MHz | 25 | 9 | 59 |
| 40 MHz | 12 | 4 | 29 |
| 80 MHz | 6 | 2 | 14 |
| 160 MHz | 2 | 0 | 7 |
| 320 MHz | Not possible | Not possible | 3 |

The DFS channels (52 to 144) are shared with radar: an access point that detects radar must leave the channel at once. A region with 480 MHz, such as the EU, has room for one 320 MHz channel.

In 2.4 GHz, only channels 1, 6 and 11 don't overlap (US). One 40 MHz channel would leave no second separate channel for the neighbors: use 20 MHz. The Meraki dashboard doesn't offer 40 MHz in this band.

**Primary channel.** One of the 20 MHz parts is the *primary* channel. Clients that know only 20 MHz use it. On a 40 MHz channel made of 36 and 40, either can be the primary.

**Preamble puncturing.** Without it, interference on one secondary 20 MHz part of an 80 MHz channel makes all the secondary parts unusable: 20 MHz is left. With Wi-Fi 7 puncturing, only the bad part is removed: 60 MHz is left. It works in steps of 20 MHz and needs a channel of at least 80 MHz.

<!-- section: channel-reuse | objectives: 2.3.2 -->
## Channel reuse decides the width

Access points on the same channel that hear each other share the airtime (co-channel interference, chapter 14): the signal is good, but the throughput falls and the delay grows.

**Worked case.** An open floor in the United States has 14 access points that all hear each other. The hospital that owns it excludes DFS channels in 5 GHz.

| Width | Channels | Access points per channel | Spectrum in use |
| --- | --- | --- | --- |
| 80 MHz | 2 | 7 | 160 MHz |
| 40 MHz | 4 | 3 or 4 | 160 MHz |
| 20 MHz | 9 | 1 or 2 | 180 MHz |

The wide channels don't add spectrum to the floor. They only put more access points in the same queue: seven cells take turns with 80 MHz, one or two with 20 MHz. Here, 20 MHz is the right choice in 5 GHz. The 6 GHz band has 14 channels of 80 MHz: each access point can have its own.

| Situation | Width |
| --- | --- |
| 2.4 GHz, always | 20 MHz |
| 5 GHz, very dense area, or few channels allowed | 20 MHz |
| 5 GHz, ordinary office with most channels allowed | 40 MHz |
| 6 GHz, 1,200 MHz available, clients that support it | 80 MHz is a common start |
| 160 or 320 MHz | Isolated access points, or a place with no overlapping cell |

<!-- section: rrm-functions | objectives: 2.2.3 -->
## What RRM does on a Catalyst 9800

Access points measure neighbors, noise, interference and load, and RRM corrects the radio plan.

| Function | Decides | Runs on |
| --- | --- | --- |
| **Dynamic Channel Assignment (DCA)** | The channel | RF group leader |
| **Dynamic Bandwidth Selection (DBS)** | The channel width | RF group leader, as part of DCA |
| **Transmit Power Control (TPC)** | The power | RF group leader |
| **Coverage hole detection** | More power for one access point | The controller of that access point |
| **Event-driven RRM** | An immediate channel change after strong interference | Triggered by an access point with CleanAir |
| **Flexible Radio Assignment (FRA)** | The role of flexible radios: another band, client service or monitoring | Before DCA; its interval must be equal to or longer than that of DCA |

**RF group.** Controllers with the same **RF group name** (case-sensitive) can plan together. Their access points send neighbor messages over the air, authenticated with the group name. When access points of two controllers hear each other's valid messages at −80 dBm or stronger, the controllers form a group and elect a **leader** for each band.

> **Exam trap.** RF group and mobility group are different things. The RF group shares channel and power calculations; the mobility group lets clients roam between controllers (chapter 55). An access point with another RF group name fails the check and can be reported as a rogue.

<!-- section: dca-dbs | objectives: 2.2.3 -->
## Channel and width: DCA and DBS

DCA compares channels by received energy from other access points, noise and interference. Client load can be added, but is off by default. A change disturbs clients, so DCA moves only when the gain is large enough. Its **sensitivity** gives that threshold:

| Sensitivity | Required improvement (17.18) | Result |
| --- | --- | --- |
| High | 5 dB | Many changes |
| Medium (default) | 15 dB | Balanced |
| Low | 30 dB | Stable, few changes |

- **Interval:** 10 minutes by default. In a stable network, Cisco suggests some hours, with an **anchor time** that fixes the hour of the first run.
- **Startup mode:** after `dca restart`, ten runs of 10 minutes with high sensitivity. Do it in a maintenance window.
- **Freeze mode:** locks the present channels. Use it after DCA has run and the plan is stable.
- **Channel list:** RRM uses only the channels in the DCA list. An access point fixed on a channel outside it doesn't take part in RF grouping.
- **Width:** the value `best` turns on DBS, which chooses a width for each access point; a maximum keeps it reasonable. Cisco's pages disagree on the default (20 MHz or `best`), so set the width yourself. In 6 GHz, DCA stops at 160 MHz until you enable 320 MHz in the RF profile.
- **RF profile:** its RRM settings override the global ones for the access points that receive it through an RF tag (chapter 41).

```text
WLC-1(config)# wireless rf-network CAMPUS-RF
WLC-1(config)# ap dot11 5ghz rrm channel dca chan-width best
WLC-1(config)# ap dot11 5ghz rrm channel dca chan-width width-max WIDTH_40MHz
WLC-1(config)# ap dot11 5ghz rrm tpc-threshold -65
WLC-1(config)# end
WLC-1# show ap dot11 5ghz group
WLC-1# show ap dot11 5ghz channel
```

Set `best` first, then the maximum. Here, DBS can give 20 or 40 MHz, never 80.

**Event-driven RRM** doesn't wait for the next DCA run. When CleanAir reports a strong interferer, the access point can move within 30 seconds, and the bad channel is blocked for three hours. It is off by default.

<!-- section: tpc-coverage | objectives: 2.2.3 -->
## Power: TPC and coverage hole detection

TPC mostly **lowers** power, so that cells overlap enough for roaming, but not more. Version 1, the one that Cisco recommends, looks at the third loudest neighbor that hears the access point:

ideal power = maximum power + (threshold − level at which the third neighbor hears the access point)

**Worked case.** Maximum power 20 dBm, default threshold −70 dBm, third neighbor at −58 dBm. Ideal power = 20 + (−70 + 58) = **8 dBm**. With a threshold of −65 dBm, the result is 20 + (−65 + 58) = **13 dBm**. A higher threshold (closer to zero) gives larger cells.

The power moves by steps of 3 dB, one step at each run. Cisco's RRM white paper adds a margin: TPC lowers the power only if it is more than 6 dB above the ideal value, and raises it only if it is more than 3 dB below. The real level can therefore stay above the ideal one. A minimum and a maximum limit TPC, between −10 and 30 dBm.

**Coverage hole detection** works in the other direction. The access point sees clients whose signal is too weak. The controller raises the power of that access point when **both** the number and the percentage of failed clients reach their limits during 90 seconds.

| Setting | Default |
| --- | --- |
| Data and voice RSSI threshold | −80 dBm |
| Minimum number of failed clients per access point | 3 |
| Exception level (percentage of clients) | 25 % |

An access point has 40 clients, 4 of them at −84 dBm. The number is reached (4 is more than 3), but the percentage isn't (10 %): no correction.

> **Exam trap.** The TPC maximum also applies to coverage hole detection. If the maximum is too low, holes are detected and never corrected. And if a hole comes from clients that can't transmit louder, more access point power doesn't help: move or add an access point.

<!-- section: rrm-dashboard | objectives: 2.2.3 -->
## RRM on the Meraki dashboard

The dashboard uses the same function names, and its event log now says **RRM** where it said AutoRF. The settings are in **RF profiles** that you assign to access points.

| | Catalyst 9800 | Meraki dashboard |
| --- | --- | --- |
| Where the plan is computed | RF group leader, a controller | The cloud, for each dashboard network |
| Default rhythm | DCA and TPC every 10 minutes | Every 30 minutes |
| Channel width in 5 and 6 GHz | Fixed, or `best` with a maximum | Fixed, or **Auto** |
| Power | Steps of 3 dB | Down by 1 to 3 dB at each run, up at once if needed |
| Limits of power | Minimum and maximum of TPC | Range in the RF profile; never below 2 dBm in 2.4 and 5 GHz |
| Coverage hole detection | Can be turned off | Always on |

A TPC run has four steps: each access point measures its neighbors, the cloud requests the reports, it combines them and finds the direct neighbors, then it sends the corrections.

A manual channel or power on one access point overrides the profile. If the site loses its cloud connection, the access points keep their channel and power, but the optimization stops. After a loss of power, an access point receives its last RRM settings again if it returns within **seven days**.

<!-- section: rrm-symptoms | objectives: 2.2.3, 2.3.2 -->
## Reading the symptoms

| Observation | Likely cause | Action |
| --- | --- | --- |
| Good RSSI and SNR, high channel use, slow clients | Too many cells on one channel | Narrower channels, more channels in the list, less power |
| Channels change all day, short interruptions | DCA too sensitive, or an unstable neighborhood | Longer interval, lower sensitivity |
| Two controllers in one building choose the same channels | Different RF group names | Same name on both |
| All radios stay at a high power although cells overlap | Power fixed by hand, or the TPC minimum is too high | Automatic power, lower minimum |
| One access point suddenly leaves its 5 GHz channel | Radar on a DFS channel | Remove the channel if it repeats |

<!-- section: key-points -->
## Key points

- Doubling the width: twice the rate, +3 dB of noise, half the channels.
- Dense floor, few channels or 2.4 GHz: 20 MHz.
- DCA gives the channel, DBS the width, TPC the power, coverage hole detection more power for one access point.
- The RF group leader computes DCA and TPC; the local controller corrects coverage holes.
- TPC threshold closer to zero: more power. Coverage holes need both the number and the percentage of clients.
- On the dashboard, the cloud computes the plan for each network, and RF profiles hold the limits.
