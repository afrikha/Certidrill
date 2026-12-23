A food factory wants voice headsets and scanners on Wi-Fi. A scan with a laptop shows two neighboring networks, both weak, and the installer declares the air clean. Three weeks after the opening, calls fail on the loading dock. An analog video camera has transmitted there for ten years, and no Wi-Fi scanner could show it. The **Layer 1 survey** looks at the radio energy itself, before the design. This chapter explains what it adds, how to prepare it, how to read its results and how each finding changes the design. WLSI chapter 73 shows how a controller reports interferers in daily operation. Chapter 18 deals with interference between your own cells.

<!-- section: why-layer1 | objectives: 1.3.1 -->
## What only a Layer 1 survey can show

A Wi-Fi adapter decodes 802.11 frames. Anything else is, at best, "noise". A **spectrum analyzer** measures energy on each frequency, whatever device produces it.

| Tool | Sees | Doesn't see |
| --- | --- | --- |
| Wi-Fi scanner | SSIDs, BSSIDs, channels, signal of each access point | A camera, a microwave oven, a motion sensor |
| Passive Wi-Fi survey | The same, on a floor plan | The type of a non-Wi-Fi source |
| Spectrum analyzer | All the energy in the band: Wi-Fi and the rest | Names of networks, security, clients |

Energy on a channel where the scanner finds no network probably comes from something that isn't Wi-Fi. Energy that matches a known access point is ordinary Wi-Fi: it asks for a channel plan, not for a hunt.

**Why before the design?** Because the result decides which channels, and sometimes which band, the design may use. Cisco's survey guide has spectrum analysis on its checklist. If the interferer appears after installation, the channel plan, the positions and the cabling may already be paid for.

> **Exam trap.** "The Wi-Fi scan shows free channels" doesn't mean that the spectrum is free. If the question asks how to find a source that isn't Wi-Fi, the answer is spectrum analysis, not a passive survey.

<!-- section: prepare | objectives: 1.3.1 -->
## Preparing: where, when and in which bands

A spectrum analyzer shows what is transmitted **here** and **now**. The preparation decides whether "here and now" is representative.

**Ask first.** Which wireless systems exist: cameras, headsets, alarms, sensors, audio and video equipment, remote controls? Who are the neighbors? When does each machine run? Which wireless purchases are planned?

**Choose the times.** An interferer that works at lunch, at night or during cleaning doesn't exist on Tuesday at 10:00. Visit during the real activity, more than once if the shifts differ, and leave a recording running for intermittent sources.

**Choose the places.** Start with the zones where a failure costs the most, then the kitchens, technical rooms, meeting rooms with audio and video equipment, laboratories, the edges of the building.

**Choose the bands.** Look at every band that the design may use:

| Band | Usual suspects |
| --- | --- |
| 2.4 GHz | Microwave ovens, Bluetooth, wireless cameras, baby monitors, game controllers, wireless microphones |
| 5 GHz | Radar (DFS channels), wireless cameras and video links, motion sensors |
| 6 GHz | Often quieter, but not reserved for Wi-Fi: AFC exists to protect the other users of the band |

If the building doesn't exist yet, the survey can only show the neighborhood. Say so in the report, and repeat the measurement when the building is in use.

> **Exam tip.** A clean result in an empty factory on a Sunday is a flaw of the method, not good news. Look for the day and the time in the stem.

<!-- section: read-spectrum | objectives: 1.3.1 -->
## Reading the spectrum: four questions

1. **Where in the band?** The frequency range tells which channels suffer.
2. **How wide?** Narrowband sources touch one channel or a part of it. Wideband sources cover several.
3. **How strong?** The level in dBm, at the place where the clients work.
4. **How often?** The **duty cycle** is the share of time during which the source transmits.

Tools draw this energy in several ways:

| View | Shows | Good for |
| --- | --- | --- |
| Current level by frequency | The instant | Following a source while you walk |
| Persistence (density) | Which levels come back often on each frequency | Recognizing a shape |
| Waterfall | Frequency and level over time | Intermittent sources, working hours |

The shape gives the family:

| Shape | Family | Examples |
| --- | --- | --- |
| Wide and always present | Wideband continuous transmitter | Analog camera |
| Wide, in bursts, only at certain hours | Microwave oven | Canteen, break room |
| Thin peaks that jump over the whole band | Frequency hopper | Bluetooth headset |
| Thin and fixed | Narrowband transmitter | Signal generator, some sensors |
| Short pulses on a DFS channel | Radar | Weather radar |

**A tool can miss a source.** Analyzers don't sweep a band at the same speed. A burst that is much shorter than one sweep can pass unseen. If the symptoms suggest an interferer and the screen is empty, compare the sweep time with the bursts, and look at the duration of the recording, before you conclude.

> **Exam trap.** Strength alone doesn't rank the interferers. A strong source that sends one burst from time to time, with a duty cycle of 1 %, leaves the channel almost always free. A weaker one at 100 % never does. The exception, in Cisco's CleanAir guide: short pulses that repeat fast. A jammer can close a channel with a very low duty cycle.

<!-- section: analyze | objectives: 1.3.1 -->
## Analyzing: from a finding to a decision

The factory is in the United States. The headsets need -67 dBm and an SNR of 25 dB. For these two values together, the noise must stay at or below -92 dBm: -67 - 25 = -92. The survey reports:

```text
Source              Frequency / channels      Level     Duty    When, where
A Microwave oven    2.4 GHz, upper half       -45 dBm   50 %    12:00-13:30, canteen
B Bluetooth         2.4 GHz, hops everywhere  -62 dBm   4 %     All day, offices
C Analog camera     5735-5755 MHz (ch 149)    -58 dBm   100 %   All day, loading dock
D Same camera       5735-5755 MHz (ch 149)    -84 dBm   100 %   All day, offices
E Radar             5 GHz, channel 120        -70 dBm   short   Several times a day
```

Take the design signal in each zone and compare:

- **C, on the dock.** A signal of -65 dBm against -58 dBm of interference gives -7 dB. No design can use channel 149 there. More power would have to add 32 dB to reach 25.
- **D, in the offices.** The access points give -60 dBm there, so 24 dB of margin above the camera. That is enough for data, and 1 dB short for voice. The same source is a disaster in one zone and a detail in another.
- **A, in the canteen.** Strong, but in 2.4 GHz, for 90 minutes, in a place where nobody works. If the headsets and the scanners use 5 GHz, it is noted and accepted.
- **B, in the offices.** A duty cycle of 4 % rarely justifies an action.
- **E, on a DFS channel.** An access point must leave a channel where it detects a radar. For voice, this means sudden channel changes. Remove the channel from the design, not from the building.

The width of the Wi-Fi channel matters too. The camera sits on channel 149. A 40 MHz channel made of 149 and 153 contains it, and so does an 80 MHz channel from 149 to 161. A narrow channel plan loses one channel; a wide one loses four at once.

> **Exam trap.** Don't average the site. "The mean noise is -88 dBm" hides a dock at -58 and offices at -95. The decision is taken zone by zone.

<!-- section: decide | objectives: 1.3.1 -->
## What the design does with an interferer

Try the answers in this order:

| Answer | When | Example |
| --- | --- | --- |
| **Remove or replace** the source | The customer owns it | Wired camera instead of the analog one; new microwave oven |
| **Move or change the channel** of the source | It must stay, and it can be adjusted | Wireless microphone, video link |
| **Avoid the channel** | The source is fixed, and enough channels remain | Channel 149 excluded on the dock |
| **Avoid the band** | The source covers the whole band | 5 GHz for the scanners, 2.4 GHz not used |
| **Accept and document** | Low duty cycle, or no users there | Bluetooth, canteen at lunch |

Avoiding has a price: count the channels that remain. In the United States, channels 36 to 48 and 149 to 165 are outside the DFS ranges: nine channels of 20 MHz. Without channel 149, eight remain. If the dock excludes channel 149 **and** every DFS channel, the design must reuse eight channels, and 40 MHz becomes harder to defend.

The factory replaces the camera with a wired one. The report still requires a **new measurement** after the removal: another source may have been hidden under the first one.

What doesn't work:

- **More transmit power.** It extends the co-channel interference, and does nothing for the uplink of the headsets.
- **More access points on the same channel.** They all wait or fail together.
- **Leaving it to RRM.** Automatic channel selection can avoid a bad channel afterward. It can't give back a band that is full, nor remove the source (chapter 24).

<!-- section: tools-layer1 | objectives: 1.3.1 -->
## Which instrument, and what it leaves out

| Instrument | Strength | Limit |
| --- | --- | --- |
| Portable analyzer: Chanalyzer with its Wi-Spy hardware, or the analyzer inside a survey device | Works before any network exists, anywhere on the site | Shows one place at a time, while somebody holds it |
| CleanAir on Cisco access points | Names the source, gives its duty cycle and severity, all day | Needs installed access points; in local mode, a radio reports on its serving channel only |
| Spectrum analysis from Catalyst Center | Live persistence, waterfall and interference charts, at a distance | A session lasts minutes, so an event that happens once a week can escape |

For a new site, only the portable analyzer is possible. For a site that already has Cisco access points, start with their history, then walk with the portable analyzer where the history points.

**Finding the source.** Walk in the direction where the level rises. A **directional antenna** on the analyzer shortens the search: turn slowly, and follow the strongest direction. Metal reflects, so take the direction from two or three places.

**The report** contains, for each finding: the type, the frequencies, the level in each zone, the duty cycle, the days and hours, the position, the decision and its owner. It also says what was **not** measured: closed rooms, a stopped production line, the night shift. A designer who reads "no interferer found" must know when and where nobody looked.

> **Exam trap.** CleanAir on radios that serve channels 36 and 44 says nothing about channel 149. "No interferer reported" isn't a proof for a channel that nobody served. Two ways to get one: a portable analyzer, or an access point in monitor mode, which reports on all the channels that it monitors but serves no client.

<!-- section: key-points -->
## Key points

- A Wi-Fi scan shows networks. A spectrum analysis shows energy, whatever its source.
- Do it before the design: the result chooses channels and bands.
- Measure during real activity, in the critical zones, in every band that the design may use.
- Four questions: which frequencies, how wide, how strong, how often. Duty cycle counts as much as level, except for fast short pulses.
- Wide and constant: analog camera. Jumping peaks: Bluetooth. Short pulses on a DFS channel: radar. Wide bursts at mealtimes: microwave oven.
- Voice at -67 dBm with 25 dB of SNR needs noise at or below -92 dBm.
- Decide zone by zone: remove, adjust, avoid the channel, avoid the band, or accept and document.
- After excluding channels, count what remains before you choose the channel width.
- More power and more access points don't cure an interferer.
- The report says what was found, and also what was not measured.
