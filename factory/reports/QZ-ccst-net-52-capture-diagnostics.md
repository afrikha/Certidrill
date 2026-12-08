# QZ-ccst-net-52-capture-diagnostics — report

File: `content/ccst-net/quizzes/52-capture-diagnostics.yaml`. It has 10 questions in English and French. `npx tsx factory/check-quiz.ts ccst-net 52-capture-diagnostics` gives 0 problems and 0 warnings, both on the first run and after the reread.

## Layout

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 5.2.1 | 1 | single | Packet Details pane (decoded layers of the selected packet) |
| 2 | 5.3.1 | 1 | single | `ping /t` (continuous) |
| 3 | 5.3.1 | 2 | single | `nslookup -type=AAAA` to check for an IPv6 record |
| 4 | 5.2.1 | 2 | single | SYN answered by RST means the host is reachable but the port is refused |
| 5 | 5.3.1 | 2 | single | `ping /4 <name>` when the name resolves to IPv6 first |
| 6 | 5.3.1 | 3 | single | `traceroute -T` when the firewall allows only TCP 80/443 (`-I` fails because ICMP is dropped too) |
| 7 | 5.2.1 | 3 | single | capture filter `host … or port 53` (union, libpcap syntax) |
| 8 | 5.3.1 | 3 | multi (2 of 5) | gateway outside the laptop's /25, and the DNS server is remote too (subnet arithmetic) |
| 9 | 5.2.1 | 3 | dragdrop | capture observations (silent SYN drop, Name Error, retransmissions, ICMP filtered while TCP 443 works) matched to conclusions; distractor RST |
| 10 | 5.2.1 | 3 | ordering | packets PC1 sends: ARP for the local DNS server, DNS query, ARP for the gateway (the server is remote), SYN, ACK |

The mock-exam questions of 5.2.1 and 5.3.1 (`content/ccst-net/questions/diagnostics/ccstnet-5a-*`) were read first. None of their correct answers is reused as a decision. Q6 is close in theme to `ccstnet-5a-traceroute-udp-blocked`, but the answer is different (`-T`, not `-I`): here `-I` is the trap because ICMP is dropped too. Exhibits are given as plain descriptions or technician's notes, not as copies of command output.

## Sources fetched (2026-12-08)

- learn.microsoft.com: the `ping` page (`/t`, `/a`, `/n` default 4, `/4`, `/6`, `/w` 4000 ms), the `nslookup` page (`-type=AAAA`, interactive mode, error messages) and "TCP/IP addressing and subnetting" (local/remote decision, incorrect default gateway).
- wireshark.org: "3.19. The Packet Details Pane", "4.10. Filtering while capturing" and "7.5. TCP Analysis".
- tcpdump.org: pcap-filter(7) (`host`, `port`, `and`/`or`).
- man7.org: traceroute(8) (`-I`, `-T`, TCP default port 80, UDP from 33434, 30 hops, 3 probes).
- RFCs: RFC 9293 (a reset answers a segment for a connection that does not exist; three-way handshake), RFC 1035 (RCODE 3, Name Error) and RFC 826.

## Doubts and unverified points

- **Q1:** the Packet Bytes pane is "raw content in hexadecimal". The chapter says this, but the fetched Wireshark page does not describe that pane (it is section 3.20, which I did not fetch).
- **Q6, root privileges:** in practice, `traceroute -T` needs root (raw sockets), but the man7 page does not say so. To avoid depending on this, the stem says that the technician has root privileges.
- **Q8, off-subnet gateway:** the symptom (no remote access) is stated in the stem, and the answer follows the chapter and Microsoft's "incorrect default gateway" section. In real networks, Windows may ARP for an off-subnet gateway, and a router with proxy ARP could answer it. This is an edge case outside CCST level, but the question does not depend on it.
- **Q9, Wireshark labels:** "TCP Retransmission" is the label on the fetched TCP Analysis page. "Name Error" is the RFC 1035 name for RCODE 3. The exact text Wireshark shows in the Info column for a Name Error response ("No such name") was not checked, so it is not used.
- **Q10:** this question assumes a simplified PC that sends no other traffic (stated in the stem). A real Windows PC may also send AAAA queries and background traffic.

## Chapter remarks (for FIX-ccst-net-course, no change made)

- In the `ping` section, the chapter could add that `/4` and `/6` matter only when the target is a name (Microsoft's wording). Ctrl+Break shows statistics. Neither point is wrong as written.
- The chapter's command-output blocks (Windows `ping`, `ipconfig`, `tracert`) were not checked against the fetched pages. The Microsoft `ping` page shows a sample output whose lines match the chapter's line format.
- I found no error in the chapter or in the mock-exam questions of these objectives.
