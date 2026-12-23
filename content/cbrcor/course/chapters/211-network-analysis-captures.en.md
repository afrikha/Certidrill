Network evidence comes in three depths: logs say that a device noticed something, flow records say who exchanged how much with whom, and packet captures show the content. Each one is blind somewhere. Topic 2.22 asks you to describe the tools and their limitations, so you can choose one and know what it can miss. Topic 2.23 asks you to evaluate the artifacts and streams of a capture file: which stream matters, what it proves, and whether the capture is complete enough to be believed.

<!-- section: three-tool-families | objectives: 2.22.1 -->
## Three families of tools

| Family | Examples | Best for | Main limitations |
| --- | --- | --- | --- |
| Packet capture and protocol analysis | tcpdump, Wireshark, TShark, sensors with a packet buffer | Content of an exchange, commands, transferred files, proof that a request succeeded | Volume and storage, short retention, encrypted payload, one observation point, privacy |
| Traffic analysis (flow records) | NetFlow or IPFIX collectors, Cisco Secure Network Analytics | Who, when, how much, for weeks and across the network: scans, beacons, unusual uploads, scope | No payload, no user or process name in the basic record. Sampling: with 1 packet in 1,000, a short session usually leaves no record. Long sessions are cut into several records |
| Network log analysis | Firewall, proxy, DNS, VPN, DHCP and IDS logs, usually in a SIEM | Decisions (allowed, blocked), names, users, correlation, long history | Only what the device was configured to log, formats differ, normalization can lose or distort fields |

NIST SP 800-86 gives the working order. An IDS or a SIEM is normally the starting point. Firewall and router logs have little value alone and are used to correlate. Packet sniffers collect the most information, but give no indication of which packets are malicious, so they are best used to add detail to events that another source has already identified.

The active timeout of the exporter cuts the long sessions. With 1,800 seconds, the default of Cisco Flexible NetFlow, one long connection gives a new record every 30 minutes. Join the records that have the same addresses and ports, add their volumes, and don't take this rhythm for a beacon.

> **Exam tip.** Read the verb of the requirement. "Which hosts **contacted** this address last month?" is a flow or DNS log question. "What was **sent** in the session?" needs packets. "Was the connection **allowed**, and for which user?" is a firewall, proxy or VPN log question.

<!-- section: limitations | objectives: 2.22.1 -->
## Limitations that change the conclusion

| Limitation | Effect on the analysis | What to do |
| --- | --- | --- |
| Encryption (TLS, SSH, IPsec) | Only addresses, ports, sizes, timing and some handshake fields remain. Inside a tunnel, even the addresses are those of the tunnel | Observe where the traffic is decrypted (behind the VPN gateway, on the proxy, on the endpoint) |
| Observation point | Traffic between two hosts of the same segment never crosses the perimeter sensor | Capture closer to the host, export flows from the access layer |
| Address translation and proxies | One address may stand for hundreds of hosts | Join with NAT, proxy and DHCP logs for that exact time and source port |
| Asymmetric routing | The sensor sees one direction only, and may raise wrong alerts | Monitor both paths |
| Overload | A sensor, an oversubscribed SPAN destination port or a capture host drops packets. With SPAN, only the copy is lost: users notice nothing | Check the drop counters, filter, use a tap or faster storage |
| Receive SPAN | The packet is copied even if an input ACL then drops it | Don't conclude that a captured packet was forwarded |
| Unexpected ports | Tools that identify a service by its port misread it | Decode as another protocol, alert on protocol and port mismatches |
| Clocks | Events from two sources appear in the wrong order | Synchronize with NTP, compare in UTC |
| Privacy and law | A capture may hold passwords or message contents | Obtain approval, restrict the filter, limit access to the file |

Encryption removes more with each version. In TLS 1.2 and earlier, the server certificate crosses the network in clear. In TLS 1.3, every handshake message after the ServerHello is encrypted, certificate included. The server name (SNI) in the ClientHello stays readable, unless client and server use Encrypted Client Hello (RFC 9849, March 2026). DNS over HTTPS or over TLS hides the queries as well.

> **Exam trap.** "No alert" and "no record" are not evidence of absence. SP 800-86 warns analysts not to consider an activity benign because the security devices did not report it. First ask whether the tool could have seen it: position, sampling, retention, encryption.

<!-- section: capture-quality | objectives: 2.22.1, 2.23.1 -->
## Is this capture reliable?

Judge the file before its content. When tcpdump stops, it prints three counters:

```text
$ tcpdump -i eth1 -s 96 -w dmz.pcap
tcpdump: listening on eth1, link-type EN10MB (Ethernet), snapshot length 96 bytes
354634 packets captured
800000 packets received by filter
90732 packets dropped by kernel
```

- **Proves**: the capture host lacked buffer space and lost 90,732 packets. The `-s 96` option also cut each packet to 96 bytes, so most of the payload was never saved.
- **Does not prove**: packet loss on the network. Do not calculate an exact loss rate from the second line either: its meaning depends on the operating system.
- **Next**: capture again with a narrower filter, a larger buffer (`-B`) and the default snapshot length (262,144 bytes) if you need the content.

On a file you receive, `capinfos` (here version 4.2.2) answers the same questions:

```text
$ capinfos ws0423.pcap
Packet size limit:   file hdr: 65535 bytes
Number of packets:   34
Capture duration:    32.535900 seconds
First packet time:   2026-12-15 09:01:00.000000
Last packet time:    2026-12-15 09:01:32.535900
SHA256:              86dd43b9e87546fb89b68335440d90ce1b39344e227e8717670273d8113237f9
Strict time order:   True
```

(Some lines are omitted.) You learn whether packets were truncated, which period the file covers, and the hash to note before you work on a copy. An alert at 09:05 cannot be confirmed or excluded with this file.

Inside the capture, Wireshark flags TCP anomalies. Combine them to separate a network problem from a capture problem:

| Observation | Usual reading |
| --- | --- |
| `[TCP Previous segment not captured]`, then `[TCP Retransmission]` or `[TCP Out-Of-Order]` with the missing data | The network lost or reordered a segment, and the data arrived later |
| `[TCP Previous segment not captured]` with `[TCP ACKed unseen segment]` | The receiver acknowledged data that is absent from the file: the **capture** missed it. The second flag isn't always shown: compare the Ack value with the missing range |
| Bad checksums, only in packets sent by the capture host | Normal: the network card computes the checksum after the capture point |
| `[TCP ZeroWindow]` | The receiver is full: usually a performance problem on that host |
| Repeated SYN with no answer | Filtered or unreachable |
| `tcp.completeness == 7` | SYN, SYN-ACK and ACK only: a connection was opened, but no data was seen |

> **Exam trap.** Expert Information is a hint, not a verdict. Wireshark's guide says that its presence does not necessarily indicate a problem, and its absence does not mean that everything is fine.

<!-- section: artifacts | objectives: 2.23.1 -->
## Artifacts, and who controls them

An artifact is worth as much as the party that wrote it. Rank your evidence accordingly.

| Artifact | What it gives | Caution |
| --- | --- | --- |
| Source address of a completed TCP session that exchanged data | A host that really received the replies | May be a proxy, NAT or relay. In UDP and ICMP, the source is easy to spoof. A DNS server that accepts recursive queries from any address can be used as a reflector: the source of the repeated queries is the victim. Large answers that nobody requested come from such reflectors, not from the attacker's host |
| MAC address | The neighbor on the local link | After a router, it is the router's address, not the remote host's |
| ARP replies | Which MAC address claims an IP address | One MAC address that claims the gateway's address and a host's address, without any request: ARP cache poisoning |
| DNS query and answer | The name requested, and its address at that moment | The answer may change within hours; a cached name gives no query |
| HTTP `Host`, `User-Agent`, `Content-Type` | Destination name, declared client, declared type | Written by the client or the server: can be false |
| Forwarded address (`Forwarded` field, RFC 7239) | The host that connected to a proxy | Trust only the entry added by your own proxy; the sender can invent those before it |
| First bytes of a body | The real file type (`MZ`, `PK`, `%PDF`) | Prevails over the declared type and the extension |
| TLS server name | The destination requested by the client | Declared by the client; may be missing or hidden |
| HTTP status code and size of the response | Whether the request seems to have worked | Some applications return 200 with an error page: read the body |
| Direction, volume, rhythm | Upload or download, person or automatic process | Shows a behavior, not a content |

This extract of the same file, displayed by TShark (some packets omitted), contains two contradictions:

```text
 6   0.062700   10.10.4.23 → 203.0.113.80 HTTP 147 GET /img/banner.jpg HTTP/1.1
 7   0.104700 203.0.113.80 → 10.10.4.23   TCP 1514 HTTP/1.1 200 OK  [TCP segment of a reassembled PDU]
10   0.106500 203.0.113.80 → 10.10.4.23   TCP 1514 80 → 50211 [ACK] Seq=2921 Ack=94 Win=64240 Len=1460 [TCP segment of a reassembled PDU]
11   0.108100   10.10.4.23 → 203.0.113.80 TCP 54 [TCP ACKed unseen segment] 50211 → 80 [ACK] Seq=94 Ack=5841 Win=64240 Len=0
12   0.108300 203.0.113.80 → 10.10.4.23   TCP 1514 [TCP Previous segment not captured] 80 → 50211 [ACK] Seq=5841 Ack=94 Win=64240 Len=1460

Follow TCP stream 0, server to client (start)
HTTP/1.1 200 OK
Server: nginx
Content-Type: image/jpeg
Content-Length: 9216

MZ..............
```

The server declares a JPEG image, but the body begins with `MZ`, the signature of a Windows executable. The second contradiction concerns the capture. Packet 10 ends at byte 4380 (2921 + 1460 − 1), packet 11 acknowledges everything before 5841, and packet 12 starts at 5841. The 1,460 bytes in between reached the workstation, but not the file.

**Consequence**: a file exported from this capture is incomplete, and its hash will match nothing in threat intelligence. Take the original from the endpoint, or from a proxy that stores objects.

> **Exam trap.** "The hash is unknown, so the file is harmless" is wrong twice here: an unknown hash is never a clean verdict, and this hash is the hash of a damaged copy.

<!-- section: streams | objectives: 2.23.1 -->
## Evaluating streams

A capture may contain thousands of conversations. Reduce it in this order:

1. **Statistics, Protocol Hierarchy**: which protocols are present, and which should not be?
2. **Statistics, Conversations**: sort by duration, bytes and start time. Note the pairs that are new, long, regular or mostly outgoing.
3. **Filter** on the indicator or the host, and check who sent the first SYN.
4. **Follow the stream** (`tcp.stream eq 1`): read the request **and** the response.
5. **Correlate** the streams of the same host in time: name resolution, download, new connection.
6. **Extract and hash** the objects, then confirm on the endpoint.

```text
$ tshark -r ws0423.pcap -q -z follow,tcp,ascii,1
Follow: tcp,ascii
Filter: tcp.stream eq 1
Node 0: 10.10.4.23:50212
Node 1: 198.51.100.44:443
	7
whoami

15
example\p.tran

	9
hostname

8
WS-0423
```

TShark indents the data of Node 1. Read it line by line:

- The workstation opened the connection (Node 0, client port 50212), but the **external server sends the commands** and the workstation answers. The roles are inverted compared with normal browsing: this is an interactive remote shell.
- The port is 443, but the text is readable: this is not TLS. A rule that allows "HTTPS" by port number let it pass.
- In the full capture, 4 to 7 seconds separate an answer from the next command. The irregular rhythm suggests a person, not a script.

**It proves** that commands were executed on WS-0423 as `example\p.tran`, and that the results left the network. **It does not prove** which process did it, that the user took part, or that the file downloaded 21 seconds earlier is the cause: succession in time is a hypothesis. **Next**: isolate the workstation without switching it off, collect its memory, find in the EDR the process that owned local port 50212, and search flow records and firewall logs for every host that contacted 198.51.100.44 or 203.0.113.80.

One activity can use several streams. FTP, for example, has one connection for the commands and another for the data: the file is not in the stream that shows `STOR`.

Typical streams and their evaluation:

| Stream | Evaluation |
| --- | --- |
| Injection attempt followed by a 403 or a generic error | Attempt; no sign of success in this stream |
| Same attempt followed by a 200 with database rows in the body | Success: data left the application |
| Short TLS sessions of similar size, at a constant interval | Automatic process, possible beacon; identify it on the endpoint |
| Long DNS names, never repeated, under one domain | Possible tunnel or data transfer in DNS |
| Large outgoing stream to a storage service after hours | Possible exfiltration or a planned backup; ask the owner of the data |

> **Exam trap.** An attack in a request is only an attempt. The answer that says "the server is compromised" needs a response, a new outgoing connection or endpoint evidence. If the capture holds one direction only, the correct conclusion is "undetermined"; the acknowledgment numbers of the visible side still give the volume that it received.

<!-- section: key-points -->
## Key points

- Logs show decisions and names, flows show relations and volumes over time, packets show content. Start from the alert, scope with flows and logs, prove with packets.
- Encryption, observation point, NAT, asymmetric routing, overload, unexpected ports and wrong clocks all limit what a tool sees. No record does not mean no activity.
- TLS 1.3 hides the certificate; the server name stays visible unless Encrypted Client Hello is used.
- "Dropped by kernel" is a loss on the capture host. `ACKed unseen segment` with `Previous segment not captured` means that the capture missed data, not the receiver.
- Trust first bytes over `Content-Type`, extension and port. Names and user agents are declared by one party.
- In a stream, find who opened the connection, who gives the orders, what the response says, and whether protocol and port agree.
- An incomplete capture gives an incomplete file and a useless hash: get the original from the endpoint.
