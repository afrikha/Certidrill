Topic 4.3 names two tools that answer different questions. **NetFlow** tells who talked to whom, when and how much, across the whole network and over months. **Wireshark** shows what was said, packet by packet, where and when somebody captured it. An investigation usually goes from the first to the second: flow records find the conversation, the display filter opens it. Items show a few records or a filter, and ask which activity they reveal, or which filter isolates it.

<!-- section: reading-flow-records | objectives: 4.3.1 -->
## Reading a flow record

A flow is a set of packets with common properties that pass an observation point during a time interval. RFC 3954 (NetFlow version 9) sends the records from an exporter (router, switch, firewall) to a collector. On IOS XE, Flexible NetFlow shows its cache with `show flow monitor <name> cache format table`. The columns depend on the record that was configured. Names in **uppercase are key fields**, which separate one flow from another; names in **lowercase are nonkey fields**, collected as extra data ([command reference](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9400/software/release/16-12/command_reference/b_1612_9400_cr/flexible_netflow_commands.html)).

| Field | What to read in it |
| --- | --- |
| Addresses, ports, protocol | The conversation. The destination port is a hint about the service, not a proof |
| `tcp flags` | All flags seen in the flow, combined in one hexadecimal value |
| `bytes long`, `pkts long` | Volume and packet count; bytes divided by packets gives the mean size |
| First and last timestamps | Duration and rhythm |

The flag values add up: FIN `0x01`, SYN `0x02`, RST `0x04`, PSH `0x08`, ACK `0x10`, URG `0x20`.

| Value | Flags | Usual reading |
| --- | --- | --- |
| `0x02` | SYN | Connection attempt with no completed handshake |
| `0x14` | RST, ACK | Refused: the host answers, the port is closed |
| `0x12` | SYN, ACK | The port answered; nothing more in this record |
| `0x1B` | FIN, SYN, PSH, ACK | Complete session with data |
| `0x18` | PSH, ACK | Data without the start or the end: one part of a long session |

Three limits come back in questions:

- **One direction per record.** A conversation normally gives two records. Read both to compare the volume sent and received. If one is missing, the return path may cross a device that does not export. If two exporters are on the path, both report the same session: count it once.
- **Long flows are cut.** A record is exported at the end of the session, after an inactivity timeout, or regularly for a long flow. The IOS XE defaults are 15 seconds inactive and 1,800 seconds active ([`cache` command](https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/fnetflow/command/fnf-cr-book/fnf-c1.html)). A ten-hour session therefore appears as many records: add them before you judge duration or volume.
- **Sampling.** With one packet in N, short flows disappear. A scan can be invisible, and no record does not mean no connection.

> **Exam trap.** NetFlow has no payload. It never proves which file was sent, which command ran or which user acted. It proves that a volume passed between two addresses at a given time, and it still works when the content is encrypted.

<!-- section: malicious-flow-patterns | objectives: 4.3.1 -->
## Malicious patterns in flow records

```text
IPV4 SRC ADDR  IPV4 DST ADDR  TRNS SRC PORT  TRNS DST PORT  IP PROT  tcp flags  bytes long  pkts long
10.20.5.41     10.20.8.10             51820            445        6  0x02               52          1
10.20.5.41     10.20.8.11             51821            445        6  0x02               52          1
10.20.8.12     10.20.5.41               445          51822        6  0x14               40          1
10.20.5.41     10.20.8.13             51823            445        6  0x1B          6291840       4410
10.20.5.41     203.0.113.77           52077            443        6  0x18       1402381764    1001702
203.0.113.77   10.20.5.41               443          52077        6  0x18         26044120     500848
```

Read it line by line:

1. 10.20.5.41 tries port 445 on neighboring addresses. The first two give no answer (one SYN of 52 bytes), the third refuses (RST, ACK). This is a **horizontal scan**: one port, many hosts.
2. The fourth host accepts, and receives about 6 MB. After a scan from a workstation, this suggests **lateral movement** by file copy over SMB.
3. The last two lines are one conversation on port 443. The workstation sent 1.4 GB in packets of 1,400 bytes on average, and received 26 MB in packets of 52 bytes: acknowledgments. The ratio is 54 to 1. This is an **upload**, compatible with **exfiltration**. The value `0x18` says that the session started before this record and was not finished.

**It proves** the attempts, the volumes and the direction. **It does not prove** theft: a cloud backup has the same shape. **Next step:** check who owns the destination and whether other hosts use it, compare with the usual volume of this workstation, then get the endpoint evidence and, if the session is still active, a packet capture.

| Pattern | Signature in the records |
| --- | --- |
| Horizontal scan | One source, one port, many destinations, one or two small packets each |
| Vertical scan | One source, one destination, many ports |
| Beaconing | Same pair, small and similar volumes, regular interval |
| Long quiet connection | One session for hours, few bytes in both directions |
| Exfiltration | Outgoing bytes far above incoming, new destination, unusual hour |
| DNS tunneling | High volume on UDP 53, or port 53 to a server that is not the company's resolver |
| ICMP channel | Large or continuous echo traffic to one outside address. In a capture, the replies do not return the data of the requests, as RFC 792 requires |
| Denial of service | Many sources or a huge packet count to one target; many `0x02` for a SYN flood |

Cisco Secure Network Analytics gives names to some of these. **Suspect Quiet Long Flow** is a two-way connection that stays open with little data; **Suspect Data Loss** is an upload to outside hosts above a threshold. Its guide warns that heartbeats and long flows can be legitimate, for example remote desktop or a web page that refreshes.

> **Exam tip.** Mean packet size tells the direction of the data. Near 1,400 bytes: this side sends content. Near 40 to 60 bytes: this side only acknowledges.

<!-- section: display-filter-syntax | objectives: 4.3.1 -->
## Display filter syntax without mistakes

Wireshark has two filter languages. A **capture filter** (`host 10.20.5.41 and tcp port 443`) is applied before packets are saved: what it rejects is lost. A **display filter** (`ip.addr == 10.20.5.41 && tcp.port == 443`) only hides packets, and removing it brings them back. In TShark, `-f` is the capture filter and `-Y` the display filter.

| Need | Filter |
| --- | --- |
| One host, either direction | `ip.addr == 10.20.5.41` |
| A subnet | `ip.dst == 10.20.8.0/24` |
| Several ports | `tcp.port in {80, 443, 8080}` |
| Exclude a host | `!(ip.addr == 10.20.1.5)` |
| Text, exact case | `http.request.uri contains "upload"` |
| Regular expression, case ignored | `http.host matches "\\.example\\.[a-z]+$"` |
| Combine | `and` (`&&`), `or` (two vertical bars), `not` (`!`), with parentheses |

Details that decide an item:

- `ip.addr` and `tcp.port` appear **twice** in each packet (source and destination). `ip.addr == x` is true if one of them matches. Since Wireshark 3.6, `ip.addr != x` means that **all** differ, so it excludes the host. Earlier versions gave the opposite effect. The form `!(ip.addr == x)` works in every version.
- `ip.addr == 10.20.5.41 && ip.addr == 203.0.113.77` is the right way to isolate a conversation between two hosts.
- `tcp.flags.syn` is a field that exists in every TCP packet, set or not. Write `tcp.flags.syn == 1`.
- A client's connection attempt is `tcp.flags.syn == 1 && tcp.flags.ack == 0`. Without the second part, you also get the server's SYN-ACK.
- `and` has priority over `or`: use parentheses.

> **Exam trap.** `host 10.20.5.41` is not a display filter, and `ip.addr == 10.20.5.41` is not a capture filter. In an ordering or matching item, first decide whether the packets are already saved.

<!-- section: filters-for-malicious-traffic | objectives: 4.3.1 -->
## Filters that isolate malicious traffic

| Suspicion | Display filter |
| --- | --- |
| Scan from one host | `ip.src == 10.20.5.41 && tcp.flags.syn == 1 && tcp.flags.ack == 0` |
| Open ports found by the scan | `ip.dst == 10.20.5.41 && tcp.flags.syn == 1 && tcp.flags.ack == 1` |
| Closed ports that answer | `ip.dst == 10.20.5.41 && tcp.flags.reset == 1` |
| Upload in clear HTTP | `http.request.method == "POST" && http.content_length > 1000000` (hides the smaller requests: remove the size condition to measure the volume) |
| Rare or false user agent | `http.user_agent contains "scan-tool"` |
| Failed logins on a web server | `http.response.code == 401` |
| TLS destinations by name | `tls.handshake.type == 1 && tls.handshake.extensions_server_name` |
| Long DNS names | `dns.flags.response == 0 && dns.qry.name.len > 50` |
| TXT queries | `dns.qry.type == 16` |
| Names that do not exist, in series | `dns.flags.rcode == 3` |
| Access to administrative shares | `smb2.tree contains "ADMIN$"` |
| One TCP conversation | `tcp.stream == 12` |

**Beaconing.** TShark applies the same filters and can print only the useful fields. Here, one TLS Client Hello (`tls.handshake.type == 1`) marks each new connection:

```text
$ tshark -r case17.pcapng -Y "ip.src == 10.20.5.41 && tls.handshake.type == 1" -T fields
  -E header=y -e frame.time_relative -e frame.time_delta_displayed
  -e ip.dst -e tls.handshake.extensions_server_name
frame.time_relative  frame.time_delta_displayed  ip.dst        tls.handshake.extensions_server_name
12.402117000         0.000000000                 203.0.113.77  telemetry.example.net
312.911480000        300.509363000               203.0.113.77  telemetry.example.net
611.780362000        298.868882000               203.0.113.77  telemetry.example.net
913.045817000        301.265455000               203.0.113.77  telemetry.example.net
1212.613204000       299.567387000               203.0.113.77  telemetry.example.net
```

The connections come every 300 seconds, give or take two. **It proves** an automatic process: no person clicks with that regularity. **It does not prove** malware, because update clients and monitoring agents do the same. The server name is written by the client and can be false. **Next step:** identify the process on the endpoint, check the reputation and age of the name, and look for the same destination on other hosts.

Use `frame.time_delta_displayed` for this work: it measures the time since the previous **displayed** packet. Keep one destination in the filter, otherwise the column mixes the intervals of several servers. `frame.time_delta` measures from the previous captured packet, whatever it was.

**DNS tunneling.** Data hidden in DNS needs many queries, long names and few repeated names:

```text
frame.number  ip.src      dns.qry.type  dns.qry.name.len  dns.qry.name
2214          10.20.5.41  16            53                7a1f0c93e2b4.41d8890af27c6e55.x01.updates.example.org
2219          10.20.5.41  16            53                b9e2604cd17f.8830ab91fe4c2277.x02.updates.example.org
```

The type is TXT, the length constant, the first labels look random and a counter increases. One such query is nothing: content delivery networks and security products also use long names. Hundreds per minute under the same domain are a finding.

> **Exam tip.** After a filter, use **Statistics, Conversations** with "Limit to display filter" to get the volumes, start and duration of each pair, and **Follow Stream** to read a session in clear text. On TLS without the keys, Follow Stream shows only unreadable bytes.

<!-- section: from-flow-to-packet | objectives: 4.3.1 -->
## From flow to packet: which tool, in which order

| Question | NetFlow | Packet capture |
| --- | --- | --- |
| Which hosts contacted this address in the last three months? | Yes | Only if a capture existed |
| How much was sent? | Yes, without sampling | Yes |
| Which file or command? | No | Yes, if the content is readable |
| Which server name in TLS? | Not in the classic fields | Usually, in the Client Hello |
| Traffic inside a VLAN | If the switch exports it | If the sensor is there |

A usual order: start from an indicator or an alert, search the flows for every host concerned, choose the conversation that matters, capture or retrieve its packets, filter, then confirm on the endpoint. Work on a copy of the capture, hash the original, and note the time zone: compare in UTC.

Capture early if the session is still active, because packets that nobody saved cannot be recovered. But weigh it against the damage. With 1.4 GB already sent and the transfer still running, containment comes first, and the flow records already keep the proof of the volume.

> **Exam trap.** "The capture shows nothing" can mean that the sensor was in the wrong place, started too late or used a capture filter that rejected the packets. Outside a firewall that translates addresses, the sensor sees the translated address and port, not the internal ones. Check where, when and how it was made before you conclude that the traffic did not exist.

<!-- section: key-points -->
## Key points

- NetFlow: metadata, wide and long-lived, no payload. Wireshark: content, only where and when captured.
- Flags add up: `0x02` attempt, `0x14` refused, `0x1B` complete session, `0x18` part of a long one.
- Records are one-way and long flows are split (1,800 seconds active, 15 seconds inactive by default): combine before you judge.
- Scan: one port, many hosts. Beacon: regular interval. Exfiltration: outgoing far above incoming, large mean packet size.
- Capture filters lose packets, display filters hide them. `!(ip.addr == x)` excludes in every version.
- `frame.time_delta_displayed` shows the rhythm of a beacon; `dns.qry.name.len` and TXT queries point to tunneling.
- A pattern is a hypothesis: confirm with the endpoint before you call it malware.
