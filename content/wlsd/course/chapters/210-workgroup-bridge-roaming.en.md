An automated cart in a factory carries a controller, a camera and a safety scanner. All three have an Ethernet port, none has Wi-Fi, and the cart never stops moving. A **workgroup bridge** (WGB) connects them: it is an access point that behaves as a Wi-Fi client, with a wired network behind it. This chapter says when to choose it, what the wireless network must offer to it, and how to design its roaming.

<!-- section: choose-wgb | objectives: 2.6.3 -->
## Choosing a workgroup bridge

The WGB makes a **single wireless connection** to an access point, as a client does. It learns the MAC addresses of its wired devices and reports them to the controller, which shows them as clients too.

| | Workgroup bridge | Universal WGB | Mesh access point |
| --- | --- | --- | --- |
| Belongs to | The clients | The clients | The infrastructure |
| Connects to | A Cisco access point managed by a controller | Also an access point of another vendor | A parent of its own mesh |
| Wired devices | Up to 20 clients in total, wired and wireless | **One** | A wired network, by Ethernet bridging |
| Made to move | Yes, it roams | As any client | No. It changes parent after a failure |
| Extends the Wi-Fi network | No. Some models serve a few wireless clients on a second radio | No | Yes, with the same WLANs |

Four cases:

- **A cart, a crane or a bus with several wired devices**: WGB.
- **One wired printer, in a building with another vendor's Wi-Fi**: universal WGB. Not every model supports it: the 9800 guide excludes it on Wi-Fi 6 access points.
- **A yard without cables where phones need Wi-Fi**: mesh (chapter 29).
- **A fixed machine beside a network socket**: a cable. A WGB would use airtime for nothing.

Count the devices early. A production line with 24 machines on one switch exceeds the limit of 20. Divide the switch between two WGBs, or lay a cable.

> **Exam trap.** "It is an access point, so it extends coverage" is the false friend of this topic. A WGB takes part in a cell; it doesn't create a new one for the building.

<!-- section: infrastructure-conditions | objectives: 2.6.3 -->
## What the infrastructure must offer

A WGB isn't an ordinary client. The WLAN that it joins needs special settings:

| Condition | If it is missing |
| --- | --- |
| **Aironet IE** enabled on the WLAN | The WGB can't associate |
| 802.11r **not in adaptive mode** on this WLAN | The WGB can't associate, according to the guide for industrial access points. Adaptive is the default of a 9800 WLAN (WLCOR) |
| Security that the WGB supports: open, pre-shared key, or 802.1X with EAP-FAST, PEAP or EAP-TLS. No web portal | The connection fails |
| **WGB VLAN support** in the policy profile, if the wired devices use several VLANs | The devices don't reach their own VLAN |
| Signal designed for the place of its antenna | A good survey at 1 m proves nothing for an antenna on a roof at 3 m |

These conditions often lead to a **dedicated SSID**. Cisco's guide for large public networks advises turning Aironet IE off, and other clients may use adaptive 802.11r. A separate SSID for the machines avoids a compromise. It costs beacons, so check the total number of SSIDs (chapter 11).

The design of the wired side has limits as well:

- **One VLAN per MAC address.** A small router with one address in several VLANs doesn't work behind a WGB.
- **No MAC filtering, no web authentication and no idle timeout** for the wired devices.
- **Policy is inherited.** The wired devices take the QoS and the AAA override of the WGB. If two devices need different treatment, plan two VLANs or two WGBs.
- **802.1X on a wired device behind the WGB** fails with a power injector, which drops these frames. Cisco proposes a PoE+ hub behind the WGB instead.
- **No BPDUs.** The guide for the IW9167E says that a WGB drops them. Two WGBs behind one switch can create a Layer 2 loop that spanning tree doesn't see.
- **Identical machines with the same private addresses** need one-to-one Layer 2 NAT on each WGB (same guide). Each device then has a unique outside address.

> **Exam trap.** The security, the signal and the password are right, laptops connect, and the WGB never does. Look for what laptops don't need: Aironet IE, and an 802.11r mode that the WGB accepts.

<!-- section: when-it-roams | objectives: 2.6.3 -->
## When a workgroup bridge decides to roam

As for any client, the WGB decides. The difference is that you configure its decision, so it belongs to your design. On Cisco's industrial access points in WGB mode, three events start a roam:

| Trigger | Meaning | Default in the 17.18 guide of the IW9167E |
| --- | --- | --- |
| **Low signal** for a **period** | The level stays under a threshold for this time | −70 dBm, 20 seconds |
| **Missed beacons** | The access point isn't heard any more | 10 |
| **Too many retries** of a packet | The link no longer works | 64 |

The first trigger is the only one that acts **before** the link fails. Compare its period with the speed of the machine.

```text
Cart at 2 m/s, access points every 25 m along the aisle
Level under -70 dBm during 20 s      2 x 20  = 40 m traveled
Zone where both cells are usable     6 m     -> 6 / 2 = 3 s
```

With the default values, the cart has passed the next access point before it decides. The link breaks first, by missed beacons or retries. The period must be clearly under three seconds, or the overlap much larger. For a crane at 0.2 m/s, the same default lets it move only 4 m: it can be right.

The threshold also needs a margin. If it is too high, the WGB looks for another access point in the middle of a good cell. If it is too low, the application suffers before the roam. Measure along the real path, with the real antenna.

> **Exam trap.** "Add access points" doesn't help a WGB that waits 20 seconds. More overlap with the wrong period gives more places where it doesn't roam.

<!-- section: shorten-the-roam | objectives: 2.6.3 -->
## Making the roam shorter

A roam is a search, then a connection. Each tool acts on one part.

| Tool | Part | Condition |
| --- | --- | --- |
| **List of channels to scan** | Search | The channel plan of the path is known and stable |
| **802.11v neighbor list** | Search: the WGB scans only the channels in the list | The infrastructure gives a correct list |
| **Second radio for scanning** | Search, while the first radio carries the traffic | A model with two radios for this use |
| **Second radio with handoff** | Search and change: the scanning radio joins the new access point | The same |
| **802.11r** | Connection, without a full 802.1X exchange | Enabled on the WLAN, not adaptive |

The guide for the IW9167E gives these interruptions:

| Method | Typical interruption |
| --- | --- |
| One radio, normal scan | About 210 ms |
| Second radio scans only | 70 to 120 ms |
| Second radio scans and takes the connection | 20 to 50 ms |

These values belong to these models and to good radio conditions. In a question, use the values of the stem.

By default, the WGB scans all the 5 GHz channels of the country. If the aisle uses only 36, 40, 44 and 48, a list of four shortens the search. But the list is a **contract with RRM**: if the controller moves an access point to channel 149, the WGB doesn't look there. Fix the channels of the path in the RF profile, or use 802.11v, which follows the changes.

Avoid DFS channels along the path if possible. A radar event would move an access point to a channel that isn't in the list.

> **Exam trap.** 802.11r doesn't shorten the scan, and a list of channels doesn't shorten the authentication. A log with a long search and a short connection needs the second tool, not the first.

<!-- section: between-controllers | objectives: 2.6.3 -->
## Roaming between controllers

If the path crosses the border between two controllers, the WGB roams with all its wired devices. The rules of chapters 31, 33 and 34 apply: controllers in the same mobility group, the same WLAN profile, and the same special settings on **both**.

After a Layer 3 roam, the controller that keeps the client is the anchor, and the other one is foreign. For a wired device behind a WGB, the industrial guide says that the anchor shows its IP address and the foreign doesn't. A missing address on the foreign controller isn't a fault.

The simplest design is better: one controller for the whole path of the machine, and one VLAN per use along it.

> **Exam tip.** Look at the client list from the side of the WGB: if somebody deauthenticates the WGB on the controller, all of its wired devices disappear with it. One cart, one point of failure.

<!-- section: factory-case | objectives: 2.6.3 -->
## Worked case: automated carts

A factory runs 30 carts at 2 m/s. Each one carries four wired devices in two VLANs: control and video. The control application stops the cart after 150 ms without an answer. The integrator proposes an ordinary WGB on each cart, on the staff SSID, with default roaming values.

```text
Staff SSID       WPA2-Enterprise, adaptive 802.11r, Aironet IE off
Path             8 access points, 5 GHz, channels chosen by RRM
WGB option A     One radio:                about 210 ms per roam
WGB option B     Second radio with handoff: 20 to 50 ms per roam
```

| Point | Verdict |
| --- | --- |
| Four devices | Fine: under 20 |
| Staff SSID | Flaw: no Aironet IE, and adaptive 802.11r. Create an SSID for the machines |
| Two VLANs | Condition: WGB VLAN support in the policy profile |
| Option A | Flaw: 210 ms is over 150 ms at each roam |
| Option B | Meets the 150 ms, with 802.11r and a short period |
| 20-second period | Flaw at 2 m/s |
| Channels chosen by RRM | Risk with a fixed list: fix the channels of the path, or use 802.11v |

Validation: run a loaded cart along the whole path, at full speed, during production. Record every roam and the longest interruption, not the average. A walk with a laptop tests another antenna, another height and another roaming decision.

> **Exam trap.** An average interruption of 60 ms can hide one roam of 400 ms, and one is enough to stop the cart. Compare the **worst** value with the requirement.

<!-- section: key-points -->
## Key points

- A WGB is a client with a wired network behind it: up to 20 clients. A mesh access point is infrastructure.
- Universal WGB: one wired device, for a network of another vendor.
- The WLAN needs Aironet IE, and 802.11r that isn't adaptive. A dedicated SSID is often the clean answer.
- Several VLANs behind it: enable the support in the policy profile. One VLAN per MAC address.
- You choose the threshold and the period. Compare the period with the speed and the overlap.
- Channel list, 802.11v and a second radio shorten the search. 802.11r shortens the connection.
- Validate with the real machine, at its real speed, and read the worst roam.
