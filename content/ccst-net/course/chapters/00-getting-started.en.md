The CCST Networking exam checks that you understand how a small network works and that you can act as an entry-level network or help desk technician: name the layer, the cable or the address type in a short situation, read the output of `ipconfig`, `ping` or a basic `show` command, and pick the next step of a troubleshooting procedure. It asks for no router or switch configuration. This chapter explains the format, how to read the questions, the answers the exam sets against each other, the names and versions to keep in mind, and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Cisco Certified Support Technician (CCST) Networking, exam 100-150 |
| Duration | 50 minutes |
| Questions | Not published by Cisco ("the number of questions on your exam may vary"); Certidrill mock exams have 40 to 50 |
| Formats | Not listed by Cisco, which mentions performance-based testing; Certidrill renders those items as exhibits |
| Result | Pass or fail; Cisco publishes no passing score; Certidrill mock exams pass at 80 % |
| Delivery | Certiport |
| Languages | English, Arabic, Chinese, Spanish, French, Japanese, Portuguese |
| Price | US$125 |
| Prerequisites | None formal; Cisco describes the exam as a first step toward CCNA |
| Validity | 5 years for a certification earned on or after July 15, 2025 |

The exam topics (dated January 23, 2023) have six sections. Cisco publishes no weights: Certidrill weights its mock exams by the number of objectives in each section.

| Section | Certidrill weight | Course chapters |
| --- | --- | --- |
| 1. Standards and Concepts | 20 % | 11 to 14 |
| 2. Addressing and Subnet Formats | 10 to 15 % | 21 and 22 |
| 3. Endpoints and Media Types | 15 % | 31 and 32 |
| 4. Infrastructure | 20 % | 41 and 42 |
| 5. Diagnosing Problems | 20 % | 51 to 53 |
| 6. Security | 10 to 15 % | 61 and 62 |

Certidrill questions come in four types: one answer among four; two answers among five ("Choose two."); drag-and-drop matching (items onto categories or definitions); and ordering (steps in sequence). Every question is scored all or nothing. Where the real exam would show a lab or a device, Certidrill shows an exhibit: a command output, a short topology, a port description or a ticket.

> **Exam tip.** The Cisco CLI appears only at the level the topics name: `show` commands, the `>` and `#` prompts, `?` help and Tab completion. If an option asks you to enter configuration mode to answer a support question, look twice.

<!-- section: reading-questions -->
## Reading a question

Most stems describe a short support situation (a user, a laptop, a link light, a ticket) and ask for a concept, a command or the next step. Turn the situation into a keyword:

| Words in the question | Think of |
| --- | --- |
| "the link is 1 Gbit/s but the transfer only reaches 300 Mbit/s" | Bandwidth versus throughput |
| "video calls are choppy although the download speed is fine" | Latency, jitter, packet loss |
| "measure the throughput between two hosts on our own network" | Iperf (client and server) |
| "the unit at the data link layer" / "at the network layer" | Frame / packet |
| "the address burned into the network card" | MAC address |
| "the address starts with 169.254" | APIPA: the client got no DHCP address |
| "devices in one building" / "buildings of one site" / "a city" / "between countries" | LAN / CAN / MAN / WAN |
| "the provider manages everything, the users only use the application" | SaaS |
| "reliable, ordered delivery" / "fast, no handshake" | TCP / UDP |
| "manage the switch the first time, no IP address yet" | Console port |
| "encrypted remote command line" | SSH (port 22), never Telnet (cleartext) |
| "the prompt ends with #" | Privileged EXEC mode |
| "ping fails but the web page opens" | A firewall blocks ICMP: the host is not down |

Questions that ask what to do first usually expect the step that gathers information or checks the simplest cause (the cable, the link light, the IP settings) before the step that replaces or reconfigures something.

> **Exam trap.** Units matter. Network speeds are in bits per second (Mbit/s, Gbit/s); file sizes and download counters are often in bytes (MB). One byte is 8 bits, so a 100 Mbit/s link can never download faster than 12.5 MB/s.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| Bandwidth | Throughput | The capacity of the link versus the rate actually achieved |
| Latency | Jitter | The delay itself versus the variation of the delay |
| Speed test | Iperf | Your device to an internet server versus between two hosts you control |
| Frame | Packet | Layer 2 unit with MAC addresses versus layer 3 unit with IP addresses |
| MAC address | IP address | Local hardware address that changes at each hop versus logical end-to-end address |
| Switch | Router | Forwards frames inside a LAN versus forwards packets between networks |
| Physical topology | Logical topology | How the cables run versus how the data flows |
| Hybrid cloud | Hybrid work | Private and public clouds combined versus employees working partly in the office and partly remotely |
| TCP | UDP | Connection-oriented and acknowledged versus connectionless and best effort |
| Private address | APIPA address | RFC 1918 ranges assigned on purpose versus 169.254.0.0/16 when DHCP fails |
| ARP table | MAC address table | IP-to-MAC entries on a host or router versus MAC-to-port entries on a switch |
| `tracert` | `traceroute` | Windows versus Linux, macOS and Cisco IOS |
| Console | SSH | Out-of-band cable to the device versus encrypted session over the network |
| `show ip interface brief` | `show interfaces status` | IP address and up/down state per interface versus speed, duplex and VLAN per switch port |
| Authentication | Authorization | Who you are versus what you may do |
| WPA3-Personal | WPA3-Enterprise | One passphrase (SAE) versus a personal login checked by a RADIUS server (802.1X) |

<!-- section: names-versions -->
## Names and versions in December 2026

The exam topics were written in 2023. Certidrill teaches what they state and uses today's names:

| In the exam topics | What Certidrill teaches | Current context |
| --- | --- | --- |
| "Mac OS" (topic 3.4) | macOS | Apple's current name for its desktop system |
| 802.11, 6 GHz (topic 3.2) | Wi-Fi 6E and Wi-Fi 7 use the 6 GHz band | Wi-Fi 6/6E is 802.11ax, Wi-Fi 7 is 802.11be |
| Network Management Systems (topic 5.4) | Cisco Catalyst Center, the Meraki dashboard | Catalyst Center was formerly called DNA Center |
| VPN (topic 5.4) | A remote-access VPN client such as Cisco Secure Client | Cisco names the product "Cisco Secure Client (including AnyConnect)" |
| Active Directory (topic 6.2) | Active Directory Domain Services on premises; Microsoft Entra ID in the cloud | Microsoft Entra ID was formerly called Azure AD |
| WPA, WPA2, WPA3 (topic 6.3) | WPA3 first, WPA2 with AES when a device cannot do WPA3 | WEP and WPA with TKIP are obsolete |
| Windows (topic 3.4) | Windows 11 | Windows 10 is out of support since October 14, 2025 |

A Certidrill question that depends on a version names it in the stem. Retired names (DNA Center, Azure AD) and obsolete settings (WEP, TKIP) are never a correct answer.

<!-- section: study-plan -->
## A study plan that works

1. Read the chapters in order: module 1 (models, performance, network types, cloud and protocols) gives the vocabulary that every other module uses.
2. Practise on your own computer and phone: run `ipconfig /all` or `ip a`, `ping`, `tracert` or `traceroute` and `nslookup`; open the Wi-Fi settings and find the SSID and security type; capture a few seconds of traffic with Wireshark and save it as a file.
3. If you can, use Cisco Packet Tracer or a lab switch to type `show` commands and to see the `>` and `#` prompts, `?` and Tab for yourself.
4. Learn the tables by heart: the OSI and TCP/IP layers with their units and devices, the well-known ports, the private and special IPv4 ranges, the IPv6 address types, the cables and connectors, the Wi-Fi bands and the AAA functions.
5. After each module, take a mock exam. For every question, including the ones you got right, say why each wrong option fails.
6. Book the exam when three full mock exams in a row reach 80 % or more within 50 minutes on questions you haven't seen before.
