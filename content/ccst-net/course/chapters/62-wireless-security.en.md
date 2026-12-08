On a home or small-office router, wireless security comes down to a few settings on one web page: the security mode (WPA2 or WPA3, Personal or Enterprise), the passphrase, and a handful of features to turn on or off. The exam asks you to choose the right mode for a situation, to recognize weak or obsolete options, and to explain what happens to clients when the settings change.

<!-- section: wpa-versions | objectives: 6.3.1 -->
## WEP, WPA, WPA2 and WPA3

| Security mode | Encryption | Status today |
| --- | --- | --- |
| **WEP** | RC4 with short static keys | Broken: the key can be recovered from captured traffic. Never use |
| **WPA** | TKIP (still based on RC4) | Interim fix from the WEP era, deprecated. Never use |
| **WPA2** | AES (CCMP), IEEE 802.11i | Acceptable with a long passphrase when a device cannot do WPA3 |
| **WPA3** | AES (CCMP or GCMP) | **Recommended**; mandatory for Wi-Fi CERTIFIED devices |

What WPA3 adds over WPA2:

- **WPA3-Personal** replaces the pre-shared key exchange with **SAE** (Simultaneous Authentication of Equals). With WPA2-Personal, an attacker who captures one connection handshake can try passwords **offline** at high speed; SAE resists this offline dictionary attack and gives **forward secrecy**: a passphrase discovered later does not decrypt traffic captured earlier.
- **Protected Management Frames (PMF)** are required with WPA3: forged management frames, such as fake disconnection messages, are rejected.
- **WPA3-Enterprise** keeps 802.1X authentication and offers an optional **192-bit** mode for sensitive networks.

WPA2 is not permitted in **6 GHz** operation (Wi-Fi 6E and Wi-Fi 7): a client that connects on 6 GHz uses WPA3 (or Wi-Fi Enhanced Open). An access point can still offer a WPA2/WPA3 transition SSID that uses WPA2 on 2.4 and 5 GHz and WPA3 on 6 GHz, so a client that supports only WPA2 connects on 2.4 or 5 GHz.

> **Exam trap.** "WPA2 with TKIP", "WPA/WPA2" mixed mode and WEP are never the secure answer. When the choice is between AES and TKIP, choose AES; when it is between WPA2 and WPA3 and every device supports WPA3, choose WPA3.

<!-- section: personal-enterprise | objectives: 6.3.1 -->
## Choosing between Personal and Enterprise

| | Personal | Enterprise |
| --- | --- | --- |
| Authentication | One **shared passphrase** for everyone (WPA2: pre-shared key, PSK; WPA3: SAE) | Each user or device has **its own credentials** (username and password, or certificate) through **802.1X** |
| What the router needs | Only the passphrase | The address of a **RADIUS server**, its port (UDP 1812) and a **shared secret** between router and server |
| When someone leaves | Change the passphrase on the router **and on every device** | Disable that one account (for example in Active Directory); others are not affected |
| Accounting | Cannot tell users apart | Each connection is logged per user |
| Typical use | Home, small office, guest network | Company network with a directory and a RADIUS server |

The WPA2-Personal passphrase is 8 to 63 characters; use a long one that is not a dictionary word, because anyone who knows it can join the network.

| Situation | Mode |
| --- | --- |
| Family home, a few devices | WPA3-Personal (or WPA2/WPA3 transition mode if an old device needs WPA2) |
| Small shop, staff and a payment terminal, no server | WPA3-Personal with a long passphrase, plus a separate guest network |
| Company of 300 employees with Active Directory and a RADIUS server | WPA3-Enterprise (or WPA2-Enterprise for older clients) |
| Each user's network access must be revocable and logged individually | Enterprise |

> **Exam tip.** "Enterprise" in an answer requires a RADIUS server. If the scenario has no authentication server, the realistic answer is Personal with a strong passphrase, however large the company sounds.

<!-- section: home-router-setup | objectives: 6.3.1 -->
## Configuring a home router

The settings are in the router's **web interface**, usually reached at its LAN address (the clients' default gateway), with the default credentials printed on its label. CISA lists these steps without fixing an order; a common order, which changes the administrator password first so that nobody who joins the open default network can sign in with the label credentials:

1. Connect by cable (or to the default network), sign in, and **change the default administrator password**.
2. **Update the firmware**.
3. In the wireless security settings, choose **WPA3-Personal**, or **WPA2/WPA3 transition mode** (mixed mode) if some devices cannot do WPA3; never WEP, WPA or TKIP.
4. Enter a long **passphrase**, and change the default **SSID** to a name that does not identify the owner or the router model.
5. **Disable WPS** (Wi-Fi Protected Setup): its PIN method can be brute-forced and bypasses the passphrase.
6. Create a **guest network** for visitors and IoT devices, isolated from the main network.
7. Turn off **remote management** from the internet unless it is needed, save the settings, then reconnect each client with the new passphrase.

**Transition mode** lets WPA3 clients use WPA3 while older clients connect with WPA2 on the same SSID. It is a migration tool: the network is only as strong as WPA2 for the older clients, so switch to WPA3 only once they are replaced.

<!-- section: wireless-concepts | objectives: 6.3.1 -->
## Wireless security concepts and troubleshooting

| Feature | Real protection? | Why |
| --- | --- | --- |
| Strong encryption (WPA3, or WPA2 with AES) | **Yes** | Protects the traffic and controls who joins |
| Hiding the SSID (no broadcast) | No | The name still appears in the frames of every client that connects; any wireless capture reveals it |
| MAC address filtering | Weak | MAC addresses are sent in clear and can be copied; phones use random (private) MAC addresses, which breaks the lists |
| Guest network with isolation | Yes, for separation | Visitors reach the internet but not the main network's computers and printers |
| Disabling WPS | Yes | Removes a PIN that can be guessed |
| Wi-Fi Enhanced Open | Partial | Encrypts an open network without a password (a café), but authenticates nobody |

Typical tickets after a security change:

| Symptom | Likely cause and fix |
| --- | --- |
| An old laptop no longer sees or joins the network after the switch to WPA3 | It does not support WPA3: use transition mode, or update or replace the adapter |
| A phone says "incorrect password" after the passphrase change | It still has the old passphrase saved: forget the network and join again |
| A client joins the 2.4 or 5 GHz network but never the 6 GHz one | The client's adapter does not support 6 GHz (not Wi-Fi 6E or later), or the client supports only WPA2 |
| Users cannot join the Enterprise network, the RADIUS server logs nothing | Wrong server address on the router, blocked UDP 1812, or a router that the server does not know as a RADIUS client (RFC 2865: its requests are silently discarded) |

> **Exam trap.** Hiding the SSID and MAC filtering are distractors when the question asks for the setting that actually secures the wireless network: the answer is the security mode (WPA3, or WPA2-AES) with a strong passphrase.

<!-- section: key-points -->
## Key points

- WEP is broken and WPA (TKIP) is deprecated. WPA2 uses AES. WPA3 adds SAE (resists offline password guessing, forward secrecy) and requires PMF; WPA2 is not permitted on 6 GHz (WPA3 or Enhanced Open there; a transition SSID keeps WPA2 on 2.4 and 5 GHz only).
- Personal = one shared passphrase (8–63 characters for WPA2); Enterprise = per-user credentials through 802.1X and a RADIUS server (address, UDP 1812, shared secret).
- Home router: admin password, firmware, WPA3 or transition mode, long passphrase, new SSID, WPS off, guest network, remote management off.
- Transition mode is for migration; older clients stay on WPA2.
- Hidden SSID and MAC filtering do not secure a network.
- After a change, clients must forget the old network; clients without WPA3 need transition mode.
