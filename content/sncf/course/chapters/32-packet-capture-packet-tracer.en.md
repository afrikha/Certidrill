When a user reports that "the firewall blocks it", two tools settle the question. A **packet capture** records real packets on the Threat Defense device; **Packet Tracer** simulates one packet, or replays a small recorded flow, and shows every decision along the path. Exam items give a symptom, a capture or a trace, and ask which phase dropped the packet or which tool to use next. The engine debugs that explain a Snort verdict come in the next chapter.

<!-- section: capture-points | objectives: 3.3.1 -->
## Where you can capture

A packet that enters Threat Defense is handled first by **Lina**, the data path engine (routing, NAT, prefilter, access list). If the policy requires deeper inspection, Lina sends the packet to **Snort** and applies its verdict. Each engine has its own capture command.

| Command (device CLI) | Where it captures | Filter syntax | Use it to |
| --- | --- | --- | --- |
| `capture` | Lina, per interface: ingress packets on arrival, egress packets just before transmission | `match` with protocol, hosts, ports | Prove that a packet arrived or left, trace it, or collect Lina drops |
| `capture-traffic` | The Snort side, for the data interfaces (domain `1 - Router`) or the management interface (domain `0 - br1`) | tcpdump options and expressions | See the traffic that reaches inspection, or troubleshoot management traffic |

A flow with source NAT therefore shows the real address on the inside capture and the mapped address on the outside capture. The basic method is one capture per side:

| Ingress capture | Egress capture | Conclusion |
| --- | --- | --- |
| Empty | Empty | The packet never reached the firewall: check the path, VLAN or upstream routing |
| Request present | Empty | The firewall dropped the packet or sent it out of another interface: trace the ingress capture |
| Request present | Request present, no reply | The firewall forwarded it: check the server and the return path |
| SYN/ACK and ACK repeated | The same packets | The ACK is lost beyond the firewall: capture near the server |

If the trace says allow but nothing appears on the egress capture, look at the next hop: Cisco's data path guide names a missing ARP entry as the common cause. In Packet Tracer, the drop reason is `(no-v4-adjacency) No valid V4 adjacency`.

> **Exam trap.** A packet dropped by Lina, for example by a prefilter Block rule or a Block rule with only network and port conditions, never reaches Snort. It is visible in an ingress `capture` but not in `capture-traffic`.

<!-- section: capture-cli | objectives: 3.3.1 -->
## Capturing from the CLI

A typical pair of captures for a web flow from an inside host to a server:

```text
> capture CAPI interface INSIDE trace trace-count 100 match tcp host 10.1.10.20 host 203.0.113.80 eq 443
> capture CAPO interface OUTSIDE match tcp any host 203.0.113.80 eq 443
> show capture
> show capture CAPI packet-number 1 trace
```

The outside capture uses `any` as the source because the inside address is translated. Options and defaults to know:

| Option | Effect |
| --- | --- |
| `type raw-data` | Default type: packets on the interface. Other types include `asp-drop`, `isakmp`, `lacp` and `inline-tag` |
| `buffer` | Memory used, in bytes: **512 KB by default, 32 MB maximum**. It stops when the buffer is full |
| `circular-buffer` | Overwrites the oldest data instead of stopping; use it to wait for an intermittent problem |
| `file-size` | Writes to a file on disk instead of memory, from 32 MB to 10 GB. Mutually exclusive with `buffer` |
| `headers-only` | Keeps the Layer 2 to Layer 4 headers without the payload |
| `trace` | Records the processing phases of the captured ingress packets |
| `include-decrypted` | Also captures IPsec or TLS VPN traffic after decryption as it enters the firewall (not for VTI tunnels) |
| `match` | Five-tuple filter, up to three per command |

Managing captures:

- `capture CAPI stop` pauses the capture and keeps its content; the `no` form of the same command restarts it.
- `clear capture` empties the buffer. `no capture CAPI` deletes the capture. `no capture CAPI interface INSIDE` only detaches it from the interface and keeps the content.
- A capture is **not saved in the configuration and not copied to the standby unit** of a failover pair.
- In a cluster, prefix the command with `cluster exec` to run the capture on every node.

To open the packets in another tool, export them with `copy /pcap capture:CAPI` and an FTP, TFTP or SCP destination, or download them from the Management Center.

<!-- section: capture-traffic | objectives: 3.3.1 -->
## Using capture-traffic

`capture-traffic` has no arguments. It asks for a domain, then for tcpdump options:

```text
> capture-traffic
Selection? 1
Options: -n host 10.1.10.20 and port 443
```

Options: `-n` (no name resolution), `-c 10` (stop after ten packets), `-e` (link-level header) and `-w web.pcap` (write to a file in `/var/common/` instead of the screen). Three points matter when you read the result:

- Tagged frames need the `vlan` keyword in the expression; `host 10.1.10.20` alone misses them. To see tagged and untagged packets, use `'host 10.1.10.20 or (vlan and host 10.1.10.20)'`.
- The output shows **untranslated** addresses, while connection events in the Management Center include the translated ones.
- Choose domain 0 when the device loses contact with its manager, or when its own DNS or NTP requests get no answer.

<!-- section: fmc-capture | objectives: 3.3.1 -->
## Capturing from the Management Center

The Management Center can run the Lina capture of a managed device. In its troubleshooting tools, select **Packet Capture**, choose the device and add a capture:

1. Enter a name and select the ingress interface.
2. Set the match criteria: protocol, source host, destination host and, if needed, an **SGT number**.
3. Set the buffer: packet size, buffer size, and **Continuous Capture** (oldest packets overwritten) or **Stop when full**.
4. Check **Trace** if you need the processing phases, and set the **Trace Count**: 128 packets by default, from 1 to 1000.
5. Save. You can then pause the capture, clear it, open its row to read the packets, or export it in ASCII or PCAP format.

The captured packets are real data path packets, so tracing them does not drop them at the egress interface. Limits: ICMP for IPv6 is not supported, in-memory captures are limited to 32 MB, and copying packets costs throughput, so filter as precisely as possible. Read-only users can add, pause, view and export captures, but not edit, delete or clear them.

> **Exam tip.** The capture form described in the guide filters by protocol, hosts and SGT, not by port. When the requirement is "only TCP port 8443" or "only packets dropped by the firewall", choose the CLI `capture` command with a `match` clause or `type asp-drop`.

<!-- section: capture-trace | objectives: 3.3.1 -->
## Reading a capture with trace

A trace lists numbered phases, each with a type and a result, then a final result block. Here, an access control rule with an application condition stops an HTTP packet:

```text
Phase: 4
Type: ACCESS-LIST
Result: ALLOW
Additional Information:
 This packet will be sent to snort for additional processing where a verdict will be reached

Phase: 5
Type: SNORT
Result: DROP
Additional Information:
Snort Trace:
AppID: service HTTP (676), application unknown (0)
Firewall: block rule, id 268435461, drop
Snort Verdict: (block-list) block list this flow
```

The final block then reads `Action: drop` and `Drop-reason: (firewall) Blocked by the firewall preprocessor`.

Read it in this order:

1. **Final action and drop reason**: did the packet pass, and if not, which engine stopped it?
2. **The ACCESS-LIST phase.** `DROP` here is a Lina decision. `ALLOW` with "sent to snort" only means that Lina hands the packet over; it is not the final decision.
3. **The SNORT phase.** It gives the application found so far, the access control rule ID and the verdict.
4. **Route and NAT phases.** Look for an unexpected egress interface or translation. The device looks for the egress interface in this order: existing connection, destination NAT, policy-based routing, routing table. So a `UN-NAT` phase with "NAT divert to egress interface" comes before the route, and `Found flow with id ..., using existing flow` means that an old connection keeps its path: clear it after a route or NAT change.

> **Exam trap.** The first packets of the same flow show `pending rule-matching` with a pending application and `Verdict PASS`. Snort must see a few packets before it knows the application, so they pass although the rule blocks the application. Reading only `packet-number 1`, the SYN, would suggest that the flow is allowed.

<!-- section: asp-drop | objectives: 3.3.1 -->
## Finding Lina drops

`show asp drop` counts, by reason, the packets (`frame`) and connections (`flow`) dropped by the accelerated security path (ASP) of Lina. Clear the counters with `clear asp drop`, repeat the test and see which one increases. Then capture the packets behind it:

```text
> capture DROPS type asp-drop all
> show capture DROPS
```

An `asp-drop` capture cannot be combined with the `interface` keyword. According to the command reference, the drop reason shown is correct when the capture names one drop code, not with `all`: find the packet with `all`, then confirm the reason with one code.

<!-- section: packet-tracer | objectives: 3.3.2 -->
## Packet Tracer

Packet Tracer models a packet from its source, destination and protocol details and runs it through the device's current configuration: access rules, NAT, routing and rate limiting. **No host has to send anything.**

```text
> packet-tracer input INSIDE tcp 10.1.10.20 50000 203.0.113.80 443

Phase: 2
Type: ACCESS-LIST
Result: DROP
Config:
Implicit Rule

Result:
Action: drop
Drop-reason: (acl-drop) Flow is denied by configured rule
```

The `input` interface is where the packet would **enter**, and the addresses are those of the packet as it arrives there. A wrong input interface can give `(rpf-violated) Reverse-path verify failed`. For a ping, give the ICMP type and code between the addresses: `packet-tracer input INSIDE icmp 10.1.10.20 8 0 203.0.113.80`. For a connection from the Internet to a published server, use the outside interface and the server's mapped (public) address, not its real one.

In the Management Center, choose the device, the ingress interface (not a VTI) and either **Use Protocol** (ICMP, TCP/UDP/SCTP, GRE, IPIP, ESP or raw IP) or a PCAP file. The unified events table can also open Packet Tracer from an event, filled with its addresses and protocol. The history keeps up to 100 traces, which can be run again after a change; the audit log records each trace.

Three options change the simulation:

| Management Center option | CLI keyword | Use |
| --- | --- | --- |
| Bypass security checks for the simulated packet | `bypass-checks` | Test the rest of the path without security checks stopping the packet |
| Treat the simulated packet as IPsec/SSL VPN decrypted | `decrypted` | Test traffic that arrives through a VPN tunnel |
| Allow the simulated packet to transmit from the device | `transmit` | Really send the packet out of the egress interface; without this option, it isn't sent |

> **Exam trap.** A clear-text packet simulated on the outside interface from a VPN peer's private network does not represent tunnel traffic. Select the "decrypted" option to test what happens after decryption.

<!-- section: pcap-replay | objectives: 3.3.2 -->
## Replaying a PCAP file

One simulated packet cannot show a decision that depends on later packets, such as an application or a URL condition. **PCAP replay** traces a whole flow. The file must:

- contain **one TCP or UDP flow** of at most **100 packets**;
- be at most **1 MB**, in `.pcap` or `.pcapng` format.

The Management Center lets you edit the addresses, ports and VLAN ID of the file before the trace. On devices with NAT, replayed packets use translated addresses, and NAT between IPv4 and IPv6 is not supported in replay. Identity and TLS decryption details appear in the trace only with Snort 3. On the CLI, the `pcap` keyword takes the file name, `force` replaces the previous replay, `honor-timestamp` keeps the original timing, and `show packet-tracer` displays the latest PCAP trace.

<!-- section: choose-tool | objectives: 3.3.1, 3.3.2 -->
## Choosing the tool

| Requirement | Tool |
| --- | --- |
| Check a new rule before users connect | Packet Tracer |
| Prove whether packets from a real client arrive | `capture` on the ingress interface |
| See what the firewall did with a user's real packets | Capture with trace |
| Test an application rule without a live client | Packet Tracer with a PCAP file |
| Find packets that Lina drops for an unknown reason | `show asp drop`, then `capture` with `type asp-drop` |
| Explain why Snort chose a rule, packet by packet | `system support trace` (next chapter) |

Packet Tracer can say "allow" while users still fail: it does not show that real packets arrive with the expected addresses, or that the server answers. Confirm with a capture.

<!-- section: key-points -->
## Key points

- Lina sees every packet first; Snort sees only what Lina sends it. `capture` works in Lina, `capture-traffic` on the Snort side or on the management interface.
- Buffer: 512 KB by default, 32 MB at most; `file-size` up to 10 GB.
- `ACCESS-LIST ... ALLOW` with "sent to snort" is not the final decision: read the SNORT phase and the drop reason.
- Captures are not saved in the configuration and are not copied to the standby unit; use `cluster exec` in a cluster.
- Packet Tracer simulates, a capture records. Use the decrypted option for VPN traffic, and PCAP replay for decisions that need several packets.
