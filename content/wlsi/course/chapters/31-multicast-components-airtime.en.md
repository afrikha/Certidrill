A hospital network sends a training video to 200 access points. The source sends one stream of 5 Mbps. Depending on one controller setting, the controller sends out 5 Mbps or 1,000 Mbps. And on each radio, the stream can take almost half of the airtime, even if a single client watches it. Topic 3.1 asks you to implement the components that carry multicast to the access points. Topic 3.2 asks you to describe what multicast does to a wireless network. Chapter 32 covers the WLAN settings and the conversion to unicast, and chapter 33 covers mDNS.

<!-- section: components-path | objectives: 3.1.1 -->
## The components and the path of a stream

| Component | Role |
| --- | --- |
| Source | Sends to a group address, for example 239.20.1.1 |
| Multicast routers | Carry the stream between VLANs with PIM |
| **IGMP querier** | Asks regularly who still wants a group; normally the router of the VLAN |
| Switches | Use IGMP snooping to avoid flooding |
| **Controller** | Listens to the clients' IGMP reports, joins the group on the wired side, sends the stream to the access points |
| **CAPWAP multicast group** | A second group address, used only between the controller and its access points |
| **Access point** | Sends the stream on the radios where a client has joined |

Two group addresses are therefore in play. The **client group** belongs to the application. The **CAPWAP group** is the transport that you choose for the controller.

With central switching, the steps are:

1. When it joins the controller, the access point joins the CAPWAP multicast group with IGMP.
2. A client sends an IGMP report for 239.20.1.1. The access point carries it to the controller in the CAPWAP tunnel, as unicast.
3. The controller records the client, the group and the VLAN, and sends a report toward the wired network.
4. The stream arrives at the controller in the client VLAN.
5. The controller encapsulates it in CAPWAP and sends it to the CAPWAP group, always from the **management VLAN**.
6. The access points receive it. Only those with a member client send it over the air.

> **Exam trap.** The wired network must deliver **two** multicast flows: the application's stream to the client VLAN on the controller, and the CAPWAP group from the management VLAN to the access point VLANs.

<!-- section: capwap-delivery-modes | objectives: 3.1.1 -->
## Two delivery modes to the access points

| | Multicast over unicast | Multicast over multicast |
| --- | --- | --- |
| What the controller sends | One copy per access point | One copy to the CAPWAP group |
| Who replicates | The controller | The wired network |
| Needed on the wired network | Nothing special | Multicast between the management VLAN and the access point VLANs |
| Cisco's recommendation | Small deployments only | The recommended mode |

For the hospital, without counting the CAPWAP headers:

| Mode | Traffic sent by the controller |
| --- | --- |
| Multicast over unicast | 200 × 5 Mbps = 1,000 Mbps |
| Multicast over multicast | 1 × 5 Mbps = 5 Mbps |

In both modes the access points receive the stream whether or not they have a member client.

Several controller models don't support multicast over unicast at all. Design for multicast over multicast.

> **Exam trap.** The delivery mode concerns the **wire**, between the controller and the access points. It changes nothing on the air. "Multicast over unicast" isn't the conversion to unicast frames for the client: that is Media Stream (chapter 32).

<!-- section: configure-capwap-group | objectives: 3.1.1 -->
## Configure the CAPWAP group and IGMP snooping

```text
WLC-1(config)# ip igmp snooping
WLC-1(config)# ip igmp snooping querier
WLC-1(config)# wireless multicast 239.10.1.1
```

- `wireless multicast` followed by an **address** enables multicast over multicast with this CAPWAP group. The command without an address selects multicast over unicast.
- `ip igmp snooping` lets the controller read the clients' reports. If snooping is disabled globally, it is disabled in every VLAN, whatever the setting of the VLAN.
- `ip igmp snooping querier` is needed only when no multicast router in the VLAN sends queries.
- For IPv6 groups, the equivalent is **MLD snooping**, with `ipv6 mld snooping`. It is disabled in all VLANs by default.

Rules for the CAPWAP group address:

| Rule | Reason |
| --- | --- |
| Take it from the private range 239.0.0.0/8 | It must not collide with a protocol or an application |
| Avoid 239.0.0.x and 239.128.0.x | They cause Layer 2 flooding |
| Never use 224.0.0.251 | It is the address of mDNS |
| **A different address on each controller** | With a shared address, access points receive the packets of both controllers |

If all access points use IPv4 addresses, this IPv4 group carries the multicast of the IPv4 **and** IPv6 clients. An IPv6 CAPWAP group is needed only when access points have IPv6 addresses.

On the wired side:

- **Access points and management interface in the same VLAN**: IGMP snooping on the switches between them is enough.
- **Different VLANs**: multicast routing on the Layer 3 devices, with PIM on the management VLAN interface and on the access point VLAN interfaces.

Multicast routing belongs to those Layer 3 devices. Cisco's guide says not to enable it on the management interface of the controller.

If a switch doesn't recognize IGMPv3 messages, hosts may receive nothing. Cisco recommends IGMPv3 on the intermediate devices.

<!-- section: snooping-mgid | objectives: 3.1.1 -->
## IGMP snooping and the MGID

The access point must know which clients want which stream. The controller gives each stream a number, the **multicast group ID (MGID)**, and sends the table to the access points.

An MGID is built from **two** values: the Layer 3 group address **and the VLAN**. An example with one group and two client VLANs:

| Group | Client VLAN | MGID (example) |
| --- | --- | --- |
| 239.20.1.1 | 110 | 4161 |
| 239.20.1.1 | 120 | 4162 |
| 239.20.1.9 | 110 | 4163 |

The same group in two VLANs gives two MGIDs, so two copies of the same video. Chapter 32 shows how a multicast VLAN avoids that.

The access point sends a frame only where the MGID has member clients. Without snooping, the access points send the stream on **all** the BSSIDs mapped to the client VLAN, with or without a member.

Access points in **monitor**, **sniffer** or **rogue detector** mode don't join the CAPWAP group.

<!-- section: flexconnect-multicast | objectives: 3.1.1 -->
## Who does the work in FlexConnect

| Switching | Path of the stream | Role of the controller |
| --- | --- | --- |
| Local mode | Wired network, controller, CAPWAP group, access point | Snooping, MGID, encapsulation |
| FlexConnect, WLAN with central switching | The stream reaches the controller | Sends it to the access point |
| FlexConnect, WLAN with **local switching** | Switch of the branch, access point | **None** for the data |

With local switching, the access point does the IGMP snooping. The branch network must bring the stream to the client VLAN on the trunk of the access point: PIM on the branch router, IGMP snooping on the branch switches. The CAPWAP group of the headquarters plays no part.

> **Exam trap.** For a locally switched WLAN, an answer that changes the CAPWAP multicast group can't be right. Look for the client VLAN, the trunk or the branch router.

<!-- section: cost-on-air | objectives: 3.2.1 -->
## What multicast costs on the air

On a radio, a multicast frame costs much more than a unicast frame, and it is less reliable.

| | Unicast frame | Multicast or broadcast frame |
| --- | --- | --- |
| Data rate | Adapted to each client, often hundreds of Mbps | One of the **mandatory rates**, set in the RF profile |
| Acknowledgment | Yes | **Never** |
| Retransmission | Yes, if the acknowledgment is missing | **Never** |
| Clients in power save | Buffered for one client | Buffered, then sent after a DTIM beacon; the clients must wake up |

RFC 9119 describes the consequences:

- **Lost quality.** The access point can't know that a frame is lost. The RFC says that a loss of 5 % or more isn't uncommon.
- **Lost capacity.** A slow frame occupies the channel for longer.
- **Delay.** When one client of the cell is in power save, the access point keeps all multicast frames until the next DTIM beacon. Cisco recommends only the DTIM values 1 and 2: with 5 and a beacon every 100 ms, the frames leave about every 500 ms.
- **Battery.** Sleeping clients wake up, even for a frame that they then discard.

The airtime can be estimated. This table counts the payload alone, without preambles and waiting times, so the real cost is higher:

| Delivery of a 5 Mbps stream | Calculation | Airtime |
| --- | --- | --- |
| Multicast at 12 Mbps | 5 / 12 | 41.7 % |
| Multicast at 24 Mbps | 5 / 24 | 20.8 % |
| Unicast at 240 Mbps, 1 client | 5 / 240 | 2.1 % |
| Unicast at 240 Mbps, 10 clients | 10 × 5 / 240 | 20.8 % |
| Unicast at 240 Mbps, 20 clients | 20 × 5 / 240 | 41.7 % |

Two conclusions follow. Unicast copies are cheaper as long as few clients watch in the same cell. And multicast costs the same for 1 viewer or 50.

<!-- section: reduce-impact | objectives: 3.2.1 -->
## Reduce the impact

| Measure | Effect | Limit |
| --- | --- | --- |
| IGMP and MLD snooping | Cells without a member stay quiet | No effect where one client has joined |
| A higher mandatory rate | Each frame is shorter | Smaller usable cell; still no acknowledgment |
| Conversion to unicast (Media Stream) | Acknowledged, retransmitted, faster | One copy per viewer |
| mDNS gateway | Discovery traffic is answered, not spread | Must be configured (chapter 33) |
| Broadcast forwarding left disabled | No broadcast from the wire on the air | A few old applications need it |

A high mandatory rate is a common but weak answer to poor video. Cisco's design guide for large public networks calls it seldom successful, because the frames are still never acknowledged.

Broadcast has the same cost on the air as multicast. On the 9800, `wireless broadcast` and `wireless multicast non-ip` are both **disabled** by default. The first one doesn't concern ARP and DHCP.

IPv6 clients don't need global multicast forwarding either: neighbor discovery and router advertisements work without it. An IPv6 multicast **stream** does need it.

> **Exam tip.** Symptom "video is perfect on the wire and broken for all Wi-Fi clients, with a good signal": think of frames without acknowledgment, not of bandwidth on the uplink.

<!-- section: verify-delivery | objectives: 3.1.1 -->
## Verify the delivery

```text
WLC-1# show wireless multicast
Multicast                                 : Enabled
AP Capwap Multicast                       : Multicast
AP Capwap IPv4 Multicast group Address    : 239.10.1.1
Wireless Broadcast                        : Disabled
Wireless Multicast non-ip-mcast           : Disabled
```

| Question | Command |
| --- | --- |
| Is the mode right, and the group unique? | `show wireless multicast` |
| Does each access point receive the CAPWAP group? | `show ap multicast mom` |
| Which groups and VLANs have an MGID? | `show wireless multicast group summary` |
| Which clients have joined? | `show wireless multicast group 239.20.1.1 vlan 110` |
| Who sends the queries? | `show ip igmp snooping querier vlan 110` |

The state in `show ap multicast mom` must be **Up** for each access point. A few old models show UNKNOWN because they don't report it.

| Evidence | Where to look |
| --- | --- |
| Not Up for the access points of **one** VLAN | PIM or snooping between the management VLAN and that VLAN |
| All Up, but no client in the group | The client's report: VLAN, snooping, filter |
| Client in the group, no stream | The wired side: the stream doesn't reach the client VLAN on the controller |
| The group entries disappear, and a capture shows no IGMP query | No querier in the VLAN |

The last line comes from IGMP itself: clients renew their membership when they answer a query. An entry that no report refreshes is deleted.

<!-- section: key-points -->
## Key points

- Two group addresses: the client group of the application, and the CAPWAP group between the controller and its access points.
- Multicast over multicast is the recommended mode. It needs multicast on the wired network and a different group on each controller.
- An MGID identifies a group **and** a VLAN.
- FlexConnect local switching: the access point does the snooping and the controller carries no multicast data.
- On the air, multicast uses a mandatory rate, without acknowledgment or retransmission, and waits for DTIM.
- Unicast copies win with few viewers per cell; multicast costs the same whatever their number.
- `show ap multicast mom` tests the CAPWAP group; `show wireless multicast group` tests the clients.
