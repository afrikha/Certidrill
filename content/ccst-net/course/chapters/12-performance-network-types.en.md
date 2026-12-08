When a user says "the network is slow", a technician needs to know which number is wrong: the capacity of the link, the rate actually reached, the delay, or its variation. This chapter separates bandwidth, throughput, latency and jitter, compares an internet speed test with an Iperf test, and then names the network types (PAN, LAN, WLAN, CAN, MAN, WAN) and the physical and logical topologies that the exam asks you to recognize.

<!-- section: bandwidth-throughput | objectives: 1.2.1 -->
## Bandwidth and throughput

| Term | Meaning | Example |
| --- | --- | --- |
| **Bandwidth** | The maximum capacity of a link: how many bits it can carry per second | A 1 Gbit/s Ethernet port; a 300/50 Mbit/s internet subscription |
| **Throughput** | The rate actually achieved, measured over a period | A file copy that runs at 620 Mbit/s on that 1 Gbit/s port |
| **Goodput** | The useful application data per second, without headers and retransmissions | What a download counter shows |

Throughput is always lower than bandwidth. The usual reasons:

- **Overhead.** Every frame carries headers, the FCS, the preamble and a gap between frames. On gigabit Ethernet, a single TCP transfer tops out at about 940 Mbit/s even with no other traffic.
- **The bottleneck.** An end-to-end path is only as fast as its slowest link: a laptop on a 1 Gbit/s port behind a 100 Mbit/s internet line cannot download faster than 100 Mbit/s from the internet.
- **Shared media.** Wi-Fi clients share the airtime of their access point, and a weak signal lowers the data rate of the client.
- **Congestion and errors.** Full queues drop packets; damaged frames are dropped; TCP resends and slows down.
- **Duplex mismatch or a port negotiated at a lower speed** (for example 100 Mbit/s instead of 1 Gbit/s because of a damaged cable pair).
- **End devices.** A slow disk, a busy CPU or an old network card limits the result.

> **Exam trap.** Bandwidth is in **bits** per second, file sizes often in **bytes**. Divide bits by 8: 100 Mbit/s is at most 12.5 MB/s, and a 1 GB file needs at least 80 seconds on that link.

<!-- section: latency-delay | objectives: 1.2.1 -->
## Latency, delay and jitter

**Latency** is the time a packet needs to go from source to destination. The exam topics also say **delay**; the two words are used for the same idea, and "delay" is often used for each of the parts that add up to the latency:

| Delay | Cause | Grows with |
| --- | --- | --- |
| **Propagation** | The signal travels at a finite speed (about 200,000 km/s in fiber, so about 5 ms per 1,000 km) | Distance |
| **Serialization** (transmission) | Putting all the bits of a frame on the wire | Frame size, lower link speed (1,500 bytes take 12 µs at 1 Gbit/s, 1.2 ms at 10 Mbit/s) |
| **Queuing** | Waiting in the output buffer of a busy router or switch | Congestion |
| **Processing** | A device reading the header and choosing the output | Device load |

Related terms:

- **Round-trip time** (RTT): there and back. `ping` shows the RTT in milliseconds.
- **Jitter**: the **variation** of the delay between packets. Voice and video need a low and steady delay; files only care about throughput.
- **Packet loss**: packets that never arrive. TCP resends them (slower transfer); voice and video over UDP lose them (gaps in the sound or picture).

A high bandwidth does not mean a low latency: a geostationary satellite link can offer good bandwidth but a round trip of about half a second or more, because the signal travels about 36,000 km up to the satellite and 36,000 km down, in each direction.

```text
C:\> ping 192.0.2.10

Pinging 192.0.2.10 with 32 bytes of data:
Reply from 192.0.2.10: bytes=32 time=24ms TTL=54
Reply from 192.0.2.10: bytes=32 time=60ms TTL=54
Reply from 192.0.2.10: bytes=32 time=24ms TTL=54
Reply from 192.0.2.10: bytes=32 time=88ms TTL=54

Ping statistics for 192.0.2.10:
    Packets: Sent = 4, Received = 4, Lost = 0 (0% loss),
Approximate round trip times in milli-seconds:
    Minimum = 24ms, Maximum = 88ms, Average = 49ms
```

No packet is lost, but the RTT swings between 24 and 88 ms: high jitter, which matches a user who complains about choppy calls while web pages load fine.

> **Exam trap.** "Downloads are fast but video calls break up" points to **latency, jitter or loss**, not to a lack of bandwidth. "Calls are fine but large files copy slowly" points to **throughput**.

<!-- section: speed-test-iperf | objectives: 1.2.1 -->
## Speed test versus Iperf

| | Internet speed test | Iperf (iperf3) |
| --- | --- | --- |
| What it measures | Download and upload throughput and the latency from your device to a test server on the internet | Throughput between **two hosts you control**, and with UDP the jitter and loss |
| Set-up | A web page or an app, nothing to install on the far end | Run `iperf3` as a **server** on one host and as a **client** on the other |
| Path tested | Device, local network, internet connection, provider, test server | Only the path between the two hosts (a LAN, a WLAN, a WAN link) |
| Typical use | "Does the user get the internet speed the subscription promises?" | "Is this Wi-Fi network, switch uplink or site-to-site link the bottleneck?" |
| Limits | The result depends on the chosen server, the Wi-Fi of the device and the other traffic at that moment | Needs access to both ends; a firewall must allow its port |

Running iperf3 (the server listens on **TCP port 5201** by default; a test lasts **10 seconds** by default, and the client sends to the server):

```bash
iperf3 -s                          # on the server host
iperf3 -c 192.168.10.50            # on the client: TCP test, 10 seconds
iperf3 -c 192.168.10.50 -R         # reverse: the server sends to the client
iperf3 -c 192.168.10.50 -u -b 50M  # UDP at 50 Mbit/s: shows jitter and lost datagrams
```

The last lines of `iperf3 -c 192.168.10.50`, run between two hosts on a gigabit LAN:

```text
- - - - - - - - - - - - - - - - - - - - - - - - -
[ ID] Interval           Transfer     Bitrate         Retr
[  5]   0.00-10.00  sec  1.10 GBytes   941 Mbits/sec    0             sender
[  5]   0.00-10.00  sec  1.09 GBytes   938 Mbits/sec                  receiver

iperf Done.
```

The LAN delivers about 940 Mbit/s with no retransmission (`Retr` 0). If an internet speed test on the same client shows 95 Mbit/s, the LAN is not the bottleneck: the internet connection is.

> **Exam tip.** A speed test answers questions about the **internet connection**; Iperf answers questions about a **specific path** between two of your own devices. If the Iperf client cannot connect, check that the server is running and that a firewall does not block port 5201 before concluding that the network is down.

<!-- section: network-types | objectives: 1.3.1 -->
## Network types by size

| Type | Name | Area | Typical technology | Who owns the links |
| --- | --- | --- | --- | --- |
| **PAN** | Personal area network | A few metres around one person | Bluetooth, USB | The user |
| **LAN** | Local area network | A room, a floor, a building | Ethernet (IEEE 802.3) switches | The organization |
| **WLAN** | Wireless LAN | The same area, without cables | Wi-Fi (IEEE 802.11) access points | The organization |
| **CAN** | Campus area network | Several buildings of one site (university, hospital, factory) | LANs joined by fiber | The organization |
| **MAN** | Metropolitan area network | A city or a region | Fiber rings or links from a provider | A provider or a city |
| **WAN** | Wide area network | Countries and continents | Provider circuits, the internet, VPNs over the internet | Mostly service providers |

The internet is the largest WAN. A company with offices in two cities connects its LANs through a WAN, usually rented from a service provider; inside each office, the LAN belongs to the company.

> **Exam trap.** A wireless keyboard or earbuds paired with a phone form a **PAN**, not a WLAN. Several buildings of one university joined by the university's own fiber form a **CAN**; offices in different cities form a **WAN**.

<!-- section: physical-topologies | objectives: 1.3.1 -->
## Physical topologies

The **physical topology** is how devices and cables are actually laid out.

| Topology | Layout | Strength | Weakness |
| --- | --- | --- | --- |
| **Star** | Every device cabled to one central switch | Easy to add devices and to isolate a faulty cable | The central device is a single point of failure |
| **Extended star (hierarchical)** | Stars linked to a higher-level switch | Scales to buildings and campuses | Depends on the uplinks |
| **Bus** | All devices on one shared cable | Little cable | A break stops everyone; legacy (coaxial Ethernet) |
| **Ring** | Each device linked to two neighbours, in a loop | Predictable path | A break disrupts the ring unless it is doubled |
| **Full mesh** | Every device linked to every other one | Highest redundancy | Many links: n × (n − 1) / 2, so 10 links for 5 sites |
| **Partial mesh** | Some devices have several links | Redundancy where it matters, fewer links | Less redundant than a full mesh |
| **Point-to-point** | One link between two devices | Simple | Only two ends |
| **Hub-and-spoke** | Branch sites each linked to a central site | Few links, central control | Branch-to-branch traffic crosses the hub |

Most real networks are **hybrid**: star access in each building, partial mesh between core devices, hub-and-spoke WAN to the branches. Cisco's campus designs stack three layers of switches, **access** (where users connect), **distribution** and **core**; a small site merges core and distribution into a **collapsed core** (two tiers).

```text
        CORE1 -------- CORE2
          |   \      /   |
          |     \  /     |
          |      \/      |
          |      /\      |
          |     /  \     |
        DIST1          DIST2
        /   \          /   \
     ACC1   ACC2    ACC3   ACC4
      |      |       |      |
   PCs, IP phones, access points
```

The drawing shows one uplink per access switch; in practice each access switch usually has a second uplink to the other distribution switch, so that one failure does not cut the users off.

<!-- section: logical-topologies | objectives: 1.3.1 -->
## Logical topologies

The **logical topology** is how the data flows and which devices can reach each other directly, whatever the cabling.

- A star **cabled to a hub** is physically a star but logically a **bus**: the hub repeats every frame on every port, and all devices share the medium. The same star cabled to a **switch** forwards each frame only to its destination port.
- A **WLAN** is a logical shared medium: clients of one access point take turns on the same channel.
- **VLANs** split one physical switch into several logical networks: two PCs on the same switch but in different VLANs cannot talk without a router.
- A **hub-and-spoke VPN** builds a logical star over the internet, whatever physical path the packets take.

To "illustrate" a topology on the exam, draw or recognize the central device (switch, hub site), count the links and say what happens when one link or one device fails.

> **Exam trap.** If the question is about cables and where they go, the answer is a **physical** topology; if it is about how frames or packets travel, or which devices share a network, it is a **logical** topology.

<!-- section: key-points -->
## Key points

- Bandwidth = capacity; throughput = what you actually get; the slowest link sets the end-to-end throughput.
- Bits versus bytes: divide by 8.
- Latency (delay) = propagation + serialization + queuing + processing; jitter = its variation; `ping` shows the round-trip time.
- Speed test: your device to an internet server. Iperf: client and server on two hosts you control, TCP port 5201, 10-second test by default.
- PAN (Bluetooth), LAN and WLAN (a building), CAN (a campus), MAN (a city), WAN (between cities and countries; the internet).
- Physical topology = cabling (star, extended star, bus, ring, mesh, hub-and-spoke); logical topology = data flow (a hub star behaves as a bus; VLANs make logical networks).
- Full mesh of n devices = n × (n − 1) / 2 links.
