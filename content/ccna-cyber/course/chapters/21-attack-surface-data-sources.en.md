Security monitoring starts with two questions: where can an attacker get in, and which tools record what happens there? This chapter covers the difference between the attack surface and a vulnerability (topic 2.1) and the data each common security technology gives the analyst (topic 2.2): packet captures from tcpdump, flow records from NetFlow, logs from stateful and next-generation firewalls, application visibility and control, and web and email content filtering. Exam items show an extract and ask which technology produced it, or describe an investigation need and ask which source can answer it.

<!-- section: attack-surface-vulnerability | objectives: 2.1.1 -->
## Attack surface versus vulnerability

NIST SP 800-53 Rev. 5 defines the **attack surface** as "the set of points on the boundary of a system, a system component, or an environment where an attacker can try to enter, cause an effect on, or extract data from, that system, component, or environment." A **vulnerability** is a weakness in a system, its security procedures, its internal controls or its implementation that a threat source could exploit.

| | Attack surface | Vulnerability |
| --- | --- | --- |
| What it is | Every reachable entry point: the **sum** of the ways in | One specific **weakness** at one point |
| Exists without a flaw? | Yes: an open, fully patched SSH port is still part of the attack surface | No: it is the flaw itself (bug, misconfiguration, weak password, missing control) |
| Measured by | Counting exposed services, ports, interfaces, accounts, APIs, users, devices | Scanning and assessment, scored with CVSS (chapter 13) |
| Reduced by | Removing what is not needed: disable services, close ports, uninstall software, segment, restrict access | Fixing the weakness: patch, reconfigure, add a compensating control |

Categories of attack surface:

- **Network**: open ports and listening services, VPN gateways, exposed management interfaces, wireless networks.
- **Software**: applications, web forms, APIs, browser plug-ins, third-party libraries, firmware.
- **Human**: every employee who can be phished, called by a fake help desk or tricked into running a file (social engineering).
- **Physical**: unlocked offices, USB ports, unattended workstations, discarded media.
- **Cloud and supply chain**: public storage buckets, SaaS integrations, service providers with access to the network.

The relationship: a vulnerability is only exploitable if it sits on a reachable part of the attack surface. A critical flaw in a service that is disabled and firewalled is not on the attack surface; a perfectly patched web server is on it and may receive a new vulnerability tomorrow. That is why hardening (shrinking the surface) and patching (removing vulnerabilities) are two separate controls, and both are needed.

> **Exam trap.** Closing unused ports and removing unneeded software reduces the **attack surface**; applying a patch removes a **vulnerability** but leaves the attack surface unchanged (the service is still exposed).

> **Exam tip.** An "attack vector" (CVSS) is the path used to exploit one vulnerability (network, adjacent, local, physical); the attack surface is the whole set of points where such paths start.

<!-- section: tcpdump-netflow | objectives: 2.2.1 -->
## Data from tcpdump and NetFlow

**tcpdump** is a command-line packet capture tool based on libpcap. It provides **full packet data**: link, network and transport headers and, when asked, the payload. It can print packets live or write them to a PCAP file for later analysis in Wireshark.

```bash
# Capture 200 packets on eth0, no name resolution, only traffic to or from one host
sudo tcpdump -i eth0 -n -c 200 host 203.0.113.66
# Write raw packets to a file instead of printing them
sudo tcpdump -i eth0 -n -w incident.pcap tcp port 8443
# Read the file back and print each packet in hex and ASCII
tcpdump -n -r incident.pcap -X
```

| Option | Meaning (tcpdump manual) |
| --- | --- |
| `-i` | Interface to listen on (`any` captures on all regular interfaces) |
| `-n` | "Don't convert addresses (i.e., host addresses, port numbers, etc.) to names" |
| `-c` | "Exit after receiving or reading count packets" |
| `-w` / `-r` | Write raw packets to a file / read packets from a file |
| `-s` | Snapshot length; the default is 262144 bytes |
| `-X` / `-A` | Print the packet data in hex and ASCII / in ASCII |
| `-e` | Print the link-level header (MAC addresses) |
| `-v` | More verbose output (TTL, IP ID, total length...) |

Each printed TCP line follows the format `src > dst: Flags [tcpflags], seq ..., ack ..., win ..., options [...], length ...`. Flag characters: `S` SYN, `F` FIN, `P` PUSH, `R` RST, `U` URG, `.` ACK.

```text
10:42:17.302115 IP 10.1.5.23.49811 > 203.0.113.66.8443: Flags [S], seq 1738472910, win 64240, length 0
10:42:17.338402 IP 203.0.113.66.8443 > 10.1.5.23.49811: Flags [S.], seq 2245100, ack 1738472911, win 65160, length 0
10:42:17.338470 IP 10.1.5.23.49811 > 203.0.113.66.8443: Flags [.], ack 1, win 502, length 0
10:42:17.339012 IP 10.1.5.23.49811 > 203.0.113.66.8443: Flags [P.], seq 1:518, ack 1, win 502, length 517
```

The three-way handshake (`[S]`, `[S.]`, `[.]`) and the first data segment of 517 bytes are visible, with addresses, ports, sequence numbers and the payload length. With `-X`, the 517 bytes themselves would be shown.

**NetFlow** (Cisco, version 9 in RFC 3954; the IETF standard derived from it is IPFIX) summarizes traffic into **flow records**. RFC 3954 defines an IP flow as "a set of IP packets passing an Observation Point in the network during a certain time interval." Routers, switches and firewalls build the records and export them, typically over UDP, to a **collector**. Version 5 has a fixed format; version 9 and IPFIX use **templates** that describe which fields each record carries.

Typical fields of a flow record (NetFlow v9 field types): source and destination IPv4 address, source and destination Layer 4 port, protocol, type of service, input interface, bytes, packets, first and last switched timestamps, and the cumulative TCP flags seen in the flow. RFC 3954 flows are unidirectional, so one TCP connection gives one record per direction; collectors often stitch the pair into one line, as in this summary:

```text
Start     Duration  Proto  Src IP:Port          Dst IP:Port          Flags   Pkts   Bytes
10:42:17  00:41:53  TCP    10.1.5.23:49811      203.0.113.66:8443    .AP.SF  1874   1.9 M
```

| | tcpdump (full packet capture) | NetFlow (flow records) |
| --- | --- | --- |
| Contents | Every header field and the payload | Metadata of each conversation: tuple, counts, times, flags |
| Payload | Yes (unless encrypted) | No |
| Storage | Very large; kept hours or days | Small; kept weeks or months |
| Typical question answered | What exactly was sent? Which file, which command? | Who talked to whom, when, how long, how much? |

> **Exam trap.** NetFlow cannot show a URL path, a file name or a malware signature: it has no payload. If the investigation needs the content, the answer is a packet capture (tcpdump, Wireshark) or an application log.

<!-- section: firewall-data | objectives: 2.2.1 -->
## Data from stateful and next-generation firewalls

A **traditional stateful firewall** tracks the state of each connection (the 5-tuple and the TCP state) and allows return traffic automatically. Its logs give:

- Connection built and torn down, with the 5-tuple, the interfaces, the duration, the bytes transferred and the teardown reason.
- Permitted and denied connections with the rule (ACL) that matched.
- NAT translations: the real and the mapped address and port, essential to trace an outside connection back to an internal host.

Example from Cisco Secure Firewall ASA syslog (messages 302013 and 302014, built and teardown of a TCP connection; the address in parentheses is the mapped one after NAT):

```text
%ASA-6-302013: Built outbound TCP connection 48211 for outside:203.0.113.66/8443 (203.0.113.66/8443) to inside:10.1.5.23/49811 (198.51.100.7/49811)
%ASA-6-302014: Teardown TCP connection 48211 for outside:203.0.113.66/8443 to inside:10.1.5.23/49811 duration 0:41:53 bytes 1987442 TCP FINs
```

The stateful firewall sees Layers 3 and 4: it knows that 10.1.5.23 (translated to 198.51.100.7) talked to 203.0.113.66 on TCP 8443 for 42 minutes, but not which application ran on that port, which user was logged in, or what was transferred.

A **next-generation firewall (NGFW)** adds inspection up to the application layer, and its events carry that context. Cisco Secure Firewall Threat Defense, managed by Secure Firewall Management Center, reports connection, intrusion, file and malware, and security intelligence events:

| Data | Stateful firewall | NGFW |
| --- | --- | --- |
| 5-tuple, interfaces, bytes, duration, NAT | Yes | Yes |
| Application identified regardless of port | No | Yes (application visibility) |
| User identity (from directory or identity services) | No | Yes |
| URL and URL category, reputation | No | Yes |
| Intrusion (IPS) events with the matched rule | No | Yes |
| File type, file hash and malware disposition | No | Yes |
| Decrypted TLS content (when decryption policy applies) | No | Yes |

> **Exam tip.** If the extract names an **application, a user, a URL category, a file hash or an IPS rule**, it comes from an NGFW (or a dedicated proxy or IPS), not from a traditional stateful firewall.

<!-- section: avc-content-filtering | objectives: 2.2.1 -->
## Data from application visibility and control, web and email content filtering

**Application visibility and control (AVC)** identifies applications by inspecting the traffic itself rather than trusting the port number (Cisco's classification engine for this is NBAR2), then reports per-application usage and lets the administrator control it (prioritize, rate-limit or block). Its data: application name and category, bandwidth and packet counts per application, per user or per interface, and, on some platforms, performance metrics such as latency. It is exported as NetFlow or IPFIX records enriched with an application field. Security use: spotting an unsanctioned application (P2P file sharing, remote access tools, personal cloud storage) running over an allowed port such as 443.

**Web content filtering** (a secure web gateway or proxy such as Cisco Secure Web Appliance, or a DNS-layer service) sits between users and the web. Its logs give, for each request:

- Time, client IP and authenticated user.
- Full URL (domain, path, query string when the traffic is decrypted or plain HTTP), HTTP method, response code, bytes, user agent.
- URL category (news, gambling, malware, newly seen domains) and web reputation score.
- Action: allowed, blocked, warned, and the policy or category that decided.
- On some proxies, the downloaded file's hash and verdict when file reputation analysis is enabled (the Cisco Secure Web Appliance access log can carry a file SHA-256).

```text
2026-11-30 10:42:17 user=jdoe src=10.1.5.23 method=GET url=http://files.example.com/inv/invoice.zip code=200 bytes=1882004 category=Uncategorized reputation=low action=ALLOW
```

**Email content filtering** (a secure email gateway such as Cisco Secure Email Gateway) inspects messages in and out. Its logs give:

- Envelope and header data: sender IP and its reputation, MAIL FROM and RCPT TO, From, To, Subject, Message-ID.
- Authentication results: SPF, DKIM and DMARC verdicts.
- Attachments: file name, type, size, hash, and the antivirus or sandbox verdict.
- URLs found in the body and their reputation or rewrite, when URL filtering is enabled.
- Verdicts and actions: delivered, spam, quarantined, dropped, and DLP policy matches on outbound mail.

| Investigation need | Best data source |
| --- | --- |
| Exact bytes of a suspicious HTTP request | tcpdump / full packet capture |
| Which internal host exchanged the most data with an external IP last month | NetFlow |
| Which internal address hid behind the public address seen by a partner | Stateful firewall NAT and connection logs |
| Which user ran a P2P client over TCP 443 | NGFW or AVC (application identification) plus user identity |
| Which users visited a newly registered phishing domain | Web content filtering (proxy) logs |
| Who else received the message with the malicious attachment, and its hash | Email content filtering logs |

> **Exam trap.** Port numbers do not identify applications. A firewall log showing TCP 443 says "HTTPS port", while AVC or an NGFW may say "BitTorrent" or "remote desktop tool" for the same flow.

<!-- section: key-points -->
## Key points

- Attack surface = all reachable entry points (network, software, human, physical, cloud); vulnerability = one exploitable weakness. Hardening shrinks the surface, patching removes vulnerabilities.
- tcpdump: full packets and payload, live or to PCAP (`-w`, `-r`, `-n`, `-c`, `-X`); flag letters S, F, P, R, U and `.` for ACK.
- NetFlow / IPFIX: flow records (tuple, bytes, packets, times, TCP flags, interface), exported to a collector; no payload.
- Stateful firewall: Layer 3–4 connection, ACL and NAT logs. NGFW: adds application, user, URL, IPS, file and malware events.
- AVC: application identification and per-application usage, independent of ports.
- Web filtering: URL, category, reputation, user, action. Email filtering: sender, recipients, SPF/DKIM/DMARC, attachments and hashes, URLs, verdicts.
