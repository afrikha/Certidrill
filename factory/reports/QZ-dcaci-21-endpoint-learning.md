# QZ-dcaci-21-endpoint-learning — end-of-chapter quiz, DCACI chapter 21

File: `content/dcaci/quizzes/21-endpoint-learning.yaml`, 10 questions `dcaci-qz-21-01` to `-10`, objective 2.1.1, English only, all `draft`.
Check (2026-12-22): `npx tsx factory/check-quiz.ts dcaci 21-endpoint-learning` → 1 quiz file, 0 problem(s), 0 warning(s), run again after the final reread.

## Layout

| # | Diff. | Type | Decision tested |
|---|---|---|---|
| 1 | 1 | single | One MAC address with three IP addresses is one endpoint |
| 2 | 1 | single | COOP database of a spine to check whether the fabric knows a host |
| 3 | 2 | dragdrop | Endpoint table, routing table or ARP table (reuse) |
| 4 | 2 | single | A MAC-only endpoint is not probed before it ages out |
| 5 | 2 | single | vPC with LACP removes the moves without changing the learning settings |
| 6 | 3 | dragdrop | What five kinds of packets teach a remote leaf (reuse) |
| 7 | 3 | ordering | First packet through the proxy, reply, and which leaf applies the contract |
| 8 | 3 | single | Two endpoint tables → Limit IP Learning on, Enforce Subnet Check off |
| 9 | 3 | dragdrop | Bridge domain or VRF retention policy, five timers |
| 10 | 3 | multi (2 of 5) | One-way traffic after a move: bounce entry, then endpoint announce |

## Mock-exam overlap

The bank questions of 2.1.1 were read, as were the stems of 2.2.1 to 2.2.3. The closest ones, with the difference:

- 7 and `dcaci-2a-egress-policy-first-packet`, `dcaci-2b-uu-order-proxy-hit`: the quiz adds the reply, routed traffic and the change of enforcement leaf.
- 8 and `dcaci-2a-limit-ip-learning-effect`, `dcaci-2a-enforce-subnet-check`: the quiz starts from two outputs and asks for the settings.
- 9 and `dcaci-2a-remote-ip-aging-vrf-policy`: the quiz uses two complete policies and five timers.

## Sources downloaded on 2026-12-22 (cisco.com, with curl)

- ACI Fabric Endpoint Learning White Paper (covers features up to 5.2(1))
- ACI Design Guide, "Cisco ACI endpoint management" sections and Table 10
- Tech note 218037 (output layouts)
- Guidelines for dataplane IP address learning, 6.2(x) (read to avoid doubtful points; not referenced)

## Doubtful points avoided

No answer depends on gratuitous ARP with IP data-plane learning disabled per subnet or host, the Rogue EP Control threshold, the default of IP Aging, the limits of Move Frequency, or L2 Unknown Unicast in Flood mode with ARP Flooding disabled. In question 8, option c uses the VRF option only.

## Not confirmed

- The exhibits of questions 8 to 10 are written from published layouts (tech note 218037 for `show endpoint`; parameter names of the white paper for the retention policies). They do not come from a live fabric.
- Question 10: the flush of the stale remote entry when an IP bounce entry ages out is documented in both papers, but the case with a remote interval longer than the bounce interval is deduced from that rule.

## Chapter 21, points to check (not edited)

- "Aging and the endpoint retention policy": the recommendation "twice the remote aging interval plus 30 seconds" was not found in the pages listed above. No question uses it.
- "Settings that restrict learning", Enforce Subnet Check: for remote learning, the white paper says that the subnet must belong to the VRF **and be present on the egress leaf**; the chapter says only "a bridge domain subnet of the VRF". Question 8 uses an address outside all the subnets, so both wordings give the same answer.
- The corrections already listed in `FIX-dcaci-bank-forwarding.md` for this chapter were still not applied when the quiz was written.
