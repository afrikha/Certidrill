The same network that a SOC monitors is also full of technologies that hide what the analyst wants to see: address translation, tunnels, encryption, anonymity networks, load balancers. And the data that does reach the SOC comes in different shapes, from complete packets down to a single alert line. This chapter covers both exam topics: the impact of these technologies on data visibility (2.3) and the uses of the six data types of security monitoring (2.4): full packet capture, session data, transaction data, statistical data, metadata and alert data. Items describe what a sensor sees or ask which data type answers an investigation question.

<!-- section: visibility-acl-nat-lb | objectives: 2.3.1 -->
## ACLs, NAT/PAT and load balancing

**Access control lists.** An ACL drops or permits traffic at Layers 3 and 4. For visibility it has two effects:

- Traffic denied at the edge never reaches the sensors behind it: an IDS inside the network does not see the scans the edge ACL dropped, and the only record is the ACL's own log entry, if logging is enabled on that entry (log messages are summarized and rate-limited on routers, so they are not a complete record; the ACL's match counters in `show access-lists` keep counting regardless of the logging interval).
- ACLs give only Layer 3–4 information (addresses, ports, protocol, permit or deny), nothing about users or content.

**NAT and PAT.** Translation replaces addresses (and, for PAT, ports). With PAT, hundreds of internal hosts share one public address.

- A sensor or log **outside** the translation point sees only the public address: an abuse report or a threat intelligence hit naming 198.51.100.7 cannot be tied to an internal host without the firewall's translation log (inside address and port mapped to outside address and port, with the time).
- A sensor **inside** sees the real address, but not the public one used in external reports.
- Correlation needs the translation logs, synchronized clocks and the **port** (PAT): the address alone matches every host behind the device.

**Load balancing.** A load balancer spreads connections for one service across several servers or paths.

- A sensor on one server or one path sees only part of the traffic: an attack split across members looks smaller than it is.
- When the load balancer proxies the connection or applies source NAT, the servers log the load balancer's address as the client. The real client address survives only in the load balancer's logs or in a header the balancer inserts (`X-Forwarded-For`, or the standard `Forwarded` header of RFC 7239).
- When the return traffic takes a different path (asymmetric routing), a stateful sensor sees only one direction and cannot rebuild sessions.

> **Exam trap.** After NAT/PAT, "the source IP in the web server log" is the translated address. The question "which internal host" always needs the NAT log, and with PAT the translated source port as well.

<!-- section: visibility-tunnels-encryption | objectives: 2.3.1 -->
## Tunneling, encapsulation, Tor, encryption and P2P

**Encapsulation** wraps one protocol unit inside another (an IP packet inside a GRE, VXLAN or 802.1Q frame). A sensor that does not parse the outer header misses or misreads the inner packet, and a filter written for the inner addresses does not match.

**Tunneling** uses encapsulation to carry traffic across a network as if over a direct link: GRE, IPsec, SSL VPN, SSH port forwarding, and covert tunnels inside allowed protocols (DNS, ICMP, HTTPS). The sensor sees only the **tunnel endpoints** and the outer protocol; if the tunnel is encrypted (IPsec, SSL VPN, SSH), the inner traffic is invisible until the far end decapsulates it.

**Tor** (the onion router) sends traffic through a circuit of volunteer relays, with one layer of encryption per relay; each relay knows only the previous and the next hop.

- The internal monitor sees an encrypted connection from the host to a Tor **entry** relay, never the final destination.
- The destination sees the address of the **exit** relay, never the real client.
- Relay addresses are published, so connections to known Tor relays can be detected and blocked; bridges (unlisted relays) make that harder. Tor from a corporate host is a classic sign of policy violation, malware command and control or exfiltration.

**Encryption** (TLS, IPsec, SSH, encrypted DNS) hides the payload:

- Signature-based IDS rules that inspect content no longer match; full packet capture keeps only ciphertext.
- What stays visible: the 5-tuple, packet sizes and timing, byte counts, and parts of the TLS handshake. The server name (SNI) is sent in clear in the ClientHello unless Encrypted Client Hello is used; TLS 1.2 sends the server certificate in clear, TLS 1.3 encrypts it.
- Ways to regain visibility: TLS decryption on a proxy or NGFW (subject to privacy and legal policy), endpoint telemetry (the host sees the data before encryption), server logs, and analysis of the encrypted traffic's metadata.

**Peer-to-peer (P2P)** applications connect hosts directly to many peers instead of to a central server:

- Many destinations, dynamic and often high ports, frequent encryption: hard to identify by port and hard to block with ACLs.
- Risks: data leaving the organization through file sharing, malware distribution, and botnets that use P2P instead of a central C2 server (no single address to block).
- Detection relies on application identification (NGFW, AVC) and on behaviour (one host talking to hundreds of external addresses).

| Technology | What the analyst loses | What still helps |
| --- | --- | --- |
| ACL | Dropped traffic never reaches sensors behind it; no user or content | ACL log entries, edge sensors before the ACL |
| NAT/PAT | Link between internal and public address | Translation logs with time and port |
| Tunneling | Inner addresses and content; only endpoints visible | Tunnel endpoint logs, sensors after decapsulation, DNS and ICMP anomaly detection |
| Tor | Final destination (inside view) and real client (destination view) | Lists of known relays, host and proxy logs |
| Encryption | Payload and content-based signatures | Metadata, SNI, certificates, decryption where permitted, endpoint data |
| P2P | Central server to watch or block, port-based identification | Application identification, connection counts per host |
| Encapsulation | Inner headers for tools that do not parse the outer format | Sensors that decode the encapsulation, inspection after decapsulation |
| Load balancing | Real client address on servers, full view on one path | Load balancer logs, forwarded headers, sensors in front of the balancer |

<!-- section: packet-session-data | objectives: 2.4.1, 2.4.2 -->
## Full packet capture and session data

**Full packet capture (FPC)** keeps every packet, headers and payload, usually as PCAP files from tcpdump, Wireshark or a dedicated capture appliance.

- Uses: reconstruct exactly what happened (the HTTP request, the downloaded file, the commands typed in a clear-text session), extract files for malware analysis, write and test new signatures, prove or disprove an alert with ground truth.
- Limits: huge storage, so retention is short (hours to days); payload is useless when encrypted; privacy concerns because it holds content.

**Session data** summarizes each conversation between two endpoints: the 5-tuple, start time, duration, bytes and packets in each direction, and how the session ended. NetFlow and IPFIX records, firewall connection logs and the connection logs of network security monitoring tools are session data.

- Uses: find who talked to whom, when and how much; detect beacons (regular intervals), scans (many short sessions) and exfiltration (large outbound sessions); scope an incident over weeks because retention is long.
- Limits: no content, so it cannot show what was sent.

```text
Start     Dur(s)  Proto  Src IP:Port        Dst IP:Port          Bytes out  Bytes in  State
10:01:07  0.4     TCP    10.1.5.23:49811    203.0.113.66:8443    612        300       closed (FIN)
10:06:07  0.4     TCP    10.1.5.23:49840    203.0.113.66:8443    604        300       closed (FIN)
```

> **Exam trap.** "Which data type shows the content of the file the attacker downloaded?" Only full packet capture (or the file itself from the endpoint). Session data shows that a 1.8 MB download happened, not what it contained.

<!-- section: transaction-statistical-data | objectives: 2.4.3, 2.4.4 -->
## Transaction data and statistical data

**Transaction data** records the request and response **exchanges inside a session**, at the application layer: each HTTP request with its method, host, URI, user agent and response code; each DNS query with its answer; each SMTP command exchange. Proxy logs, DNS server logs and the protocol logs of network security monitoring tools are transaction data. It sits between session data (one line per conversation, no content) and full packet capture (everything).

```text
10:42:17 10.1.5.23 GET files.example.com /inv/invoice.zip 200 application/zip 1882004
10:42:19 10.1.5.23 DNS query A update.example.net -> 203.0.113.66
```

- Uses: see what a host asked for and what the server answered without storing every packet; find every host that requested the same malicious URI; spot failed requests (many 404 responses from a scanner, NXDOMAIN storms from a domain generation algorithm).
- Limits: only the protocols the sensor understands, and only in clear (or decrypted) traffic.

**Statistical data** is computed from the other data over time: totals, averages, distributions and deviations. Examples: bandwidth per protocol per hour, top talkers, number of DNS queries per host per day, average session length, the baseline of a server's outbound traffic.

- Uses: build baselines and detect anomalies (behavioral and statistical detection), capacity and trend views on dashboards, spot a host whose traffic is three standard deviations above its average, prioritize where to look.
- Limits: it says something is unusual, not what or why; the analyst must pivot to session, transaction or packet data.

> **Exam tip.** "Requests and responses" or "each HTTP request and its status code" means transaction data; "how much, how often, compared with normal" means statistical data.

<!-- section: metadata-alert-data | objectives: 2.4.5, 2.4.6 -->
## Metadata and alert data

**Metadata** is data about data: descriptive attributes extracted from traffic or files, or added to them as context, without the full content. Examples: the TLS SNI and certificate subject and issuer, the HTTP user agent, a file's name, type, size and hash, an email's sender, recipients and subject, and enrichment such as the geolocation, ASN, WHOIS record or reputation of an IP address.

- Uses: enrich alerts so the analyst can triage quickly; analyze encrypted traffic (certificate and SNI remain); search for an indicator across months of data; link events (same file hash on three hosts).
- Limits: it describes, it does not prove; metadata from enrichment can be outdated (an IP's reputation changes).

**Alert data** is produced when a detection tool decides that something matches a rule or deviates from a baseline: IDS and IPS alerts, antimalware detections, NGFW intrusion events, SIEM correlation alerts. A typical IDS alert carries the time, the rule identifier and message, a classification and priority, and the 5-tuple.

```text
11/30-10:01:07.412318  [**] [1:1000001:1] LOCAL Beacon to watched C2 address [**] [Classification: A Network Trojan was detected] [Priority: 1] {TCP} 10.1.5.23:49811 -> 203.0.113.66:8443
```

- Uses: the starting point of triage and the SOC's work queue; it tells the analyst **where to look**.
- Limits: an alert is a judgment by a tool, not a fact. It can be a false positive (benign traffic matched) and it says nothing about attacks no rule covers (false negatives). The analyst validates it with the other data types.

> **Exam trap.** An alert alone does not confirm an incident. Confirming it needs the evidence behind it: the packets (FPC), the transactions or the session data around the alert's 5-tuple and time.

<!-- section: choosing-data-type | objectives: 2.4.1, 2.4.2, 2.4.3, 2.4.4, 2.4.5, 2.4.6 -->
## Choosing the data type for an investigation

| Data type | Granularity | Content? | Typical retention | Best answers |
| --- | --- | --- | --- | --- |
| Full packet capture | Every packet | Yes | Hours to days | What exactly was sent or received? |
| Session data | One record per conversation | No | Weeks to months | Who talked to whom, when, how long, how much? |
| Transaction data | One record per request and response | Application fields only | Weeks | What was requested and what was answered? |
| Statistical data | Aggregates over time | No | Long (small volume) | Is this normal? What changed? |
| Metadata | Attributes and context | Descriptive fields | Long | What is this, where is it from, have we seen it before? |
| Alert data | One record per detection | Rule message and tuple | Per SOC policy | Where should we look first? |

A typical investigation moves through them: an **alert** names a host and a destination; **metadata** shows the destination is a newly registered domain in an unexpected country; **session data** reveals a five-minute beacon going back three weeks; **transaction data** lists the URIs requested; **statistical data** shows the host's outbound volume tripled; **full packet capture**, if retained and unencrypted, shows the content and the downloaded file.

| Question in the stem | Data type |
| --- | --- |
| Recover the executable delivered over HTTP | Full packet capture |
| List every internal host that connected to 203.0.113.66 in the last 60 days | Session data |
| Find which URI the host requested and the server's response code | Transaction data |
| Determine whether 40 GB of outbound traffic tonight is unusual for this server | Statistical data |
| Identify the certificate issuer and country of an encrypted destination | Metadata |
| See which rule fired and with what priority | Alert data |

<!-- section: key-points -->
## Key points

- ACLs hide what they drop; NAT/PAT breaks the link between internal and public addresses (need translation logs with port and time); load balancers hide real clients and split traffic.
- Tunneling and encapsulation hide inner traffic behind outer headers; Tor hides the destination from the inside and the client from the destination; encryption removes payload and content signatures but leaves metadata; P2P removes the central server and fixed ports.
- Full packet capture = everything including payload, short retention. Session data = one summary per conversation, no content, long retention.
- Transaction data = request and response records (HTTP, DNS, SMTP). Statistical data = aggregates and baselines for anomaly detection.
- Metadata = descriptive and contextual attributes (SNI, certificate, hash, geolocation, reputation). Alert data = a tool's detection, the start of triage, which must be validated.
