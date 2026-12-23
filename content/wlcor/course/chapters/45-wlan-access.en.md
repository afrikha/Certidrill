Behind a network name are a WLAN on a Catalyst 9800 or an SSID on the Meraki dashboard. This chapter covers objective 4.4.1 on both platforms: create the WLAN, make it available where and when it must be, choose its security, and find why it isn't visible. Tags are explained in chapter 41, keys and encryption in chapters 51 to 53, and what the client gets once connected (VLAN, ACL, limits) in chapter 46.

<!-- section: wlan-controller | objectives: 4.4.1 -->
## Catalyst 9800: from a WLAN profile to a visible SSID

A WLAN has three identifiers, which are easy to confuse:

| Identifier | Example | Role |
| --- | --- | --- |
| Profile name | `STAFF-WLAN` | Internal name, used in the policy tag. Unique on the controller |
| WLAN ID | `20` | Internal number |
| SSID | `Clinic-Staff` | Name sent to clients, 32 characters at most |

If you don't type an SSID, the controller uses the profile name. Two WLANs can have the same SSID if their profile names are different and their Layer 2 security is different.

```text
WLC-1(config)# wlan STAFF-WLAN 20 Clinic-Staff
WLC-1(config-wlan)# no security wpa akm dot1x
WLC-1(config-wlan)# no security wpa wpa2
WLC-1(config-wlan)# security wpa wpa3
WLC-1(config-wlan)# security wpa akm dot1x-sha256
WLC-1(config-wlan)# security dot1x authentication-list CORP-DOT1X
WLC-1(config-wlan)# no shutdown
WLC-1(config-wlan)# exit
WLC-1(config)# wireless tag policy CLINIC-PTAG
WLC-1(config-policy-tag)# wlan STAFF-WLAN policy STAFF-POLICY
```

The method list `CORP-DOT1X` comes from chapter 51. The two `no` lines explain the starting point: a new WLAN uses WPA2 with 802.1X. To get anything else, remove what you don't want **and** add what you want.

An access point announces the SSID only when all these conditions are true:

1. the WLAN is enabled (it is **disabled** when you create it);
2. the policy profile is enabled;
3. a policy tag links the two;
4. this policy tag is assigned to **this** access point;
5. the WLAN is permitted on the band, and its security is valid for the band.

For access points in **local mode**, the policy profile must also use central switching, central authentication and central DHCP.

**The default policy tag.** It links the WLANs with IDs **1 to 16** to the default policy profile, and you can't edit these links. A WLAN with ID 20 therefore appears nowhere until you put it in a policy tag of your own. Your tag **replaces** the default one on the access point: add to it every WLAN that this access point must announce, IDs 1 to 16 included.

**Changes in production.** When you change or disable a WLAN or its policy profile, its clients can be disconnected. Avoid such changes during working hours.

> **Exam trap.** The policy tag refers to the **profile name**, not to the SSID. Here, `wlan Clinic-Staff policy ...` would name a profile that doesn't exist.

<!-- section: security-choice | objectives: 4.4.1 -->
## Choosing the security of the WLAN

Chapters 51 to 53 explain the mechanisms. Choose according to the clients and the bands.

| Clients | Choice | Why |
| --- | --- | --- |
| Managed laptops and phones of employees | Enterprise (802.1X) | One identity per user or device; access can be withdrawn for one person |
| Devices without 802.1X support | Personal: a shared password, or one per device with identity PSK | The identity is weaker, so limit the access |
| Visitors | Enhanced Open (OWE), or open, with a web page if necessary | No password to distribute; OWE encrypts but doesn't identify anybody |
| Clients of several generations | A transition mode | Older clients use WPA2, newer ones WPA3 |

**The band can decide for you.** In 6 GHz, WPA2 isn't permitted, protected management frames are mandatory, and WPA3-Personal must use hash-to-element. A WLAN with WPA2 only can never appear there.

```text
WLC-1# show wlan id 30 | section Radio Bands
Configured Radio Bands : All
Operational State of Radio Bands
2.4ghz : UP
5ghz : UP
6ghz : DOWN (Required config: Disable WPA2 and Enable WPA3 & dot11ax)
```

*Configured* on all bands, *operational* on two. This WLAN has no WPA3.

**Old and new clients on the controller.** Since IOS XE 17.12.1, one WLAN is enough: with WPA2 **and** WPA3, it works in transition mode in 2.4 and 5 GHz, and only its WPA3 settings are used in 6 GHz. The other design is two WLANs: WPA2 for 2.4 and 5 GHz, WPA3 for 6 GHz. A client that changes from one WLAN to the other authenticates again in full.

> **Exam trap.** "The new laptops support 6 GHz but always connect in 5 GHz." Before you change the power or the channels, check that the WLAN is up in 6 GHz.

<!-- section: bands-limits | objectives: 4.4.1 -->
## Bands, limits and isolation on the controller

The **radio policy** restricts a WLAN to some bands, and in 5 GHz even to some radio slots.

```text
WLC-1(config)# wlan SCANNERS 21 Clinic-Scan
WLC-1(config-wlan)# shutdown
WLC-1(config-wlan)# radio policy dot11 5ghz
WLC-1(config-wlan-radio-5ghz)# exit
WLC-1(config-wlan)# peer-blocking drop
WLC-1(config-wlan)# client association limit ap 50
WLC-1(config-wlan)# no shutdown
```

| Setting | Effect | Watch out for |
| --- | --- | --- |
| `broadcast-ssid` | Puts the name in the beacons | Hiding the SSID isn't security, and it slows some clients down |
| `peer-blocking drop` | The controller drops traffic between two clients of the WLAN | Breaks voice, casting and printing between clients |
| `peer-blocking forward-upstream` | Sends this traffic to the switch, which decides | Not supported with FlexConnect local switching: the traffic is dropped |
| `client association limit` | Maximum number of clients per WLAN, per access point (`ap`) or per radio (`radio`) | Clients over the limit are refused |
| Band select | Delays the answers in 2.4 GHz so that clients prefer 5 GHz | Disabled by default; not for voice or video |
| Aggressive load balancing | Refuses new clients on a busy access point, as many times as the *denial count* says | Only between access points of the same **named** site tag, not with `default-site-tag`; can disturb voice |
| Client steering | Encourages capable clients to move to 6 GHz | Doesn't work with OWE transition mode |

With FlexConnect local switching, peer blocking works only between clients of the **same access point**. It never blocks multicast traffic.

**How many SSIDs?** Each one sends its beacons at the lowest mandatory rate, on every radio, even without clients. An access point can announce 16, but Cisco recommends **one to three per band** in a company.

> **Exam tip.** Ten departments, ten VLANs, one security method: one SSID with a VLAN assigned per user by RADIUS (chapter 47). A different **security method** is a good reason for a second SSID; a different VLAN isn't.

<!-- section: ssid-dashboard | objectives: 4.4.1 -->
## Meraki dashboard: the SSID and its access control

A network can have up to 15 SSIDs. You enable one, name it, and configure it on its **Access control** page. There are no tags or profiles to link: an enabled SSID is announced by all access points of the network, unless you restrict it.

| Group of settings | Main choices |
| --- | --- |
| Security | Open, OWE, password, identity PSK, MAC-based access control, Enterprise with your RADIUS server or with Meraki authentication; then the WPA version |
| Splash page | None, click-through, sign-on, sponsored login, Cisco ISE... (chapter 56) |
| Client IP and VLAN | Who gives the address, and where traffic enters the network |
| Session timeout | 28,800 seconds (8 hours) by default, from 300 to 86,400 |
| Mandatory DHCP | Off by default; blocks clients with a static address |

A sign-on splash page can't be combined with Enterprise security or MAC-based access control: it needs an open or password SSID.

**WPA3 transition.** For an Enterprise SSID, the dashboard uses WPA2 in 2.4 and 5 GHz and WPA3 in 6 GHz, under the same name.

**Wi-Fi 7.** SSIDs work in groups of four: 1 to 4, 5 to 8, and so on. If the security of one SSID doesn't meet the Wi-Fi 7 requirements, its whole group falls back to Wi-Fi 6E (settings per group since MR 32.1.4).

**Client IP and VLAN** is the choice with the most consequences:

| Mode | Address of the client | VLAN tag | Consequences |
| --- | --- | --- | --- |
| **Meraki AP assigned (NAT mode)** | In 10.0.0.0/8, given by the access point | Impossible | Clients are always isolated from each other; nobody can open a connection **to** them; sessions break when they roam |
| **External DHCP server assigned**, bridged | From the DHCP server of the LAN | Possible | The client is a normal member of the VLAN |
| External DHCP, with Layer 3 roaming | From the LAN, kept when roaming to another subnet | Possible | Traffic is tunneled between access points if the VLAN isn't present |
| Tunneled to a concentrator | From a VLAN behind the concentrator | VLAN of the concentrator | Teleworkers, central guest exit |

In bridged mode, the VLAN can depend on the **tag** of the access point. The VLAN ID 0 means untagged: the traffic enters the native VLAN of the switch port.

In NAT mode, the wired network sees only the address of the access point. It fits a small guest network, not printers, casting or phones that roam.

> **Exam trap.** Users complain that calls drop at each change of access point, and the SSID uses NAT mode. Fast roaming settings won't help: the source address changes with the access point. Choose the bridged mode.

<!-- section: availability | objectives: 4.4.1 -->
## Where and when: SSID availability and bands on the dashboard

The **SSID availability** page has three independent controls:

- **Visibility**: announce the SSID, or hide it. A hidden SSID still sends beacons, with an empty name, and each client needs a profile with the exact name;
- **Per access point**: enable the SSID only on access points that have one of the chosen **tags**. The case of the letters matters: `Public` isn't `public`;
- **Schedule**: days and hours, in the time zone of the **network**.

If you remove the tag from all access points, the restriction disappears and the SSID is enabled **everywhere**.

**Bands** are chosen in the **RF profile**, for all SSIDs or per SSID, with band steering as an option. Band steering on the dashboard goes only from 2.4 to 5 GHz; it doesn't move clients to 6 GHz. The minimum bitrate is in the same place; Cisco recommends setting it per band, not per SSID.

**Concrete case.** A library wants its `Kids-Tablets` SSID only in the children's room, from 09:00 to 18:00. Tag the two access points of this room `kids`, enable the SSID on access points with this tag, and set the schedule. On a Catalyst 9800, the same requirement has two parts: a policy tag with this WLAN, assigned to the two access points, and a calendar profile in the policy profile (chapter 46).

<!-- section: comparison-diagnosis | objectives: 4.4.1 -->
## The same requirement on both platforms, and the SSID that doesn't appear

| Requirement | Catalyst 9800 | Meraki dashboard |
| --- | --- | --- |
| SSID on some access points only | Policy tag assigned to them | SSID availability with access point tags |
| SSID in 5 GHz only | Radio policy of the WLAN | Band selection per SSID in the RF profile |
| Client VLAN | Policy profile | Client IP and VLAN of the SSID |
| No traffic between clients | `peer-blocking drop` | Layer 2 isolation, or NAT mode |

When an SSID isn't visible, first ask **where** it is missing:

| Symptom | Catalyst 9800 | Meraki dashboard |
| --- | --- | --- |
| Nowhere | WLAN or policy profile disabled, WLAN in no assigned policy tag | SSID disabled, or outside its schedule |
| Missing on some access points | Different policy tag, often the default one | Missing or misspelled tag |
| Missing in 6 GHz only | Security, radio policy | Security, band selection |
| Missing for some clients only | The client: band, channel, channel width or WPA3 support | Same |

Useful commands: `show wlan summary` (ID, names, state), `show wlan id 20` (all settings), and `show ap tag summary` (which policy tag each access point has).

> **Exam trap.** If one client sees the SSID and another, next to it, doesn't, the WLAN is enabled and announced. Look at the capabilities of the second client, not at the tags.

<!-- section: key-points -->
## Key points

- A new WLAN on the 9800 is disabled and uses WPA2 with 802.1X. WLAN and policy profile must both be enabled, linked in a policy tag, and the tag assigned.
- The policy tag uses the profile name. The default policy tag covers only IDs 1 to 16.
- 6 GHz needs WPA3 or OWE, with protected management frames. Since 17.12.1, a WLAN with WPA2 and WPA3 uses only WPA3 there.
- Few SSIDs: one to three per band. Use AAA for different VLANs.
- Dashboard: an enabled SSID is on all access points unless availability restricts it by tag or by time.
- NAT mode isolates clients, forbids VLAN tags and breaks sessions when clients roam; bridged mode puts clients on the LAN.
