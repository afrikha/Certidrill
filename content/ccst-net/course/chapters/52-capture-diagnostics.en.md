A few client commands (`ping`, `ipconfig`, `ip`, `tracert`, `nslookup`) locate most faults in minutes; a packet capture shows exactly what crossed the wire when they are not enough. The exam asks you to pick the right tool for a symptom, read its output, save and open a capture file, and recognize when a firewall, not a failure, explains a result.

<!-- section: packet-analyzer | objectives: 5.2.1 -->
## Why use a packet analyzer

A **packet analyzer** (also called a sniffer or protocol analyzer) records the frames that reach a network interface and decodes every layer: Ethernet, IP, TCP or UDP, and the application protocol. **Wireshark** is the free, open-source analyzer the exam names.

| Question during troubleshooting | What the capture shows |
| --- | --- |
| Does the PC get an address? | DHCP Discover sent, but no Offer comes back |
| Does name resolution work? | DNS query and response, or a query with no answer |
| Does the server accept the connection? | TCP SYN, SYN-ACK, ACK, or a SYN answered by a reset (RST) |
| Why is the application slow? | Retransmissions, long gaps between request and reply |

What you can capture depends on **where** you capture. On a switched network, a PC receives only its own unicast traffic plus broadcasts and multicasts, so Wireshark on a user's laptop does not show the traffic of other users. To see another device's traffic, capture on that device or ask the network engineer for a port mirroring (SPAN) session on the switch.

A capture can contain cleartext passwords and personal data: capture with authorization and treat the file as a confidential document.

> **Exam trap.** A capture on the wrong interface is the classic beginner mistake: a laptop with both Wi-Fi and Ethernet shows nothing useful if you capture on the adapter that is not carrying the traffic. Pick the interface whose packet counter is moving.

<!-- section: capture-save-open | objectives: 5.2.1 -->
## Capturing, saving and opening a file

A typical capture, in order:

1. Start Wireshark and choose the interface in the list of the welcome screen (Ethernet, Wi-Fi...).
2. Start the capture: double-click the interface, or select it and choose **Capture → Start** (the first toolbar button).
3. Reproduce the problem (open the website, renew the address...).
4. Stop the capture (**Capture → Stop**).
5. Save it: **File → Save** or **File → Save As...**, choose a name and a format.
6. Attach the file to the ticket or send it to the engineer, who opens it with **File → Open** (or by drag and drop).

| Format | Extension | Notes |
| --- | --- | --- |
| **pcapng** | `.pcapng` | Wireshark's **default** format (since version 1.8): a flexible successor of pcap that keeps extra information such as packet comments |
| **pcap** (libpcap) | `.pcap` | The older format of the libpcap library, read by tcpdump and many other tools; saving in it can lose comments and other information |

When opening a file, Wireshark **detects the file type automatically**; it also opens captures made by other tools such as tcpdump. To save only some packets, use **File → Export Specified Packets**.

Wireshark uses two kinds of filter:

| Filter | When it acts | Example |
| --- | --- | --- |
| **Capture filter** (libpcap syntax) | Before capturing: packets that do not match are **never recorded** | `tcp port 23 and host 192.0.2.10` |
| **Display filter** (Wireshark syntax) | After capturing: hides packets from the view, the file still contains them | `ip.addr == 192.0.2.10`, `dns`, `tcp` |

The main window shows the **packet list** (one line per packet: No., Time, Source, Destination, Protocol, Length, Info), the **packet details** (decoded layers) and the **packet bytes** (hexadecimal).

> **Exam tip.** "Send the capture to the engineer" means a saved file (`.pcapng` by default, `.pcap` for an older tool), not a screenshot: a screenshot cannot be filtered or decoded.

<!-- section: ping | objectives: 5.3.1 -->
## ping: is the host reachable?

`ping` sends **ICMP Echo Request** messages and waits for **Echo Reply** messages, showing the round-trip time of each.

| System | Default behaviour | Useful options |
| --- | --- | --- |
| Windows | Sends **4** requests, waits 4 seconds (4000 ms) for each reply | `/t` continuous until interrupted (Ctrl+Break shows the statistics, Ctrl+C stops), `/n` count, `/a` resolve the address to a name, `/4` or `/6` (needed only when the target is a name) |
| Linux, macOS | Keeps sending until you press **Ctrl+C**, then prints the statistics (packet loss) | `-c` count |

```text
C:\>ping fs1.example.com
Pinging fs1.example.com [192.168.1.20] with 32 bytes of data:
Reply from 192.168.1.20: bytes=32 time=2ms TTL=128
Reply from 192.168.1.20: bytes=32 time=1ms TTL=128
Reply from 192.168.1.20: bytes=32 time=1ms TTL=128
Reply from 192.168.1.20: bytes=32 time=1ms TTL=128
```

| Result | Meaning |
| --- | --- |
| `Reply from` the target | The target is reachable at the IP level, in both directions |
| `Request timed out` | No reply within the timeout: target off, no return route, or **a firewall dropping ICMP** |
| `Destination host unreachable` | The local host or a router could not deliver the packet (no route, or no ARP answer on the local network) |
| Ping by IP works, ping by name fails | **Name resolution** problem (DNS or hosts file), not connectivity |

Test outward: loopback `127.0.0.1` (TCP/IP stack), the PC's own address, the **default gateway**, a remote IP address, then a remote name. The first failing step shows where to look.

<!-- section: ip-configuration | objectives: 5.3.1 -->
## ipconfig, ifconfig and ip: what is my configuration?

| System | Command | Shows or does |
| --- | --- | --- |
| Windows | `ipconfig` | IPv4 and IPv6 addresses, subnet mask, default gateway per adapter |
| Windows | `ipconfig /all` | Adds the MAC (physical) address, DHCP server, lease times, DNS servers |
| Windows | `ipconfig /release`, `ipconfig /renew` | Releases and requests again a DHCP address |
| Windows | `ipconfig /flushdns` | Empties the DNS client cache |
| Linux | `ip address` (`ip addr`, `ip a`), `ip route` | Addresses per interface; routing table with the `default via` gateway |
| macOS (and older Linux) | `ifconfig` | Addresses and MAC address per interface |

An excerpt of `ipconfig` on a PC that gets no DHCP answer:

```text
C:\> ipconfig

Ethernet adapter Ethernet:

   Connection-specific DNS Suffix  . :
   Link-local IPv6 Address . . . . . : fe80::1c4d:7a2b:9e10:5f3a%12
   Autoconfiguration IPv4 Address. . : 169.254.37.112
   Subnet Mask . . . . . . . . . . . : 255.255.0.0
   Default Gateway . . . . . . . . . :
```

This PC has an **APIPA** address (`169.254.0.0/16`) and no gateway: it asked for a DHCP address and got no answer. Check the cable or Wi-Fi association, the switch port, then the DHCP server, and run `ipconfig /renew` once fixed.

| Symptom in the output | Likely cause |
| --- | --- |
| `169.254.x.x` address | No reply from a DHCP server |
| No default gateway, or a gateway in another subnet | Local hosts work, remote networks fail |
| Wrong or missing DNS server | Ping by IP works, names fail |

<!-- section: traceroute | objectives: 5.3.1 -->
## tracert and traceroute: where does it stop?

`tracert` (Windows) and `traceroute` (Linux, macOS) list the routers on the path. The first probe has a **TTL of 1**, the next a TTL of 2, and so on; each router that drops a packet whose TTL reaches 0 returns an **ICMP Time Exceeded** message, which reveals its address. The trace ends when the destination answers or after **30 hops** (default).

| Tool | Probes sent by default | Options |
| --- | --- | --- |
| Windows `tracert` | ICMP Echo Requests | `/d` do not resolve router names (faster), `/h` maximum hops |
| Linux `traceroute` | **UDP** datagrams to high ports (from 33434), three per hop | `-I` ICMP Echo, `-T` TCP SYN (intended to get through firewalls) |

```text
C:\> tracert /d partner.example.com

Tracing route to partner.example.com [203.0.113.50]
over a maximum of 30 hops:

 1    <1 ms    <1 ms    <1 ms  192.168.1.1
 2     9 ms     8 ms    10 ms  198.51.100.1
 3     *        *        *     Request timed out.
 4     *        *        *     Request timed out.
```

An asterisk (`*`) means no reply within the timeout (4 seconds on Windows). Here the path stops after `198.51.100.1`: the fault, or a filter, is at or after that router. Stars on **one middle hop** while later hops and the destination answer are normal: that router simply does not send Time Exceeded messages.

<!-- section: nslookup | objectives: 5.3.1 -->
## nslookup: does the name resolve?

`nslookup` queries a DNS server directly. Non-interactive mode: `nslookup <name> [<server>]`; without a server it uses the default DNS server of the PC. `nslookup -type=AAAA www.example.com` asks for another record type. Typing `nslookup` alone opens the interactive mode, with a `>` prompt (`exit` to leave).

| Message | Meaning |
| --- | --- |
| Addresses listed | Resolution works: if the application still fails, look elsewhere |
| `Nonexistent domain` | The name does not exist: typo, or wrong DNS zone |
| `timed out` | The server did not answer: wrong server address, server down, or DNS traffic blocked |
| `No response from server` | No DNS service is running on that server |
| `No records` | The name exists but has no record of the requested type |
| `Server failure`, `Refused` | The server could not or would not answer |

Comparing `nslookup www.example.com` with `nslookup www.example.com 198.51.100.53` tells you whether only the PC's configured DNS server is the problem.

<!-- section: firewall-effects | objectives: 5.3.1 -->
## How firewalls change the results

Firewalls often filter the protocols that diagnostic tools use: a failed test is not always a failed service.

| Observation | Explanation |
| --- | --- |
| Ping to a server times out, but its website opens | A firewall (network or host, such as Windows Firewall) blocks ICMP Echo; HTTPS is allowed |
| `tracert` shows stars from one hop to the end, the site still works | Routers or a firewall after that point drop ICMP or Time Exceeded messages |
| Linux `traceroute` fails, Windows `tracert` works to the same host | UDP probes to high ports are blocked; try `traceroute -I` or `-T` |
| Ping works, but the application on TCP 443 does not answer | ICMP is allowed but the application port is blocked, or the service is stopped |

> **Exam trap.** "Ping fails, so the host is down" is wrong when a firewall is in the path. Confirm with a test that uses the application's own protocol and port (open the page, connect to the service), or check the firewall rules, before you escalate a host as down.

<!-- section: key-points -->
## Key points

- A packet analyzer (Wireshark) shows what really crossed the wire; on a switched network it sees only the capturing device's traffic plus broadcasts.
- Capture steps: choose the interface, start, reproduce, stop, File → Save. Default format `.pcapng` (since 1.8); `.pcap` for libpcap tools. Open with File → Open or drag and drop; the type is detected automatically.
- Capture filters drop packets before recording; display filters only hide them.
- `ping`: 4 requests on Windows, continuous on Linux and macOS. `Request timed out` can be a firewall; IP works but name fails = DNS.
- `ipconfig /all` (MAC, DHCP, DNS), `/release`, `/renew`, `/flushdns`; `ip address` (`ip a`) and `ip route` on Linux; `ifconfig` on macOS. `169.254.x.x` = no DHCP answer.
- `tracert` (ICMP) and `traceroute` (UDP by default) increase the TTL; `*` = no reply; 30 hops maximum by default.
- `nslookup <name> [<server>]`: `Nonexistent domain` vs `timed out`.
- Firewalls block ICMP, UDP probes or DNS: verify with the real application before declaring a host down.
