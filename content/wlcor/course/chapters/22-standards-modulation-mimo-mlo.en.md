Two organizations define Wi-Fi: the IEEE writes the standard and the Wi-Fi Alliance certifies the products. This chapter separates their roles, then explains the techniques that make each generation faster: modulation, OFDMA, MIMO, MU-MIMO and multi-link operation. Channel width is in chapter 23 and the frames of a connection are in chapter 24.

<!-- section: ieee-802-11 | objectives: 2.1.2 -->
## IEEE 802.11: the standard and its amendments

**IEEE 802.11** defines two layers of a wireless LAN: the physical layer (**PHY**: frequencies, modulation) and the medium access control layer (**MAC**: frames, access to the channel). It is one standard that evolves in two steps:

- An **amendment** adds functions. It has one or two letters: 802.11ax, 802.11be. A task group writes drafts, the working group votes, and the IEEE approves the final text.
- A **revision** joins the approved amendments into one document with a year. The current edition is **IEEE 802.11-2024**. It includes 802.11ax, which is no longer a separate active document.

802.11be-2024 is an amendment to the 2024 edition. 802.11bn, the next one, is still a draft.

| Amendment | Subject |
| --- | --- |
| 802.11a, b, g | First faster PHYs in 5 GHz (a) and 2.4 GHz (b, g) |
| **802.11n**, **ac**, **ax**, **be** | High Throughput, Very High Throughput, High Efficiency, Extremely High Throughput |
| 802.11d, h | Use in other countries; spectrum and power management in 5 GHz |
| 802.11e | Quality of service |
| **802.11i** | Security |
| **802.11w** | Protected management frames |
| **802.11k** | Radio measurement: gives a client a list of neighbors |
| **802.11r** | Fast roaming: a shorter key exchange |
| **802.11v** | Network management: suggests a move, which the client may refuse |
| 802.11s | Mesh |

The IEEE doesn't test products and gives no logo. It doesn't decide which channels are legal: regulators do (chapter 21).

> **Exam trap.** Letters don't follow the alphabet in time or in speed. 802.11w (security, 2009) is not a faster version of 802.11n (2009).

<!-- section: wifi-alliance | objectives: 2.1.3 -->
## The Wi-Fi Alliance: certification

The **Wi-Fi Alliance** is an association of companies. It owns the name Wi-Fi and the **Wi-Fi CERTIFIED** programs. A certified product passed tests of interoperability with products of other vendors, of security and of the functions of the program. Only member companies can certify a product.

| Program or name | Based on |
| --- | --- |
| Wi-Fi 4, 5, 6, 7 | 802.11n, ac, ax, be |
| **Wi-Fi 6E** | 802.11ax in the 6 GHz band |
| **WPA3** | Security; mandatory for new certified devices |
| **Wi-Fi Enhanced Open** | OWE: encryption without authentication |
| **Passpoint** | Automatic network authentication, without a portal or a password to type |
| WMM | Quality of service |

A program is not a copy of the standard. The Wi-Fi Alliance selects the functions that a product must have, and leaves others optional. For Wi-Fi 7, Cisco's Meraki guide lists multi-link operation and preamble puncturing as mandatory, but 320 MHz and 4096-QAM as optional. So "Wi-Fi 7" on a box doesn't promise a 320 MHz radio.

| Question | Answer |
| --- | --- |
| Who defined how OFDMA works? | IEEE |
| Who checks that a phone and an access point (AP) from two vendors work together? | Wi-Fi Alliance |
| Who allows 36 dBm in 6 GHz in the US? | FCC, the regulator |

> **Exam trap.** "802.11ax compatible" and "Wi-Fi 6 certified" are different claims. The first says that the product uses functions of the standard. The second says that it passed the tests.

<!-- section: generations | objectives: 2.1.2, 2.1.3 -->
## Four generations side by side

| | Wi-Fi 4 (n) | Wi-Fi 5 (ac) | Wi-Fi 6 and 6E (ax) | Wi-Fi 7 (be) |
| --- | --- | --- | --- | --- |
| Bands | 2.4, 5 GHz | 5 GHz | 2.4, 5 GHz; 6 GHz with 6E | 2.4, 5, 6 GHz |
| Maximum width | 40 MHz | 160 MHz | 160 MHz | 320 MHz (6 GHz) |
| Highest modulation | 64-QAM | 256-QAM | 1024-QAM | 4096-QAM |
| Multi-user | No | MU-MIMO, downlink | MU-MIMO and OFDMA, both directions | Same, several resource units per client |
| New idea | MIMO | MU-MIMO | OFDMA, BSS coloring, target wake time | Multi-link operation |

A Wi-Fi 5 laptop connects to a Wi-Fi 7 AP in 5 GHz, with the functions of Wi-Fi 5. The connection uses only what **both** sides support.

<!-- section: modulation | objectives: 2.3.1 -->
## Modulation: bits per symbol

A radio changes the phase and the amplitude of a carrier to represent bits. Each possible state is a point in a diagram called a **constellation**. More points carry more bits:

| Modulation | Points | Bits per symbol | MCS index (ax, be) | SNR needed (approximate) |
| --- | --- | --- | --- | --- |
| BPSK | 2 | 1 | 0 | Lowest |
| QPSK | 4 | 2 | 1–2 | rises |
| 16-QAM | 16 | 4 | 3–4 | rises |
| 64-QAM | 64 | 6 | 5–7 | rises |
| 256-QAM | 256 | 8 | 8–9 | 25 dB |
| 1024-QAM | 1024 | 10 | 10–11 | 31 dB |
| 4096-QAM | 4096 | 12 | 12–13 | 42 dB |

The number of points is 2 to the power of the bits. From 1024-QAM to 4096-QAM, each symbol carries 12 bits in place of 10: **20 % more**, not four times more.

With more points, the points are closer together. A little noise is enough to confuse two neighbors. This is why a fast modulation needs a high **SNR**. With 42 dB, 4096-QAM works only very close to the AP, in a clean channel.

The **coding rate** is the share of useful bits. With 5/6, five bits of six carry data and one helps to repair errors. The **MCS index** (modulation and coding scheme) names each pair of modulation and coding rate. MCS 7 is 64-QAM with 5/6.

The sender adapts the MCS all the time. When the client walks away, SNR falls and the MCS goes down: the link is slower but stays reliable.

```text
802.11ax/be, one spatial stream, 80 MHz, guard interval 0.8 us (Mbps)

MCS  Modulation   Coding   Data rate
0    BPSK         1/2      36.0
4    16-QAM       3/4      216.2
7    64-QAM       5/6      360.3
9    256-QAM      5/6      480.4
11   1024-QAM     5/6      600.5
13   4096-QAM     5/6      720.6     (802.11be only)
```

A data rate is the speed of the bits in the air. The useful throughput is lower, because of acknowledgments, waiting and management frames, and because clients share the time. A Cisco note estimates 70 % for one client in a clean test.

> **Exam trap.** A Wi-Fi 7 client at the far end of a room doesn't use 4096-QAM. At an SNR of 28 dB, the 256-QAM level is realistic, whatever the label on the device.

<!-- section: ofdm-ofdma | objectives: 2.3.1 -->
## OFDM and OFDMA

**OFDM** divides the channel into many narrow **subcarriers** that transmit in parallel. Each one carries its own QAM symbols. In 802.11ax, the subcarriers are four times closer (78.125 kHz in place of 312.5 kHz) and the symbols four times longer.

With OFDM alone, one transmission uses the whole channel, even for a short voice packet. **OFDMA** divides the subcarriers into groups, called **resource units (RU)**, and gives them to several clients at the same time. The smallest RU has 26 subcarriers, about 2 MHz.

OFDMA doesn't raise the maximum speed of one client. It reduces waiting when many clients send small packets.

A downlink exchange has five steps: the AP reserves the channel and announces the RUs (MU-RTS), the clients answer (CTS), the AP sends the data to all of them, then asks for confirmation (block ACK request), and the clients confirm in parallel. Management and control frames still use OFDM, and a client older than 802.11ax still needs the whole channel.

In 802.11ax, a client gets one RU for a transmission. In 802.11be, it can get several (**multiple RU**). **Preamble puncturing** is a related function: when interference covers 20 MHz of an 80 MHz channel, the AP leaves out that part and uses the other 60 MHz.

<!-- section: mimo | objectives: 2.3.3 -->
## MIMO, spatial streams and beamforming

**MIMO** uses several antennas and the reflections of a building to send different data at the same time on the same channel. Each flow of data is a **spatial stream**. Two streams double the data rate.

A radio is written **transmit x receive : streams**. A 4x4:4 radio has four transmit chains, four receive chains and four streams.

The number of streams of a connection is the **smaller** of the two sides:

```text
AP 4x4:4, laptop 2x2:2, 80 MHz, MCS 11, guard interval 0.8 us

Streams     smaller of 4 and 2     = 2
Data rate   2 x 600.5              = 1201 Mbps   (not 2402)
```

The other antennas of the AP aren't useless:

- **Transmit beamforming** adjusts the phase of each antenna so that the signals add up at the client. The client must describe the channel to the AP (sounding), which uses some airtime.
- **Maximal ratio combining** joins what the receive antennas hear, and helps weak clients in the uplink (chapter 15).

MIMO needs a good SNR and different paths. An outdoor link in direct view has few reflections. There, antennas with two polarizations can create the two paths.

<!-- section: mu-mimo | objectives: 2.3.3 -->
## MU-MIMO

With **single-user MIMO**, all streams go to one client. With **multi-user MIMO (MU-MIMO)**, the AP sends different streams to **different clients** at the same time. Beamforming directs the energy to one client and away from the others.

| | 802.11ac | 802.11ax |
| --- | --- | --- |
| Direction | Downlink | Downlink and uplink |
| Clients at the same time | Up to 4 | Up to 8 |

The clients must be in **different directions** from the AP. Two phones on the same table can't be separated.

| | MU-MIMO | OFDMA |
| --- | --- | --- |
| Separates clients by | Space (streams) | Frequency (resource units) |
| Best for | Large flows, good SNR | Many small packets |
| Introduced in | 802.11ac | 802.11ax |

> **Exam trap.** MU-MIMO doesn't make one phone faster than its own radio allows. A 1x1 phone still receives one stream. The gain is for the whole cell.

<!-- section: mlo | objectives: 2.3.3 -->
## Multi-link operation (MLO)

Before Wi-Fi 7, a client is associated in one band at a time. To use another band, it must roam. With **MLO** in 802.11be, a client makes **one association** that covers several **links**, for example 5 GHz and 6 GHz. Both sides are **multi-link devices (MLD)**.

The MAC layer has two parts. The upper part is common to all links: association, security and encryption of unicast data. The lower part belongs to each link: beacons, RTS/CTS and acknowledgments. Each link has its own MAC address and BSSID.

| Mode | Client radios | Behavior |
| --- | --- | --- |
| **MLSR** | One | Several links are ready, one is used at a time |
| **EMLSR** (enhanced) | One, with its chains divided to listen | Listens on two links, then moves all its chains to the link that is free. Common in clients |
| **MLMR with STR** | Several | Sends and receives on several links at the same time (simultaneous transmit and receive). Highest throughput |

STR needs good isolation between the radios of the client. This is harder between 5 and 6 GHz than between 2.4 and 5 GHz. Without STR (**NSTR**), a client with several radios must wait until both links are free. This mode isn't part of the Wi-Fi 7 certification.

MLO brings three possible benefits: more throughput (aggregation), less delay (the first free link is used) and more reliability (the same data on two links).

On a Catalyst 9800, the client detail shows the result (shortened output):

```text
WLC-1# show wireless client mac-address 0200.5e20.0b01 detail
Multilink Client       : Yes
Protocol               : 802.11be
Enhanced Multi Link    : EMLSR
STR Capable            : No
No. of associated links: 2
  Band : 5 GHz
  Band : 2.4 GHz
```

This client has two links, but it exchanges data on one at a time. Its speed is not the sum of both.

Conditions for MLO: 802.11be enabled on each band of the links and on the WLAN, and a WLAN with the security that Wi-Fi 7 requires (chapter 52). On the 9800 with 17.18, a WLAN that doesn't meet it is offered as 802.11ax, without MLO. An OWE transition WLAN isn't supported for 802.11be.

> **Exam trap.** MLO isn't band steering. Band steering pushes a client to one band. MLO keeps several links in one association.

<!-- section: key-points -->
## Key points

- IEEE writes 802.11 (amendments, then revisions). The Wi-Fi Alliance certifies interoperability. Regulators set the limits.
- Wi-Fi 4, 5, 6, 7 = 802.11n, ac, ax, be. Wi-Fi 6E = 802.11ax in 6 GHz.
- More bits per symbol need more SNR: about 25 dB for 256-QAM, 31 dB for 1024-QAM, 42 dB for 4096-QAM.
- 4096-QAM is 20 % faster than 1024-QAM.
- Streams of a link = the smaller side.
- MU-MIMO separates clients by space, OFDMA by frequency.
- MLO: one association, several links. EMLSR uses one link at a time, STR several.
