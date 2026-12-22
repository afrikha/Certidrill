The access layer does more than forward frames: it powers phones, access points and cameras, it must let an administrator wake a sleeping PC, and it is the first place where an attacker can plug in. These services interact. A power budget that is too small switches off the access points, 802.1X blocks the wake-up packet, and a security feature without its prerequisite blocks legitimate hosts. This chapter gives the calculations and the dependencies that decide a design.

<!-- section: poe-budget | objectives: 2.2.4 -->
## Power over Ethernet: from device to budget

First choose the standard from the power the **device** needs, not from the power at the switch port. The cable consumes the difference.

| Standard | At the switch port (PSE) | At the device (PD) | Pairs |
| --- | --- | --- | --- |
| IEEE 802.3af (PoE) | 15.4 W | 12.95 W | 2 |
| IEEE 802.3at (PoE+) | 30 W | 25.5 W | 2 |
| Cisco UPOE | 60 W | 51 W (another Cisco paper gives 54.4 W) | 4 |
| IEEE 802.3bt Type 4 (Cisco UPOE+) | 90 W | 71.3 W | 4 |

Then compute the **budget of the switch**. The number of ports and the standard say nothing about it: a 48-port PoE+ switch needs 48 x 30 = 1,440 W to power every port at the maximum, and one default power supply does not provide that. Values from the Catalyst 9300 data sheet for a 48-port PoE+ model:

| Power supplies | Available for PoE |
| --- | --- |
| 715 W | 437 W |
| 1,100 W | 822 W |
| 715 W + 715 W | 1,152 W |
| 1,100 W + 715 W | 1,440 W |
| 1,100 W + 1,100 W | 1,440 W (limited by the ports) |

A second power supply is therefore either **capacity** or **redundancy**, not both. If the load uses the power of both supplies, the loss of one switches devices off.

How the switch allocates power:

- In `auto` mode, the default, ports are served first come, first served, from the class of the device and then CDP or LLDP. A Class 4 (PoE+) device first gets 15.4 W, then up to 30 W after CDP or LLDP: count 30 W in the budget. If the budget is exhausted, the new device gets no power.
- In `static` mode, power is reserved for the port even when nothing is connected. It suits devices that must always start, at the price of reserved watts.
- `power inline port priority high` keeps a port among the last to be shut down when power runs short. All ports are low by default.

| Requirement | Design answer | Limit |
| --- | --- | --- |
| Devices stay on when one power supply fails | Budget of the **remaining** supply covers them; priority for the critical ports | More expensive supplies |
| Power shared among the switches of a closet | Cisco StackPower: up to four switches in a ring | Modular-uplink models only. Power-sharing mode (default) keeps no reserve; redundant mode subtracts the largest supply from the budget |
| Phones stay powered while the switch **reloads** | Perpetual PoE, configured before the devices are connected (or shut and reopen the ports) | Does not help if the switch loses power, or during a firmware (MCU) upgrade |
| Devices restart quickly after a **power cut** | Fast PoE, which needs perpetual PoE on the port | Devices that negotiate more power through LLDP wait for the operating system |
| Devices stay on during a power cut | A UPS for the closet, sized with the PoE load **and** the switch itself | Battery cost and maintenance |

Cisco warns that perpetual and fast PoE may not work as expected on power-stacked switches, because of the budget.

> **Exam trap.** Perpetual PoE covers a reload, not a power failure. And no PoE feature replaces a UPS: if the closet loses electricity, all of them stop.

High power also heats cables in bundles. Cisco's 90 W guide asks for at least Category 5e, and recommends Category 6A with larger conductors for higher data speeds.

<!-- section: wake-on-lan | objectives: 2.2.4 -->
## Wake on LAN across a routed, authenticated campus

A sleeping PC has no active IP stack: it answers no ARP request, and its MAC entry has expired. The magic packet must therefore reach its VLAN as a **broadcast**. Two obstacles appear.

**1. The management server is in another subnet.** The server sends the packet to the broadcast address of the client subnet (an IP directed broadcast). Routers forward it as unicast to the last hop, where Cisco IOS XE **drops it by default**. The client gateway must enable directed broadcast, and only for the server: directed broadcasts are the amplifier of the smurf attack.

```text
access-list 101 remark Wake-up server, UDP port of the tool
access-list 101 permit udp host 10.9.0.20 any eq 7
!
interface Vlan30
 description Clients
 ip directed-broadcast 101
```

If the tool can only send local broadcasts, the gateway of the **server** VLAN also relays them, with `ip helper-address` set to the client subnet's broadcast address, and `ip forward-protocol udp` for the port of the tool.

**2. The port uses 802.1X.** When the PC sleeps or shuts down, its port becomes unauthorized. By default, control is **bidirectional**: the port neither receives from nor sends to the host, so the magic packet stops there. The command `authentication control-direction in` controls only the incoming direction: the wake-up packet goes out, and the PC must still authenticate before its own traffic enters. PortFast is required, otherwise the port is forced back to bidirectional control.

| Design | Verdict |
| --- | --- |
| Directed broadcast enabled on every SVI, without an ACL | Works, but any host can send broadcasts into any VLAN |
| Directed broadcast on client SVIs, ACL for the server, control direction `in` | Works with 802.1X kept |
| 802.1X removed from the desktop ports | Works, but fails the authentication requirement |
| One wake-up relay per client subnet | Needs no directed broadcast, but adds hosts to operate |

> **Exam trap.** Two independent settings are needed: directed broadcast on the **client gateway**, control direction on the **access port**. An option that fixes only one of them leaves the PCs asleep.

<!-- section: layer2-security | objectives: 2.2.5 -->
## Layer 2 security: choose the control from the threat

| Threat | Control | Prerequisite or limit |
| --- | --- | --- |
| Unknown device on a port | 802.1X, with MAC authentication bypass (MAB) for devices without a supplicant | RADIUS availability: plan a critical VLAN (below). A MAC address can be copied, so give MAB devices limited access |
| MAC table flooding | Port security (default when enabled: one address, violation action `shutdown`; `restrict` drops, logs and keeps the port up; `protect` drops silently) | Allow at least two addresses with a voice VLAN; not on DTP ports |
| Rogue DHCP server | DHCP snooping | Uplinks toward the server must be trusted; all ports are untrusted by default |
| ARP spoofing | Dynamic ARP inspection (DAI) | Uses the DHCP snooping bindings; static hosts need an ARP ACL |
| IP address spoofing | IP Source Guard | Uses the same bindings; static hosts need a static binding or device tracking |
| User switch or loop | BPDU guard on edge ports | Error-disables the port: plan the recovery |
| Blocked port that stops receiving BPDUs, or a bundle configured on one side only | Loop guard; EtherChannel guard | Chapter 22 compares loop guard with UDLD |
| New switch that takes the root role | Root guard on ports toward other switches | Blocks only while superior BPDUs arrive |
| Broadcast storm | Storm control | Disabled by default; choose the threshold from a measured baseline |
| VLAN hopping | Access mode and no DTP on user ports; unused native VLAN on trunks | Stopping DTP alone does not stop double tagging: the first switch removes the outer tag (the native VLAN) and the next one reads the inner tag. Tagging the native VLAN (`vlan dot1q tag native`) is the alternative |
| Host-to-host traffic inside a VLAN | Private VLANs, or protected ports on one switch | Protected ports act within one switch; port security is not supported on private VLAN ports |
| **Some** traffic inside a VLAN (one TCP port, for example) | VLAN map (VACL) | Filters bridged and routed packets, without direction. If the map has a match clause for a packet type (IP or MAC), packets of this type that match nothing are **dropped**: end with a forward entry |
| Eavesdropping on a link | MACsec (IEEE 802.1AE) | Hop by hop: both ends of each link must support it |

**The dependency chain.** DHCP snooping builds the binding table; DAI and IP Source Guard only read it. The order of deployment follows:

1. Enable DHCP snooping on the access VLANs and trust the uplinks.
2. Let the hosts renew their leases, or enter the static hosts, and store the binding database outside the switch so that it survives a reload.
3. Enable DAI with trusted uplinks, then IP Source Guard on the user ports.

Enabling DAI or IP Source Guard before the table is filled blocks valid hosts.

**Trust follows the topology.** Ports toward users are untrusted, ports toward switches that run the same checks are trusted. If a downstream switch does not support DAI, keep the link to it untrusted, or its hosts can poison the rest of the VLAN.

**Position.** These controls belong on the access switch, where one port is one user. The distribution layer cannot identify the port of an attacker. Shorter Layer 2 domains also help: a VLAN limited to one closet limits ARP spoofing to that closet.

**Failure policy.** Decide in the design what happens when the RADIUS servers are unreachable: closed (nobody new connects) or a critical VLAN with limited access, with a critical **voice** VLAN for the phones. Two other VLANs look similar: the **restricted** VLAN receives clients that fail authentication, the **guest** VLAN clients that do not speak 802.1X. For a site that depends on a WAN link to reach its servers, this decision matters more than the choice of the EAP method.

> **Exam trap.** Port security limits **how many** MAC addresses a port accepts. It does not authenticate a user, and it does not stop ARP spoofing by a valid host. "Only corporate users may connect" means 802.1X; "a host impersonates the gateway" means DAI with DHCP snooping.

> **Exam tip.** MACsec and 802.1X answer different words: 802.1X gives **access control**, MACsec gives **confidentiality and integrity** on the wire. On a host port, MACsec uses the keys that come from the 802.1X authentication.

<!-- section: worked-example | objectives: 2.2.4, 2.2.5 -->
## Worked example: an engineering company's closet

**Requirements.** (1) One 48-port PoE+ switch powers 24 access points at 30 W and 24 phones at 7 W. (2) After the failure of one power supply, all the access points stay on; phones may stop. (3) The PCs are on a second, data-only switch; at night, a server in another subnet wakes them. (4) Every PC authenticates with 802.1X. (5) A host must not be able to impersonate the gateway; all hosts use DHCP.

**Power.** Access points: 24 x 30 = 720 W. Phones: 24 x 7 = 168 W. Total: 888 W.

| Power supplies | Normal state | After one failure | Verdict |
| --- | --- | --- | --- |
| One 1,100 W | 822 W, less than 888 W | No power | Fails 1 and 2 |
| 715 W + 715 W | 1,152 W | 437 W, less than 720 W | Fails 2 |
| 1,100 W + 715 W | 1,440 W | 822 W or 437 W, according to the unit that fails | Fails 2 in one case |
| 1,100 W + 1,100 W | 1,440 W | 822 W, more than 720 W | **Meets 1 and 2**, with high priority on the access point ports |

**Services.** Candidates for requirements 3 to 5:

| Option | Verdict |
| --- | --- |
| 802.1X, control direction `both`, directed broadcast with ACL | Fails 3: the unauthorized port does not send the packet |
| MAB for the PCs, port security, directed broadcast with ACL | Fails 4 (no 802.1X) and 5 (port security does not check ARP) |
| 802.1X, control direction `in`, PortFast, directed broadcast with ACL, DAI without DHCP snooping | Fails 5 in practice: DAI has no bindings and blocks the DHCP hosts |
| 802.1X, control direction `in`, PortFast, directed broadcast with ACL, DHCP snooping and DAI | **Meets 3, 4 and 5** |

The port priority is part of the answer: with the default low priority everywhere, the switch does not know that the phones matter less.

<!-- section: key-points -->
## Key points

- Choose the PoE standard from the power at the device: 12.95 W (802.3af), 25.5 W (802.3at) or 71.3 W (802.3bt Type 4); compute the budget from the power at the port.
- A second power supply is redundancy only if the remaining one carries the critical load.
- Perpetual PoE covers a reload, fast PoE speeds up the restart after a power cut, and only a UPS covers the cut itself.
- StackPower pools supplies: power sharing gives capacity, redundant mode reserves the largest supply.
- Wake on LAN across subnets needs directed broadcast on the client gateway, limited by an ACL; with 802.1X it also needs control direction `in` and PortFast.
- DHCP snooping first, then DAI and IP Source Guard; static hosts need explicit entries.
- 802.1X authenticates, port security counts addresses, DAI checks ARP, a VLAN map filters inside a VLAN, MACsec encrypts one hop.
- Decide the behavior of 802.1X when RADIUS is unreachable.
