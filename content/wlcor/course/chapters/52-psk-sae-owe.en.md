Not every device can run 802.1X. Printers, cameras, a small office or a visitor network need something simpler: a passphrase, or encryption with no credential at all. This chapter compares **PSK**, **SAE** and **OWE**, shows how to migrate from WPA2 to WPA3, and explains protected management frames. It uses the Catalyst 9800 first, then the Meraki dashboard. 802.1X is in chapter 51, web portals in chapters 53 and 56, and the frames themselves in chapter 24.

<!-- section: four-ways | objectives: 5.2.1 -->
## Four ways to get a key

Every secured WLAN ends with the same 4-way handshake. It turns a **pairwise master key** (PMK) into the keys that encrypt traffic. What changes is where the PMK comes from:

| Method | Origin of the PMK | Does the client prove something? | Name on the label |
| --- | --- | --- | --- |
| PSK | The passphrase itself, with the SSID | It knows the passphrase | WPA2-Personal |
| SAE | An exchange based on the passphrase, new each time | It knows the passphrase | WPA3-Personal |
| OWE | A Diffie-Hellman exchange | **Nothing** | Enhanced Open |
| 802.1X | The EAP method | Its own identity | WPA2 or WPA3-Enterprise |

**Why SAE replaces PSK.** With WPA2-PSK, an attacker who records a 4-way handshake can test passphrases at home, as fast as their hardware allows. The right passphrase and the handshake then give the keys of the session. With SAE, each guess needs a live exchange with the network: this is resistance to **offline dictionary attacks**. SAE also gives **forward secrecy**: someone who learns the passphrase later can't decrypt traffic that they recorded before.

SAE doesn't make the passphrase personal. Everyone who knows it can still connect, and it must be changed when it leaks.

The order of the frames differs too:

- **PSK**: open authentication, association, 4-way handshake. A wrong passphrase appears **in the handshake**.
- **SAE**: commit and confirm in the **authentication** frames, one of each from both sides, then association, then the handshake. A wrong passphrase stops the client **before association**.
- **OWE**: open authentication, association with the Diffie-Hellman values, then the handshake.

> **Exam trap.** OWE encrypts, but it authenticates neither the client nor the access point. An attacker can imitate the network and sit in the middle. "Encrypt the visitor SSID without a password" is OWE. "Make sure that only our visitors connect" isn't: add a portal.

<!-- section: psk-variants | objectives: 5.2.1 -->
## PSK, and several keys on one SSID

A WPA2-Personal WLAN on a Catalyst 9800:

```text
WLC-1(config)# wlan PRINTERS 20 PRINTERS
WLC-1(config-wlan)# no security wpa akm dot1x
WLC-1(config-wlan)# security wpa psk set-key ascii 0 ExamplePassphrase
WLC-1(config-wlan)# security wpa akm psk
WLC-1(config-wlan)# no shutdown
```

The first line of security matters: a new WLAN uses WPA2 with AES and **802.1X**, which must be removed. The key has **8 to 63 ASCII characters or exactly 64 hexadecimal characters**. Cisco advises against the percent sign.

One key for everybody is hard to change. Two variants keep one SSID with several keys:

| | MPSK | Identity PSK (iPSK) |
| --- | --- | --- |
| Where the keys are | In the WLAN, on the controller | On a RADIUS server such as ISE |
| Number | Up to **five**, priorities 0 to 4. Priority 0 is mandatory | One per device or per group |
| How a key is chosen | Any of the five opens the same network | By the **MAC address** of the client; a randomized address breaks the choice |
| Different VLAN per key | No | Yes, returned with the key |
| Needs | `security wpa wpa2 mpsk` | `mac-filtering`, `aaa-override` and the RADIUS server |

With iPSK, the server returns two Cisco attribute pairs: `psk-mode=ascii` and `psk=` followed by the key. If it returns none, the client must use the key of the WLAN. The order is: association request, MAC address sent to the server, Access-Accept with the key, master key computed by the controller, 4-way handshake. The passphrase typed on the device is never sent. With `peer-blocking allow-private-group` in the WLAN, clients that share a key can communicate, and clients with different keys can't. iPSK also works with SAE and H2E, on access points in local mode.

MPSK can help to change a key step by step: add the new one, migrate the devices, remove the old one. A FlexConnect access point in standalone mode accepts only the key with priority 0.

> **Exam trap.** "A different key and VLAN for each type of sensor" is iPSK. MPSK offers several keys, but it treats all clients in the same way.

<!-- section: sae | objectives: 5.2.1 -->
## Configuring SAE

```text
WLC-1(config)# wlan STAFF 21 STAFF
WLC-1(config-wlan)# no security wpa akm dot1x
WLC-1(config-wlan)# no security ft over-the-ds
WLC-1(config-wlan)# no security ft
WLC-1(config-wlan)# no security wpa wpa2
WLC-1(config-wlan)# security wpa wpa2 ciphers aes
WLC-1(config-wlan)# security wpa psk set-key ascii 0 ExamplePassphrase
WLC-1(config-wlan)# security wpa wpa3
WLC-1(config-wlan)# security wpa akm sae
WLC-1(config-wlan)# security wpa akm sae pwe h2e
WLC-1(config-wlan)# security pmf mandatory
WLC-1(config-wlan)# no shutdown
```

The cipher command contains the word `wpa2` even in a WPA3 WLAN: that is the documented syntax. The passphrase is set with `psk set-key` too, because SAE starts from the same kind of secret.

**H2E or HnP.** Before the exchange, both sides turn the passphrase into a **password element**. There are two methods:

| | Hash-to-element (H2E) | Hunting-and-pecking (HnP) |
| --- | --- | --- |
| Status | Newer, protects against group downgrade | Older |
| 6 GHz | **Required** | Not allowed |
| Command | `security wpa akm sae pwe h2e` | `security wpa akm sae pwe hnp` |

The default is `both-h2e-hnp`: each client uses what it supports. Choose H2E alone for a WLAN that exists only in 6 GHz.

**Fast transition.** The *adaptive* mode of 802.11r doesn't support SAE. If you want 802.11r, enable both **SAE** and **FT + SAE**, so that clients without 802.11r can still connect (chapter 55).

**Flood protection.** SAE requests cost processor time. `security wpa akm sae anti-clogging-threshold` sets a number of open sessions; above it, the anti-clogging procedure starts for new ones, which limits the effect of a flood.

<!-- section: transition | objectives: 5.2.1 -->
## WPA3 transition mode

In transition mode, one SSID accepts old and new clients. For a passphrase, enable WPA2 and WPA3, with **both** `akm psk` and `akm sae`:

```text
WLC-1(config-wlan)# security wpa wpa2 ciphers aes
WLC-1(config-wlan)# security wpa psk set-key ascii 0 ExamplePassphrase
WLC-1(config-wlan)# security wpa wpa3
WLC-1(config-wlan)# security wpa akm sae
WLC-1(config-wlan)# security wpa akm psk
```

| | WPA2 only | Transition | WPA3 only |
| --- | --- | --- | --- |
| WPA2 clients | Yes | Yes, with PSK | **No** |
| WPA3 clients | With PSK, if they accept WPA2 | Yes, with SAE | Yes |
| Protected management frames | Disabled by default | **Optional** | **Required** |
| 6 GHz | No | WPA3 clients only, from IOS XE 17.12.1 | Yes |

From that release, a WLAN with WPA2 and WPA3 can also use 6 GHz: the controller applies only its WPA3 settings on that band.

Transition has a price. The passphrase is the same for both, so an attacker can still attack the clients that use WPA2-PSK. Use it for a migration, then move to WPA3 only.

**Transition disable** (`transition-disable`) is a message to the clients: "from now on, use only WPA3 for this network". It stops an attacker from pushing them back to WPA2. It doesn't switch off WPA2 on the WLAN itself, and it causes trouble when the same SSID exists elsewhere with WPA2 only.

> **Exam trap.** A WPA2-only scanner disappears after a change from "transition" to "WPA3 only". Its passphrase is right, and typing it again won't help. Return to transition mode, or give old devices their own WLAN in 2.4 and 5 GHz.

<!-- section: pmf | objectives: 5.2.1 -->
## Protected management frames

Without protection, anyone can forge a deauthentication frame and disconnect a client. **802.11w**, or protected management frames (PMF), protects the ones that matter after the connection: **deauthentication, disassociation and robust action frames**. It doesn't encrypt beacons or hide the SSID.

| Catalyst 9800 | Meraki dashboard (802.11w) | Effect |
| --- | --- | --- |
| **Disabled** (default) | **Disabled** (default) | No protection |
| **Optional** | **Enabled** | Clients that support PMF use it, the others connect without it |
| **Required**, `security pmf mandatory` | **Required** | Clients without PMF can't associate |

PMF needs WPA2 or WPA3 with AES. It doesn't work on an open, WEP or TKIP WLAN.

It also protects a connected client against a false association request in its name. The access point refuses the request for a short time (**association comeback**, status code 30) and asks the real client with an **SA query**. If the client answers, its connection stays.

> **Exam tip.** "Clients are disconnected in waves, and a capture shows deauthentication frames that our access points never sent" calls for PMF. A longer passphrase or a new channel doesn't stop forged frames.

<!-- section: owe | objectives: 5.2.1 -->
## Configuring OWE

The WLAN looks like the SAE one, without a passphrase:

```text
WLC-1(config)# wlan LOBBY-OWE 31 LOBBY-OWE
WLC-1(config-wlan)# no security ft over-the-ds
WLC-1(config-wlan)# no security ft
WLC-1(config-wlan)# no security wpa akm dot1x
WLC-1(config-wlan)# no security wpa wpa2
WLC-1(config-wlan)# security wpa wpa2 ciphers aes
WLC-1(config-wlan)# security wpa wpa3
WLC-1(config-wlan)# security wpa akm owe
WLC-1(config-wlan)# security pmf mandatory
WLC-1(config-wlan)# no shutdown
```

A client that doesn't know OWE can't connect here. **OWE transition mode** solves this with **two WLANs**: an open one that everybody sees, and a hidden OWE one. Each points to the other:

```text
WLC-1(config)# wlan LOBBY
WLC-1(config-wlan)# security wpa transition-mode-wlan-id 31
WLC-1(config-wlan)# exit
WLC-1(config)# wlan LOBBY-OWE
WLC-1(config-wlan)# no broadcast-ssid
WLC-1(config-wlan)# security wpa transition-mode-wlan-id 30
```

Here, `LOBBY` is the open WLAN with ID 30, and `no broadcast-ssid` hides the other one. Users select one name; clients that support OWE move to the encrypted WLAN by themselves. The controller doesn't check that the pair is consistent, so verify both IDs. The WPA3 specification doesn't allow OWE transition in 6 GHz: use OWE only there.

<!-- section: bands-dashboard | objectives: 5.2.1 -->
## 6 GHz, Wi-Fi 7 and the dashboard

**6 GHz** accepts only new security: no WPA2, no open network, PMF required. The choices are SAE with H2E, OWE, or 802.1X with SHA-256.

**Wi-Fi 7** asks for more, such as beacon protection, the GCMP-256 cipher and the SAE-EXT-KEY key management for a passphrase. A WLAN that doesn't meet the rules still works, but its clients don't get multi-link operation (chapter 22). On the dashboard, choose GCMP256 with SAE and SAE-EXT-KEY in the advanced WPA3 settings.

On the **Meraki dashboard**, the same choices are in the access control settings of the SSID:

| Need | Setting |
| --- | --- |
| WPA2 or WPA3 with a passphrase | **Password**, then the WPA encryption mode: WPA2 only, WPA3 transition or WPA3 only |
| Encryption without a password | **Opportunistic Wireless Encryption (OWE)** |
| Several keys, no RADIUS server | **Identity PSK without RADIUS**: each key can have its own group policy. No WPA3, no 802.11r |
| Keys kept on a RADIUS server | **Identity PSK with RADIUS**. No WPA3 |

Note the difference with the controller: on a Catalyst 9800, a key per group with its own policy needs a RADIUS server. On the dashboard, it doesn't.

<!-- section: verify | objectives: 5.2.1 -->
## Checking the result

`show wlan summary` gives the security of each WLAN in one line. `show wlan id 21` shows the key management, the PMF setting, the password element method and the transition WLAN. For one client, `show wireless client mac-address <mac> detail` shows what was really **negotiated**:

```text
Policy Type : WPA3
Authentication Key Management : SAE
Protected Management Frame - 802.11w : Yes
```

On a transition SSID, this is how you count the clients that still use PSK before you remove WPA2. With iPSK, the line `AAA override passphrase: Yes` shows that the key came from the server.

<!-- section: key-points -->
## Key points

- PSK, SAE, OWE and 802.1X differ in the origin of the master key. All end with the 4-way handshake.
- SAE: no offline guessing, forward secrecy, exchange before association. OWE: encryption, no authentication.
- MPSK: up to five keys on the controller, same treatment. iPSK: key by MAC address from RADIUS, with its own VLAN.
- 6 GHz: no WPA2, no open network, PMF required, SAE with H2E only.
- Transition mode: PSK and SAE on one SSID, PMF optional. WPA3 only: PMF required, WPA2 clients refused.
- PMF protects deauthentication, disassociation and robust action frames; optional lets old clients in, required doesn't.
- OWE transition: two WLANs that name each other's ID, not in 6 GHz.
