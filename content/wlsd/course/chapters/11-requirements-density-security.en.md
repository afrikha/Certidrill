A customer rarely says "I need fourteen radios on different channels". They say "the room is always full and the Wi-Fi is slow". Your first task is to turn such words into numbers: how many devices, how active, with which capabilities, and with which security. This chapter covers client density and security. Both come from the inventory of the clients. Applications are in chapter 12, and very dense places in chapter 28.

<!-- section: words-to-requirements | objectives: 1.1.1, 1.1.5 -->
## From the customer's words to a requirement

A useful requirement can be measured. "Fast" can't be; "3 Mbps for each of 300 laptops at the same time" can.

| The customer says | Ask | You obtain |
| --- | --- | --- |
| "The room holds 400 people" | How many connect? How many devices each? How many are active together? | Associated and active clients |
| "Everybody works on it" | With which application, at which rate? | Throughput per device |
| "All our devices are recent" | Which models, bands, spatial streams? | Capabilities of the weakest important client |
| "It must be secure" | Who authenticates: a person, a device, nobody? Against which server? | Security type and number of SSIDs |
| "Same thing on every floor" | Which areas are different: canteen, meeting rooms, entrance? | Density for each area |

Record density **per area**, not for the building. An average hides the problem:

```text
Area              People   Surface    People per 100 m2
Offices              180   3,000 m2          6
Canteen, 12:30       240     400 m2         60
Building             420   3,400 m2         12.4
```

A design for 12 people per 100 m2 is too generous for the offices and fails in the canteen.

> **Exam trap.** "The floor has 2,000 m2" isn't enough to size a network, and neither is "there are 500 users". If a question asks for the missing information, look for devices per person, active clients, application or client capabilities.

<!-- section: associated-active | objectives: 1.1.1 -->
## Associated clients and active clients

A person may carry a laptop, a phone and a watch. All three are connected, but usually one works. The two counts size different things:

| Count | What it sizes |
| --- | --- |
| **Associated** devices | IP addresses, authentications, clients per radio, capacity of the controller. In large public networks, Cisco asks for a DHCP pool of at least three times the expected clients |
| **Active** devices | Airtime, so the number of radios on different channels |

Use the **take rate** to go from people to devices: the share of people who connect. Cisco gives about 20 % as common during sports events, and more than 50 % when phones join by themselves with OpenRoaming. For a technology conference, assume 100 %. For a stadium:

```text
Stadium, 80,000 seats x 20 %           = 16,000 devices
Planning value: 75 devices per radio
16,000 / 75 = 213.3                    -> at least 214 radios
Same stadium at 50 %: 40,000 / 75      -> at least 534 radios
```

Write the take rate down as an assumption that the customer accepts.

A radio has a documented maximum: 200 clients on a Cisco Wi-Fi 6 access point, 400 on Wi-Fi 6E. This is a limit, not a target: Cisco recommends planning well below half of it. A question gives the number to use.

> **Exam trap.** "The access point accepts 200 clients per radio and the room has 190, so one radio is enough" is a wrong design. The clients will associate, then wait for each other.

<!-- section: airtime | objectives: 1.1.1 -->
## Airtime: the resource that runs out

On one channel, one device transmits at a time. Clients don't share megabits; they share **time**.

A data rate isn't a throughput either. Meraki's guide for high density uses a simple estimate: take the data rate in 20 MHz, keep half of it, then remove another 30 %.

| Client, 20 MHz channel | Data rate | Half | Estimated throughput |
| --- | --- | --- | --- |
| Wi-Fi 5, one stream | 87 Mbps | 44 Mbps | about 31 Mbps |
| Wi-Fi 5, two streams | 173 Mbps | 87 Mbps | about 61 Mbps |
| Wi-Fi 6, one stream | 143 Mbps | 72 Mbps | about 50 Mbps |
| Wi-Fi 6, two streams | 287 Mbps | 144 Mbps | about 101 Mbps |

These are best cases. A client at the edge of the cell uses a lower rate and occupies the channel longer.

For each group of clients, the need in radios is:

```text
radios = active clients x throughput per client / estimated throughput of this kind of client
```

Add the results of all groups, then round **up**.

Limit what takes airtime without carrying user data:

- **SSIDs.** Each one sends beacons at the lowest mandatory rate on every radio. Cisco recommends one to three per band in a company, and one in high density.
- **Low data rates.** They make every management frame longer (chapter 25).
- **Neighbors on the same channel.** Two access points that hear each other on one channel share its time. The second one adds no capacity.

> **Exam tip.** "The signal is excellent everywhere, but the room is slow when it is full" describes missing airtime. More power doesn't create any. Look for more radios on **different** channels.

<!-- section: sizing-case | objectives: 1.1.1 -->
## A complete calculation: the training room

A training center in the United States fits out a room for 300 people. Every participant has one laptop and one phone. All the laptops stream a video at 3 Mbps. About 10 % of the phones are active, at 0.5 Mbps. The planning value is 75 associated devices per radio. Channels are 20 MHz wide, in 5 GHz.

The first plan assumes that every laptop has Wi-Fi 6 and two streams. The inventory then shows that half of them have one stream. Phones have one stream.

```text
                              Plan                    Inventory
Laptops, two streams          300 x 3 / 101 =  8.91   150 x 3 / 101 =  4.46
Laptops, one stream                            0      150 x 3 / 50  =  9.00
Active phones                 30 x 0.5 / 50 =  0.30   30 x 0.5 / 50 =  0.30
Radios for the throughput                9.21 -> 10            13.76 -> 14

Associated devices            600 / 75 = 8.0 -> 8     600 / 75 = 8.0 -> 8

Radios to plan (the higher)                  10                      14
```

What the case teaches:

1. **Two calculations, one decision.** Throughput asks for 14 radios, the number of clients for 8. Keep the higher value.
2. **The inventory changed the design**, not the size of the room. Four more radios come from the antennas of the laptops.
3. **The radios need different channels.** Fourteen radios in one room, all in 5 GHz, need fourteen channels of 20 MHz. If the customer forbids DFS channels, only nine remain in the United States. The constraint now breaks the design. Ask for DFS channels, for 6 GHz if the clients have it, or for a lower video rate.
4. **The result is a minimum for capacity.** A survey must confirm the coverage, and a test with a full room the capacity.

> **Exam trap.** Wider channels don't repair this room. With 40 MHz, each radio is faster, but only about half as many channels exist. In a dense place, Cisco highly recommends 20 MHz.

<!-- section: security-constraint | objectives: 1.1.5 -->
## Security as a constraint on bands and clients

In a design, security decides **which clients can connect**, **in which band**, and **how many SSIDs** you need.

| Security of the WLAN | Bands | Clients that connect | What it adds to the design |
| --- | --- | --- | --- |
| WPA2-Personal | 2.4 and 5 GHz | Almost all | One secret for everybody, to change when it leaks |
| WPA3-Personal (SAE) | 2.4, 5 and 6 GHz | WPA3 clients only | Protected management frames (PMF) required |
| WPA2-Enterprise | 2.4 and 5 GHz | Clients with 802.1X | A reachable RADIUS server, an identity per user or device |
| WPA3-Enterprise | 2.4, 5 and 6 GHz | WPA3 clients with 802.1X | The same, with PMF required. The 192-bit mode needs EAP-TLS, so a certificate on each client |
| Transition mode (WPA2 and WPA3) | Old clients in 2.4 and 5 GHz, WPA3 clients in every band | Both | One SSID, but the old clients keep the old protection |
| Open | 2.4 and 5 GHz | All | No encryption on the air |
| Enhanced Open (OWE) | 2.4, 5 and 6 GHz | OWE clients only | Encryption without authentication. Old clients need a second, open SSID |

Four rules follow:

- **6 GHz accepts only the new security**: WPA3 or OWE, with PMF. A WPA2-only device can't use this band, even if its radio could.
- **Wi-Fi 7 asks for more**: WPA3 in all bands, PMF, beacon protection and, with WPA3-Personal, SAE-EXT-KEY and the GCMP-256 cipher. A WLAN with older settings still serves the clients, but not with all the functions of Wi-Fi 7.
- **The oldest important client decides.** One scanner without PMF support can't join a WPA3-only WLAN. Replace it, keep a transition mode, or give it its own SSID in 2.4 and 5 GHz.
- **A server is a dependency.** If the RADIUS server is behind a WAN link, a new client needs this link with 802.1X or identity PSK, not with WPA3-Personal.

A guest network has two separate needs. "Encrypt the traffic" is answered by OWE. "Know who the guest is" needs a portal or an account.

802.1X also makes a roam longer when it needs a full authentication. For phones, note the fast roaming capability (chapter 34). Peer-to-peer blocking isolates the clients of a WLAN, but it must be off where phones talk directly to each other (chapter 26).

> **Exam trap.** "Add 6 GHz radios to relieve the 5 GHz band" helps only the clients that have a 6 GHz radio **and** meet its security rules.

<!-- section: ssid-plan | objectives: 1.1.5, 1.1.1 -->
## From the inventory to the SSID plan

A clinic in the European Union gives this inventory. Security policy: staff devices use 802.1X, visitors must not share a password, and everything that can use WPA3 must do so.

| Group | Devices | Bands | Security supported |
| --- | --- | --- | --- |
| Staff laptops | 250 | 2.4, 5, 6 GHz | WPA2, WPA3, 802.1X |
| Nurses' phones | 90 | 5 GHz | WPA2, WPA3, 802.1X, 802.11r |
| Infusion pumps | 140 | 2.4 and 5 GHz | WPA2-PSK only |
| Visitors | up to 200 | Unknown | Unknown |

The first plan has six SSIDs: administration, doctors, nurses, phones, pumps, visitors. This breaks the recommendation of one to three per band. Users with the same security can share one SSID, and the RADIUS server gives each of them a VLAN.

A plan by **type of security**:

| SSID | Security | Bands | Requirement it meets |
| --- | --- | --- | --- |
| Staff | WPA3-Enterprise | 5 and 6 GHz | 802.1X, WPA3, access to 6 GHz for the laptops |
| Devices | WPA2-Personal | 5 GHz | The only security that the pumps support |
| Visitors | Open with a portal, or OWE if every visitor device supports it | 5 GHz | No shared password |

The pumps don't pull the staff network down to WPA2. Since 140 devices share one key, limit their VLAN to the servers that they need.

**Identity PSK** does better: on one SSID, the RADIUS server returns a key, and a VLAN if needed, for each device or group. It knows the device by its MAC address, which excludes phones with random addresses.

Questions remain. Can the pumps be updated to WPA3? Must visitors be encrypted? Do the phones work with WPA3 and 802.11r together?

> **Exam trap.** A new SSID for each department is a classic flaw. A different **VLAN** isn't a reason for an SSID. A different **security type** is.

<!-- section: key-points -->
## Key points

- Turn every sentence of the customer into a value, per area: associated devices, active devices, throughput, capabilities, security.
- Associated clients size addresses, authentications and clients per radio. Active clients size airtime.
- The documented maximum of clients per radio is a limit, not a target.
- Radios for the throughput and radios for the client count: keep the higher result, rounded up, each on its own channel.
- A client with one stream needs about twice the airtime of a client with two.
- 6 GHz needs WPA3 or OWE, with PMF. The weakest important client decides the security, the bands and the number of SSIDs.
- One SSID per security type, not per department.
