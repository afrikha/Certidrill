Every alert ends in a header field: a TTL that does not fit, a flag combination no stack would send, a DNS name 200 characters long, an SMTP sender that differs from the From line. Exam topic 4.8 asks you to interpret the fields of ten protocol headers as they relate to intrusion analysis: Ethernet, IPv4, IPv6, TCP, UDP, ICMP, DNS, SMTP/POP3/IMAP, HTTP/HTTPS/HTTP2 and ARP. This chapter gives, for each one, the fields an analyst reads and what an abnormal value means. Field definitions come from the protocols' RFCs; exam items show a decoded packet or a tcpdump line and ask which field reveals the attack.

<!-- section: ethernet-arp | objectives: 4.8.1 -->
## Ethernet frame and ARP

| Ethernet II field | Size | What the analyst reads |
| --- | --- | --- |
| Destination MAC | 6 bytes | Unicast, broadcast (`ff:ff:ff:ff:ff:ff`) or multicast target |
| Source MAC | 6 bytes | The sending interface; the first 3 bytes (OUI) name the vendor. Easily spoofed |
| 802.1Q tag (optional) | 4 bytes | TPID `0x8100` and a 12-bit VLAN ID; two stacked tags from an access port suggest VLAN hopping by double tagging |
| EtherType | 2 bytes | Payload protocol: `0x0800` IPv4, `0x86DD` IPv6, `0x0806` ARP |
| Payload | 46–1500 bytes | The packet |
| FCS | 4 bytes | Error check; usually stripped before the capture tool sees the frame |

MAC addresses are only meaningful on the local segment: after a router, the source MAC is the router's. A switch flooded with thousands of frames from random source MACs (MAC flooding) fills its address table and starts flooding frames for unknown destinations out of every port in that VLAN.

**ARP** (RFC 826) maps an IPv4 address to a MAC address. Its fields: hardware type (1 = Ethernet), protocol type (`0x0800`), hardware and protocol address lengths (6 and 4), **opcode** (1 = request, 2 = reply), sender MAC, sender IP, target MAC, target IP. ARP has no authentication: any host can send a reply, and receivers update their cache.

```text
tcpdump -n -e arp
09:15:02.118 00:50:56:aa:10:01 > ff:ff:ff:ff:ff:ff, ethertype ARP (0x0806), length 42: Request who-has 10.1.1.1 tell 10.1.1.25, length 28
09:15:02.119 00:1c:73:42:9e:01 > 00:50:56:aa:10:01, ethertype ARP (0x0806), length 42: Reply 10.1.1.1 is-at 00:1c:73:42:9e:01, length 28
09:15:07.402 00:50:56:bb:66:66 > 00:50:56:aa:10:01, ethertype ARP (0x0806), length 42: Reply 10.1.1.1 is-at 00:50:56:bb:66:66, length 28
09:15:09.402 00:50:56:bb:66:66 > 00:50:56:aa:10:01, ethertype ARP (0x0806), length 42: Reply 10.1.1.1 is-at 00:50:56:bb:66:66, length 28
```

The gateway 10.1.1.1 answered legitimately; then another MAC sends **unsolicited** replies claiming the same IP, repeatedly: ARP spoofing (cache poisoning), a man-in-the-middle set-up. The clues are one IP address with two MAC addresses, and replies with no matching request. A single gratuitous ARP (a host announcing its own address, for example after a failover) is normal.

<!-- section: ipv4-ipv6 | objectives: 4.8.1 -->
## IPv4 and IPv6 headers

| IPv4 field (RFC 791) | Intrusion relevance |
| --- | --- |
| Version, IHL | IHL is the header length in 32-bit words; above 5 means options are present (rare, suspicious: source routing, record route) |
| DSCP/ECN (formerly ToS) | Quality of service marking; unusual values can carry covert data |
| Total Length | Packet size; tiny or oversized packets |
| Identification | Groups fragments of one packet; predictable values allow idle scans |
| Flags (DF, MF) and Fragment Offset | Fragmentation; overlapping or tiny fragments are an IDS evasion technique |
| TTL | Decremented by each router; initial values differ by OS (commonly 64 on Linux and macOS, 128 on Windows, 255 on network devices), so the received TTL hints at the OS and the hop distance; a TTL that changes within one supposed session suggests spoofing or injection |
| Protocol | Next layer: 1 ICMP, 6 TCP, 17 UDP, 47 GRE, 50 ESP |
| Header Checksum | Header integrity only |
| Source and Destination Address | Who and whom; private, reserved or own-network sources arriving from the internet are spoofed |

| IPv6 field (RFC 8200) | Intrusion relevance |
| --- | --- |
| Version, Traffic Class, Flow Label | Class is the QoS byte; the 20-bit Flow Label identifies a flow |
| Payload Length | Size after the 40-byte fixed header |
| Next Header | Same role as IPv4 Protocol, also chains **extension headers** (0 Hop-by-Hop, 43 Routing, 44 Fragment, 60 Destination Options, 51 AH, 50 ESP); 58 = ICMPv6. Long chains or many extension headers are used to evade inspection |
| Hop Limit | Same role as TTL |
| Source and Destination Address | 128 bits each; link-local `fe80::/10`, documentation `2001:db8::/32` |

IPv6 has no header checksum and no fragmentation by routers (only the source fragments, with the Fragment extension header). ARP does not exist: ICMPv6 Neighbor Discovery replaces it, with its own spoofing risks (rogue Router Advertisements).

<!-- section: tcp-udp | objectives: 4.8.1 -->
## TCP and UDP headers

**TCP** (RFC 9293): source port, destination port, sequence number, acknowledgment number, data offset, control bits (CWR, ECE, URG, ACK, PSH, RST, SYN, FIN), window, checksum, urgent pointer, options (MSS, window scale, SACK permitted, timestamps).

| TCP clue | Interpretation |
| --- | --- |
| Many SYN from many sources, no final ACK | SYN flood (half-open connections exhaust the server) |
| SYN to many ports, RST in reply to SYN/ACK | Half-open (SYN) port scan |
| No flag at all | NULL scan |
| FIN, PSH and URG together | Xmas scan |
| SYN with FIN | Invalid combination: crafted packet |
| RST with a sequence number inside the window, from a third party | Connection reset injection |
| Payload on a SYN, or data after FIN | Evasion or crafted traffic, unless the hosts use TCP Fast Open (RFC 7413, experimental), which carries data on the SYN legitimately |
| SYN whose window size and options match no common OS stack (for example window 1024) | Crafted by a scanning tool |

A normal connection opens with SYN, SYN/ACK, ACK (each side's initial sequence number acknowledged + 1) and closes with FIN/ACK exchanges, or abruptly with RST.

**UDP** (RFC 768): source port, destination port, length, checksum, 8 bytes in all. No handshake, so the source address is trivial to spoof: UDP carries **reflection and amplification** attacks, in which small requests with the victim's address as source (DNS, NTP, memcached) trigger large replies sent to the victim. A closed UDP port answers with ICMP port unreachable; an open one may not answer at all.

```text
tcpdump -n -v tcp
14:02:51.004 IP (tos 0x0, ttl 52, id 40411, offset 0, flags [DF], proto TCP (6), length 40)
    198.51.100.77.43501 > 10.20.1.10.80: Flags [FPU], cksum 0x7a3c (correct), seq 9021, win 1024, urg 0, length 0
```

`Flags [FPU]` is FIN, PSH, URG: an Xmas scan probe against port 80. The IPv4 header (TTL 52, DF set) is ordinary; the TCP flags alone reveal the reconnaissance.

<!-- section: icmp | objectives: 4.8.1 -->
## ICMP

ICMP (RFC 792; ICMPv6 RFC 4443) has a type, a code, a checksum and a type-dependent body.

| Type / code | Meaning | Intrusion relevance |
| --- | --- | --- |
| 8 / 0 and 0 / 0 | Echo request and echo reply | Ping sweeps (one source, a whole subnet); tunneling when the data field is large or changes |
| 3 / 3 | Destination unreachable, port unreachable | Reply of a closed UDP port: many of them follow a UDP scan |
| 3 / 4 | Destination unreachable, fragmentation needed and DF set | Path MTU discovery; blocking it breaks connections |
| 3 / 13 | Communication administratively prohibited | A filter rejected the packet: maps firewall rules |
| 5 | Redirect | A host told to use another gateway: man-in-the-middle when it does not come from the real router |
| 11 / 0 | Time exceeded in transit | Traceroute replies, network mapping |
| ICMPv6 128 / 129, 133–137 | Echo; Router Solicitation, Router Advertisement, Neighbor Solicitation, Neighbor Advertisement, Redirect | Rogue router advertisements and neighbor spoofing on IPv6 |

An error message carries the IP header and the first bytes of the packet that caused it, which tells the analyst what was sent originally.

<!-- section: dns | objectives: 4.8.1 -->
## DNS

DNS (RFC 1035) uses UDP port 53, and TCP 53 for large responses and zone transfers; DNS over TLS uses TCP 853 (RFC 7858) and DNS over HTTPS uses HTTPS (RFC 8484). The header holds a 16-bit **ID** matching responses to queries, the flags QR (query or response), Opcode, AA (authoritative), TC (truncated), RD and RA (recursion desired and available) and **RCODE** (0 no error, 2 server failure, 3 name error or NXDOMAIN, 5 refused), and four counts (questions, answers, authority, additional records). The question carries the name, the type (A, AAAA, MX, TXT, CNAME, NS, PTR...) and the class; each answer adds a TTL and the data. A label is at most 63 octets and a name at most 255.

```text
tcpdump -n udp port 53
10:31:04.201 IP 10.1.8.22.53111 > 10.1.1.53.53: 4113+ TXT? aGVsbG8gZnJvbSBmaW5hbmNl.c2VjcmV0LXEz.t1.example.com. (66)
10:31:04.388 IP 10.1.1.53.53 > 10.1.8.22.53111: 4113 1/0/0 TXT "Y21kOnNsZWVwIDYw" (88)
10:31:05.202 IP 10.1.8.22.53112 > 10.1.1.53.53: 6720+ TXT? ZGF0YS1jaHVuay0wMDI.c2VjcmV0LXEz.t1.example.com. (66)
```

Encoded subdomains under one domain, TXT queries every second and Base64-looking answers: DNS tunneling (data out in the query names, commands back in the TXT records). In tcpdump, `+` marks recursion desired and `1/0/0` the answer, authority and additional counts.

| DNS clue | Interpretation |
| --- | --- |
| Long or random-looking labels, many unique subdomains of one domain, many TXT or NULL queries | Tunneling or exfiltration |
| Bursts of NXDOMAIN for random-looking names | Malware with a domain generation algorithm (DGA) looking for its C2 |
| Very low TTLs and many changing A records for one name | Fast flux hosting |
| Responses whose ID or source does not match a query, or several conflicting responses | Cache poisoning attempt |
| Many responses to a victim that never queried, large ANY responses | Reflection and amplification |
| AXFR (zone transfer) requests from an unknown host | Reconnaissance |

<!-- section: email-protocols | objectives: 4.8.1 -->
## SMTP, POP3 and IMAP

| Protocol | Ports | Commands and responses the analyst reads |
| --- | --- | --- |
| SMTP (RFC 5321) | 25 between servers, 587 submission (RFC 6409), 465 submission over implicit TLS (RFC 8314) | `EHLO`/`HELO`, `MAIL FROM` (envelope sender), `RCPT TO`, `DATA`, `STARTTLS`, `QUIT`; three-digit replies (220 ready, 250 OK, 354 start mail input, 550 rejected) |
| POP3 (RFC 1939) | 110, 995 over TLS | `USER`, `PASS`, `STAT`, `LIST`, `RETR`, `DELE`, `QUIT`; responses `+OK` or `-ERR` |
| IMAP (RFC 9051) | 143, 993 over TLS | Tagged commands (`a1 LOGIN`, `a2 SELECT INBOX`, `a3 FETCH`); responses `OK`, `NO`, `BAD` with the same tag |

```text
S: 220 mx1.example.com ESMTP
C: EHLO mail.example.net
S: 250-mx1.example.com
C: MAIL FROM:<bounce-7731@example.net>
S: 250 2.1.0 Ok
C: RCPT TO:<finance@example.com>
S: 250 2.1.5 Ok
C: DATA
S: 354 End data with <CR><LF>.<CR><LF>
C: From: "CEO" <ceo@example.com>
C: Reply-To: <ceo.office@example.org>
C: Subject: Urgent wire transfer
```

The envelope sender (`MAIL FROM`) and the header `From` differ, the `From` claims the recipient's own domain and `Reply-To` sends answers elsewhere: classic spoofing for business email compromise. The message headers to check are `Received` (the path, read bottom to top), `Return-Path`, `Reply-To`, `Message-ID` and `Authentication-Results` (SPF, DKIM and DMARC verdicts).

Other clues: `USER`/`PASS` or `LOGIN` in cleartext on 110 or 143 exposes credentials; repeated `-ERR` or `NO` replies to authentication show brute force; a server accepting `RCPT TO` for outside domains from anyone is an open relay; a workstation sending SMTP directly on port 25 to the internet is often a spam bot.

<!-- section: http | objectives: 4.8.1 -->
## HTTP, HTTPS and HTTP/2

**HTTP/1.1** is text. A request has a request line (method, target URI, version) and header fields; a response has a status line (version, status code, reason) and header fields, then the body.

| Field | Intrusion relevance |
| --- | --- |
| Method | `GET`, `POST` (large POST bodies to a rare host: exfiltration; POSTs to a script in an upload folder: web shell), `PUT`, `DELETE`, `OPTIONS` |
| Request URI and query | Injection (`' OR 1=1`), traversal (`../`), script tags, encoded payloads |
| `Host` | The site requested; an IP address instead of a name is suspicious for user traffic |
| `User-Agent` | Client software; scanners and scripts often announce themselves, malware uses rare or outdated strings |
| `Referer` | The page that led here: reveals the phishing or compromised site in a drive-by download chain |
| `Cookie`, `Authorization` | Session tokens and credentials (session hijacking, brute force) |
| `Content-Type`, `Content-Length` | A "image/jpeg" that starts with `MZ` is a disguised executable |
| `X-Forwarded-For` | Client address added by a proxy or load balancer: the real source behind it |
| Status code | 200 success, 301/302 redirect (redirect chains in exploit kits), 401 and 403 refused, 404 not found (bursts mean content scanning), 500 server error (often after an injection attempt) |

**HTTPS** is HTTP inside TLS, normally on TCP 443. Without decryption the analyst still sees addresses, ports, the TLS version and cipher suite negotiation, and the **server name (SNI)** in the ClientHello, unless the client uses Encrypted Client Hello (ECH, RFC 9849), which hides the real server name; the server certificate is visible in TLS 1.2 but encrypted in TLS 1.3 (RFC 9846). Method, URI, headers and body are hidden.

**HTTP/2** (RFC 9113) keeps HTTP's semantics but uses binary **frames** multiplexed as **streams** over one connection, compresses header fields with HPACK, and replaces the request and status lines with pseudo-header fields: `:method`, `:scheme`, `:authority` (the host), `:path`, `:status`. In practice it runs over TLS, negotiated with ALPN identifier `h2`. A packet capture therefore needs decryption, and Wireshark's dissector to read one stream among many interleaved ones. HTTP/3 (RFC 9114) runs over QUIC on UDP.

> **Exam trap.** HTTPS does not hide **who** talks to **which site**: IP addresses, ports, timing, volume and, without ECH, the SNI stay visible. It hides **what** is requested and returned.

<!-- section: key-points -->
## Key points

- Ethernet: MACs are local and spoofable, EtherType `0x0800`/`0x86DD`/`0x0806`; double 802.1Q tags = VLAN hopping. ARP: opcode 1 request, 2 reply; unsolicited replies and one IP with two MACs = ARP spoofing.
- IPv4: TTL hints at OS and distance, fragmentation fields for evasion, Protocol 1/6/17; spoofed private sources from outside. IPv6: Next Header chains extension headers, Hop Limit, no checksum, Neighbor Discovery instead of ARP.
- TCP flags: SYN flood, SYN scan, NULL, Xmas (FIN PSH URG), SYN+FIN invalid. UDP: 8-byte header, spoofable, reflection and amplification.
- ICMP: 8/0 echo, 3/3 port unreachable (UDP scan), 3/13 administratively prohibited, 5 redirect, 11 time exceeded; large echo payloads = tunneling.
- DNS: ID, flags, RCODE 3 NXDOMAIN; long labels and TXT = tunneling, NXDOMAIN bursts = DGA, low TTL and changing records = fast flux.
- SMTP envelope versus header From, Reply-To, Received; POP3 and IMAP cleartext credentials and failed logins.
- HTTP: method, URI, Host, User-Agent, Referer, status codes. HTTPS hides content but not addresses, SNI or volume. HTTP/2: binary frames, streams, HPACK, pseudo-headers, ALPN `h2`.