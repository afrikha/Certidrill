# QZ-sdsi-17-wan-vpn-tunnels: end-of-chapter quiz

Quiz `content/sdsi/quizzes/17-wan-vpn-tunnels.yaml`: 10 questions (1.3.1 = 4, 1.3.2 = 6); 6 single, 2 multi, 1 ordering, 1 dragdrop. `npx tsx factory/check-quiz.ts sdsi 17-wan-vpn-tunnels`: 0 problems, 0 warnings. The right answer is the longest option (ties included) in 1 of the 5 single questions with text options; question 2 has numbers in ascending order.

## Sources (read 2026-12-23)

- With `curl`, searched for the points used: RFC 2784, RFC 4364, SP 800-77 Rev. 1. SP 800-215: the common requirements of SD-WAN (question 9).
- With WebFetch, one page per message, extracts chosen by a tool: Dynamic Multipoint VPN (first 100,000 characters of 136,688), How GRE Keepalives Work, Resolve IPv4 Fragmentation, MTU, MSS, and PMTUD Issues with GRE and IPsec.
- No access refused, no instruction addressed to an AI seen.

## Doubts

- Question 4: the keepalive page was read as extracts, which don't describe a routing protocol inside the tunnel as a detection method. The explanation mentions it because the chapter teaches it. The right option names only the keepalives.
- Question 5: the page says that oversized packets are dropped when the ICMP messages are blocked. "Small requests work, large transfers stop" is the symptom given in the stem.
- Question 7: the page gives the query, the tunnel and the removal; the arrival of the packet before the query is in the same sentence. The case of shops behind PAT is excluded by the public addresses of the stem.
- Questions 8 and 9: the capacities of the equipment and of the MPLS service are facts of the stem.
- The exhibits are written for the questions.

## Not repeated from the mock exam

The stems of the `sdsi-1c-` questions on 1.3.1 and 1.3.2 were read first. Close subjects with another decision: question 9 and `sdsi-1c-match-wan-needs` (here all four designs run over the same MPLS service); question 10 and `sdsi-1c-gre-key-as-password`; question 6 and `sdsi-1c-mpls-only-gaps`.

## Chapter to complete / correct

No error found. Points tested that the chapter could add:

- Chapter 17, table "How each design fails", row "GRE | Far end lost while the route to it remains | Traffic sent into a dead tunnel | Routing protocol over the tunnel": add GRE keepalives (question 4). https://www.cisco.com/c/en/us/support/docs/ip/generic-routing-encapsulation-gre/63760-gre-keepalives-63760.html
- Chapter 17, same table, row "Any tunnel | Added headers | Large packets are fragmented or lost | Plan the packet size": add that blocked ICMP messages prevent the senders from adapting, and that a lower MTU and TCP segment size on the tunnel avoid it (question 5). https://www.cisco.com/c/en/us/support/docs/ip/generic-routing-encapsulation-gre/25885-pmtud-ipfrag.html
- Chapter 17, "two branches build a direct tunnel when they have traffic, and remove it later.": name the address query sent to the hub (question 7). https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-conn-dmvpn-dmvpn-0.html
