Two warehouses have the same access points and the same signal. In the first, calls continue while people walk. In the second, each change of access point cuts the sound for a second. The clients, their security and the network conditions make the difference. This chapter chooses a roaming method for a **kind of client**, then lists what the design must respect so that the method works. Chapter 33 deals with the address and the path of the traffic. The mechanisms of 802.11r, 802.11k, 802.11v and key caching come from WLCOR.

<!-- section: time-budget | objectives: 3.2.1 -->
## Is there a problem to solve?

A roam has three phases: find a new access point, decide to join it, connect again. Fast roaming methods shorten the **third** one. Cisco's roaming primer gives typical times:

| Method | What happens on the new access point | Typical time |
| --- | --- | --- |
| Full authentication (802.1X) | EAP exchange with the RADIUS server, then the 4-way handshake | 120 ms to about 2 seconds |
| **OKC** | The key is reused, only the 4-way handshake remains | 8 to 100 ms |
| **802.11r** (FT) | Four frames in all, keys included | 4 to 50 ms |

The primer counts between 4 and 20 frames for the EAP exchange. The distance to the RADIUS server therefore decides. An example, with values given by the case:

```text
Round trip between controller and RADIUS server    45 ms
Round trips of the EAP method                      10
EAP exchange                                       10 x 45 = 450 ms
4-way handshake and association                    30 ms
Full authentication                                480 ms
Limit accepted by the voice application            150 ms
```

480 ms is more than three times the limit. More power or more access points don't change it. Two choices do: bring the RADIUS server closer, or don't repeat the EAP exchange. With a server at 5 ms, the result is 50 + 30 = 80 ms: acceptable, but every roam still depends on the server.

First ask **what the client does while it moves**:

| Client | Moves during an exchange? | Need |
| --- | --- | --- |
| Phone, headset, video call on a tablet | Yes | Fast roaming, required |
| Scanner or forklift terminal with a permanent session | Yes | Fast roaming, useful or required: ask what a pause costs |
| Laptop carried closed from desk to meeting room | No | None |
| Fixed printer, screen, sensor | No | None. Protect it from settings that it doesn't understand |

> **Exam trap.** With **WPA2-Personal** there is no EAP exchange. OKC brings nothing there, and only the 4-way handshake is repeated. If calls still break on such a WLAN, look at the search for the access point, the overlap or the client.

<!-- section: method-per-client | objectives: 3.2.1 -->
## The method follows the client

The network can offer a method. The client must support it. So the design starts with an inventory of the devices (chapter 11), and the guide of each critical device is a source of constraints.

| What the inventory says | Method |
| --- | --- |
| Current phones, tablets and computers that support 802.11r | 802.11r |
| Clients without 802.11r, with OKC: some Windows computers, some handsets and scanners | OKC, on by default on a 9800 WLAN |
| Old Cisco phones and scanners with CCKM only | CCKM, for existing devices. Cisco calls it deprecated: never a choice for a new purchase |
| Clients with neither | A full authentication. Shorten it, replace the device or, if the security team accepts a passphrase, give it a WPA2-Personal WLAN |
| Unknown | **Missing information**: ask the vendor, then test |

"Windows supports it" isn't enough. Microsoft explains that 802.11k, 802.11v and 802.11r also need the support of the radio driver.

A device may also support a method only with one kind of security. If the case says "802.11r with WPA2-Enterprise, not with WPA3", a migration to WPA3 takes the fast roam away. Test the pair, not each function alone.

> **Exam trap.** "Buy access points with a newer standard to roam faster" confuses speed with key exchange. A Wi-Fi 7 access point in front of an old handset still needs a method that the handset knows.

<!-- section: mixed-clients | objectives: 3.2.1 -->
## Several kinds of clients on one site

A WLAN that offers only 802.11r refuses the clients that don't know it. Four designs are possible:

| Design | Suits | Limit |
| --- | --- | --- |
| **Mixed WLAN**: 802.11r and ordinary key types together | Clients of several ages with the same security and the same rights | A very old driver may misread the announcement and fail to join |
| **Adaptive**, the default of a 9800 WLAN | Apple devices and some Samsung devices on WPA2 | Other 802.11r clients may not profit. Not supported with SAE |
| **FT only** | A WLAN where every device is known and tested | Shuts out all others |
| Separate WLAN for the old devices | Devices that fail on the mixed WLAN, or need another security | One more SSID, so more beacons |

Cisco's best practices recommend the **mixed** WLAN. OKC remains useful there: a client without 802.11r uses the ordinary key type, and OKC avoids the EAP exchange. 802.11r also works in WPA2/WPA3-Enterprise transition mode.

**One SSID, one WLAN profile.** With one profile for WPA2 at 5 GHz and another for WPA3 at 6 GHz, each move between the bands is a full roam. Since 17.12.1, one WLAN in transition mode serves all the bands, and 6 GHz gets only the WPA3 part.

A separate SSID isn't the first answer. Test the old devices on the mixed WLAN. If they can't connect, even with a new driver, give them their own WLAN.

**Over the air or over the DS?** Over the air, the client talks directly to the new access point. Over the DS, it goes through its current one. Cisco recommends over the air: disable over the DS, which the 17.18 guide describes as on by default in a new WLAN.

<!-- section: k-v-settings | objectives: 3.2.1 -->
## Helping the client to choose, without pushing it

802.11r is of little use if the phone scans all channels first, or keeps a distant access point. **The client decides when it leaves**, and each maker has its own threshold: according to Apple, an iPhone looks for another access point below -70 dBm, a Mac below -75 dBm. So measure the overlap with the real device. 802.11k and 802.11v help, and stay on in most designs:

| Situation | Choice |
| --- | --- |
| Phones that use only 5 GHz | 802.11k list of the current band only: neighbors of another band are useless entries |
| Dual-band clients | List with both bands |
| Voice WLAN | No aggressive load balancing: a refused association lengthens the roam |
| Voice or video | No band select: it holds back answers to the client |
| Clients that stay on a distant access point | First check power, low data rates and overlap. A suggestion of 802.11v may be ignored |
| Clients without 802.11k | A prediction list is possible, but it disables load balancing on the WLAN |
| Weak overlap between cells | No optimized roaming, which Cisco doesn't recommend: disconnecting a client doesn't create a better cell |

The **session timeout** is another setting that touches calls. When it expires, the client does a full authentication, whatever the roaming method. Cisco recommends 28,800 seconds, which is 8 hours. A nurse with a 12-hour shift (43,200 seconds) has at least one full authentication during the shift. A longer value is a security decision, taken with the customer. A value of 1,800 seconds, set "for security", would give 24 of them in the same shift.

> **Exam trap.** A symptom that comes back at **fixed intervals** points to a timeout. A symptom at a **fixed place** points to coverage, a tag or a border between controllers.

<!-- section: network-conditions | objectives: 3.2.1 -->
## The conditions in the network

The client is ready and the WLAN offers the method. The key must still reach the next access point. Check every border that the client crosses:

| Border | Condition for a fast roam | Otherwise |
| --- | --- | --- |
| Two access points, one controller, local mode | Same policy profile for the SSID, or VLAN persistence (chapter 33) | Full authentication and new DHCP exchange |
| Two **site tags**, local mode | None: 802.11r and OKC work across tags. Cisco still advises one tag for a roaming area (chapter 37) | - |
| Two **site tags**, FlexConnect | Not possible: the keys stay inside a tag | Full authentication |
| FlexConnect with the **default site tag** | Not possible: use a custom tag | Full authentication |
| Two controllers | Same **mobility group name**, same WLAN profile, tunnel up | Full authentication, or no roaming |
| Two controllers, FlexConnect local switching | Not possible | The client authenticates again |

The **group name** is the discriminator: it says which controllers share the cache of keys for 802.11r and OKC. Two controllers that know each other through the mobility list, but under different group names, don't share it.

In FlexConnect, a site tag also has a size. For fast roaming, count **100** access points at most, or **300** and 3,000 clients when the propagation of the keys (PMK) is enabled. A plant with 240 FlexConnect access points in one roaming area has three solutions: enable this propagation, use local mode, or cut the area into three tags. The third brings at least two borders with full authentications. Put them where nobody calls, or refuse this solution.

> **Exam trap.** Two site tags aren't a fault in themselves. Read the mode of the access points first. In local mode, look for another cause. In FlexConnect, the border between the tags is the cause.

<!-- section: case | objectives: 3.2.1 -->
## Worked case: a hospital with three kinds of devices

One controller, local mode, one policy profile for the staff SSID. The RADIUS server is in another city, and a full authentication takes 480 ms. The target for calls is 150 ms.

```text
Device                Number  Security          Fast roaming      Use
Nurses' phones        180     WPA2/WPA3-Ent.    802.11r           Calls while walking
Older handsets        60      WPA2-Enterprise   OKC only          Calls while walking
Infusion pumps        300     WPA2-Personal     none              Moved, no live session
```

| Proposal | Test | Result |
| --- | --- | --- |
| Staff SSID with FT only | The 60 handsets can't join | Fails |
| Staff SSID without 802.11r, OKC only | The phones lose the method that their inventory names | Fails, unless the phones also support OKC: not stated |
| **Staff SSID mixed; OKC on; pumps on their own SSID** | Phones use 802.11r, handsets OKC; the pumps have another security | **Meets all** |
| All devices on one WPA2-Personal SSID | No EAP, so short roams, but the staff loses its individual authentication | Fails if 802.1X is required |

The pumps have their own SSID because their **security** is different, not because of roaming. If the handsets fail on the mixed SSID during the test, they also get their own WLAN, with 802.1X and OKC.

Then the hospital adds a second building with its own controller, joined by a covered bridge. The new question is no longer about the client: same mobility group name, same WLAN profile, tunnel up. The VLAN decides between Layer 2 and Layer 3 (chapter 33), and both allow fast roaming.

**Validation.** Walk the usual paths with **each** kind of device, during a real call, and cross every border of the table above. Compare the time of a roam with the target. Then check on the RADIUS server that a walk through ten cells doesn't produce ten full authentications. A test with a laptop proves nothing for the handsets.

<!-- section: key-points -->
## Key points

- Ask first whether the client exchanges data while it moves. A fixed client needs no fast roaming.
- Full authentication: the distance to the RADIUS server decides. OKC removes EAP. 802.11r also removes the separate 4-way handshake.
- The inventory chooses the method, security included. Unknown support is missing information.
- Clients of several ages: mixed WLAN first, a separate WLAN if tests fail. FT only shuts out the others. One WLAN profile for all the bands.
- The client decides when it roams. 802.11k and 802.11v only help. No aggressive load balancing and no band select for voice.
- Every border counts: policy profile, FlexConnect site tag, mobility group name, WLAN profile.
- Fixed interval: timeout. Fixed place: coverage or border.
- Validate with each kind of device, during a call.
