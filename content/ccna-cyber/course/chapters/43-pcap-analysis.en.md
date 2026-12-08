A PCAP file is the most complete evidence a network can give: every packet that crossed the capture point, headers and payload, with a timestamp. This chapter covers two exam topics: extracting a file from a TCP stream with Wireshark (4.6), and identifying the key elements of an intrusion in a PCAP: source and destination addresses, source and destination ports, protocols and payloads (4.7). Exam items show a Wireshark packet list, a stream or a few decoded packets and ask who attacked whom, on which service, with what, and how to get the transferred file out of the capture.

<!-- section: wireshark-triage | objectives: 4.7.1, 4.7.2, 4.7.3, 4.7.4, 4.7.5 -->
## Triage of a PCAP in Wireshark

Wireshark shows a capture in three panes: the **packet list** (one line per packet: No., Time, Source, Destination, Protocol, Length, Info), the **packet details** (the decoded headers, layer by layer) and the **packet bytes** (hexadecimal and ASCII). Before reading packets one by one, an analyst gets an overview from the Statistics menu:

| Wireshark feature | What it answers |
| --- | --- |
| Statistics → Protocol Hierarchy | Which protocols are present and in what proportion (an unexpected protocol stands out) |
| Statistics → Conversations | Which pairs of hosts or of address and port talked, with packets, bytes and duration: the largest or longest conversations first |
| Statistics → Endpoints | Every address seen, with its traffic volume |
| Analyze → Follow → TCP Stream | The application data of one connection, reassembled in order |
| File → Export Objects | The files carried by supported protocols |

Display filters then narrow the list. The Wireshark User's Guide gives the operators: `==` (or `eq`), `!=` (or `ne`), `and` (`&&`), `or` (`||`), `not` (`!`), `contains`, `matches` (a Perl-compatible regular expression) and set membership with `in`, for example `tcp.port in {80, 443, 8080}`.

| Element of the intrusion | Display filter examples |
| --- | --- |
| Source or destination address | `ip.src == 203.0.113.45`, `ip.dst == 10.1.8.22`, `ip.addr == 10.1.8.22` (either direction), `ipv6.addr == 2001:db8::15` |
| Source or destination port | `tcp.srcport == 50122`, `tcp.dstport == 445`, `udp.port == 53`, `tcp.port in {80, 443, 8080}` |
| Protocol | `http`, `dns`, `smb2`, `tls`, `icmp`, `arp`, `http.request.method == "POST"` |
| Connection attempts | `tcp.flags.syn == 1 and tcp.flags.ack == 0` (SYN only: who initiates), `tcp.flags.reset == 1` |
| Payload content | `frame contains "powershell"`, `http.request.uri contains "../"`, `http.user_agent matches "(?i)curl"` |
| One connection | `tcp.stream eq 7` (the filter that Follow TCP Stream applies) |

> **Exam trap.** `ip.addr == 10.1.8.22` matches packets **to or from** the address. To isolate what the host sent, use `ip.src`. And since Wireshark 3.6, `!=` means "all not equal", so `ip.addr != 10.1.8.22` correctly removes every packet that involves the host.

<!-- section: extract-files | objectives: 4.6.1 -->
## Extracting files from a TCP stream

An analyst extracts a file from a capture to hash it, compare it with threat intelligence or send it to a sandbox. Wireshark offers two methods.

**Method 1: File → Export Objects.** Wireshark lists the objects it reassembled for the chosen protocol; the File menu entry covers "DICOM, FTP-DATA, HTTP, IMF, SMB, or TFTP objects". The list shows Packet (the packet in which the object was found), Hostname, Content Type, Size and Filename; a text filter narrows it, **Save** writes the selected object and **Save All** writes all objects, including those the text filter hides. With HTTP, "you can export HTML documents, images, executables, and any other files"; IMF exports email messages (the attachments stay encoded inside the message and must be decoded).

**Method 2: Follow TCP Stream and save the raw data.** For a protocol that Export Objects does not support (or to see exactly what crossed the wire):

1. Select a packet of the connection and choose **Analyze → Follow → TCP Stream**. Wireshark applies a display filter for that stream and shows its data: client-to-server in red, server-to-client in blue (default theme).
2. In the direction selector, choose only the direction that carried the file (for a download, server to client), not "Entire conversation", or the client's requests are mixed into the file.
3. Set **Show data as** to **Raw** (other formats: ASCII, C Arrays, EBCDIC, HEX Dump, UTF-8, UTF-16, YAML).
4. **Save as**: in Raw, the result is a binary file without added line separators.
5. Remove what is not the file: in an HTTP download, the response headers precede the body, so the file starts after the blank line that ends the headers (look for its magic bytes, for example `MZ` for a Windows executable).

```text
Wireshark packet list, filter: ip.addr == 10.1.8.22 and tcp.port == 80
No.  Time      Source        Destination   Protocol  Length  Info
1    0.000000  10.1.8.22     203.0.113.80  TCP       58      50122 → 80 [SYN] Seq=0 Win=64240 Len=0 MSS=1460
2    0.041220  203.0.113.80  10.1.8.22     TCP       60      80 → 50122 [SYN, ACK] Seq=0 Ack=1 Win=65535 Len=0 MSS=1460
3    0.041301  10.1.8.22     203.0.113.80  TCP       54      50122 → 80 [ACK] Seq=1 Ack=1 Win=262656 Len=0
4    0.041733  10.1.8.22     203.0.113.80  HTTP      412     GET /docs/invoice_8841.zip HTTP/1.1
5    0.083410  203.0.113.80  10.1.8.22     TCP       1514    80 → 50122 [ACK] Seq=1 Ack=359 Len=1460 [TCP segment of a reassembled PDU]
212  0.918004  203.0.113.80  10.1.8.22     HTTP      1102    HTTP/1.1 200 OK  (application/zip)
```

The HTTP object appears in File → Export Objects → HTTP with the filename `invoice_8841.zip`, the hostname from the `Host` header and the content type `application/zip`. The Packet column shows 212: the last segment, where Wireshark finished reassembling the response.

The same export works from the command line with TShark, and the extracted file is hashed before anything else:

```bash
# Export every HTTP object of the capture into the folder extracted/
tshark -r incident.pcap --export-objects http,extracted
# Hash the file to look it up in threat intelligence
sha256sum extracted/invoice_8841.zip
```

Rules that the exam expects an analyst to follow:

- Work on a **copy** of the PCAP, and record the hash of the original for the chain of custody.
- Never open or run the extracted file on the analysis workstation: hash it, then analyse it in an isolated sandbox.
- **Encrypted streams** (HTTPS, SMB 3 encryption) give no usable object: Export Objects stays empty and Follow TCP Stream shows ciphertext. Decryption needs the session keys (for TLS, a key log file configured in Wireshark's TLS protocol preferences).
- Incomplete captures (missing segments, `[TCP Previous segment not captured]`) give corrupted files: the hash will not match the original.

> **Exam trap.** Follow TCP Stream shows the stream; it does not create a file until you save it, and the "ASCII" view of a binary file is not the file. Saving in ASCII or with both directions produces a corrupted copy: use Raw and one direction, or Export Objects.

<!-- section: addresses | objectives: 4.7.1, 4.7.2 -->
## Source and destination addresses

The addresses tell who attacked whom, but only after three checks.

**Who initiated.** In TCP, the client sends the first SYN; its address is the source of the connection even when the packet on screen is a reply. In packet 2 above, the source is 203.0.113.80, yet the connection was initiated by 10.1.8.22: the internal host fetched the file, it was not attacked from outside.

**Where the capture was taken.** Behind NAT, a capture on the inside interface shows private addresses (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16), a capture on the outside shows the translated public address. To name the internal host from an outside capture, the analyst needs the NAT log for that time and port.

**Whether the address can be trusted.** A source address in a UDP or ICMP packet can be spoofed, which is why floods and reflection attacks use them. A TCP connection that completed the three-way handshake and exchanged data proves that the source could receive the replies: the address is real, or at least a host the attacker controls (a proxy, a VPN, a Tor exit, another compromised machine). Attribution needs more than one IP address.

| Pattern in the PCAP | Likely meaning |
| --- | --- |
| One source, many destinations, same port | Horizontal scan or worm propagation |
| Many sources, one destination | Distributed denial of service, or many clients of a popular service |
| Internal source to a rare external destination at regular intervals | Beaconing to command and control |
| Destination is a broadcast or multicast address | Discovery traffic (ARP, DHCP, LLMNR, mDNS), not a targeted connection |
| Source in a private range arriving on the internet-facing interface | Spoofed or misrouted traffic, which ingress filtering should drop |

<!-- section: ports | objectives: 4.7.3, 4.7.4 -->
## Source and destination ports

The destination port of the first SYN identifies the **service targeted**; the source port of a client is **ephemeral** and changes with every connection. RFC 6335 divides the port space into System Ports (0–1023), User Ports (1024–49151) and Dynamic and/or Private Ports (49152–65535); operating systems pick ephemeral ports from a dynamic range (Windows uses 49152–65535 by default, Linux usually 32768–60999).

```text
No.  Time      Source        Destination  Protocol  Length  Info
14   2.100311  203.0.113.45  10.20.1.10   TCP       60      41022 → 22 [SYN] Seq=0 Win=1024 Len=0 MSS=1460
15   2.100355  203.0.113.45  10.20.1.10   TCP       60      41022 → 23 [SYN] Seq=0 Win=1024 Len=0 MSS=1460
16   2.100398  203.0.113.45  10.20.1.10   TCP       60      41022 → 445 [SYN] Seq=0 Win=1024 Len=0 MSS=1460
17   2.100902  10.20.1.10    203.0.113.45 TCP       60      22 → 41022 [SYN, ACK] Seq=0 Ack=1 Win=64240 Len=0 MSS=1460
18   2.100917  10.20.1.10    203.0.113.45 TCP       54      23 → 41022 [RST, ACK] Seq=1 Ack=1 Win=0 Len=0
19   2.101004  203.0.113.45  10.20.1.10   TCP       54      41022 → 22 [RST] Seq=1 Win=0 Len=0
```

One source, a fixed source port, consecutive SYNs to many destination ports within microseconds: a port scan. The answers reveal the state of each port: SYN/ACK means open (22), RST/ACK means closed (23), no answer means filtered (445, probably dropped by a firewall). The scanner answers the SYN/ACK with RST instead of ACK, so the connection is never completed: a half-open (SYN) scan.

| Port clue | What to suspect |
| --- | --- |
| Destination port of a well-known service (22, 3389, 445, 1433) from the internet | Brute force or exploitation of that service |
| Internal client connecting **out** to an unusual high port | Command and control or a reverse shell (the victim calls the attacker) |
| Connections **to** a high port on a workstation from outside | A backdoor listening on the host |
| Well-known destination port but a protocol that does not match (non-TLS data on 443, non-DNS on 53) | Tunneling or a covert channel |
| Source port below 1024 on a client connection | Unusual for a normal client; crafted packets or a server-initiated protocol |

> **Exam trap.** The port is a convention, not a proof. Port 443 says "probably HTTPS"; the protocol dissected in the packet details says what it really is.

<!-- section: protocols-payloads | objectives: 4.7.5, 4.7.6 -->
## Protocols and payloads

**Protocols.** Wireshark names the protocol from the port and from heuristics on the content. The Protocol column therefore shows `TCP` for a connection on a port it cannot decode, and **Decode As** forces a dissector (for example HTTP on port 8081). Points to check:

- The protocol fits the port and the hosts' roles (SMB between two workstations, or RDP from the internet, is suspicious).
- Protocols that should not exist in the segment (Telnet, TFTP, IRC, cleartext FTP) or that carry hidden data (very long DNS names or TXT records, ICMP echo with large varying payloads).
- Malformed packets: `[Malformed Packet]` in the Info column can mean an exploit attempt that violates the protocol.

**Payloads.** The payload is what the attack delivers: the exploit string, the command, the file or the stolen data. It is read in the packet bytes pane or in Follow TCP Stream, and searched with `frame contains`.

```text
Follow TCP Stream (tcp.stream eq 3), client to server
GET /catalog/item.php?id=7%27%20UNION%20SELECT%20username,password%20FROM%20users--%20 HTTP/1.1
Host: shop.example.com
User-Agent: sqlmap/1.8
Accept: */*
```

The URL-decoded query is `id=7' UNION SELECT username,password FROM users-- `: a SQL injection attempt against the web server, from a tool that announces itself in the User-Agent. The next question is the response: a `200 OK` with table rows in the body means the attack worked; an error page or a `403` means it did not.

| Payload clue | Interpretation |
| --- | --- |
| `MZ` (`4D 5A`) at the start of a body | Windows executable |
| `PK` (`50 4B 03 04`) | ZIP archive (also DOCX, XLSX, JAR) |
| `%PDF` (`25 50 44 46`) | PDF document |
| `7F 45 4C 46` (`.ELF`) | Linux executable |
| Long Base64 strings, `powershell -enc` | Encoded commands or staged payloads |
| `%27`, `%3C`, `..%2F` in a URI | URL-encoded quote, `<` or `../`: injection or traversal attempts |
| Repeated identical small payloads at fixed intervals | Beacon heartbeat |

> **Exam tip.** To identify the key elements of an intrusion, answer in order: **who** (source and destination addresses, initiator), **what service** (destination port), **how** (protocol actually spoken) and **what** (payload). The payload decides whether it is an attack; the response decides whether it succeeded.

<!-- section: key-points -->
## Key points

- Triage with Statistics → Protocol Hierarchy, Conversations and Endpoints, then display filters: `ip.src`, `ip.dst`, `ip.addr`, `tcp.srcport`, `tcp.dstport`, `tcp.flags.syn`, `frame contains`, `tcp.stream eq N`.
- Extract files with File → Export Objects (DICOM, FTP-DATA, HTTP, IMF, SMB, TFTP) or with Follow TCP Stream, one direction, Show data as Raw, Save as, then strip protocol headers. Hash the file; never run it outside a sandbox; encrypted streams need keys.
- Addresses: the SYN sender is the initiator; capture point and NAT change what is seen; TCP with a completed handshake is hard to spoof, UDP and ICMP are not.
- Ports: destination port = targeted service; source port = ephemeral (dynamic range 49152–65535); SYN/ACK open, RST closed, silence filtered.
- Protocol: check that what is spoken matches the port. Payload: exploit strings, commands, magic bytes, encoded data; the server's response tells whether the attack succeeded.