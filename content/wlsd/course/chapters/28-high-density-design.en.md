In an auditorium, a stadium or an exhibition hall, the signal is everywhere, and that is the problem: hundreds of clients and dozens of access points hear one another. This chapter designs such places, from the antennas to the controller. Client density and airtime are in chapter 11, the RF profile and RX-SOP in chapter 25.

<!-- section: three-venues | objectives: 2.5.1 -->
## Three venues, three problems

A place is dense when capacity, not coverage, decides the number of access points.

| Venue | What makes it difficult | First decision |
| --- | --- | --- |
| **Auditorium, lecture hall** | One room, no wall between the radios, everybody active at the same time | Enough different channels for one room |
| **Exhibition hall** | High ceiling, stands that change at each event, exhibitors who bring their own Wi-Fi | Flexible overhead antennas, rules for the exhibitors |
| **Stadium, arena** | Long distance to the seats, crowds, a peak that lasts a few minutes | Narrow beams, one per block of seats |

Before you draw anything, ask for the seats, the share of people who connect, the devices per person, their bands, the country, the possible supports and their distance to the audience.

> **Exam trap.** "The survey shows −55 dBm in every seat, so the design is good" describes coverage only. With 900 people and four radios, the signal stays excellent and the network fails.

<!-- section: channels-first | objectives: 2.5.1 -->
## Radios, then channels

Chapter 11 gives the number of radios. In one open room, a second check follows: does each radio have **its own channel**? Two radios that hear each other on the same channel share its airtime.

A university in the United States opens an auditorium: 1,000 seats, 1.5 connected devices per person, and a planning value of 75 devices per radio. All the devices have 5 GHz, few have 6 GHz.

```text
Devices             1,000 x 1.5   = 1,500
Radios              1,500 / 75    = 20

5 GHz channels      All allowed   Without DFS
20 MHz                  25             9
40 MHz                  12             4
```

- **20 MHz, DFS allowed**: 20 radios fit in 25 channels.
- **40 MHz**: 12 channels for 20 radios. At least eight radios share a channel with another one.
- **Without DFS**: nine channels, even at 20 MHz. The design fails. Change the requirement, or count on 6 GHz once enough clients have it.

This is why Cisco's guide for large public networks highly recommends 20 MHz for all high-density deployments in 5 GHz, and advises using **all** the channels, DFS included where possible. Study the radars near the site.

The other bands:

| Band | Place in the design |
| --- | --- |
| **2.4 GHz** | Avoid it if you can: three channels don't carry a crowd. If old devices require it, give them a separate SSID, so that devices with two bands don't come |
| **5 GHz** | The main band, sized for all the clients |
| **6 GHz** | Extra capacity for the clients that have it. Wider channels are possible: the guide considers 40 MHz in Europe. In the United States, it advises 40 MHz and finds 80 MHz "not unreasonable". Nothing wider. Never alone: clients find it through another radio of the same access point |

Keep **one width per area**. Clients tend to stay with the access point that has the widest channel, even when another one is stronger.

> **Exam trap.** "Use 80 MHz in 5 GHz, so that each client is faster" is the classic wrong answer. A wide channel gives one client a high rate, and removes channels from everybody else.

<!-- section: antennas | objectives: 2.5.1 -->
## Antennas for an audience

A dense design needs small cells with clear borders. Low power alone doesn't make them; the antenna does.

| Position | When | Points to check |
| --- | --- | --- |
| **Overhead, directional** | Always preferred when a ceiling, roof or catwalk exists | Beamwidth and height decide the size of the cell |
| **Side, directional** | No support above the audience | As high as possible: phones are held near the waist, and the crowd absorbs the signal |
| **Under the seats** | Nothing else is possible | Uncommon, studied case by case. Bodies make the cells, so an empty, a half-full and a full venue behave differently |

Omnidirectional antennas suit neither very dense areas nor heights above 6 m, says the same guide. It also advises against mixing antenna types in one area.

**Closer is better.** A narrow beam reaches far, but its cell grows with the distance.

Take the CW9179F, Cisco's current access point for stadiums. Its narrow mode has beams of 35 by 35 degrees in 5 and 6 GHz. Cisco's deployment guide estimates its footprint:

| Distance | Estimated area | Seats, with 2 seats per m2 | Devices, if half of the people connect |
| --- | --- | --- | --- |
| 20 m | 125 m2 | 250 | 125 |
| 30 m | 281 m2 | 562 | 281 |
| 60 m | 1,124 m2 | 2,248 | 1,124 |

At 60 m, basic connectivity still works. But if this access point has two 5 GHz radios, each one receives 562 devices: more than seven times a planning value of 75. For very dense venues, the guide gives about 30 m as a typical distance. The real cell is larger than the estimate, so neighboring beams overlap.

> **Exam trap.** More power from the opposite roof makes the cell too large, and the phones can't answer with the same power. Bring antennas closer to the seats.

<!-- section: stadium-case | objectives: 2.5.1 -->
## Worked case: one stand of an arena

An arena in the United States gives this case. Supports exist on a catwalk, 30 m from the seats.

```text
Stand               4,000 m2, 8,000 seats
Take rate           50 %, one device per person   -> 4,000 devices
Planning value      75 devices per radio
Clients             All in 5 GHz; 6 GHz in one device out of four
Access point        Two 5 GHz radios and one 6 GHz radio, narrow beams
Footprint at 30 m   281 m2 (estimate of the guide)
```

```text
For coverage        4,000 / 281 = 14.2            -> 15 access points
For capacity        4,000 / 75  = 53.3            -> 54 radios in 5 GHz
                    54 / 2                        -> 27 access points
With 6 GHz          1,000 devices leave 5 GHz
                    3,000 / 75 = 40 radios / 2    -> 20 access points
                    1,000 / 75 = 13.3             -> 14 radios in 6 GHz
```

How to read it:

1. Coverage asks for 15 access points and capacity for 27. Keep the higher number.
2. The plan with 20 access points assumes that **every** compatible device uses 6 GHz. Size 5 GHz for all, and treat 6 GHz as a reserve.
3. Fifty-four radios don't fit in 25 channels. Each channel is used about twice (54 / 25 = 2.2), so the same channel must return in beams that don't hear each other: at opposite ends of the stand, not in the next block.
4. The CW9179F needs 802.3bt for full operation on all its radios. On 802.3at ports, every radio works in 2x2 instead of 4x4. Check the switch (chapter 21).

<!-- section: radio-settings | objectives: 2.5.1 -->
## Radio settings for a dense area

Give the dense area its own RF profile.

| Setting | Choice in high density | Reason |
| --- | --- | --- |
| Lowest mandatory rate | 24 Mbps, lower rates disabled | Shorter beacons, smaller cell to join |
| Transmit power | Narrow range; with directional antennas, minimum and maximum equal or up to about 3 dB apart | Equal cells; the survey fixes the value |
| Coverage hole detection | Off | One louder access point attracts the neighbors' clients |
| Channel changes (DCA) | Long interval; freeze the plan when it is stable | No channel change during the event |
| Automatic radio roles (FRA) | Not used, or frozen after a test | The number of radios per band is a design value |
| RX-SOP | A custom value, last, after measurements | Ignores distant cells (chapter 25) |
| Aggressive load balancing, band select | Off | They delay the connection |
| Number of SSIDs | As few as possible | Each one sends beacons on every radio |

RRM needs an antenna that supports it. The older C9104 stadium antenna doesn't: channel and power are set by hand. The CW9179F supports it, with a power range chosen by the designer.

> **Exam trap.** Coverage hole detection is useful in an ordinary office with few neighbors. In a stadium, it is a flaw. The kind of place in the stem decides.

<!-- section: associated-components | objectives: 2.5.1 -->
## The components behind the radios

| Component | Design choice for a crowd | What fails without it |
| --- | --- | --- |
| **Client addresses** | One large subnet, for example a /16. DHCP pool of at least three times the expected clients, lease close to the length of the visit | Good signal, no address |
| **DHCP and DNS** | Close to the controller, sized for the peak | Slow first connection |
| **Client isolation** | Peer-to-peer blocking, plus an ACL between clients of different WLANs. Broadcast forwarding off | Airtime lost, visitors exposed to each other |
| **RADIUS, portal** | Sized for simultaneous logins; 802.11r with 802.1X | A storm of authentications |
| **Controller** | SSO pair, well under the limits of the model. A separate N+1 controller for tests | One failure stops the event |
| **Site tags** | One tag per area of neighboring access points, as many as the controller has processes (chapter 37) | One overloaded process |
| **Switches, core** | Power and port speed; MAC and ARP tables for all the clients; NAT capacity | Looks like a radio problem |

For a stadium that expects 16,000 devices, the pool rule gives 3 × 16,000 = 48,000 addresses. A /18 has 16,382 usable addresses, a /17 has 32,766, a /16 has 65,534. Only the /16 is large enough. Its size isn't a flaw here: broadcasts aren't forwarded on the air.

The same guide gives three more habits:

- **mDNS** off, or on only for the WLANs that need it.
- **No rate limit** per visitor: dropped packets are sent again. Block the unwanted applications instead.
- About 10 % of clients in the state **Web Auth Pending** isn't uncommon. Watch for a change.

> **Exam trap.** On the evening of an event, clients see a strong network but get no address, and the channel utilization is low. More access points change nothing. Look at the pool and the length of the lease.

<!-- section: review-validate | objectives: 2.5.1 -->
## Review a design, then validate it

An exhibition hall in the European Union, 100 by 60 m, ceiling at 14 m. An integrator proposes:

| Proposal | Verdict |
| --- | --- |
| Omnidirectional access points at 14 m, maximum power | Flaw: above 6 m, all of them hear each other. Use directional antennas that point down |
| 40 MHz in 5 GHz | Flaw: half of the channels. Use 20 MHz |
| One SSID for each of the 60 exhibitors | Flaw: beacons fill the air. A few SSIDs, and separation by VLAN |
| Containment of the exhibitors' own access points | Flaw: often forbidden by regulatory rules. A rule in the contract, and monitoring |

Validation has two parts:

1. **Empty.** Measure signal, borders of the cells and channel plan. Channel utilization above about 10 % without clients shows that the radios hear distant cells.
2. **Full.** Measure during a real event: clients per radio, channel utilization, retries, free addresses, load of the controller. Bodies change the cells, so the empty survey can't replace this part.

Correct after the first event, then freeze the values. Survey again when seats, walls or screens change.

> **Exam tip.** "Surveyed before the opening" and "slow when the hall is full": the missing step is the measurement with an audience.

<!-- section: key-points -->
## Key points

- Dense means that capacity decides. Compute radios for coverage and for capacity, and keep the higher number.
- Then compare the radios with the available channels: 20 MHz in 5 GHz, DFS included if possible.
- Directional antennas overhead first, on the side if necessary, under the seats as an exception. No omnidirectional antenna above 6 m.
- 24 Mbps minimum, narrow power range, no coverage hole detection, few SSIDs, RX-SOP last.
- 5 GHz for everybody, 6 GHz as extra.
- Large subnet, large DHCP pool, short lease, SSO pair, several site tags.
- Validate empty, then full.
