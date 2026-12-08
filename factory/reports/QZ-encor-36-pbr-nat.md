# QZ-encor-36-pbr-nat — report

Quiz `content/encor/quizzes/36-pbr-nat.yaml`: 10 questions (3.2.4: 5, 3.3.2: 5); 6 single, 3 multi, 1 dragdrop; difficulty 1,1,2,2,2,3,3,3,3,3. `npx tsx factory/check-quiz.ts encor 36-pbr-nat`: 0 problem(s), 0 warning(s), before and after the candidate reread.

## Sources fetched (2026-12-08)
- Understand the NAT Order of Operation (tech note 6209-5): inside-to-outside "policy routing, routing, NAT"; outside-to-inside "NAT, policy routing, routing"; input ACL first, output ACL after NAT in both directions. This settles the ch36 FIX note ("6209-5 not re-fetched"): the chapter's order table is correct.
- Verify and Troubleshoot Basic NAT Connectivity (8605-13).
- IP Addressing Configuration Guide 17.x: Configuring NAT for IP Address Conservation; Monitoring and Maintaining NAT (verbose output: create/use/timeout line).
- IP Routing Configuration Guide 17.x: Policy-Based Routing; Configure Policy-based Routing with Next-Hop Commands (47121); Catalyst 9300 17.13 Protocol-Independent Features.

## Doubts and choices
- No `show` output exhibit: no fetched page shows `show route-map`, `show ip policy` or `show ip nat translations verbose` in a layout I could copy, so exhibits are configurations only.
- I dropped a planned question on combining `match ip address` and `match length` in one entry. The Catalyst 9300 17.13 page says "Logical or algorithm function is performed across all the match commands" (example: "match length A B or acl1 or acl2 or acl3"), and the router PBR guide says only "either … or both". The AND/OR semantics between different match commands are unclear in current Cisco documentation. The chapter does not state them, and no quiz question depends on them.
- Q6, option b: the "PBR and NAT cannot share an interface" restriction is documented for Catalyst 9000 switches (and the chapter gives it only for them). No fetched router page says explicitly that routers allow both on one interface. The 6209-5 order of operation, which places policy routing and NAT in the same router packet path, supports this, and so does the bank's ordering item (PBR on an `ip nat inside` interface).
- Q8, option e assumes that the server's outbound traffic uses its static mapping (it is not in ACL 10, so no other rule applies). This is standard static inside source behaviour; the fetched pages describe static translation without the word "bidirectional".
- Q10 uses the outside-to-inside order "NAT, then policy routing" from 6209-5. The chapter gives "NAT, then routing" for that direction but does not place PBR explicitly. A careful reader can deduce it, but it is the hardest step of the quiz.

## Mock-exam overlap
I read all 55 bank questions of 3.2.4 and 3.3.2 first. The quiz tests other decisions: a packet that matches no entry, packet-level versus route-level match criteria, timers with `verbose`, the inside-interface ACL (inside local) versus the outside ACL after NAT (PAT global shared by all hosts), the addresses the server sees with static NAT, a PBR egress interface without `ip nat outside`, a four-packet next-hop matching item, the side effects of the outside ACL's implicit deny on PAT and server replies, equivalent route-map designs, and PBR on the outside interface matching the inside local address.

## Chapter remarks
- Chapter 36 is consistent with the fetched pages on everything the quiz uses. The Catalyst 9300 page also lists that PBR does not apply to fragments, multicast or traffic into GRE tunnels; the chapter's exam tip lists only some of these restrictions (optional for FIX-course).
