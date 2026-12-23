A capture of a client connection is a list of short frames in a fixed order. If you know the order, you can say who spoke last and at which step the connection stopped. This chapter gives the 802.11 topologies, the three frame types and the sequence for each kind of security. Chapter 64 explains the failures, and chapters 51 and 52 the security methods.

<!-- section: topologies | objectives: 2.3.4 -->
## 802.11 topologies

A **station (STA)** is any device with an 802.11 interface. The topology says who may talk to whom.

| Topology | Description | Access point? |
| --- | --- | --- |
| **Basic service set (BSS)**, infrastructure | One cell: the clients of one access point radio for one WLAN. Clients talk through the access point | Yes |
| **Extended service set (ESS)** | Several BSSs with the same SSID, joined by a distribution system. A client can move from one to another | Several |
| **Independent BSS (IBSS)**, ad hoc | Stations talk directly to each other. No access to a distribution system | No |
| **Mesh** | Access points relay frames for one another by radio, up to one that has a cable | Yes, some without a cable |

The **distribution system (DS)** connects the BSSs to each other and to the wired network. It is usually the switched LAN, but it can also be a radio link. In a centralized Cisco network, the controller takes part in it (chapter 31).

**Three identifiers.**

- **SSID:** the name of the network. All the access points of an ESS announce the same one.
- **BSSID:** the MAC address that identifies **one** BSS. An access point with three SSIDs on two radios has six of them.
- **Association ID:** the number that the access point gives to a client in the association response.

**Worked case.** A clinic has 20 access points. Each announces `STAFF` and `GUEST` in 5 and 6 GHz. That is 2 ESSs and 20 × 2 × 2 = 80 BSSIDs. A nurse who walks from one ward to another changes BSSID, but keeps the SSID and stays in the same ESS: this is roaming (chapter 55). If they switch from `STAFF` to `GUEST`, they leave the ESS: it is a new connection, not a roam.

> **Exam trap.** A client roams between BSSIDs, not between SSIDs. A capture or a log identifies the radio by the BSSID; the SSID can't tell you which access point answered.

<!-- section: frame-types | objectives: 2.3.5 -->
## Three types of frames

| Type | Role | Examples |
| --- | --- | --- |
| **Management** | Find, join and leave a network | Beacon, probe, authentication, association, deauthentication, action |
| **Control** | Organize access to the channel and confirm reception | ACK, block ACK, RTS, CTS, PS-Poll |
| **Data** | Carry the traffic of the upper layers | Data, QoS data, null (no content) |

Wireshark shows type and subtype in one field, `wlan.fc.type_subtype`:

| Frame | Value | Frame | Value |
| --- | --- | --- | --- |
| Association request | `0x00` | Authentication | `0x0b` |
| Association response | `0x01` | Deauthentication | `0x0c` |
| Reassociation request | `0x02` | Action | `0x0d` |
| Reassociation response | `0x03` | Block ACK | `0x19` |
| Probe request | `0x04` | RTS | `0x1b` |
| Probe response | `0x05` | CTS | `0x1c` |
| Beacon | `0x08` | ACK | `0x1d` |
| Disassociation | `0x0a` | QoS data | `0x28` |

You don't need to learn the values: exhibits give the names. Remember the logic: `0x00` to `0x0f` is management, `0x10` to `0x1f` control, `0x20` to `0x2f` data.

> **Exam trap.** The messages of EAP and of the 4-way handshake (EAPOL) are **data** frames, not management frames. A capture filter that keeps only management frames shows the association and hides the whole key exchange.

<!-- section: management-frames | objectives: 2.3.5 -->
## Management frames one by one

| Frame | Sent by | What to read in it |
| --- | --- | --- |
| **Beacon** | Access point, about every 100 ms for each SSID | SSID, supported rates, channel, security (ciphers, key management, PMF capable or required), waiting traffic for sleeping clients, DTIM period |
| **Probe request** | Client | The SSID it looks for, or none; its rates and capabilities |
| **Probe response** | Access point | Almost the same information as the beacon, to one client |
| **Authentication** | Both | Open system: one request and one response. With SAE: commit and confirm |
| **Association request** | Client | SSID, capabilities, the security it chose |
| **Association response** | Access point | A status, and the association ID if the client is accepted |
| **Reassociation request and response** | Client, then access point | The same, when a client moves to another access point of the ESS |
| **Disassociation** | Either side | End of the association; the client remains authenticated |
| **Deauthentication** | Either side | End of authentication and association |
| **Action** | Either side | Requests such as radio measurement or roaming suggestions (802.11k, 802.11v) |

**Active and passive scanning.** A client that sends probe requests scans actively. A client that only listens for beacons scans passively. In 6 GHz, it can learn of the access point from the beacons of the other bands.

**Sleeping clients.** The access point keeps broadcast and multicast frames for them. The **DTIM period** says after which beacons it sends these frames: 1 is every beacon, 2 is every second one.

**The cost of SSIDs.** In 2.4 and 5 GHz, each SSID on each radio sends its own beacons, at the lowest mandatory rate so that all clients can read them. Five SSIDs therefore cost five times the beacons of one. In 6 GHz, one beacon describes several BSSIDs: up to four WLANs on a Catalyst 9800. Cisco recommends one to three SSIDs per band for a company network.

**Protection.** Beacons and probes are never encrypted. Protected management frames (PMF, 802.11w) protect only disassociation, deauthentication and *robust* action frames, once the keys exist. Without PMF, anyone can forge a deauthentication (chapter 52).

<!-- section: connection-states | objectives: 2.3.5 -->
## The three states of a client

| State | Reached after | If the client sends other traffic too early |
| --- | --- | --- |
| 1. Not authenticated, not associated | Start | The access point answers with a **deauthentication** |
| 2. Authenticated, not associated | Authentication response | The access point answers with a **disassociation** |
| 3. Authenticated and associated | Successful association response | Traffic passes, unless the WLAN still needs keys |

A client can be authenticated with several access points, but associated with only one.

> **Exam trap.** 802.11 *authentication* isn't the check of the user. In open system mode, it almost always succeeds, even with 802.1X. The user's identity is checked **after** the association, with EAP. A wrong password in PEAP never prevents the association response.

<!-- section: sequences | objectives: 2.3.5 -->
## The sequence for each kind of security

All connections begin with discovery (beacon, or probe request and response). Then:

| Security | 802.11 authentication | Association | Next |
| --- | --- | --- | --- |
| Open | Open, 2 frames | Yes | Data |
| WPA2 with PSK | Open, 2 frames | Yes | 4-way handshake |
| 802.1X (WPA2 or WPA3 Enterprise) | Open, 2 frames | Yes | EAP exchange, then 4-way handshake |
| WPA3 with SAE | SAE: commit and confirm from each side, 4 frames | Yes | 4-way handshake |
| OWE | Open, 2 frames | Yes, with a Diffie-Hellman value in the request **and** the response | 4-way handshake |

The place of the secret is the difference:

- **PSK:** the passphrase is proved only in the 4-way handshake, so a wrong one is discovered *after* the association.
- **SAE:** the password is proved in the authentication frames, so a wrong one is discovered *before* the association.
- **OWE:** no password. The two public values travel in the association frames and give the key material.
- **802.1X:** the RADIUS server and the client compute the same key material during EAP. The server sends it to the network side in the Access-Accept.

<!-- section: four-way-handshake | objectives: 2.3.5 -->
## The 4-way handshake

Both sides already have the same **pairwise master key (PMK)**. The handshake proves it without sending it, and creates the session keys:

| Message | Direction | Content | Result |
| --- | --- | --- | --- |
| M1 | Network to client | ANonce, a random number | The client can compute the pairwise key (PTK) |
| M2 | Client to network | SNonce and an integrity code (MIC) | The network computes the PTK and checks the client's key |
| M3 | Network to client | MIC and the encrypted group key (GTK) | The client checks the network |
| M4 | Client to network | Confirmation with MIC | Both sides encrypt the data |

The **PTK** protects unicast traffic and is unique to each client. The **GTK** protects broadcast and multicast and is shared by the clients of the BSS. In local mode with a Catalyst 9800, the access point relays these messages and the controller manages the keys.

> **Exam trap.** With a wrong pre-shared key, M1 arrives and M2 leaves. The network can't validate the MIC of M2, so M3 never comes, and M1 and M2 repeat. A capture that stops after M2 points to the key, not to the radio signal. If M3 appears, the network accepted M2, so the key is right.

<!-- section: ds-bits | objectives: 2.3.4, 2.3.5 -->
## Direction: To DS and From DS

Two bits in the header tell where a frame comes from and where it goes:

| To DS | From DS | Meaning |
| --- | --- | --- |
| 0 | 0 | Management and control frames, or data in an IBSS |
| 1 | 0 | Client to the network, through the access point |
| 0 | 1 | Network to the client, through the access point |
| 1 | 1 | Relay between access points (mesh, bridge): **four** addresses |

A normal data frame has three addresses, because the radio next to the client (the BSSID) isn't the final sender or receiver. A relayed frame needs four: the two radios of the hop, the source and the destination.

<!-- section: control-frames | objectives: 2.3.5 -->
## Control frames: ACK, RTS and CTS

The receiver confirms each unicast data or management frame with an **ACK**, or a group of frames with a **block ACK**. Without a confirmation, the sender transmits again and sets the *retry* bit. Broadcast frames, such as beacons, aren't confirmed.

**RTS and CTS** solve the hidden client: two clients hear the access point but not each other, and transmit at the same time. The client first asks with an RTS. All devices near the access point hear its CTS and wait. The price is two more frames for each protected exchange.

<!-- section: capture-case | objectives: 2.3.5 -->
## Worked case: reading a capture

Users say that `STAFF` "refuses the password". The capture near `AP1` shows:

```text
No  Transmitter  Receiver   Frame
 1  AP1          broadcast  Beacon, SSID STAFF, RSN: AES, 802.1X
 2  Client       AP1        Authentication, open system, seq 1
 3  AP1          Client     Authentication, open system, seq 2, success
 4  Client       AP1        Association request, SSID STAFF
 5  AP1          Client     Association response, success, AID 5
 6  AP1          Client     EAP request, identity
 7  Client       AP1        EAP response, identity
 8  AP1          Client     EAP failure
 9  AP1          Client     Deauthentication
```

(The ACKs are hidden.)

- Frames 2 to 5 succeed: rates, SSID and capabilities are fine. Changing the channel or the power is useless.
- The WLAN uses 802.1X (frame 1), so there is no shared password to check.
- The failure comes in frame 8, during EAP. The 4-way handshake never started, which is normal: there is no PMK yet.
- The next place to look is the RADIUS server log (chapter 51), not another capture.

If the capture shows EAP success and all four handshake messages, the 802.11 connection is complete. A client that still has no address then points to DHCP or to the client VLAN.

<!-- section: key-points -->
## Key points

- BSS: one cell and one BSSID. ESS: several BSSs with one SSID. IBSS: no access point.
- Management frames open and close the connection, control frames organize the channel, data frames carry traffic, EAP and EAPOL included.
- Order: discovery, authentication, association, EAP if 802.1X, 4-way handshake, data.
- SAE checks the password before the association; PSK after it, in the 4-way handshake.
- M1 and M3 come from the network, M2 and M4 from the client. M3 brings the group key.
- To DS and From DS both at 1: a relay between access points, with four addresses.
