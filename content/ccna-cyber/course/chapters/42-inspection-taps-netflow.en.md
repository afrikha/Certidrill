What a security device can tell you depends on how deep it looks into each packet and on whether traffic passes through it or only a copy reaches it. This chapter compares packet filtering, stateful inspection and deep packet inspection (4.3), inline interrogation and tap monitoring (4.4), and tap data with NetFlow transactional data (4.5). Exam items describe a device, a deployment or a data extract and ask what it can see, what it can stop, or which data source answers the question.

<!-- section: filtering-stateful-dpi | objectives: 4.3.1 -->
## Packet filtering, stateful inspection and deep packet inspection

NIST SP 800-41 Rev. 1 (Guidelines on Firewalls and Firewall Policy) describes the three levels of inspection that the exam compares.

**Packet filtering (stateless).** Each packet is judged on its own against a ruleset, with no memory of earlier packets. SP 800-41 describes these devices as "stateless inspection firewalls" that "do not keep track of the state of each flow of traffic", and adds that "packet filters are not concerned about the content of packets". The fields used are the source and destination IP addresses, the protocol (TCP, UDP, ICMP), possibly the source and destination ports, and the interface and direction. "The most common example of a pure packet filtering device is a network router that employs access control lists."

**Stateful inspection.** The firewall "keeps track of each connection in a state table", with typically the source and destination addresses, the ports and the connection state. Return traffic is allowed because it matches an entry, and a packet that "deviate[s] from the expected state" is dropped. For TCP, the state follows the handshake, the data exchange and the teardown; many firewalls also check sequence numbers. UDP has no connection, so the firewall tracks only addresses and ports and removes the entry after a timeout: "a DNS response from an external source would be permitted to pass only if the firewall had previously seen a corresponding DNS query from an internal source."

**Deep packet inspection (DPI).** SP 800-41 calls it stateful protocol analysis: "A newer trend in stateful inspection is the addition of a stateful protocol analysis capability, referred to by some vendors as deep packet inspection." An inspection engine reads the application layer and compares it with profiles of normal protocol behaviour. It can tell whether an email carries an executable attachment or an instant-messaging application is tunnelled over port 80, block the FTP `put` command, or flag a 1,000-character user name. Next-generation firewalls and IPS engines build on this to identify applications regardless of port, match intrusion signatures and inspect files.

| Criterion | Packet filter | Stateful firewall | Deep packet inspection |
| --- | --- | --- | --- |
| Layers examined | 3 and 4 headers | 3 and 4 headers plus connection state | 3 to 7, including the payload |
| Memory between packets | None | State table (5-tuple, TCP state, NAT) | State table plus application session state |
| Return traffic | Needs an explicit rule (or a flag check) | Allowed automatically when it matches a state entry | Same as stateful |
| Spoofed "established" packet (ACK without handshake) | Can pass if the rule only checks flags | Dropped: no matching entry | Dropped |
| Application on a non-standard port | Invisible: only the port number is known | Invisible | Identified from the content |
| Malicious content (exploit string, malware file) | Not detected | Not detected | Detected if the traffic is readable |
| Performance cost | Lowest | Low (state lookups, memory per connection) | Highest: reassembly and parsing of every session |
| Typical device | Router ACL | Classic firewall | NGFW, IPS, application firewall, proxy |

The difference shows in a classic test case: an outside host sends a TCP segment with only the ACK flag set to an internal server, without any earlier handshake.

```text
Time      Src IP:Port            Dst IP:Port          Flags  Result
11:02:41  203.0.113.50:44120     10.10.20.15:3389     [.]    ?
```

- A stateless filter that allows inbound packets of "established" sessions by checking the ACK flag lets it through (on IOS ACLs, the `established` keyword matches any TCP packet with the ACK or RST bit set). This is how ACK scans map stateless filters.
- A stateful firewall finds no state entry for 203.0.113.50:44120 to 10.10.20.15:3389 and drops it.

**What DPI cannot do.** DPI reads the payload only when it is readable. TLS, VPN tunnels and other encryption hide it: the device then sees only headers, the TLS handshake metadata (such as the server name in the ClientHello) and traffic patterns, unless a decryption policy terminates and re-encrypts the session. DPI must also reassemble fragments and TCP segments, or a malicious string split across segments evades matching.

> **Exam trap.** Stateful does not mean "application aware". A stateful firewall knows that a TCP session on port 443 is established and legitimate at Layer 4; only DPI can tell that the session carries SSH or a file-sharing application instead of HTTPS.

> **Exam tip.** Match the clue to the level: "ACL, addresses and ports, each packet independently" is packet filtering; "state table, return traffic, handshake" is stateful; "application, payload, file, signature, protocol anomaly" is deep packet inspection.

<!-- section: inline-vs-tap | objectives: 4.4.1 -->
## Inline traffic interrogation versus taps and traffic monitoring

NIST SP 800-94 (Guide to Intrusion Detection and Prevention Systems) defines the two ways a network sensor is deployed:

- **Inline**: "An inline sensor is deployed so that the network traffic it is monitoring must pass through it, much like the traffic flow associated with a firewall." The "primary motivation for deploying IDPS sensors inline is to enable them to stop attacks by blocking network traffic." This is **inline traffic interrogation**, the IPS mode.
- **Passive**: "A passive sensor is deployed so that it monitors a copy of the actual network traffic; no traffic actually passes through the sensor." This is **traffic monitoring**, the IDS mode.

A passive sensor gets its copy in one of three ways (SP 800-94):

| Method | How it works | Limits named by SP 800-94 |
| --- | --- | --- |
| Spanning port (SPAN, port mirroring) | A switch port that receives a copy of the traffic of other ports or VLANs | A configuration mistake can hide traffic; "when a switch is under heavy loads, its spanning port might not be able to see all traffic, or spanning might be temporarily disabled"; many switches have only one |
| Network tap | "A direct connection between a sensor and the physical network media itself, such as a fiber optic cable", providing "a copy of all network traffic being carried by the media" | Installing it causes downtime; it must be bought as an add-on |
| IDS load balancer | Aggregates copies from SPAN ports or taps and distributes them to several sensors by rules (all traffic to every sensor, split by volume, or split by address or protocol) | Splitting traffic can reduce detection accuracy when steps of one attack reach different sensors |

**What each mode can do.** SP 800-94 is explicit: "most techniques for having a sensor prevent intrusions require that the sensor be deployed in inline mode", and organizations "should deploy sensors inline if prevention methods will be used and passive if they will not." A passive sensor can only try to disrupt a TCP connection by sending resets to both endpoints ("session sniping"), which often arrives too late and does not work for UDP or ICMP. Inline sensors can drop or reject packets, throttle bandwidth and alter malicious content.

| Criterion | Inline interrogation (IPS) | Tap or SPAN monitoring (IDS) |
| --- | --- | --- |
| Traffic path | Through the device | Copy only; the original goes on untouched |
| Can block the triggering packet | Yes, before delivery | No; at best a TCP reset or a request to another device after the fact |
| Effect of a device failure | Can cut the link, unless it fails open (bypass) | No effect on production traffic |
| Latency added | Yes: every packet waits for inspection | None |
| Effect of a false positive | Legitimate traffic is blocked | An unnecessary alert only |
| Effect of overload | Drops or delays traffic (or passes it uninspected if set to fail open) | Missed packets, so missed detections |

**Fail-open and fail-closed.** An inline device that fails can either pass traffic uninspected (fail-open: availability preserved, security lost) or stop it (fail-closed: security preserved, availability lost). The choice depends on which property of the CIA triad matters more for that link.

**SPAN or tap.** A tap copies everything on the medium, independently of the switch's load or configuration. A SPAN port needs only configuration, but may miss traffic under load, and mirroring busy full-duplex ports (both directions at once) onto one destination port can exceed its bandwidth.

> **Exam trap.** "Passive" and "tap" do not mean blind to attacks: an IDS on a tap detects as much as an IPS with the same rules. The difference is the **response**: only the inline device can stop the packet that triggered the alert.

> **Exam tip.** If the requirement is "must not add latency or a point of failure", choose a tap or SPAN with an IDS. If it is "must drop the attack before it reaches the server", choose inline interrogation.

<!-- section: tap-data-vs-netflow | objectives: 4.5.1 -->
## Tap and monitoring data compared with NetFlow transactional data

A tap or SPAN port delivers **packets**: every header and the payload, which a sensor or capture system (tcpdump, Wireshark, full packet capture) turns into PCAP files, IDS alerts or protocol logs. NetFlow delivers **transactions**: one record per flow, built by the router, switch or firewall itself, with no payload.

RFC 3954 (NetFlow version 9) defines a flow as "a unidirectional sequence of packets with some common properties that pass through a network device". A flow record carries the key fields (addresses, ports, protocol, type of service, input interface) and counters: bytes (`IN_BYTES`), packets (`IN_PKTS`), the times of the first and last packet (`FIRST_SWITCHED`, `LAST_SWITCHED`) and `TCP_FLAGS`, "cumulative of all the TCP flags seen in this Flow". A record is exported when the flow ends (a FIN or RST is seen), when it has been inactive for a timeout, regularly for long-lived flows, or earlier under memory constraints. Export uses UDP by default, to a collector.

| Characteristic | Tap or monitoring data (full packets) | NetFlow transactional data |
| --- | --- | --- |
| Unit | Packet | Flow record (one direction of a conversation) |
| Payload | Yes, unless encrypted | None |
| Header detail | Every field of every packet (TTL, IP ID, sequence numbers, options, flags per packet) | Key fields and totals; TCP flags OR-ed together for the whole flow |
| Collection point | Where a tap or SPAN exists | Any NetFlow-capable router, switch or firewall, so wide coverage |
| Storage | Very large: hours or days on busy links | Small: weeks or months |
| Granularity in time | Microsecond timestamps per packet | Start and end of the flow; long flows split into several records |
| Sampling | Normally every packet (drops under overload) | Can be sampled (one packet in N), which misses short flows |
| Encrypted traffic | Headers and TLS handshake only | Same metadata as for clear traffic |
| Best questions answered | What was sent? Which file, command, URL, exploit? Can the file be extracted? | Who talked to whom, when, how long, how much, how often? |

Reading a NetFlow extract for an incident:

```text
Start     Dur(s)  Proto  Src IP:Port            Dst IP:Port            Flags   Pkts    Bytes
02:14:09  0.0     TCP    10.30.4.18:51544       198.51.100.80:445      ....S.  1       52
02:14:09  0.0     TCP    198.51.100.80:445      10.30.4.18:51544       .A.R..  1       40
02:15:22  1874    TCP    10.30.4.18:51602       203.0.113.25:443       .AP.SF  438210  612 M
02:15:22  1874    TCP    203.0.113.25:443       10.30.4.18:51602       .AP.SF  214566  11.4 M
```

The first pair is one rejected connection attempt: two records, one per direction, the SYN alone in one direction and RST with ACK in the other. The second pair is a 31-minute session in which the internal host sent 612 MB and received 11.4 MB, mostly acknowledgements: the direction and volume suggest exfiltration. NetFlow proves the transfer happened and how big it was; it cannot show what the files were. Only a packet capture taken at that moment (and decrypted) could.

> **Exam trap.** Flags in a flow record are a summary. `.AP.SF` says that SYN, ACK, PSH and FIN appeared somewhere in the flow, not in which packet or in which order. To read the handshake packet by packet you need the capture.

> **Exam trap.** NetFlow version 9 records are unidirectional: one conversation normally produces two records. Adding both directions is needed to compute a ratio of bytes out to bytes in.

<!-- section: key-points -->
## Key points

- Packet filter (stateless): each packet alone, Layers 3 and 4, no content; router ACLs. Stateful: state table, return traffic, drops packets that do not match a connection. DPI (stateful protocol analysis): application layer and payload, identifies applications and malicious content, costs the most, blind to encrypted content without decryption.
- Inline sensor (IPS): traffic passes through it, can block, adds latency and a failure point (fail-open or fail-closed). Passive sensor (IDS): sees a copy from a tap, a SPAN port or an IDS load balancer, cannot block (TCP resets at best), no impact on traffic.
- SPAN: cheap and present, but may miss traffic under load or when misconfigured. Tap: copy of everything on the medium, needs installation downtime and hardware.
- Tap data: full packets with payload, huge storage, answers "what". NetFlow: unidirectional flow records (addresses, ports, protocol, bytes, packets, times, cumulative TCP flags), no payload, small, wide coverage, answers "who, when, how much".