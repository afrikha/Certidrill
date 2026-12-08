# QZ-ccna-cyber-44-protocol-headers

File: `content/ccna-cyber/quizzes/44-protocol-headers.yaml`, 10 questions, objective 4.8.1. `npx tsx factory/check-quiz.ts ccna-cyber 44-protocol-headers`: 0 problem(s), 0 warning(s) (run before and after the candidate reread).

## Layout

| # | Diff. | Type | Header | Decision |
|---|---|---|---|---|
| 01 | 1 | single | ARP | Opcode 2 = reply |
| 02 | 1 | single | DNS | NXDOMAIN bursts for random names = DGA |
| 03 | 2 | single | ICMP | Echo replies larger than requests = tunnel (the reply must return the request's data) |
| 04 | 2 | multi | HTTPS | TLS 1.3 without keys: SNI and volume/timing visible; certificate encrypted |
| 05 | 2 | single | UDP | Flows from source port 123 to random high ports = NTP reflection/amplification |
| 06 | 3 | ordering | SMTP | Received fields read bottom up, timestamps in mixed time zones |
| 07 | 3 | multi | Ethernet | MAC flooding: flooding stays inside the VLAN; EtherType 0x0800 rules out ARP and double tagging |
| 08 | 3 | single | IPv4/TCP | Injected RST: TTL 61 vs 52, sequence number in window |
| 09 | 3 | dragdrop | HTTP | Proxy log: compromised page, 302 redirect, image/jpeg starting with MZ, outdated User-Agent C2 |
| 10 | 3 | single | IPv6/ICMPv6 | Unsolicited Neighbor Advertisement (S=0, O=1) spoofing fe80::1, router still advertising from its own MAC |

None reuses a mock-exam scenario: the 22 `ccnacyber-4c-hdr-*` questions cover gratuitous ARP, AXFR, forged DNS IDs, double tagging, EtherType IPv6, PUT web shell, status-code scan, HTTP/2 `:authority`, ICMP 3/13, traceroute, fragment fields, LSRR, IPv6 extension chain, rogue RA, POP3 spraying, open relay, handshake order and ACK, scan flags, UDP no reply and QUIC.

## Sources fetched (2026-12-08)

RFC 826, RFC 1035, RFC 792, RFC 8446, RFC 5321 (section 4.4), RFC 9293 (section 3.5.3), RFC 9110 (Content-Type, Referer, User-Agent), RFC 4861, CISA "UDP-Based Amplification Attacks", Cisco "Layer 2 Security Features on Cisco Catalyst Layer 3 Fixed Configuration Switches Configuration Example" (CAM overflow floods only within the local VLAN). The Catalyst 9300 port security page was fetched too, but it does not describe MAC flooding, so it is not cited.

## Doubts and unverified points

- Q04: SNI is readable only when the client does not use Encrypted Client Hello. The chapter does not mention ECH, and the stem does not either (naming it would point at the answer). If ECH becomes common, add "the client does not use Encrypted Client Hello" to the stem.
- Q05: the NTP port (123) is shown in the exhibit ("123 (NTP)"), because the CISA page does not list ports; the answer does not rely on knowing it.
- Q08: RFC 9293 confirms that a reset is valid if its sequence number is in the window. The challenge-ACK refinement (RFC 5961) was not read in full and is not used. The exhibit's tcpdump `-v` layout follows the chapter's own example; checksum values are illustrative.
- Q09: MZ as the signature of a Windows executable comes from the chapter, not from a fetched page. The Referer of the cross-site requests (entries 3 and 4) is shown as the origin only (`http://news.example.net/`), which is what current browsers send by default across sites; this behaviour was not verified on a fetched page, and the answer does not depend on it (entry 1 is identified by site and timing).
- Q10: the decoded table is a neutral summary, not the output of a named tool.

## Chapter remarks (not edited)

- Section "Ethernet frame and ARP": "starts forwarding frames out of every port" should say "out of every port in the VLAN" for frames whose destination it has not learned (Cisco: CAM table overflow only floods traffic within the local VLAN).
- Section "TCP and UDP headers": "Payload on a SYN ... evasion or crafted traffic" ignores TCP Fast Open (RFC 7413), which carries data on the SYN legitimately; the quiz avoids that clue.
- Section "HTTP": the chapter does not mention Encrypted Client Hello in the HTTPS visibility trap (see Q04).
