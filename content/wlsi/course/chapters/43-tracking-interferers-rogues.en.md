Users of one ward lose their calls every day at noon. Another day, an unknown access point announces the company's SSID. The location engine of chapter 41 can show both on a map, but they come from two different detection systems, and their symbols don't mean the same thing. This chapter covers interferers and rogues **as tracked devices**: what feeds the map, how to read it, and how to walk to the right room. The rules, classes and containment of rogues are in chapter 72, and CleanAir settings and air quality in chapter 73.

<!-- section: three-devices | objectives: 4.2.3, 4.2.4 -->
## Three kinds of unwanted devices

| | Interferer | Rogue access point | Rogue client |
| --- | --- | --- | --- |
| What it is | A device that emits radio energy and is neither an access point nor a client: microwave oven, video camera, jammer, cordless phone | An access point that doesn't belong to your managed network | A client connected to a rogue access point |
| Speaks 802.11? | No: recognized by its **signature** | Yes: it has a MAC address and often an SSID | Yes: it has a MAC address |
| Detected by | **CleanAir** on the access points | **Rogue detection** on the access points | Rogue detection |
| Measured by | RSSI, **duty cycle**, severity, affected channels | RSSI, channel, SSID, security | RSSI, channel |
| Typical harm | Occupied channel, fewer data, lost calls | Entry to the wired network, or theft of passwords | Data on an unknown network |
| Next step | Remove the device or change the channel | Classify, find, then decide (chapter 72) | Find the user |

A neighbor's access point on your channel is a source of trouble too. But it speaks 802.11, so it appears as a **rogue**, not as an interferer on this map.

> **Exam trap.** Cisco Catalyst Center uses the word *Interferer* for one **class of rogue access point**: a foreign access point heard above −75 dBm (otherwise, *Neighbor*). It isn't a microwave oven. In a question, look at the evidence. An SSID and a BSSID mean a rogue. A device type and a duty cycle mean an RF interferer.

<!-- section: feeding-the-map | objectives: 4.2.3, 4.2.4 -->
## What must be on before the map can show them

Three conditions, in this order: the access points detect, the controller sends, the engine tracks.

**1. Detection.** For interferers, CleanAir must be enabled on the band and the access point must support it. For rogues, detection is enabled in the **AP join profile**, so it applies to the access points of the site tags that use this profile.

```text
WLC-1(config)# ap dot11 24ghz cleanair
WLC-1(config)# ap dot11 5ghz cleanair
WLC-1(config)# ap profile HOSPITAL-JOIN
WLC-1(config-ap-profile)# rogue detection enable
WLC-1(config-ap-profile)# rogue detection min-rssi -80
```

`min-rssi` ignores rogues that are heard more weakly than the value. The range goes from −128 to −70 dBm, and the default is **−128**: nothing is ignored. In a city center, −80 removes many neighbors, both from the list and from the map. The price is that a real rogue far from every access point is ignored too.

**2. Transport.** Rogues and interferers travel in different NMSP services:

```text
WLC-1# show nmsp capability
Service            Subservice
-----------------------------
RSSI               Rogue, Tags, Mobile Station,
Spectrum           Aggregate Interferer, Air Quality, Interferer,
Info               Rogue, Mobile Station,
Statistics         Rogue, Tags, Mobile Station,
AP Monitor         Subscription
On Demand Services Device Info
AP Info            Subscription
```

This command shows what the controller **can** send. What the engine **asked for** is in `show nmsp subscription summary`. If *Rogue* is absent there, the controller sends no rogue measurements to this engine.

**3. Tracking.** On CMX, select **Rogue Access Points**, **Rogue Clients** and **Interferers** among the tracking parameters. Cisco asks for both rogue parameters to follow rogue access points and their clients. Cisco Spaces: Detect and Locate has the same three types, and its eye icon then shows or hides each one on the map.

A case: the controller lists 40 rogue access points, and the CMX map shows none. Clients and tags are visible on the same floor. The access points detect, the session works, the floor is on the map. The remaining cause is step 3: rogue tracking isn't selected on CMX.

<!-- section: ap-mode | objectives: 4.2.3 -->
## The mode of the access point decides what is seen

An interferer exists for the map only if an access point listens to its channel.

| AP mode | Channels examined by CleanAir | Consequence |
| --- | --- | --- |
| **Local** | Only the channel that the radio serves | Doesn't see an interferer on another channel |
| **FlexConnect**, connected | Same as local | Same |
| **Monitor** | Several: all channels, the DCA list, or those of the country | Sees more, but serves no client |

A local mode radio measures between its own transmissions. When the channel is very busy, it has less time to detect.

CleanAir has one more limit: it isn't supported on a channel of 160 MHz.

So an empty map doesn't prove a clean floor. If the ward uses channels 36, 52 and 100, a video camera that occupies channel 149 is invisible to local mode access points. As long as nobody uses channel 149, it also harms nobody. Before you add this channel to the plan, a monitor mode access point can check it.

<!-- section: read-interferers | objectives: 4.2.3 -->
## Reading an interferer on the map

The map shows a symbol and a circle, the **zone of impact**: the area where the device can disturb the network. The details give the type and the measurements:

| Field | Meaning | How to use it |
| --- | --- | --- |
| **Type** | Signature: microwave oven, jammer, video camera, Bluetooth, continuous transmitter... | Tells you what to look for in the room |
| **Duty cycle** | Percentage of time during which it uses the channel | 90 % leaves almost nothing to Wi-Fi |
| **RSSI** | Power received by the access point that detected it | Strong: near this access point |
| **Severity** | Calculated value; it lowers the air quality index | Higher is **worse** |

One device heard by several access points should be one interferer, not four. The controller **merges** reports of the same type when the access points are RF neighbors, and gives the group a **cluster ID**. After a restart or a change of RF group, the neighbor relations are rebuilt. For a few minutes, one microwave oven can appear several times. Wait before you go and look for four ovens.

When the device stops, its cluster is kept for some time. If it comes back, it finds the same cluster and its history. This is useful for an oven that works only at noon.

**Filtering.** Short bursts would fill the map. CMX has two cutoffs, one on duty cycle and one on severity. An interferer below either one isn't tracked: it goes to the category **Not Tracked** of the tracking settings, although the controller still reports it. Cisco recommends setting them.

Two surprises:

- **BLE beacons** detected by CleanAir appear as interferers on CMX, even your own beacons.
- Interferers have **no location history** in Cisco Spaces: Detect and Locate. To prove the daily noon problem, use the reports of chapter 73, or look at the map at noon.

> **Exam trap.** Duty cycle and RSSI answer different questions. An interferer at −45 dBm with a duty cycle of 1 % is close, and harms little. One at −55 dBm with 95 % occupies the channel nearly all the time. Remove the second one first.

<!-- section: read-rogues | objectives: 4.2.4 -->
## Reading a rogue on the map

CMX shows each rogue access point in the color of its class: **Unclassified**, **Malicious**, **Friendly** or **Custom**. The class comes from the rules of the controller (chapter 72). By default no rule is active, so an unknown access point is *Unclassified* (*Malicious* if it is detected on your wired network). *Unclassified* means "nobody has decided yet", not "harmless".

The circle around a rogue is a trap. CMX uses a **fixed zone of impact of 3.28 feet (1 meter)** for every rogue access point, because the controller doesn't send it the transmit power of the rogue. The circle says nothing about the real coverage.

| Symbol | What the circle means |
| --- | --- |
| Interferer | Estimated area of disturbance |
| Rogue access point on CMX | **Nothing measured**: always the same size |

**Rogue clients** are tracked separately. They answer another question: *who uses the rogue?* If a rogue has the MAC address of one of your laptops among its clients, an employee is probably connected to it. On the controller, `show wireless wps rogue ap clients` with the MAC address of the rogue lists them. Unlike interferers, rogue clients do have a location history in Cisco Spaces.

The history of rogues in CMX is kept for 30 days by default, with its own setting, separate from the history of clients.

<!-- section: without-map | objectives: 4.2.4 -->
## Finding a rogue without a map

The controller doesn't calculate a position, but it knows **who hears the rogue best**. That is often enough to choose the corridor.

```text
WLC-1# show wireless wps rogue ap summary
MAC Address     Classification  State  #APs  #Clients  Last Heard           Highest-RSSI-Det-AP  RSSI  Channel  Ch.Width  GHz
-----------------------------------------------------------------------------------------------------------------------------
0014.d1d6.a6b7  Unclassified    Alert  1     0         12/21/2026 21:28:09  1416.9d7f.a220       -85   1        20        2.4
002a.10d3.4f0f  Unclassified    Alert  4     2         12/21/2026 21:29:39  1416.9d7f.b340       -48   36       80        5
```

Read the second line first. The rogue has two clients, four access points hear it, and the best one receives it at −48 dBm: it is close to `1416.9d7f.b340`. The first line is heard by one access point only, weakly, with no client. It is probably outside.

The method:

1. Find the rogue in the summary. Sort by RSSI, or filter on **your own SSID**: a foreign access point that announces it is the urgent case.
2. Open the detail: `show wireless wps rogue ap detailed` with its MAC address. The part **Reported By** gives each access point that hears it, with channel, RSSI and SNR.
3. Go to the access point with the **strongest RSSI**, then to the second strongest. The rogue is most likely near the first, on the side of the second.
4. Confirm with a capture on the same channel. Beacons from this BSSID prove that it still transmits.

Look at **Last Heard** too. The controller keeps a silent rogue until its timeout ends (`wireless wps rogue ap timeout`, 240 to 3,600 seconds). A rogue on the list may already be in somebody's bag.

> **Exam trap.** RSSI is negative: −48 dBm is stronger than −85 dBm. The nearest access point is the one with the value closest to zero.

<!-- section: choose-tool | objectives: 4.2.3, 4.2.4 -->
## Requirement to answer

| Requirement or symptom | Answer |
| --- | --- |
| "Show on the floor plan where the jammer is" | CleanAir on the access points, interferer tracking on CMX or Cisco Spaces |
| "Find interferers on channels that we don't use yet" | An access point in monitor mode |
| "The map is full of neighbors' access points" | Raise `rogue detection min-rssi`, for example from −128 to −80 |
| "The map is full of interferers that last a second" | Duty cycle and severity cutoffs |
| "Rogues on the controller, none on the map" | Rogue tracking on the engine, then the NMSP subscription |
| "Which of our users is connected to the rogue?" | Rogue client tracking |
| "One oven appears three times after a restart" | Wait for the neighbor relations, then the merge |
| "No map available, find the rogue now" | Access point with the strongest RSSI |

A position isn't a proof of danger. An access point of the shop next door can be drawn inside your wall, because every position has an error (chapter 52). Whether it is connected to **your** wired network is another question, answered in chapter 72. Don't contain a rogue only because of its place on a map: Cisco warns of legal implications.

<!-- section: key-points -->
## Key points

- Interferer: not 802.11, detected by CleanAir, described by type, duty cycle and severity. Rogue: 802.11, detected by rogue detection, described by BSSID and SSID.
- In Catalyst Center, *Interferer* is also a class of rogue access point.
- Three conditions: detection on the access points, NMSP subscription, tracking selected on the engine.
- Local and FlexConnect radios see interferers on their own channel only. Monitor mode sees several channels.
- The controller merges reports of one interferer when the access points are RF neighbors.
- CMX draws every rogue access point with a fixed 1-meter zone: it isn't its coverage.
- Cisco Spaces keeps a history for rogue clients, not for interferers.
- Without a map, start at the access point with the RSSI closest to zero.
