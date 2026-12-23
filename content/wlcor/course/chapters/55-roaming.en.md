A nurse walks through a hospital with a Wi-Fi phone. Every 20 or 30 meters, the phone leaves one access point for the next. If each change takes a full 802.1X authentication, the voice call breaks up. Topic 5.4 asks you to describe roaming: who decides, what makes it slow, what caches or shares the keys, how 802.11k and 802.11v help the client choose, and what happens when the new access point belongs to another controller. Chapter 24 describes the frames, and chapter 51 describes EAP.

<!-- section: who-decides | objectives: 5.4.1 -->
## Who decides, and where the time goes

**The client decides** when to leave an access point and which one to join. The network can inform it, suggest a move or, in the last resort, disconnect it. A client that keeps a distant access point when a nearer one is available is a **sticky client**.

A roam has three phases, and each tool acts on one of them:

| Phase | What takes time | What shortens it |
| --- | --- | --- |
| Discovery | Scanning channels to find candidates | 802.11k neighbor report |
| Decision | Choosing a good candidate, at the right time | 802.11v BSS transition management |
| Reconnection | EAP with the RADIUS server, then the 4-way handshake | Key caching (OKC) or 802.11r |

With WPA2-Enterprise and no fast roaming, every move repeats the EAP exchange with the RADIUS server, which may be far away. That exchange has many messages and is normally the longest part. With WPA2-Personal, there is no EAP: the key comes from the passphrase and the SSID, so key caching brings nothing. Only the 4-way handshake remains.

> **Exam trap.** 802.11k and 802.11v don't shorten authentication, and 802.11r doesn't help the client find an access point. Match the symptom to the phase: long scans point to k, a sticky client to v, repeated EAP to key caching or r.

<!-- section: key-caching | objectives: 5.4.1 -->
## Key caching: PMKSA caching and OKC

A full 802.1X authentication gives the client and the network a **pairwise master key (PMK)**. The 4-way handshake then derives the session keys from it. Caching keeps the PMK so that the EAP exchange isn't repeated. The client names the key with an identifier, the **PMKID**, in its association request.

| Method | What is reused | Limit |
| --- | --- | --- |
| **PMKSA caching** (fast roam back) | The PMK agreed earlier with **that** access point | No help on an access point visited for the first time |
| **OKC**, opportunistic key caching | The PMK of the first authentication, shared by the infrastructure between access points | Not an IEEE standard; needs client support |

In both cases, the 4-way handshake still takes place, so the session keys are new.

- **Catalyst 9800**: OKC is on by default on a WLAN; `no okc` turns it off. The old "sticky key caching" isn't supported.
- **Meraki dashboard**: PMKSA caching and OKC are on by default for WPA2 and WPA3 Enterprise, WPA3-Personal and OWE. The default cache time is 60 minutes when RADIUS sends no Session-Timeout.
- **Clients**: Windows and some Android devices support OKC. Apple devices use 802.11r instead.

When the session or the cached key expires, the next connection needs a full authentication again.

<!-- section: fast-transition | objectives: 5.4.1 -->
## 802.11r: fast BSS transition

**802.11r**, or fast transition (FT), goes one step further. The key material of the new access point is prepared, and the key exchange is carried inside the authentication and reassociation frames. There is no EAP exchange and **no separate 4-way handshake** after the reassociation.

FT uses a hierarchy of keys inside a **mobility domain**, the set of access points between which FT works:

| Key | Held by (central authentication on a 9800) |
| --- | --- |
| **PMK-R0** | The controller and the client |
| **PMK-R1**, one per target access point | The access point and the client |
| **PTK**, the session key | The access point and the client |

The exchange can use two paths:

- **Over the air**: the client talks directly to the target access point, with the FT authentication algorithm.
- **Over the DS** (distribution system): the client sends FT action frames through its **current** access point, which has them forwarded to the target.

Cisco recommends keeping over the DS disabled for the best client compatibility, and over the air for FlexConnect.

**Old clients are the difficulty.** A client that doesn't understand the FT key type can't join a WLAN that offers only FT. There are three answers:

| Configuration | Who can join |
| --- | --- |
| **FT only** | Only clients that support 802.11r |
| **Mixed**: FT and non-FT key types on the same WLAN | Both; each client uses what it supports |
| **Adaptive** | Both; the FT key type isn't announced, and compatible Apple and Samsung devices recognize it by another sign |

Current Cisco best practices recommend mixed mode instead of adaptive. A mixed WPA2-Enterprise WLAN on a 9800:

```text
WLC-1(config)# wlan VOICE 20 VOICE
WLC-1(config-wlan)# shutdown
WLC-1(config-wlan)# security ft
WLC-1(config-wlan)# no security ft over-the-ds
WLC-1(config-wlan)# security wpa akm dot1x
WLC-1(config-wlan)# security wpa akm ft dot1x
WLC-1(config-wlan)# no shutdown
```

The two `akm` lines make it mixed. Without `security wpa akm dot1x`, it would be FT only. For a passphrase, the FT key types are `ft psk` and `ft sae`.

On the **Meraki dashboard**, **802.11r** is a setting of the SSID with three values: **Disabled** (the default), **Adaptive** and **Enabled**. Adaptive exists only with WPA2: if you move the SSID to WPA3, the dashboard changes it to Enabled. 802.11r isn't available with NAT mode, distributed layer 3 roaming or WPA3-Enterprise in 192-bit mode.

> **Exam trap.** After "802.11r enabled", old scanners disappear while new phones work better. The passphrase and the RADIUS server haven't changed: the scanners don't support the FT key type. Offer the non-FT type beside it, or give the scanners their own SSID.

<!-- section: k-and-v | objectives: 5.4.1 -->
## 802.11k and 802.11v: helping the client choose

**802.11k** gives the client a **neighbor report**: the access points around it and their channels. The client asks for it after association, then scans a few channels instead of all of them. The 9800 builds the list for each client at the time of the request.

**802.11v** includes **BSS transition management**. The access point sends the client a list of better candidates, either because the client asked or on its own initiative, for example when it is overloaded. It remains a **suggestion**. With the **disassociation imminent** option, the access point also announces that it will disconnect the client if it stays. On a 9800 WLAN, the command is `bss-transition disassociation-imminent`. The controller uses this during rolling upgrades (chapter 61).

| | 802.11k | 802.11r | 802.11v |
| --- | --- | --- | --- |
| Question answered | Which access points are near me? | How do I reuse my authentication? | Where should I go now? |
| Phase | Discovery | Reconnection | Decision |
| If the client ignores it | Full scan | Can still join only if a non-FT type is offered | It stays where it is |
| Default on a 9800 WLAN | Neighbor list on | Adaptive | BSS transition on |
| Default on the dashboard | On | Disabled | On (current firmware) |

The dual-band list of 802.11k includes neighbors of the other band. Cisco advises against it when clients use a single band, because they would receive useless entries: `no assisted-roaming dual-list` removes them.

Another function steers clients by refusing them: with **aggressive load balancing**, a busy access point answers an association with **status 17**, so that the client tries another one. Each refusal delays the roam. It is a setting of the WLAN (`load-balance`): leave it off for voice.

<!-- section: one-controller | objectives: 5.4.1 -->
## Roaming on one controller

When both access points belong to the same 9800, the controller updates the client entry with the new access point. The client keeps its IP address. The cells must overlap, by 15 to 20 % according to Meraki: no roaming function replaces missing coverage. Two settings can also spoil the roam:

- **Different policy profiles.** If the same SSID is mapped to policy profiles with another name or other content on the two access points, the client is deauthenticated, authenticates again and renews its address. Give all access points of a roaming area the same policy profile for that SSID. If two profiles are necessary, the global command `wireless client vlan-persistent` allows a seamless roam when they differ only in certain settings, such as VLAN, ACL or session timeout. The client keeps its first VLAN and address, and gets the other new settings. It doesn't work with FlexConnect, a fabric or profiles with different anchors.
- **Site tags with FlexConnect.** Client keys are shared only between the access points of the **same site tag**, and not at all with the **default site tag**. Fast roaming in a branch needs a custom site tag, not reused at another site. In local mode, fast roaming works across site tags, but Cisco still recommends one custom site tag for a roaming area.

Two access points with the same SSID and passphrase don't make a roaming area if they are managed separately: they share no key and no client entry.

<!-- section: between-controllers | objectives: 5.4.1 -->
## Roaming between controllers

Controllers exchange client information when they are **mobility peers**. A **mobility group** shares a name and client context, and holds up to 24 members. A **mobility list** can include other groups, up to 72 entries. For 802.11r between two controllers, both need the **same group name**. In all cases, the WLAN profile must match on both, or the client can't roam.

```text
WLC-1(config)# wireless mobility mac-address 00aa.bb01.0001
WLC-1(config)# wireless mobility group name CAMPUS
WLC-1(config)# wireless mobility group member mac-address 00aa.bb02.0002 ip 10.20.0.5 group CAMPUS
```

The same commands, with the address of WLC-1, go on the second controller. The tunnel uses two ports: **UDP 16666** for control, always encrypted with DTLS, and **UDP 16667** for data, where encryption is optional (`data-link-encryption` on the peer, the same on both sides). `show wireless mobility summary` shows the state of each peer: `Up`, or the path that is down, for example `Data Path Down`. A firewall that blocks one port explains a tunnel that is only half up. For a high availability pair, set the mobility MAC address explicitly, or a failover can bring the tunnel down.

| | Layer 2 roam | Layer 3 roam |
| --- | --- | --- |
| Client VLAN | The same on both controllers | Different |
| Client entry | **Moves** to the new controller | Original controller becomes **anchor**, new one becomes **foreign** and holds a copy |
| Client traffic | Leaves at the new controller | Tunneled to the anchor, leaves there |
| Client IP address | Kept | Kept |

An example: a client gets 10.30.8.14 in VLAN 30 on WLC-1, then walks to a building where WLC-2 uses VLAN 40 for the same WLAN. WLC-2 is now foreign, WLC-1 is anchor, and the client keeps 10.30.8.14. If the two controllers weren't mobility peers, WLC-2 would treat the client as a new one, in VLAN 40.

The mobility history of a client shows the result. On the new controller, the role is `Local` after a layer 2 roam and `Foreign` after a layer 3 roam. The roam type `802.11i Fast` means OKC.

The 9800 documentation excludes seamless roaming between controllers for FlexConnect **local switching**: the traffic doesn't pass through the controller, so there is nothing to anchor. Join all the access points of such a roaming area to the same controller.

> **Exam trap.** Roaming anchors and guest anchors use the same tunnels but not for the same reason. Here, the anchor is the controller that the client left when it made its layer 3 roam. An earlier layer 2 roam may already have moved the entry there from another controller. In chapter 56, it is a controller that the administrator chose, and every client goes there from its first connection.

<!-- section: meraki-layer3 | objectives: 5.4.1 -->
## Layer 3 roaming on the dashboard

Without a controller, access points in one VLAN exchange client information themselves, and a roam stays at layer 2. Between VLANs, the SSID needs one of two options:

| Option | Where the client is anchored |
| --- | --- |
| **Layer 3 roaming** (distributed) | An access point that has the original VLAN; the others tunnel to it on UDP 9358 |
| **Layer 3 roaming with a concentrator** | An MX appliance, for all traffic of the SSID |

With the distributed option, an access point that has the client's VLAN on its switch port serves it without a tunnel. All access points must reach each other over IP. If the new one can't reach the anchor, the roam times out, and the client must get an address in the new VLAN.

<!-- section: key-points -->
## Key points

- The client decides to roam. The network informs, suggests or disconnects.
- 802.11k shortens discovery, 802.11v suggests a better access point, 802.11r and OKC shorten reconnection.
- PMKSA caching helps only when the client returns to an access point; OKC extends the key to the others. Both keep the 4-way handshake; 802.11r carries it inside the roaming frames.
- An FT-only WLAN shuts out clients without 802.11r. Mixed mode accepts both.
- Same policy profile across the roaming area; same custom site tag for FlexConnect.
- Between controllers: UDP 16666 and 16667. Same VLAN: the client entry moves. Different VLAN: anchor and foreign, and the client keeps its address.
