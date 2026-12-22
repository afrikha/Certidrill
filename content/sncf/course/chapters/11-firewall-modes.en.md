A Threat Defense device runs in one of two firewall modes. In **routed mode** it is a router hop: each interface is on a different subnet. In **transparent mode** it is a Layer 2 "bump in the wire" that joins interfaces of the same subnet. The mode decides which features exist and how the device is inserted into the network. This chapter covers topics 1.1.a and 1.1.b: choosing a mode, configuring routed interfaces, bridge groups and BVIs, what crosses a bridge group, and the limits exam questions are built on.

<!-- section: choosing-a-mode | objectives: 1.1.1, 1.1.2 -->
## Choosing between routed and transparent mode

| | Routed mode (default) | Transparent mode |
| --- | --- | --- |
| Place in the network | A router hop | Not a hop; the same network on both sides |
| Addressing | An IP address on each routed interface, each on a different subnet | No address on data interfaces; one **BVI** address per bridge group, in the connected subnet |
| Default gateway of the hosts | Usually the firewall | The router on the other side, never the BVI |
| Interfaces | Routed interfaces, plus optional bridge groups | Every data interface belongs to a bridge group; at least one bridge group |
| Between bridge groups | Can be routed, if the BVIs are named | No communication: each bridge group is isolated |
| Access control and usual firewall checks | Yes | Yes |

The mode affects only **regular firewall interfaces**. Inline sets and passive interfaces, the IPS-only types of chapter 12, work in both modes.

| Requirement | Answer |
| --- | --- |
| Insert a firewall into an existing subnet without readdressing | Transparent mode |
| Terminate remote access or site-to-site VPN for user traffic | Routed mode |
| Run OSPF, EIGRP or BGP **on** the firewall | Routed mode, on routed interfaces |
| Let two routers form an OSPF adjacency **through** the firewall | Transparent mode, with access rules that allow OSPF |
| Use spare firewall ports like a switch, and still route to other subnets | Routed mode with a bridge group and a named BVI |
| Equal-cost routes across two outside interfaces (ECMP zone) | Routed mode |
| Firewall Threat Defense Virtual in AWS, Azure, Google Cloud or OCI | Routed mode: transparent mode isn't supported there |

> **Exam trap.** A transparent firewall is still a firewall: access control, stateful inspection and Snort all apply.

<!-- section: routed-interfaces | objectives: 1.1.1 -->
## Configuring routed interfaces

A device registered to the Management Center gets its interface configuration there. For each routed interface you set:

1. **Name** (up to 48 characters) and **Enabled**. Physical data interfaces are disabled by default.
2. **Security Zone.** The zone must be of type **Routed**. An interface belongs to one security zone at most, but to several interface groups.
3. **IPv4 address**: static, DHCP (select the option to obtain the default route from the server, or add a static one) or PPPoE (the provider asks for a username and password). High availability, clustering and loopback interfaces accept static addresses only.
4. **IPv6**, if needed. With IPv4 and IPv6 on the same interface (dual stack), configure a default route for each.
5. **MTU**, 1500 bytes by default.

Then save and **deploy**.

A `/31` mask is accepted on a point-to-point routed link, but it leaves no room for a standby address: a high availability pair can then only track the link state of that interface. A BVI can't use `/31`.

> **Exam trap.** An interface without a security zone still works, but no rule that names a zone matches it. When "only the new interface fails", check its zone and whether the change was deployed before you suspect routing.

<!-- section: transparent-bridge-groups | objectives: 1.1.2 -->
## Bridge groups and BVIs in transparent mode

A **bridge group** is a set of interfaces that the device bridges instead of routing. Each group has a **Bridge Virtual Interface (BVI)** whose IP address belongs to the connected subnet. The device uses that address as the source of the packets it originates from the bridge group. It is not a next hop for users. Only NAT makes it one: the upstream router needs a static route to mapped addresses that are outside the connected subnet, and this route points to the BVI address.

Rules for bridge groups:

- Up to **250** bridge groups per device and up to **64** interfaces per group.
- Members need a name and a zone of type **Switched**, and no IP address of their own. The BVI itself can't be placed in a security zone, so access rules match on the members' zones.
- Every bridge group needs a BVI address in the same subnet as its members. A host mask (`/32`) is refused.
- In transparent mode, avoid subnets with fewer than three host addresses, such as `/30`: the device drops ARP packets to the first and last addresses of the subnet.
- Each directly connected network must be on a single subnet; secondary networks aren't supported, so only traffic on the BVI's network passes.
- The dedicated Management interface can't be a member.

The device still needs routes for the traffic it originates toward remote networks, such as syslog. In transparent mode, a static route names a **member interface**, never the BVI.

```text
> show bridge-group
Static mac-address entries:  0 (in use), 16384 (max)
Dynamic mac-address entries: 0 (in use), 16384 (max)
Bridge Group: 1
Interfaces:
GigabitEthernet1/2
GigabitEthernet1/3
Management System IP Address:  192.168.1.1 255.255.255.0
Management Current IP Address: 192.168.1.1 255.255.255.0
Static mac-address entries:  0
Dynamic mac-address entries: 0
```

The "Management System IP Address" is the BVI address, not that of the dedicated Management interface.

> **Exam trap.** Hosts behind a transparent firewall keep the **upstream router** as their default gateway. Pointing them to the BVI is wrong.

<!-- section: what-crosses-a-bridge-group | objectives: 1.1.2 -->
## What crosses a bridge group

| Traffic | Behavior by default | How to change it |
| --- | --- | --- |
| Unicast IPv4 and IPv6 | Needs an access rule | Access control policy |
| Broadcast and multicast | Can be passed with access rules | Access control policy |
| IPv6 neighbor discovery and router solicitation | Can be passed with access rules | Access control policy |
| ARP | Passes in both directions **without** an access rule | ARP inspection |
| BPDUs (spanning tree) | Pass, to prevent loops | Cisco recommends exempting them from advanced inspection with a FlexConfig EtherType ACL that trusts them |
| BFD echo packets | Dropped: same source and destination address, like a LAND attack | No option |

The destination MAC address must also be acceptable. Besides ordinary unicast frames, only these pass: the broadcast address, the IPv4 multicast range `0100.5E00.0000` to `0100.5EFE.FFFF`, the IPv6 multicast range `3333.0000.0000` to `3333.FFFF.FFFF`, and the BPDU address `0100.0CCC.CCCD`.

A transparent firewall doesn't run the features below, but it can let the neighbors run them through it:

| Not supported on the transparent firewall | What to do instead |
| --- | --- |
| Dynamic routing protocols | Allow OSPF, RIP, EIGRP or BGP through with access rules; use static routes for traffic from the device itself |
| DHCP relay | Allow DHCP with **two** access rules: requests from inside to outside, replies in the other direction |
| Multicast routing | Allow the multicast traffic with access rules |
| VPN termination for through traffic | Pass the VPN traffic with an access rule; members support site-to-site tunnels for management connections only |
| QoS, Dynamic DNS, DHCPv6 stateless server | No replacement on the device |

HSRP and VRRP can also pass through between two routers.

> **Exam trap.** ARP needs no rule, everything routed does. "Hosts on both sides resolve each other's MAC address, but the ping fails" describes a missing access rule, not a bridging fault.

<!-- section: mac-lookups-arp-inspection | objectives: 1.1.1, 1.1.2 -->
## MAC address lookups and ARP inspection

Inside a bridge group, the egress interface comes from a lookup of the **destination MAC address**, not from the routing table. This holds in both firewall modes. The device still uses a route lookup for:

- traffic it originates (syslog, SNMP);
- secondary connections of some protocols, such as VoIP and TFTP, when the endpoint is at least one hop away;
- NAT, when the endpoint is at least one hop away.

Member interfaces learn MAC addresses by default, and a dynamic entry expires after **five minutes**. Unlike a switch, the device doesn't flood a frame whose destination is unknown: it sends an ARP request (directly connected destination) or a ping (remote destination) to locate it, and the **original packet is dropped**.

- A **static MAC entry** guards against spoofing: traffic that uses this address but arrives on another interface is dropped.
- If you turn off **Enable MAC Learning** without adding static entries, no traffic passes. A static ARP entry also adds a static MAC entry.

**ARP inspection** works on bridge groups only. The device compares the MAC address, IP address and source interface of each ARP packet with its static ARP entries:

| Result of the comparison | Action |
| --- | --- |
| Everything matches an entry | The packet passes |
| Mismatch with an entry | The packet is dropped |
| No entry at all | Flooded by default, or dropped if you clear the flood option |

> **Exam trap.** ARP inspection with its default settings still floods ARP packets for hosts that have no static entry. To stop unknown hosts, you must also change the no-match behavior from flood to drop.

<!-- section: bridge-groups-routed-mode | objectives: 1.1.1 -->
## Bridge groups in routed mode

Routed mode also accepts bridge groups next to routed interfaces. This is **integrated routing and bridging (IRB)**: spare firewall ports replace a small external switch, and the BVI is the gateway of that segment.

- **Name the BVI** and it takes part in routing like any regular interface: the bridge group can reach routed interfaces and other bridge groups.
- **Leave it unnamed** and the device doesn't route for the group, which stays isolated.
- Traffic between members of the same group crosses the access control policy. If the ports are meant to act like a switch, add a rule that allows traffic between them.
- Static routes for such a group use the **BVI**, the opposite of transparent mode; so does a DHCPv4 server.

Not supported on bridge groups in routed mode: dynamic routing, multicast routing, QoS, DHCP relay, VPN termination on the BVI, and clustering. EtherChannels defined in Threat Defense can't be members either, whereas EtherChannels of the Firepower 4100/9300, created in the chassis, can.

> **Exam tip.** Three symptoms, three causes. Members of a bridge group can't reach each other: missing access rule. Members reach each other but no other subnet in **routed** mode: the BVI has no name. The same symptom between two bridge groups in **transparent** mode: normal, put a router between them.

<!-- section: changing-the-mode | objectives: 1.1.1, 1.1.2 -->
## Changing the firewall mode

The mode is set at the device CLI, not in the Management Center, and it can't be changed while the device is registered. Order of the steps:

1. In the Management Center, set the performance profile to its default in the platform settings, disable universal ZTNA if it's used, and deploy.
2. **Delete (unregister) the device** from the Management Center.
3. Connect to the device CLI, preferably through the console port.
4. Change the mode and confirm. The interface configuration is erased.
5. **Register the device again**, then rebuild its interfaces and assign its policies.

```text
> configure firewall transparent
This will destroy the current interface configurations, are you sure that you want to proceed? [y/N] y
The firewall mode was changed successfully.
```

Check the current mode with `show firewall`. A device in routed mode answers:

```text
> show firewall
Firewall mode: Router
```

A device managed by the on-box Device Manager can't be switched to transparent mode: that manager requires routed mode. Enter `configure manager delete` first, then change the mode, then `configure manager add`. Both units of a high availability pair must run the same mode.

> **Exam trap.** The change is not a policy that you deploy. Reject any answer that keeps the device registered or its interface configuration.

<!-- section: key-points -->
## Key points

- Routed mode (the default) is a router hop with one subnet per interface; transparent mode bridges the same subnet and keeps the existing addressing.
- Transparent mode: at least one bridge group, one BVI address per group in the connected subnet; hosts use the upstream router as gateway. Limits: 250 bridge groups, 64 interfaces each.
- Routed zones for routed interfaces, Switched zones for bridge group members; the BVI has no zone.
- ARP and BPDUs pass by default; unicast, broadcast, multicast and routing protocols need access rules; DHCP needs two.
- Transparent mode has no dynamic routing, DHCP relay, multicast routing, QoS or VPN termination for through traffic, and no public cloud support.
- Bridge groups forward on the destination MAC address; for an unknown MAC, the device sends ARP or a ping and drops the first packet. Dynamic entries last five minutes.
- In routed mode, a named BVI routes for its bridge group; an unnamed one isolates it. Static routes use the BVI there, a member interface in transparent mode.
- To change the mode: unregister, `configure firewall`, register again; the interface configuration is lost.
