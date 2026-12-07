Wireless questions on the CCNA test principles, not controller screens: which band and channels fit a requirement, how signal and noise are measured, which security protocol a client and an SSID must share, and what causes interference.

<!-- section: bands-channels | objectives: 1.5.1 -->
## Bands, channels and 802.11 standards

Wi-Fi uses three unlicensed bands. Lower frequencies travel farther; higher frequencies offer more and wider channels.

| Band | Range | 20 MHz channels | Non-overlapping set | Used by |
| --- | --- | --- | --- | --- |
| 2.4 GHz | 2.400–2.4835 GHz | 1–11 in the US, 1–13 in many other regions | **1, 6, 11** | 802.11b/g/n/ax |
| 5 GHz | 5.150–5.850 GHz, in U-NII sub-bands | 25 in the US | All of them (no overlap at 20 MHz) | 802.11a/n/ac/ax |
| 6 GHz | 5.925–7.125 GHz (1200 MHz in the US) | 59 in the US | All of them | 802.11ax (Wi-Fi 6E) and 802.11be (Wi-Fi 7) only |

**2.4 GHz.** Channel centers are 5 MHz apart but a transmission is 20–22 MHz wide, so only channels 1, 6 and 11 (25 MHz apart) do not overlap. Use 20 MHz channels only.

**5 GHz.** The U-NII sub-bands and their 20 MHz channels (US):

| Sub-band | Channels | Note |
| --- | --- | --- |
| U-NII-1 | 36, 40, 44, 48 | No radar detection required |
| U-NII-2A | 52, 56, 60, 64 | DFS (radar detection) required |
| U-NII-2C (extended) | 100–144 (12 channels) | DFS required |
| U-NII-3 | 149, 153, 157, 161, 165 | No radar detection required in the US |

Dynamic Frequency Selection (DFS): the AP must check for radar before using the channel and leave it when radar appears. Not every regulatory domain allows every channel.

**6 GHz.** Introduced with Wi-Fi 6E. In the US it offers 59 channels of 20 MHz, fourteen of 80 MHz and seven of 160 MHz. Clients find APs through **Preferred Scanning Channels** (PSC): 15 channels spaced 80 MHz apart (5, 21, 37 … 229), so a client probes 15 channels instead of 59; APs also advertise their 6 GHz radio in 2.4/5 GHz beacons (Reduced Neighbor Report). Only Wi-Fi 6E and Wi-Fi 7 devices can use 6 GHz, and it requires WPA3 or Enhanced Open (see [security](#security-protocols)).

**Channel width.** Bonding adjacent 20 MHz channels into 40, 80, 160 (and 320 MHz with Wi-Fi 7 in 6 GHz) raises the peak rate but divides the number of non-overlapping channels. In a dense 5 GHz deployment, 20 or 40 MHz channels give more channels to reuse and less co-channel interference.

| Standard | Wi-Fi name | Bands | Maximum channel width |
| --- | --- | --- | --- |
| 802.11b | (none) | 2.4 GHz | 22 MHz |
| 802.11a | (none) | 5 GHz | 20 MHz |
| 802.11g | (none) | 2.4 GHz | 20 MHz |
| 802.11n | Wi-Fi 4 | 2.4 and 5 GHz | 40 MHz |
| 802.11ac | Wi-Fi 5 | 5 GHz | 160 MHz |
| 802.11ax | Wi-Fi 6 / Wi-Fi 6E (6 GHz) | 2.4, 5 and 6 GHz | 160 MHz |
| 802.11be | Wi-Fi 7 | 2.4, 5 and 6 GHz | 320 MHz (6 GHz) |

| Requirement | Band and channel choice |
| --- | --- |
| Longest range with few APs, legacy 802.11b/g scanners | 2.4 GHz, channels 1, 6, 11, 20 MHz |
| Many APs on one floor, voice and video | 5 GHz, 20 or 40 MHz, many channels to reuse |
| Avoid radar-related channel changes near an airport or weather radar | 5 GHz U-NII-1 and U-NII-3 (non-DFS) channels |
| Highest throughput, newest clients, little legacy congestion | 6 GHz with WPA3, wide channels |
| A Wi-Fi 6 (not 6E) laptop must connect | 2.4 or 5 GHz: it has no 6 GHz radio |

> **Exam trap.** "Wi-Fi 6" and "Wi-Fi 6E" are both 802.11ax, but only 6E devices have a 6 GHz radio. A Wi-Fi 6 client never sees a 6 GHz-only SSID.

<!-- section: rf-characteristics | objectives: 1.5.2 -->
## RF characteristics and power math

A radio wave has a **frequency** (cycles per second, Hz), a **wavelength** (the distance of one cycle: about 12.5 cm at 2.4 GHz, about 6 cm at 5 GHz) and an **amplitude** (its strength). The higher the frequency, the shorter the wavelength and the faster the signal weakens with distance and through obstacles: at the same transmit power a 5 GHz or 6 GHz cell is smaller than a 2.4 GHz cell.

Power is expressed in decibels, a logarithmic ratio:

- **dBm** is power relative to 1 mW: 1 mW = 0 dBm, 10 mW = 10 dBm, 100 mW = 20 dBm.
- **+3 dB doubles** the power, **-3 dB halves** it; **+10 dB** multiplies it by 10, **-10 dB** divides it by 10.
- **dBi** is antenna gain relative to an isotropic antenna.
- **EIRP** = transmitter power (dBm) + antenna gain (dBi) - cable loss (dB). Example: 17 dBm + 4 dBi - 1 dB = 20 dBm EIRP.

Received signals are negative dBm values: -55 dBm is stronger than -75 dBm.

| Measure | Meaning | Reading it |
| --- | --- | --- |
| RSSI (signal) | Received signal strength, in dBm | -67 dBm is the classic minimum design target for voice; -80 dBm is weak |
| Noise floor | Background RF energy on the channel, in dBm | Typically around -90 dBm or lower in a clean environment |
| SNR | Signal minus noise floor, in dB | -67 dBm with a -92 dBm noise floor = 25 dB SNR; low SNR means retries and low data rates |

> **Exam trap.** SNR is a difference in dB, not a ratio of two dBm values: signal -70 dBm, noise -95 dBm gives an SNR of 25 dB. A strong signal is useless if the noise floor rises with it.

How the environment changes a signal:

| Behaviour | What happens | Typical cause |
| --- | --- | --- |
| Absorption | Energy is converted to heat; the signal weakens | Water, human bodies, concrete, dense materials |
| Reflection | The wave bounces off a surface | Metal: racks, elevators, filing cabinets, ducts |
| Refraction | The wave bends when it crosses materials of different density | Glass, air layers of different temperature |
| Diffraction | The wave bends around an obstacle, leaving an RF shadow behind it | Building corners, large pillars |
| Scattering | The wave is reflected in many directions | Rough surfaces, chain-link fences, foliage, dust |
| Free space path loss | The signal spreads and weakens with distance even without obstacles | Distance |

**Multipath**: reflected copies of a signal arrive at slightly different times and corrupt frames on older radios; 802.11n and later use **MIMO** to turn it into **spatial streams**.

**Antennas**: an **omnidirectional** antenna covers 360 degrees horizontally (typical ceiling AP); a **directional** antenna (patch, Yagi, dish) concentrates energy in one direction for aisles or point-to-point links. More gain means a narrower beam, not more total energy.

**Data rate and distance**: as SNR drops with distance, the client shifts to lower, more robust data rates, which occupy the channel longer.

<!-- section: security-protocols | objectives: 1.5.3 -->
## Wireless security protocols

| Protocol | Encryption | Authentication | Status |
| --- | --- | --- | --- |
| WEP | RC4 | Static key | Broken; never acceptable |
| WPA | TKIP (RC4-based) | PSK or 802.1X | Deprecated interim fix |
| WPA2 | AES-CCMP (128-bit) | Personal: PSK; Enterprise: 802.1X/EAP with RADIUS | Still common; not allowed in 6 GHz |
| WPA3 | AES-CCMP 128 or GCMP-256 | Personal: SAE; Enterprise: 802.1X (SHA-256 AKM), optional 192-bit mode | Current; required in 6 GHz and for Wi-Fi 7 |
| Enhanced Open (OWE) | Encrypted, no password | None (open network) | Replaces open SSIDs, such as guest Wi-Fi |

WPA3 enforces the IEEE 802.11i and 802.11w standards:

- **WPA3-Personal** replaces the pre-shared key handshake with **SAE** (Simultaneous Authentication of Equals). Each authentication derives a different shared secret, so a captured handshake cannot be attacked offline with a dictionary, and SAE provides **forward secrecy** (a later password leak does not decrypt past traffic). 6 GHz and Wi-Fi 7 require the **Hash-to-Element (H2E)** method of SAE.
- **WPA3-Enterprise** keeps 802.1X/EAP with a RADIUS server, with the 802.1X-SHA256 key management. The optional **192-bit mode** (802.1X Suite B, GCMP-256) is for high-security networks.
- **Protected Management Frames (PMF, 802.11w)** are **mandatory** with WPA3: they protect deauthentication and disassociation frames against spoofing.
- **Transition mode** puts WPA2 (PSK or 802.1X) and WPA3 (SAE or 802.1X-SHA256) on the same SSID with PMF optional, so older clients still join.

Personal or Enterprise:

| Requirement | Choice |
| --- | --- |
| Small office, one shared passphrase | WPA3-Personal (SAE), or WPA2/WPA3 transition mode if legacy clients exist |
| Per-user credentials, revoke one user without changing a shared key | WPA3-Enterprise (802.1X with RADIUS) |
| Guest network without a password but with encryption | Enhanced Open (OWE) |
| SSID broadcast on 6 GHz | WPA3-Personal (SAE with H2E), WPA3-Enterprise or OWE, with PMF required; no WPA2, no open, no mixed mode |

> **Exam trap.** An SSID in WPA2/WPA3 transition mode cannot be offered on 6 GHz: 6 GHz accepts only WPA3 or OWE with PMF required. A WPA2-only client therefore never connects on 6 GHz, whatever its radio.

> **Exam tip.** "Personal" versus "Enterprise" is about authentication (a shared passphrase versus 802.1X per user through RADIUS); WPA2 versus WPA3 is about the handshake and protection (PSK versus SAE, PMF optional versus mandatory).

<!-- section: interference | objectives: 1.5.4 -->
## Causes of interference

| Type | Cause | Symptom | Fix |
| --- | --- | --- | --- |
| Co-channel interference (CCI) | Several APs or clients on the **same** channel within hearing range; they must take turns (contention) | Low throughput, high channel utilization, but the signal looks good | Better channel reuse, more channels (narrower width), lower transmit power, fewer SSIDs |
| Adjacent channel interference (ACI) | APs on **overlapping** channels, such as 2.4 GHz channels 1 and 3 | Corrupted frames, retries, high noise | Use only 1, 6, 11 in 2.4 GHz; avoid overlapping bonded channels |
| Non-Wi-Fi interference | Microwave ovens, Bluetooth devices, cordless phones, wireless cameras and baby monitors (mostly 2.4 GHz) | Rising noise floor, low SNR, drops at certain times or places | Move to 5/6 GHz, remove or move the source, change channel |
| Radar | Weather or military radar on 5 GHz DFS channels | APs suddenly change channel; clients disconnect briefly | Use non-DFS channels where radar is frequent |
| Hidden node | Two clients hear the AP but not each other; their frames collide at the AP | Retries from clients at opposite cell edges | AP placement and power |

Read signal, noise, SNR and channel utilization together: a strong signal with a high noise floor points to non-Wi-Fi interference; a busy channel with a normal noise floor points to co-channel contention. Only a **spectrum analyzer** (Cisco **CleanAir** on Cisco APs) identifies non-802.11 interferers such as microwave ovens.

On Catalyst 9800 wireless controllers, **Radio Resource Management (RRM)** automates the fix: Dynamic Channel Assignment (DCA) picks channels, Transmit Power Control (TPC) lowers AP power so that cells overlap less, and event-driven RRM moves an AP off a channel that CleanAir finds badly polluted.

> **Exam trap.** Raising AP transmit power does not fix co-channel interference: it enlarges each cell, so more APs on the same channel hear each other. The fix is channel planning and often lower power.

> **Exam tip.** "Only near the break room at lunch time" in a 2.4 GHz scenario points to a microwave oven; "the AP keeps changing channel on 5 GHz" points to radar on a DFS channel.

<!-- section: key-points -->
## Key points

- 2.4 GHz: three non-overlapping channels (1, 6, 11), 20 MHz only, longest range, most interference.
- 5 GHz: U-NII-1 (36–48), U-NII-2A (52–64, DFS), U-NII-2C (100–144, DFS), U-NII-3 (149–165); 25 channels of 20 MHz in the US.
- 6 GHz: Wi-Fi 6E and Wi-Fi 7 only, 59 channels of 20 MHz in the US, discovery through 15 PSCs, WPA3 or OWE with PMF required.
- +3 dB doubles power, +10 dB multiplies it by 10; EIRP = Tx power + antenna gain - cable loss; SNR = signal - noise floor (dB).
- WEP and TKIP are obsolete; WPA2 uses AES-CCMP; WPA3 uses SAE (Personal) or 802.1X-SHA256 (Enterprise) and mandatory PMF.
- Co-channel interference is contention on the same channel; adjacent channel interference comes from overlapping channels; microwave ovens, Bluetooth and cordless phones interfere in 2.4 GHz; radar forces DFS channel changes.
