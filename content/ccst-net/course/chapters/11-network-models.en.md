Every network conversation, from a web page to a print job, is cut into layers: each layer has one job, its own unit of data and its own address. The OSI and TCP/IP models name these layers, and a technician uses them to say where a problem sits ("layer 1: the cable is unplugged") and which device acts on which address. The exam asks you to place a protocol, a device, a data unit or an address on the right layer, and to follow a message as it is wrapped and unwrapped across a small network.

<!-- section: osi-model | objectives: 1.1.1 -->
## The OSI model

The **Open Systems Interconnection** (OSI) model is a reference model with **seven layers**. Layers are numbered from the bottom (the cable) to the top (the application). Each layer serves the layer above it and uses the layer below it.

| Layer | Name | What it does | Unit (PDU) | Examples |
| --- | --- | --- | --- | --- |
| 7 | Application | Network services for applications | Data | HTTP, HTTPS, DNS, DHCP, FTP, SSH |
| 6 | Presentation | Formats, encrypts and compresses the data | Data | Character encoding, JPEG, encryption |
| 5 | Session | Opens, manages and closes sessions between applications | Data | Session set-up and teardown |
| 4 | Transport | End-to-end delivery between applications, identified by ports | Segment (TCP), datagram (UDP) | TCP, UDP |
| 3 | Network | Logical addressing and routing between networks | Packet | IPv4, IPv6, ICMP |
| 2 | Data link | Delivery between neighbours on the same link, physical (MAC) addresses, error detection | Frame | Ethernet (IEEE 802.3), Wi-Fi (IEEE 802.11) |
| 1 | Physical | Bits as electrical, light or radio signals; cables, connectors, voltages | Bits | Twisted pair, fiber, RJ-45, radio |

A common memory aid, from layer 1 up: **P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way (Physical, Data link, Network, Transport, Session, Presentation, Application).

Devices are placed on the highest layer they read to make their decision:

| Device | Layer | It decides with |
| --- | --- | --- |
| Hub, repeater, media converter | 1 | Nothing: it repeats the signal on its ports |
| Switch, wireless access point | 2 | Destination MAC address |
| Router, layer 3 switch | 3 | Destination IP address |
| Firewall | 3 and 4 at least (newer firewalls up to 7) | Addresses, ports, protocols and, for some, the application |

> **Exam trap.** A **switch** is a layer 2 device and a **router** a layer 3 device. A layer 3 switch also routes, which is why it is called layer 3. A hub works at layer 1: it does not read any address.

Troubleshooting follows the same layers. A missing link light is a layer 1 problem; a wrong VLAN or a duplex mismatch sits at layer 2; a wrong IP address, mask or default gateway is a layer 3 problem; a blocked port is a layer 4 problem; a web server error is a layer 7 problem.

<!-- section: tcpip-model | objectives: 1.1.1 -->
## The TCP/IP model

The **TCP/IP model** describes the protocols the internet actually uses. It has **four layers**; many courses split the lowest one in two (physical and data link), which gives a five-layer variant.

| TCP/IP layer | OSI layers | Protocols and units |
| --- | --- | --- |
| Application | 6 and 7 (RFC 1122); most courses add 5 | HTTP, HTTPS, DNS, DHCP, FTP, SFTP, TFTP, NTP, SSH; data |
| Transport | 4 | TCP (segments), UDP (datagrams) |
| Internet | 3 | IPv4, IPv6, ICMP; packets |
| Network access (also called link) | 2 and 1 | Ethernet, Wi-Fi; frames and bits |

Why two models? OSI is the vocabulary: people say "a layer 2 problem" or "a layer 3 switch" with OSI numbers. TCP/IP is the protocol suite that runs on every host.

> **Exam trap.** The TCP/IP **application** layer covers the top of the OSI model: RFC 1122 says it combines the OSI presentation and application layers (6 and 7), and most courses also place the session layer (5) in it. The TCP/IP **network access** layer covers OSI layers 1 and 2. The TCP/IP **internet** layer is OSI layer 3, not "the internet" as a network.

<!-- section: encapsulation | objectives: 1.1.1 -->
## Encapsulation and decapsulation

When a host sends data, each layer adds its own header (and, at layer 2, a trailer) around what the layer above gave it: this is **encapsulation**. The receiver removes the headers in the reverse order: **decapsulation**.

1. The application produces **data** (for example an HTTP request).
2. The transport layer adds a TCP or UDP header with the source and destination **ports**: a **segment** (TCP) or **datagram** (UDP).
3. The network layer adds an IP header with the source and destination **IP addresses**: a **packet**.
4. The data link layer adds an Ethernet or Wi-Fi header with the source and destination **MAC addresses** and a trailer with the frame check sequence: a **frame**.
5. The physical layer sends the frame as **bits** on the medium.

Each layer only talks to the same layer on the other side: the receiver's transport layer reads the TCP header that the sender's transport layer wrote. Intermediate devices decapsulate only as far as they need: a switch reads the frame, a router opens the frame to read the packet and then builds a new frame for the next link.

> **Exam tip.** For an ordering question, the sender goes down (data, segment, packet, frame, bits) and the receiver goes up (bits, frame, packet, segment, data).

<!-- section: frames-packets | objectives: 1.1.1 -->
## Frames and packets

An **Ethernet frame** carries one packet across one link:

```text
+----------+----------+------+------------+-----+
| Dest MAC | Src MAC  | Type | Data       | FCS |
| 6 bytes  | 6 bytes  | 2    | 46 to 1500 | 4   |
+----------+----------+------+------------+-----+
```

- On the wire, a **preamble** is sent before the frame; it is not counted in the frame size.
- The **destination MAC address** comes first, so that a switch can start its decision early.
- **Type** (EtherType) says what the frame carries: 0x0800 for IPv4 (RFC 894), 0x86DD for IPv6 (RFC 2464).
- **Data** is the packet: 46 to 1,500 bytes. 1,500 bytes is the usual Ethernet **MTU** (maximum transmission unit).
- The **frame check sequence** (FCS) is a CRC: the receiver recomputes it and **drops a damaged frame**. Ethernet detects errors but does not resend; TCP does that at layer 4.

Without a VLAN tag, a frame is therefore 64 to 1,518 bytes long: 18 bytes of header and FCS around 46 to 1,500 bytes of data.

An **IPv4 packet** starts with a header of at least 20 bytes. The fields a technician meets:

| Field | Meaning |
| --- | --- |
| Source and destination address | The sending host and the final destination, 32 bits each |
| TTL (time to live) | Decremented by 1 by each router; at 0 the router drops the packet and returns an ICMP "time exceeded" message, which `traceroute` uses |
| Protocol | What the packet carries: 1 for ICMP, 6 for TCP, 17 for UDP |
| Header checksum | Protects the header |

An **IPv6** header has a fixed size of 40 bytes, 128-bit addresses, and a **hop limit** field that plays the role of the TTL.

> **Exam trap.** A frame lives on **one link**: every router removes it and builds a new one. A packet travels **end to end**: routers read it and forward it (they decrement the TTL), but the source and destination IP addresses stay the same, unless NAT translates them at the network edge.

<!-- section: addressing | objectives: 1.1.1 -->
## Addressing at each layer

Three addresses work together:

| Address | Layer | Size and format | Scope | Example |
| --- | --- | --- | --- | --- |
| MAC address | 2 | 48 bits, 12 hexadecimal digits | The local link only | `00-1A-2B-3C-4D-5E` (Windows), `00:1a:2b:3c:4d:5e` (Linux, macOS), `001a.2b3c.4d5e` (Cisco IOS) |
| IPv4 address | 3 | 32 bits, four decimal numbers 0 to 255 | End to end, across networks | `192.168.10.25` with mask `255.255.255.0` (/24) |
| IPv6 address | 3 | 128 bits, eight groups of hexadecimal digits | End to end | `2001:db8:10::25/64` |
| Port number | 4 | 16 bits, 0 to 65535 | Identifies the application on a host | 443 for HTTPS, 53 for DNS |

- The first 24 bits of a MAC address are the **OUI** (organizationally unique identifier) that the IEEE assigns to the manufacturer. `FF-FF-FF-FF-FF-FF` is the **broadcast** MAC address: every device on the LAN reads the frame.
- An IP address has a **network part** and a **host part**; the mask or prefix length says where the boundary is. Hosts with the same network part are on the same local network and talk directly; for any other destination they send the frame to their **default gateway** (chapters 21 and 42 go further).
- **ARP** finds the MAC address that matches an IPv4 address on the local network (IPv6 uses Neighbor Discovery instead).
- A **socket** is the combination of an IP address, a transport protocol and a port: it identifies one end of a conversation.

Follow PC1 opening a web page on SRV1, which is in another subnet behind router R1:

```text
PC1 ------- SW1 ------- R1 ------- SW2 ------- SRV1
192.168.10.25      G0/0/0  G0/0/1          192.168.20.10
                   .10.1   .20.1
```

| Link | Source MAC | Destination MAC | Source IP | Destination IP |
| --- | --- | --- | --- | --- |
| PC1 to R1 (through SW1) | PC1 | R1 G0/0/0 | 192.168.10.25 | 192.168.20.10 |
| R1 to SRV1 (through SW2) | R1 G0/0/1 | SRV1 | 192.168.10.25 | 192.168.20.10 |

PC1 sees that 192.168.20.10 is not in its own /24 network, so it uses ARP to find the MAC address of its default gateway (192.168.10.1) and sends the frame there. SW1 and SW2 forward the frames without changing any address. R1 removes the first frame, decrements the TTL, and builds a new frame with its own G0/0/1 MAC address as source. The TCP header inside still carries destination port 443 for HTTPS.

> **Exam trap.** When a packet crosses a router, the **MAC addresses change** and the **IP addresses stay the same**. A switch changes neither.

<!-- section: key-points -->
## Key points

- OSI has seven layers: physical, data link, network, transport, session, presentation, application. TCP/IP has four: network access, internet, transport, application.
- Units: bits (1), frame (2), packet (3), segment for TCP or datagram for UDP (4), data (5 to 7).
- Hub = layer 1, switch and access point = layer 2 (MAC), router = layer 3 (IP).
- Encapsulation goes down the layers on the sender; decapsulation goes up on the receiver.
- An Ethernet frame has destination MAC, source MAC, type, data (up to 1,500 bytes) and an FCS that detects errors.
- MAC = 48 bits, local link only; IPv4 = 32 bits and IPv6 = 128 bits, end to end; port = 16 bits, the application.
- Across a router, MAC addresses change and IP addresses stay; the TTL decreases by one per router.
