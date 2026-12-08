Every network service runs on a protocol, and every protocol rides on TCP, on UDP or directly on IP. The exam asks you to tell TCP from UDP, to name the transport and the port of the common application protocols (FTP, SFTP, TFTP, HTTP, HTTPS, DHCP, DNS, NTP) and to explain what ICMP does. These facts also drive troubleshooting: a firewall rule, a blocked port or a failed lease is always read in terms of protocol and port.

<!-- section: tcp-udp | objectives: 1.5.1 -->
## TCP and UDP

The transport layer (layer 4) carries data between applications. It has two main protocols:

| | TCP | UDP |
| --- | --- | --- |
| Type | **Connection-oriented**: a session is set up before data flows | **Connectionless**: each datagram is sent on its own |
| Reliability | Acknowledgements, retransmission of lost segments, data delivered in order | None: a lost datagram is lost, unless the application resends it |
| Flow control | Yes (window): the receiver says how much it can accept | No |
| Header | 20 bytes minimum | 8 bytes |
| PDU name | Segment | Datagram |
| Typical uses | Web, email, file transfer, remote access (SSH) | DNS queries, DHCP, TFTP, NTP, voice and video streams |

**TCP three-way handshake.** Before any data, the client sends **SYN**, the server answers **SYN-ACK**, the client sends **ACK**. The session is closed with **FIN** messages (or cut with **RST**). A capture that shows SYN packets with no SYN-ACK means the server or a firewall is not answering on that port.

**Why choose UDP?** Less overhead and no waiting for acknowledgements. Real-time traffic (voice, video) prefers a lost packet to a late one; short request-response exchanges (DNS, DHCP, NTP) do not need a session at all.

**Ports.** An IP address identifies the host; a **port number** (0 to 65535) identifies the application on that host. Servers listen on **well-known ports** (0 to 1023); clients pick a temporary (ephemeral) high port as source. The pair address + port is a **socket**, for example `192.0.2.10:443`.

> **Exam trap.** "Connectionless" does not mean "unreliable network" or "insecure": it means UDP sets up no session and acknowledges nothing. Reliability, if needed, is the application's job (TFTP, for example, acknowledges each block itself).

<!-- section: file-transfer | objectives: 1.5.1 -->
## File transfer: FTP, SFTP and TFTP

| Protocol | Transport and port | Security | Typical use |
| --- | --- | --- | --- |
| **FTP** (File Transfer Protocol) | TCP 21 (control), TCP 20 (data, active mode) | None: user name, password and files travel in cleartext | Legacy file servers |
| **SFTP** (SSH File Transfer Protocol) | TCP 22, inside an SSH session | Encrypted and authenticated by SSH | Secure file transfer to servers and network devices |
| **TFTP** (Trivial File Transfer Protocol) | UDP 69 | No authentication, no encryption, no directory listing | Copying device images and configuration files, phone and boot files on a trusted LAN |

FTP uses **two connections**: commands on port 21 and data on a separate connection (port 20 in active mode, a port chosen by the server in passive mode). This is why FTP often breaks through firewalls and NAT.

> **Exam trap.** SFTP is **not** "FTP over SSL". SFTP is a subsystem of SSH and uses port 22; FTP secured with TLS is a different protocol, called FTPS. TFTP is the trivial one: UDP, no password, no listing.

<!-- section: web | objectives: 1.5.1 -->
## Web: HTTP and HTTPS

- **HTTP** (Hypertext Transfer Protocol) carries web pages and APIs, on **TCP 80** by default. Everything is in cleartext: anyone on the path can read or change it.
- **HTTPS** is HTTP protected by **TLS**, on **TCP 443** by default. TLS encrypts the traffic and the server proves its identity with a **certificate**. A certificate error in the browser (expired, wrong name, untrusted issuer) is a TLS problem, not a network outage.
- **HTTP/3** runs over **QUIC**, which uses **UDP** (port 443). When UDP is blocked and the QUIC connection fails, RFC 9114 says clients should fall back to a TCP-based version of HTTP (HTTPS over TCP 443).

A URL can name another port: `https://www.example.com:8443/` connects to TCP 8443, so a firewall rule for 443 alone does not let it through.

<!-- section: dhcp-dns | objectives: 1.5.1 -->
## DHCP and DNS

**DHCP** (Dynamic Host Configuration Protocol) gives clients their IP settings automatically. It uses **UDP 67** (server) and **UDP 68** (client). The exchange has four messages, remembered as **DORA**:

1. **Discover**: the client broadcasts to find a server (it has no address yet).
2. **Offer**: a server offers an address.
3. **Request**: the client requests the offered address.
4. **Acknowledge**: the server confirms; the **lease** starts.

The lease gives at least an IP address and mask, and usually the **default gateway**, the **DNS servers** and a domain name. The client renews the lease before it expires. Because Discover is a broadcast, it does not cross a router: a server on another subnet needs a **DHCP relay agent** on the router. A Windows client that gets no answer assigns itself an **APIPA** address in `169.254.0.0/16` (see the IPv4 chapter).

**DNS** (Domain Name System) translates names into addresses. Queries use **UDP 53**; **TCP 53** is used for zone transfers between servers and for answers too large for UDP.

| Record | Holds |
| --- | --- |
| **A** | The IPv4 address of a name |
| **AAAA** | The IPv6 address of a name |
| **CNAME** | An alias pointing to another name |
| **MX** | The mail server of a domain |
| **PTR** | The name of an address (reverse lookup) |
| **NS** | The name servers of a zone |

> **Exam tip.** "Users can reach `203.0.113.20` by address but not `intranet.example.com` by name" points to **DNS**, not to cabling or routing: the network path works.

<!-- section: ntp-icmp | objectives: 1.5.1 -->
## NTP and ICMP

**NTP** (Network Time Protocol) synchronizes device clocks over **UDP 123**. Correct time is not cosmetic: log correlation across devices, certificate validity checks and many authentication protocols depend on it. NTP servers are arranged in **strata**: a stratum 1 server is directly connected to a reference clock (such as GPS), stratum 2 synchronizes from stratum 1, and so on; a lower stratum is closer to the reference.

**ICMP** (Internet Control Message Protocol) carries error and diagnostic messages for IP. It is a layer 3 companion of IP: it has **no TCP or UDP header and no port numbers**.

| ICMP message | Type | Seen in |
| --- | --- | --- |
| Echo request / Echo reply | 8 / 0 | `ping` |
| Destination unreachable | 3 | A router or host cannot deliver the packet (no route, port closed, blocked) |
| Time exceeded | 11 | A router discarded a packet whose TTL reached zero; `tracert` and `traceroute` use it to list the hops |

Windows `tracert` sends ICMP echo requests; Linux and macOS `traceroute` send UDP probes by default. Firewalls often drop ICMP: a failed `ping` does not prove that the host is down, it may only prove that echo requests are filtered.

> **Exam trap.** "Which port does ping use?" has no port answer: ping is ICMP, which has no ports. To allow ping through a firewall, permit ICMP echo request and echo reply, not a TCP or UDP port.

<!-- section: port-summary | objectives: 1.5.1 -->
## Protocol and port summary

| Protocol | Transport | Port | Remember |
| --- | --- | --- | --- |
| FTP | TCP | 20, 21 | Cleartext, two connections |
| SFTP | TCP | 22 | Runs inside SSH |
| TFTP | UDP | 69 | No authentication |
| HTTP | TCP | 80 | Cleartext web |
| HTTPS | TCP (UDP for HTTP/3) | 443 | TLS and certificate |
| DHCP | UDP | 67 server, 68 client | DORA, lease |
| DNS | UDP, and TCP | 53 | Name to address |
| NTP | UDP | 123 | Time, strata |
| ICMP | None (directly over IP) | None | ping, tracert, errors |

| Requirement | Protocol |
| --- | --- |
| Copy a file to a server with encryption | SFTP |
| Copy an image file to a device on a lab LAN with no login | TFTP |
| Give laptops their address, mask, gateway and DNS servers | DHCP |
| Find the address of `www.example.com` | DNS (A or AAAA record) |
| Align the clocks of all switches so logs line up | NTP |
| Test whether a host answers at layer 3 | ICMP (ping) |
| Serve a website without certificate warnings | HTTPS with a valid certificate |

<!-- section: key-points -->
## Key points

- TCP is connection-oriented (handshake SYN, SYN-ACK, ACK; acknowledgements, order, retransmission); UDP is connectionless (no session, 8-byte header, low overhead).
- Ports identify applications: well-known ports 0–1023 on servers, ephemeral ports on clients.
- FTP TCP 20/21 (cleartext), SFTP TCP 22 (inside SSH), TFTP UDP 69 (no authentication).
- HTTP TCP 80, HTTPS TCP 443 with TLS; HTTP/3 uses QUIC over UDP 443.
- DHCP UDP 67/68, DORA; DNS UDP 53 (TCP 53 for zone transfers and large answers); NTP UDP 123.
- ICMP has no ports: ping uses echo request and reply, traceroute relies on time exceeded; a blocked ping is not proof that a host is down.
