The TCP/IP protocols were designed for a small network of trusted hosts. Most of them do not authenticate the sender, do not encrypt the data and accept any well-formed message. The exam asks you to recognize the weakness of each protocol it names (TCP, UDP, HTTP, ARP, ICMP, DHCP, DNS), the attack that abuses it, its symptom and the control that reduces the risk.

<!-- section: why-protocols-are-weak | objectives: 2.1.1 -->
## Why TCP/IP protocols are vulnerable

Three design choices explain almost every attack in this chapter:

- **No sender authentication.** A host believes the source address, the ARP reply or the DHCP offer it receives. An attacker can **spoof** (forge) them.
- **Cleartext.** HTTP, DNS, DHCP and ARP carry their data unencrypted: anyone on the path can read or change it (**eavesdropping**, **man in the middle**).
- **Stateless trust and limited resources.** A server keeps state for each connection attempt, and a reply can be much larger than the request: both can be turned into a **denial of service** (DoS).

| Protocol | Layer | Main weakness | Typical attack | Main mitigation |
| --- | --- | --- | --- | --- |
| **TCP** | Transport | Half-open connections use server resources | SYN flood, session hijacking | SYN cookies, firewall or IPS limits, encryption |
| **UDP** | Transport | No handshake, source easy to spoof | UDP flood, reflection and amplification | Rate limiting, anti-spoofing filters, closing unused services |
| **HTTP** | Application | Cleartext, session cookies | Sniffing credentials, session hijacking | HTTPS (TLS), HSTS, secure cookies |
| **ARP** | Link / network | Unauthenticated replies, caches accept unsolicited replies | ARP spoofing (poisoning), man in the middle | Dynamic ARP Inspection, static entries for critical hosts |
| **ICMP** | Network | Used for discovery, can be flooded or abused | Ping sweep, ping flood, Smurf, ICMP tunneling | Filter the ICMP types you do not need, rate limiting |
| **DHCP** | Application | Clients accept the first offer, no server authentication | Rogue DHCP server, DHCP starvation | DHCP snooping, port security |
| **DNS** | Application | Unauthenticated answers, cleartext queries | Cache poisoning, spoofing, amplification, tunneling | DNSSEC, DNS over TLS or HTTPS, restricted resolvers |

<!-- section: tcp-udp | objectives: 2.1.1 -->
## TCP and UDP

**TCP** is connection-oriented: the **three-way handshake** (SYN, SYN-ACK, ACK) opens every connection, and sequence numbers order the data.

- **SYN flood.** The attacker sends many SYN segments, often from spoofed source addresses, and never completes the handshake. The server keeps each **half-open connection** in a queue until it times out; when the queue is full, legitimate clients cannot connect. It is an attack on **availability**. Mitigations: **SYN cookies** (the server keeps no state until the final ACK, RFC 4987), shorter timeouts, connection limits on a firewall or IPS.
- **Session hijacking and reset attacks.** An attacker who can see or guess the sequence numbers of an unencrypted session can inject data or send a forged **RST** to close it. Encryption (TLS, IPsec, SSH) defeats both.

A SYN flood shows up as many connections stuck in the half-open state, from many sources, on one listening port:

```text
$ netstat -nat | grep SYN_RECV
tcp        0      0 192.0.2.10:443          203.0.113.45:51022      SYN_RECV
tcp        0      0 192.0.2.10:443          198.51.100.7:40311      SYN_RECV
tcp        0      0 192.0.2.10:443          203.0.113.88:62950      SYN_RECV
tcp        0      0 192.0.2.10:443          198.51.100.64:33178     SYN_RECV
```

**UDP** is connectionless: no handshake, no sequence numbers, no acknowledgment. The receiver cannot tell whether the source address is real.

- **UDP flood**: a volume of datagrams to random ports that the target must process.
- **Reflection and amplification**: the attacker sends small requests to public servers (DNS, NTP) with the **victim's address as the source**. The servers send their larger replies to the victim, which receives a traffic volume many times what the attacker sent. This is a common **distributed denial of service** (DDoS) technique.

> **Exam trap.** A SYN flood exhausts the server's table of half-open connections, not necessarily the bandwidth: a modest number of packets can be enough. A reflection attack, by contrast, aims at the victim's bandwidth, and the packets the victim receives come from legitimate servers, not from the attacker.

<!-- section: http | objectives: 2.1.1 -->
## HTTP

**HTTP** (TCP port 80) sends requests, responses, form fields and cookies in **cleartext**:

- Anyone who captures the traffic (shared Wi-Fi, man in the middle) reads usernames, passwords and data.
- After login, the session is identified by a **cookie**. A stolen session cookie lets the attacker act as the user without the password: **session hijacking**.

Mitigations: **HTTPS** (HTTP over TLS, TCP port 443) encrypts and authenticates the server with its certificate; **HSTS** tells browsers to use HTTPS only for the site; cookies marked `Secure` (sent over HTTPS only) and `HttpOnly` (not readable by scripts); a web application firewall in front of the site.

<!-- section: arp-icmp | objectives: 2.1.1 -->
## ARP and ICMP

**ARP** maps an IPv4 address to a MAC address on the local network. A host accepts an ARP reply even when it sent no request, and overwrites its cache entry.

- **ARP spoofing (ARP cache poisoning)**: the attacker sends forged replies that associate **its own MAC address with the IP address of the default gateway** (or of another host). The victims send their traffic to the attacker, who reads or changes it before forwarding it: a **man-in-the-middle** attack. It can also be used for DoS (traffic sent nowhere).
- It works **only on the local network segment** (the same VLAN): ARP messages are not routed.
- Mitigation on Cisco switches: **Dynamic ARP Inspection** (DAI) intercepts ARP packets on untrusted ports and discards those whose IP-to-MAC binding does not match the **DHCP snooping binding database**. Static ARP entries protect a few critical hosts.

Symptom on a Windows client: two IP addresses, one of them the gateway, share the same MAC address.

```text
C:\> arp -a

Interface: 192.168.1.25 --- 0x7
  Internet Address      Physical Address      Type
  192.168.1.1           00-1a-2b-3c-4d-5e     dynamic
  192.168.1.40          00-1a-2b-3c-4d-5e     dynamic
  192.168.1.255         ff-ff-ff-ff-ff-ff     static
```

**ICMP** carries error and diagnostic messages (echo request and echo reply for `ping`, destination unreachable, time exceeded for `traceroute`).

- **Reconnaissance**: a **ping sweep** finds live hosts; `traceroute` reveals the path.
- **Ping flood**: a volume of echo requests saturates the target. **Smurf attack**: echo requests sent to a directed broadcast address with the victim's spoofed source, so every host answers the victim; routers no longer forward directed broadcasts by default.
- **ICMP tunneling**: data hidden in the payload of echo messages to exfiltrate data or control malware.

> **Exam trap.** Blocking all ICMP is not the right answer. Path MTU discovery and troubleshooting need some ICMP messages, and IPv6 cannot work without ICMPv6 (neighbor discovery). Filter the types you do not need and rate-limit the rest.

<!-- section: dhcp-dns | objectives: 2.1.1 -->
## DHCP and DNS

**DHCP** (UDP ports 67 for the server, 68 for the client) gives a client its IP address, mask, **default gateway** and **DNS servers**. The client accepts the first offer it receives and cannot check who sent it.

| Attack | How it works | Result |
| --- | --- | --- |
| **Rogue DHCP server** | An unauthorized server (malicious, or a home router plugged into the office network) answers clients first | Clients get a wrong address (DoS) or the attacker as gateway or DNS server (man in the middle) |
| **DHCP starvation** | The attacker requests addresses with many spoofed MAC addresses until the pool is empty | New clients get no address (DoS), often the first step before a rogue server |

Mitigations on switches: **DHCP snooping** marks ports as **trusted** (toward the real DHCP server) or **untrusted** (every other port, the default) and drops DHCP server messages that arrive on untrusted ports; it also builds the binding table used by DAI. **Port security** limits the number of MAC addresses on an access port, which stops starvation.

**DNS** (UDP port 53, TCP 53 for large answers and zone transfers) resolves names to addresses. Classic queries and answers are unauthenticated and unencrypted.

- **DNS spoofing and cache poisoning**: forged answers are inserted into a resolver's cache, which then sends every user of that resolver to the attacker's address (phishing site, malware).
- **Local tampering**: malware edits the `hosts` file or changes the DNS servers of the client.
- **DNS amplification**: open resolvers abused for reflection attacks.
- **DNS tunneling**: data encoded in queries and answers to bypass firewalls that allow DNS.

| Control | Protects | Does not protect |
| --- | --- | --- |
| **DNSSEC** | **Integrity and authenticity** of answers (digital signatures): defeats cache poisoning | Confidentiality: queries stay readable |
| **DNS over TLS** (TCP port 853) or **DNS over HTTPS** (port 443) | **Confidentiality** between the client and its resolver | Answers already poisoned in the resolver |
| Restricted recursion, rate limiting | Abuse of the resolver for amplification | Spoofed answers |

> **Exam tip.** Match the symptom to the protocol: many half-open connections point to TCP; one MAC for two IPs to ARP; a wrong gateway or DNS server in `ipconfig /all` to a rogue DHCP server; a correct URL that opens a fake site for every user of a resolver to DNS cache poisoning.

<!-- section: key-points -->
## Key points

- TCP: SYN flood fills the half-open queue (SYN cookies); unencrypted sessions can be hijacked or reset.
- UDP: no handshake, easy spoofing, reflection and amplification through DNS or NTP servers.
- HTTP: cleartext credentials and stealable session cookies; use HTTPS, HSTS, `Secure` and `HttpOnly` cookies.
- ARP spoofing poisons caches on the local segment for a man in the middle; DAI checks ARP against the DHCP snooping table.
- ICMP: ping sweeps, floods, Smurf, tunneling; filter types, do not block everything.
- DHCP: rogue servers and starvation; DHCP snooping (trusted and untrusted ports) and port security.
- DNS: cache poisoning, tunneling, amplification; DNSSEC for integrity, DoT or DoH for confidentiality.
