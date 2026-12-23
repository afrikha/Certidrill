A company has offices, an atrium and a warehouse in one building. The clients, the heights and the walls differ, so one set of radio values can't suit all three. On a Catalyst 9800, the answer is one RF profile for each kind of place, given to its access points by an RF tag. This chapter shows how to divide a building, then how to choose the data rates, the power range and the RX-SOP threshold. What RRM does inside these limits is in chapter 24, and the complete design of a very dense place is in chapter 28.

<!-- section: which-object | objectives: 2.3.2 -->
## Which object holds which decision

| Object | Holds | One for |
| --- | --- | --- |
| **RF profile** | Radio settings of one band: data rates, power range, TPC threshold, channel list, coverage limits, clients per radio, RX-SOP | A band and a kind of place |
| **RF tag** | The names of the RF profiles: 2.4, 5 and, if needed, 6 GHz | A group of access points |
| **Radio profile** | Hardware settings of one radio: number of antennas, beam mode and direction | A slot, linked in the RF tag |
| WLAN and policy profile | Security, VLAN, QoS | A service |

Three consequences for a design:

- **The RF profile acts on the radio, so on every SSID of that band.** You can't disable low rates for the employees only, on the same radio.
- **An access point has one RF tag.** The border between two radio designs is a border between access points, not between users.
- **A radio profile isn't an RF profile.** "Use the narrow beam of a stadium antenna" belongs to the radio profile. "Remove 6 Mbps" belongs to the RF profile.

The C-ANT9104 stadium antenna is a special case. Its beam mode has no default, so the design must give one. RRM isn't supported on it, so channel and power are part of the design too.

> **Exam trap.** A new SSID doesn't create a new radio design. If the warehouse needs other data rates than the offices, change the RF tag of its access points.

<!-- section: divide | objectives: 2.3.2 -->
## Dividing a building into radio designs

Make a new RF profile when a **place** differs, not when a department differs. Look for a difference in height, antenna, density, or in the oldest client that must connect.

| Area | What is different | 5 GHz RF profile |
| --- | --- | --- |
| Offices, 3 m ceiling | Ordinary density, phones and laptops | Lowest mandatory rate 12 Mbps, 40 MHz, wide power range |
| Atrium, access points at 12 m | Distance to the users | Higher **minimum** power |
| Lecture hall, 300 seats | Density | 24 Mbps, 20 MHz, low and narrow power range |
| Warehouse, directional antennas | Aisles, scanners | Narrow power range around the surveyed value |

Name the profiles after the area, the antenna and the use. Don't configure access points one by one: Cisco's guide for large venues advises against static settings, because nobody can check that they stay consistent.

Keep the number of profiles low, and watch the borders between areas:

- The best practices guide advises against different DCA channel lists in **neighboring** areas. The calculation of channels suffers.
- If two controllers share an RF group, give both the same RF profile settings. The group leader uses its own.
- Giving another RF tag to an access point makes it join the controller again. Plan a maintenance window.

> **Exam trap.** A tag that names an RF profile that doesn't exist stops the radios. If a whole area goes silent after a change of design, compare the names first.

<!-- section: data-rates | objectives: 2.3.2 -->
## Data rates: the edge of the cell and the cost of management

The access point sends beacons at its **lowest mandatory rate**. A client must understand this rate to join and to stay. The rate therefore has two effects:

- a higher rate needs a better signal, so the usable cell is smaller;
- a higher rate makes beacons and multicast shorter, so more airtime remains.

| Kind of site | Lowest mandatory rate suggested by Cisco |
| --- | --- |
| Outdoors, or a site where range matters most | 6 Mbps |
| Ordinary company, starting point | 12 Mbps |
| Well-designed high density | 24 Mbps |

Disable the rates below it. Three constraints can stop you:

- **An old client.** 802.11b devices need 1 to 11 Mbps in 2.4 GHz. Replace them, or accept the cost.
- **Voice with admission control.** TSPEC and call admission control need 12 Mbps enabled. A 24 Mbps minimum breaks them.
- **The present coverage.** A design surveyed for 12 Mbps can have holes at 24 Mbps. Go up step by step, and measure again.

```text
Survey of a corridor                      At 12 Mbps    At 24 Mbps
Middle, best access point  -62 dBm        joins         joins
Far end, best access point -79 dBm        joins         some scanners don't join
```

Here, 24 Mbps means one more access point at the far end.

> **Exam trap.** Raising the minimum rate reduces the area where clients can **join**. It doesn't reduce the area where the radio **interferes**: the power is the same. Only less power, another antenna or another channel does that.

<!-- section: power-range | objectives: 2.3.2 -->
## The power range: correcting what TPC can't see

TPC computes a power from what neighboring access points hear. The minimum and the maximum of the RF profile keep the result useful for clients.

**Case 1, the atrium.** The access points hang at 12 m and hear each other without any obstacle. The third neighbor is at −55 dBm. With a maximum of 20 dBm and the default threshold of −70 dBm:

```text
Ideal power      20 + (-70 + 55)          =   5 dBm
Survey on the floor at 5 dBm              = -73 dBm
Requirement                               = -67 dBm   -> 6 dB missing
Minimum power to set   5 + 6              =  11 dBm
```

The neighbors are close by radio, and the users aren't. A **minimum** of 11 dBm meets the requirement on the floor. The price is more co-channel interference between these access points, so check the channels.

**Case 2, the phones.** The maximum of the profile is 20 dBm, and the phones transmit at 14 dBm. Near the edge, a phone receives −67 dBm from an access point at 20 dBm. On the same path, with the same antennas, the access point hears the phone 6 dB weaker, at −73 dBm. Lower the **maximum** to a value that the phones can answer, and place the access points closer.

| Need | Setting | Side effect to check |
| --- | --- | --- |
| Users far below, or rooms along a corridor | Higher minimum | More interference |
| Lecture hall that fills quickly: people absorb the signal | Minimum that the **full** room needs | More interference while it is empty |
| Weak clients, equal links | Lower maximum | Coverage hole detection can't go above it |
| Directional antennas, planned cells | Minimum and maximum equal or close | RRM can't absorb a failed neighbor |

> **Exam trap.** The TPC threshold and the power range aren't the same tool. The threshold changes the target for all the radios of the profile. The range only stops the result at a limit. These powers don't include the antenna gain.

<!-- section: rx-sop | objectives: 2.3.3 -->
## RX-SOP: how weak a frame the radio still listens to

RX-SOP (receive start of packet) is a level in dBm. The radio doesn't decode a frame that arrives below it. A **higher** threshold, closer to zero, makes a **smaller** receive cell.

| Threshold | 2.4 GHz | 5 GHz | Receive cell |
| --- | --- | --- | --- |
| High | −79 dBm | −76 dBm | Smallest |
| Medium | −82 dBm | −78 dBm | Smaller |
| Low | −85 dBm | −80 dBm | A little smaller |

`auto` turns the function off in practice: the radio tries to decode every frame. A custom value also exists, and Cisco's guide for large venues advises it even when it equals a preset. A new threshold needs no radio reset. The threshold is set for a band, or in an RF profile, so for one kind of place. It works in local, FlexConnect, bridge and Flex+Bridge modes.

What it is for: in a stadium or an auditorium, an access point hears distant cells on its channel. It ignores them, and its channel is free more often. Cisco also names clients with a weak link that stay too long on a distant access point.

What it doesn't do:

- It doesn't change what the access point **transmits**. Neighbors still hear it.
- It doesn't change what the **clients** hear. They still wait for the distant cell.
- It doesn't add coverage. Too aggressive, it creates a hole: the client receives the network, and the network ignores the client.

> **Exam trap.** "RX-SOP high" sounds like "more sensitive". It is the contrary. High means a high threshold: the radio listens to **fewer** frames.

<!-- section: choose-threshold | objectives: 2.3.3 -->
## Choosing a threshold from measurements

The threshold must be above the distant cells, and below the weakest client that you want to serve. So you need two measurements **at the access point**, not at the client.

An auditorium, 5 GHz, measured during an event:

```text
What the access point receives                        Level
Weakest client inside its area                       -70 dBm
Phones at the back, held against the body            -77 dBm
Access points of the next hall, same channel         -80 to -84 dBm
```

| Threshold | Next hall | Clients at −70 | Phones at −77 |
| --- | --- | --- | --- |
| High, −76 | Ignored | Served | **Lost** |
| Medium, −78 | Ignored | Served | Served, 1 dB above the limit |
| Low, −80 | Ignored below −80 only | Served | Served |

"High" cleans the channel best and loses the phones at the back. "Medium" ignores the next hall too, but a margin of 1 dB isn't a design: a hand or a head costs more. The sound answer is to bring these phones closer to another access point first, and to test the threshold with a full room.

Before you use RX-SOP, check the evidence. Cisco's guide for large venues gives a sign: a channel utilization above about 10 % **without clients**. If the channel is busy because of your own clients, the threshold frees nothing. If the source isn't Wi-Fi, look at chapter 15.

Order of work for a dense area:

1. Antennas and positions.
2. Channels and width.
3. Power range.
4. Data rates.
5. RX-SOP, last, in one RF profile, on a few access points, then measured.

RX-SOP comes last because it adapts to the cell that the other four have made.

> **Exam trap.** Low power and a high RX-SOP threshold shrink different directions of the link. If the threshold cuts clients that still receive a good signal, raising the transmit power makes it worse: they see the network from farther away, and are ignored.

<!-- section: review | objectives: 2.3.2, 2.3.3 -->
## Reviewing a radio design

| Proposal | Flaw |
| --- | --- |
| One RF profile for offices, atrium and warehouse | Three heights and densities, one compromise |
| 24 Mbps minimum in a hospital whose phones use admission control | 12 Mbps must be enabled |
| RX-SOP high on the whole campus, "for roaming" | Meant for dense places; creates holes in ordinary cells |
| Channel list A on the left side of a floor, list B on the right side | The areas are neighbors; the channel plan suffers |
| Maximum power 8 dBm, coverage hole detection expected to repair the edges | It can't exceed the maximum |
| Minimum power raised on every floor because of the atrium | Give the atrium its own profile |

<!-- section: key-points -->
## Key points

- RF profile: settings of one band. RF tag: brings the profiles to access points. Radio profile: antennas and beams of one radio.
- Divide by place: height, antenna, density, oldest client. Not by department.
- Lowest mandatory rate: 6 Mbps for range, 12 to start, 24 in high density. Admission control needs 12.
- A higher rate shrinks the area where clients join, not the interference.
- Minimum power for users far below; maximum power for weak clients.
- Higher RX-SOP threshold: smaller receive cell; `auto`: no threshold in practice. Measure at the access point, keep a margin, apply it last.
