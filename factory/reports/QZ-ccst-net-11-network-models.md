# QZ-ccst-net-11-network-models — report

File: `content/ccst-net/quizzes/11-network-models.yaml`. 10 questions, English and French, objective 1.1.1. `npx tsx factory/check-quiz.ts ccst-net 11-network-models`: 0 problem(s), 0 warning(s), before and after the candidate reread.

| # | Type | Diff. | Tests | Answer |
|---|---|---|---|---|
| 1 | single | 1 | Layer 2 unit (frame) | d |
| 2 | single | 1 | Broadcast MAC FF-FF-FF-FF-FF-FF: who receives an ARP request | b |
| 3 | single | 2 | Ping works but a firewall drops the TCP port: layer 4 | c |
| 4 | single | 2 | IPv4 Protocol 17 = UDP datagram | a |
| 5 | single (fixed order) | 2 | Untagged frame with a 1,500-byte packet = 1,518 bytes | c |
| 6 | dragdrop (reuse) | 3 | Header fields (Type 0x0800, Protocol 17, port 53, FCS) to the TCP/IP layer that holds them | access, internet, transport, access |
| 7 | multi (2 of 5) | 3 | IPv4 habits on IPv6: Neighbor Discovery instead of ARP, Hop Limit | a, c |
| 8 | ordering (4 of 7) | 3 | Router steps: FCS/MAC check, read IP header, TTL decrement, new frame | fcs, ip, ttl, frame |
| 9 | single | 3 | Two tabs to the same server:443: the client source port tells the connections apart | d |
| 10 | dragdrop (9 values, 4 fields) | 3 | Reply captured between two routers: MACs, destination IP, TTL 64 − 1 = 63 | — |

Mock-exam overlap: the 21 bank questions of 1.1.1 were read first. The quiz avoids their decisions (switch/hub layer, segment, OUI, FCS role, TTL behaviour, ARP for the gateway, EtherType 0x0800, encapsulation order on the sender, source addresses after one router). Q10 is the nearest to `ccstnet-1a-router-rewrites-mac`, but it asks about a reply, two routers, the destination MAC and the TTL value.

## Sources fetched (WebFetch, 2026-12-08)
- RFC 894: Type 0x0800 for IP, data field 46–1500 octets, broadcast FF-FF-FF-FF-FF-FF, ARP recommended.
- RFC 768: UDP is protocol 17.
- RFC 1122: the TTL is reduced by at least one by each gateway; definitions of the link layer and the application layer.
- RFC 1812 §5.2.1: the conceptual forwarding order (validate the header, examine the destination, look up the next hop, decrement the TTL, find the link-layer address, encapsulate in a new frame).
- RFC 8200: TTL renamed Hop Limit, decremented by 1 by each forwarding node; the minimum header is 20 octets longer than IPv4's; 128-bit addresses.
- RFC 4861: Neighbor Discovery is the combination of ARP, ICMP Router Discovery and Redirect, made of ICMPv6 messages; NS is multicast to the solicited-node address.
- RFC 9293 ("A connection is defined by a pair of sockets") and RFC 6056 (the 5-tuple; the client stack picks an ephemeral local port).
- Cisco "TCP/IP Overview" (TCP is layer 4, IP is layer 3, ARP uses broadcast); "Configure Jumbo/Giant Frame Support on Catalyst Switches" (standard frame 1518 bytes including the L2 header and FCS, 18 bytes).
- SECL 1.0 Glossary PDF (frame = a data link layer grouping; data link layer definition): text extracted locally with pdftotext.

## Doubts and points for review
- **Chapter vs RFC 1122 (FIX-ccst-net-course).** The chapter says that the TCP/IP application layer covers OSI layers 5, 6 and 7. RFC 1122 §1.1.3 says that it "combines the functions of the top two layers -- Presentation and Application -- of the OSI reference model" and does not mention the session layer. Mapping it to layers 5–7 is common in training material, but I could not verify it on an accepted source, so no question depends on it.
- **Q5 reference.** The page for the 1518-byte figure is a Catalyst 6000 tech note, a retired product family. Only the frame size is taken from it, and that is not tied to the product. The page also notes that "frame size" definitions are vendor-dependent. The stem therefore says exactly what to count (from the destination MAC address to the end of the FCS, untagged).
- **Q7 option a.** It is worded "Neighbor Discovery (ICMPv6) messages", not "a Neighbor Solicitation", on purpose: after a restart a host can learn the gateway's MAC address from the source link-layer address option of a Router Advertisement, without sending an NS.
- **Not verified, so left out:** the protocol numbers of TCP (6) and ICMP (1), and the IPv6 EtherType 0x86DD, are in the chapter but were not checked on a fetched page. The explanations only say "a different value".
- **Q8 order.** RFC 1812 describes the forwarding steps as a conceptual model. The quiz keeps only steps whose order is unambiguous (frame check, then header read, then TTL decrement, then the new frame). The routing-table lookup is left out because its position relative to the TTL decrement depends on the implementation.
- **Q10 dragdrop.** It has 9 values for 4 fields. The writing guide suggests 4–6 items, but the extra values are distractors that each fail one detail (direction, interface, next hop, double decrement). The schema allows up to 10.
- No command-output exhibits. The only exhibit is a topology/addressing description (Q10).
