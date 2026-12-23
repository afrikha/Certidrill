A nurse looks for an infusion pump. A help desk wants to know where a laptop was yesterday at 15:00. Both questions use the location engine of chapter 41, but the laptop is a **client**, and the pump carries an **RFID tag**. This chapter explains how each one is located, which settings decide whether it is tracked, and why a device that works perfectly can be absent from the map. Rogues and interferers are in chapter 43, and the quality of a position is in chapter 52.

<!-- section: how-located | objectives: 4.2.1 -->
## From a radio frame to a dot on the map

Every position follows the same path:

1. The device **transmits**. A client sends probe requests, a tag sends its beacons.
2. Several access points hear the frame and measure its **RSSI**.
3. The controller collects the measurements and sends them to the engine with NMSP (chapter 41).
4. The engine combines them with the place of the access points on the map and calculates **X and Y**.
5. The result is shown on the floor and kept in the history.

The first line has the biggest consequence: **the device decides how often it can be located**. The network can't locate a silent device. Cisco Spaces considers a device *active* when it probes at intervals of **five minutes or less**. A phone with its screen off, in deep power saving, can stop probing. It stays associated, and it isn't on the map.

Don't confuse this X and Y position with **presence** ("this visitor is on this site"), which needs neither a map nor several access points. Presence is in chapter 53.

> **Exam trap.** "The client is connected, passes traffic, and isn't on the map" isn't proof of a fault. First ask whether the device is asleep. CMX and Cisco Spaces show active devices, and the controller shows associated ones. This is also why their client counts never match: the Cisco Spaces guide says that they can't be compared directly.

<!-- section: client-states | objectives: 4.2.1, 4.2.5 -->
## Connected or only detected

The engines locate two kinds of clients:

| | Connected client | Detected client |
| --- | --- | --- |
| Also called | Associated | Unassociated, probing |
| Color on the map | **Green** | **Red** |
| Who is it? | A user of your WLAN | Anyone nearby with Wi-Fi switched on, passer-by included |
| Details available | MAC address, IP address, user name, SSID, manufacturer when known | Much less: no session on your network |
| Quality of tracking | Normal | **Best effort** |
| History | Yes | Not reliable: Cisco gives no valid history for a device that isn't associated or changes its MAC address |

On CMX, a click on a client draws lines to access points. **Blue** is the access point that serves the client. **Red** lines go to the access points used for the position. A detected client has only red lines, because nobody serves it.

Modern phones probe with **random MAC addresses**. One phone can then look like several visitors, and its path is cut each time the address changes. A device that joins your WLAN with a stable address can be followed. The controller has a separate setting, `wireless probe locally-administered-mac`, to report the probes sent with such locally administered addresses. If it is disabled, these phones can be absent from the map.

On the controller, probing clients are listed with a specific command, not with the usual client summary:

```text
WLC-1# show wireless client probing
```

Two limits of the CMX map explain strange screens:

- It displays at most **2,000 clients**. Above this number, it shows connected clients only. If connected clients alone exceed 2,000, it shows **none**. Use Analytics instead (chapter 51).
- Its search by MAC address covers the **whole hierarchy**. Searches by user name, IP address, SSID or manufacturer cover the **current floor** only. Enter the MAC address in lowercase with colons.

<!-- section: track-settings | objectives: 4.2.5 -->
## Choosing what is tracked

A device type is processed only if its tracking is enabled. In CMX, the **Tracking** tab lists wireless clients, rogue access points, rogue clients, interferers and RFID tags: "Only the elements selected here will be tracked". Cisco Spaces: Detect and Locate has the same five types.

Then **filters** remove part of the clients:

| Filter | Effect | Typical requirement |
| --- | --- | --- |
| **RSSI cutoff** for probing clients | Ignores weak probing devices. CMX default: **−85 dBm** | "Ignore people in the street" |
| **Exclude probing only clients** | Keeps connected clients only | "Track our users, not visitors" |
| **MAC filtering** | Allows or ignores given addresses | "Never track the printers" |
| **SSID filtering** | Ignores the clients of a given SSID. On CMX, a job clears the blocked SSIDs **every midnight**, unless the feature flag `location.filteredssidscleanupatmidnight` is false | "Don't track the staff network" |
| **Locally administered MAC filtering** (Cisco Spaces) | Acts on random addresses | "Random addresses fill the map" |

A cutoff of −75 dBm is stricter than −85 dBm: a device must be heard **louder** to be kept. A probing phone in the street heard at −80 dBm is tracked with the default value, and ignored with −75.

Be careful with the word "filter". There are two kinds:

| | Tracking filter | Display filter |
| --- | --- | --- |
| Where | Configuration of the service | On the map, in the dashboard |
| Effect | The device is **not processed** | The device is only **hidden** |
| For whom | Everybody | In Cisco Spaces, **only the user who set it**, even after logging out and in again |
| Criteria | RSSI, MAC, SSID, probing only | Connection status, SSID, manufacturer |

A case: two administrators open the same floor in Cisco Spaces. One sees 140 clients, the other 35. The second one set a display filter on one SSID last week, and it is still active. The button **Filter Devices** shows the number of active filters. When there are several, a device must match **all** of them.

Cisco Spaces: Detect and Locate can also show **sticky clients**, which stay associated with a distant access point although a closer one is available. The option is off by default, in **Preferences**, and the information comes from the controller.

> **Exam trap.** The eye icon in Detect and Locate shows or hides a type of device. It doesn't start tracking. If the counter of a type stays at zero, check the tracking setting before the icon.

<!-- section: time | objectives: 4.2.1, 4.2.5 -->
## How long a device stays, and its history

When a device goes silent, its dot doesn't disappear at once:

- The **controller** stops tracking a probing client after **five minutes** without a probe.
- **CMX** keeps a probing client for **10 minutes** by default.
- **Cisco Spaces** removes a device after **10 minutes** without any update from the controller.

So a dot is a *last known position*. A visitor who left eight minutes ago can still be displayed, although the controller no longer lists the phone.

For the past, both products offer a history:

| | CMX | Cisco Spaces: Detect and Locate |
| --- | --- | --- |
| Name | **Client Playback** | **Client History** |
| Goes back | Up to 30 days | Up to 30 days, chosen in a calendar |
| Shows | The movement of **one client at a time** | A 24-hour timeline in blocks of one hour, a map, or a list of X and Y with the time |
| Devices | Clients | Clients, tags, BLE tags and rogue clients. **Not interferers** |

In the Cisco Spaces timeline, green means associated, red means probing without association, and gray means not detected. In CMX, the client history itself is kept for 30 days by default (**Data Retention**). The 30 days of Client Playback don't depend on this setting.

The help desk question from the start is answered this way: search the MAC address, choose yesterday in the calendar, select the block of 15:00. A gray block only means "not detected": the laptop may have been off, asleep or away. It doesn't prove that the access points failed.

<!-- section: rfid | objectives: 4.2.2 -->
## RFID tags: only the active ones

An **active** tag has a battery and transmits 802.11 frames at a regular interval. The access points hear it as they hear a client. A **passive** tag has no battery and answers only to a special reader: the wireless network never hears it. The Catalyst 9800 supports **active tags only**. Cisco presents them as a way to follow high-value assets.

Tracking tags is enabled by default on the controller. The setting that matters is the **timeout**: how long the controller keeps a tag that it no longer hears. The default is **1,200 seconds** (20 minutes). Cisco's rule: about **three times the beacon interval** of the tag. For a tag that beacons every 30 seconds:

```text
WLC-1(config)# wireless rfid
WLC-1(config)# wireless rfid timeout 90
WLC-1(config)# end
WLC-1# show wireless rfid summary
RFID ID         VENDOR   Closet AP        RSSI   Time Since Last Heard
0012.b80a.c791  Cisco    7069.5a63.0520   -31    12 seconds ago
0012.b80a.c953  Cisco    7069.5a63.0460   -33    41 seconds ago
```

The guide doesn't define the column spelled `Closet AP`: read it as *closest*. It gives a zone, not a position. A tag doesn't have to be a client of a WLAN; `show wireless rfid client` lists only the tags that are. For one tag, use `show wireless rfid detail` with its MAC address: last time heard, number of packets, channel and data sent by the tag.

Several timers now follow each other. Compare all of them with the beacon interval:

| Place | Timer | Default |
| --- | --- | --- |
| Controller | `wireless rfid timeout` | 1,200 s |
| Controller to engine | NMSP notification interval for RFID | See `show nmsp notification interval` |
| CMX | RFID timeout, 60 to 10,800 s; less than 600 s recommended | **300 s** |
| Cisco Spaces | Removal of a device without update | 10 minutes |

A case: a warehouse uses Cisco Spaces. To save batteries, its tags beacon every 15 minutes. The tags appear, disappear after 10 minutes, then come back. On the controller, they stay in the list, because 15 minutes is less than the 20-minute timeout. The interval is longer than the time that Cisco Spaces waits. A shorter one fixes it, and costs battery life.

**Notifications.** CMX can send a message to an application when something happens to a tag:

| Type | Condition |
| --- | --- |
| **Battery Life** (tags only) | Low, Medium or Normal |
| **Emergency** (tags only) | Panic Button, Detached or Tampering |
| **Area Change** | The device changes campus, building or floor |
| **In/Out** | The device enters or leaves one area. The *In* and the *Out* condition go together, on the same hierarchy |

In a notification, **MAC Hashing** is enabled by default: the application receives a calculated value, not the address. Disable it if the application must recognize the tag.

> **Exam trap.** Increasing `wireless rfid timeout` keeps a tag longer in the list of the *controller*. It doesn't make the tag transmit more often, and it doesn't change the timer of CMX or Cisco Spaces.

<!-- section: diagnose | objectives: 4.2.1, 4.2.2, 4.2.5 -->
## A client or a tag is missing: where to look

Follow the path of the measurement. Stop at the first step that fails.

| Step | Question | Evidence |
| --- | --- | --- |
| 1 | Does the device transmit? | Screen on, tag battery, beacon interval |
| 2 | Does the controller hear it? | `show wireless client probing`, `show wireless rfid summary` |
| 3 | Does the engine receive measurements? | `show nmsp status`, `show nmsp subscription summary` |
| 4 | Is this type tracked, and not filtered? | Tracking and filtering settings of the engine |
| 5 | Is the access point that hears it on a map? | **APs Not Placed on Map** in Cisco Spaces |
| 6 | Is it only hidden? | Display filter, eye icon, 2,000 clients on CMX |

Reading the table by symptom:

- **One device missing, others present on the same floor**: steps 1, 4 or 6.
- **All tags missing, clients present**: the session is good. Check that tags are tracked on the controller and on the engine.
- **All devices of one floor missing**: step 5.
- **Nothing anywhere**: step 3.
- **All detected clients gone, connected ones present**: *Exclude probing only clients* is on, or CMX has passed 2,000 clients.

One more limit, for sensitive places: CMX can hash the MAC addresses of clients (**Data Privacy**, off by default). This has no effect on RFID tags, interferers and rogue clients.

<!-- section: key-points -->
## Key points

- A position needs a device that transmits, access points placed on a map, and measurements sent by the controller.
- Green is connected, red is detected only. Detected clients are followed on a best-effort basis.
- A sleeping phone can be associated and absent from the map.
- Tracking filters stop the processing; display filters only hide, and are personal in Cisco Spaces.
- CMX: probing cutoff −85 dBm by default, 10 minutes for a probing client, 2,000 clients at most on the map.
- History: 30 days. Cisco Spaces keeps none for interferers.
- Active tags only. Controller timeout 1,200 s by default, about three times the beacon interval.
- Compare the beacon interval with every timer: controller, NMSP, CMX or Cisco Spaces.
