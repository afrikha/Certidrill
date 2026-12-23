Wi-Fi uses unlicensed spectrum, but unlicensed doesn't mean free of rules. Each country decides which channels exist, how much power is allowed and where. This chapter explains who decides, describes the three bands, and applies real EIRP limits. The EIRP formula is in chapter 12. Channel width and reuse are in chapter 23.

<!-- section: who-decides | objectives: 2.1.1 -->
## Who decides what

Four kinds of organizations are easily confused:

| Organization | Role | Example of a decision |
| --- | --- | --- |
| **ITU-R** | Radio sector of a United Nations agency: worldwide treaty (Radio Regulations) | Which services may use a band in a region of the world |
| **National or regional regulator** | Law of the country: channels, power, indoor or outdoor use | 30 dBm maximum EIRP for a class of access point (AP) |
| **IEEE** | Technical standard 802.11 | How a 320 MHz channel works |
| **Wi-Fi Alliance** | Certification of products | The Wi-Fi CERTIFIED 7 program |

Only the regulator sets a legal limit for a country. The last two are in chapter 22.

The regional bodies to know:

| Region | Body | Note |
| --- | --- | --- |
| United States | **FCC** (Federal Communications Commission) | Rules in 47 CFR Part 15, for example 15.247 and 15.407 |
| Canada | **ISED** (Innovation, Science and Economic Development) | Close to the US rules, not identical |
| Europe | **CEPT** and the **European Commission** harmonize the use of spectrum; **ETSI** writes the harmonized standards that prove compliance; each country applies them | CE marking, Radio Equipment Directive |
| Japan | **MIC** (Ministry of Internal Affairs and Communications) | Own channel rules |

> **Exam trap.** ETSI is a standards body. It isn't a "European FCC" that gives licenses. In questions, "ETSI domain" is the usual short name for the European rules.

The administrator must set the **country where the AP is installed**, not the country of the head office or of the controller.

<!-- section: bands | objectives: 2.2.2 -->
## The three Wi-Fi bands

| | 2.4 GHz | 5 GHz | 6 GHz |
| --- | --- | --- | --- |
| Range | 2.400–2.4835 GHz | 5.150–5.850 GHz, in parts | 5.925–7.125 GHz (US) |
| 20 MHz channels that don't overlap | 3 (channels 1, 6, 11) | More than 20 in the US | 59 in the US |
| Radar rules (DFS) | No | On a part of the band | No |
| Signal at the same power | Reaches farthest | Shorter | Shortest, about 2 dB more path loss than 5 GHz |
| Who can use it | All generations except 802.11a and 802.11ac | 802.11a, n, ac, ax, be | Wi-Fi 6E and Wi-Fi 7 |
| Security | Any | Any | WPA3 or Enhanced Open only |

In 2.4 GHz, 14 channels are defined, and the US allows 1 to 11. **5 GHz** is divided into sub-bands. The US names are used everywhere:

| Sub-band | Range | Channels (20 MHz) | US rule |
| --- | --- | --- | --- |
| U-NII-1 | 5.150–5.250 GHz | 36–48 | No DFS |
| U-NII-2A | 5.250–5.350 GHz | 52–64 | **DFS** |
| U-NII-2C | 5.470–5.725 GHz | 100–144 | **DFS** |
| U-NII-3 | 5.725–5.850 GHz | 149–165 | No DFS |

**6 GHz** in the US:

| Sub-band | Range | Standard power allowed |
| --- | --- | --- |
| U-NII-5 | 5.925–6.425 GHz | Yes |
| U-NII-6 | 6.425–6.525 GHz | No |
| U-NII-7 | 6.525–6.875 GHz | Yes |
| U-NII-8 | 6.875–7.125 GHz | No |

Many countries opened only the lower part. The European Union, the United Kingdom and Japan use about 5.945–6.425 GHz, which is 480 MHz:

| Channel width | US, 1,200 MHz | EU, 480 MHz |
| --- | --- | --- |
| 20 MHz | 59 | 24 |
| 80 MHz | 14 | 6 |
| 160 MHz | 7 | 3 |
| 320 MHz | 3 | 1 |

In 6 GHz, a client that looks for a network checks the **preferred scanning channels (PSC)** first: 15 channels in the US, 80 MHz apart (5, 21, 37 and so on). A cell on another channel can be found late. Many clients avoid this search: they read the **reduced neighbor report** in the 2.4 and 5 GHz beacons, which describes the 6 GHz cells.

> **Exam trap.** A plan with seven 160 MHz channels in 6 GHz works in the US and fails in France, where there are only three.

<!-- section: dfs | objectives: 2.1.1, 2.2.2 -->
## DFS: sharing 5 GHz with radar

Radar has priority in U-NII-2A and U-NII-2C. **Dynamic Frequency Selection (DFS)** is the obligation to detect it and leave. In the US rules:

1. Before it transmits on a DFS channel, the AP listens for **60 seconds** (channel availability check).
2. Without radar, it can use the channel, and it continues to listen.
3. If radar appears, all transmission stops on the channel within **10 seconds**, and the AP moves.
4. The channel can't be used again for at least **30 minutes** after the detection.

For clients, this looks like a short interruption and a new channel.

Don't refuse these channels by reflex: they are more than half of the band. Near an airport or a weather radar, look at the history of radar events and remove the channels that are often hit.

<!-- section: eirp-limits | objectives: 2.2.1 -->
## EIRP limits in 2.4 and 5 GHz

The regulator limits what leaves the antenna, so the antenna gain counts. The US and Europe write the rule in two ways.

**United States: a limit on the transmitter, for an antenna up to 6 dBi.**

| US band | Maximum conducted power | EIRP with 6 dBi | If the gain is above 6 dBi |
| --- | --- | --- | --- |
| 2.4 GHz | 1 W (30 dBm) | 36 dBm | -1 dB of power for each dB |
| U-NII-1, AP | 1 W (30 dBm) | 36 dBm | -1 dB for each dB |
| U-NII-2A and 2C | 250 mW (24 dBm) | 30 dBm | -1 dB for each dB |
| U-NII-3 | 1 W (30 dBm) | 36 dBm | -1 dB for each dB |

In U-NII-2A and 2C, a narrow channel can have a lower limit: 11 dBm + 10 log of the width in MHz.

Fixed **point-to-point** links have more freedom in the US. In 2.4 GHz, the power goes down only 1 dB for every 3 dB of gain above 6 dBi. In U-NII-3, it doesn't go down at all.

**European Union: a limit on the EIRP.** Values from Cisco's EU table:

| EU band | Maximum EIRP | Use |
| --- | --- | --- |
| 2.400–2.4835 GHz | 20 dBm (100 mW) | Indoor and outdoor |
| 5.150–5.350 GHz | 23 dBm (200 mW) | Indoor |
| 5.470–5.725 GHz | 30 dBm (1 W) | Indoor and outdoor |

The same antenna, two countries:

```text
2.4 GHz, one AP for many clients, antenna 9 dBi, cable loss 1 dB

US   conducted limit  = 30 - (9 - 6)   = 27 dBm at the antenna
     AP output        = 27 + 1         = 28 dBm at most
     EIRP             = 28 - 1 + 9     = 36 dBm
EU   AP output        = 20 + 1 - 9     = 12 dBm at most
     EIRP             = 12 - 1 + 9     = 20 dBm
```

The difference is 16 dB, or 40 times the power. These are legal maximums: a good indoor design usually uses much less, because the clients can't answer at such levels.

> **Exam trap.** Changing the antenna without changing the power can break the law. In the EU at 2.4 GHz, an AP at 17 dBm with a 3 dBi antenna is at the limit. With a 6 dBi antenna, it is 3 dB above.

<!-- section: six-ghz-classes | objectives: 2.2.1, 2.2.2 -->
## 6 GHz: power depends on the class of the access point

In 6 GHz, Wi-Fi shares the band with licensed users, such as microwave links. The rules define classes of APs, and add a limit on **power spectral density (PSD)**: the EIRP in each MHz.

| US class | Band | Maximum PSD | Maximum EIRP | Conditions |
| --- | --- | --- | --- | --- |
| **Standard power** | U-NII-5 and 7 | 23 dBm/MHz | 36 dBm | Indoor or outdoor, **AFC required** |
| **Low-power indoor (LPI)** | U-NII-5 to 8 | 5 dBm/MHz | 30 dBm | Indoor only, integrated antenna, no AFC |
| **Very low power (VLP)** | U-NII-5 to 8 | -5 dBm/MHz | 14 dBm | Indoor or outdoor, not on fixed outdoor structures, no AFC |

The US rules also have a geofenced variable power class (24 dBm), which must ask a geofencing system for its allowed frequencies.

With a PSD limit, the maximum EIRP grows with the width, until the total limit:

```text
EIRP = PSD + 10 x log10(width in MHz)

Width      US low-power indoor      US standard power
20 MHz      5 + 13 = 18 dBm         23 + 13 = 36 dBm
40 MHz      5 + 16 = 21 dBm         36 dBm (total limit)
80 MHz      5 + 19 = 24 dBm         36 dBm
160 MHz     5 + 22 = 27 dBm         36 dBm
320 MHz     5 + 25 = 30 dBm         36 dBm
```

For a low-power indoor AP in the US, a double width gives 3 dB more power and collects 3 dB more noise. The SNR stays the same. For standard power, the EIRP is already at 36 dBm with 20 MHz, so a wider channel loses SNR.

**Europe** is different. For low-power indoor use in 5.945–6.425 GHz, the CEPT decision sets 23 dBm EIRP and 10 dBm/MHz. The limit of 23 dBm is reached with 20 MHz already, so a wider channel brings no more power. For very low power, the maximum is 14 dBm.

**Clients** have lower limits. In the US, a client of a low-power indoor AP is limited to 24 dBm and -1 dBm/MHz, 6 dB below the AP. The uplink is therefore the weak side.

<!-- section: afc | objectives: 2.1.1, 2.2.1 -->
## AFC: ask before you transmit

**Automated Frequency Coordination (AFC)** protects the licensed users. A standard power AP can't choose its power alone:

1. The AP learns its **position** from a GNSS receiver (GPS), or from a neighbor AP that has one. The administrator enters its **height**.
2. The controller or the dashboard sends the request to the AFC provider, as a proxy.
3. The provider compares the position with the database of licensed links. It returns the channels and the maximum power, between 21 and 36 dBm.
4. The request is repeated at least **every 24 hours**. After a missed day, the US rule allows operation until the end of the next day.

Without a valid authorization, an indoor AP goes back to low power. An outdoor AP must switch off its 6 GHz radio.

Cisco supports AFC in the US and in Canada, where U-NII-6 is also allowed.

> **Exam trap.** AFC and DFS are different. DFS: the AP listens for radar in 5 GHz. AFC: the AP asks a database in 6 GHz.

<!-- section: country-setting | objectives: 2.1.1 -->
## Set the country on Cisco platforms

**Catalyst 9800.** The country code sets the legal bands, channels and power. The bands must be shut down first:

```text
WLC-1# show wireless country supported
WLC-1# configure terminal
WLC-1(config)# ap dot11 5ghz shutdown
WLC-1(config)# wireless country FR
WLC-1(config)# no ap dot11 5ghz shutdown
WLC-1(config)# end
WLC-1# show wireless country configured
```

Do the same with the 24ghz and 6ghz keywords. Since IOS XE 17.3.1, `wireless country` replaces `ap country`, which still works.

With **several countries** on one controller, RRM uses only the channels and power levels that they have in common. In an RF group (chapter 23), all the controllers need the same countries in the same order.

Some APs have a fixed regulatory domain, such as **-B** (United States) or **-E** (Europe): at least one country of that domain must be enabled. Others belong to **-ROW** (rest of the world): their country comes from the **AP join profile** and must also be enabled globally. Without it, the 5 GHz radio stays down. A valid country in the join profile wins over the one selected on a single AP.

**Meraki dashboard.** One network has one country. The dashboard compares it with the location of the public IP address and raises an alert if they differ. A VPN that exits in another country can cause this.

<!-- section: key-points -->
## Key points

- Regulators set legal limits; IEEE writes the standard; the Wi-Fi Alliance certifies.
- FCC: United States. ISED: Canada. CEPT, European Commission and ETSI: Europe. MIC: Japan.
- 2.4 GHz: three clean channels. 5 GHz: DFS in U-NII-2A and 2C. 6 GHz: 1,200 MHz in the US, 480 MHz in the EU.
- US 2.4 GHz: 30 dBm + 6 dBi = 36 dBm EIRP. EU 2.4 GHz: 20 dBm EIRP.
- US 6 GHz: low-power indoor 5 dBm/MHz, 30 dBm at most; standard power 36 dBm with AFC.
- EU 6 GHz: low-power indoor 23 dBm at any width.
- A limit always needs its country, band and class of AP.
