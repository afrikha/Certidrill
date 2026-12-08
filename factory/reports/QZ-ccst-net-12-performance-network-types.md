# QZ-ccst-net-12-performance-network-types — report

File: `content/ccst-net/quizzes/12-performance-network-types.yaml`, 10 questions en+fr, ids `ccstnet-qz-12-01` to `-10`.
Check: `npx tsx factory/check-quiz.ts ccst-net 12-performance-network-types` → 0 problem(s), 0 warning(s), after a candidate reread and a second run.

## Layout

| # | Obj. | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 1.2.1 | 1 | single | 18 ms source-to-destination time = latency |
| 2 | 1.3.1 | 1 | single | Floor switch an IP phone plugs into = access layer |
| 3 | 1.2.1 | 2 | single | Browser shows 11.5 MB/s on a 100 Mbit/s line = 92 Mbit/s, normal |
| 4 | 1.3.1 | 2 | single | Hub swapped for a switch: physical star unchanged, logical topology changes |
| 5 | 1.2.1 | 2 | single | iperf3 gives 94 Mbit/s on one PC and 940 on the others: check that PC's negotiated link speed |
| 6 | 1.2.1 | 3 | ordering | Delays at one hop, in order: processing, queuing, serialization, propagation |
| 7 | 1.3.1 | 3 | dragdrop | Failure effects in an extended star (building switch), a full mesh and a hub-and-spoke WAN |
| 8 | 1.2.1 | 3 | single | `iperf3 -u -b 50M` showing 50 Mbit/s with no loss does not give the link's maximum |
| 9 | 1.3.1 | 3 | multi | Branch VPN tunnels to HQ only: a logical hub-and-spoke, and branch-to-branch traffic goes through HQ |
| 10 | 1.2.1 | 3 | multi | Serialization versus propagation on a slow short link and a fast long link (arithmetic) |

None of these repeats a decision with the same answer from the 42 mock-exam questions of 1.2.1 and 1.3.1. Where a quiz question touches the same area, it tests a different decision. Q3 asks for a reading of the rate, while the mock asks for a transfer time. Q4 asks what changes when the hub is replaced, while the mock asks for the hub network's topology. Q7 tests failures of a building switch, a mesh link and the hub, while the mock tests the failure of a single central switch. Q10 combines both delays, while the mock compares serialization alone.

## Sources fetched (2026-12-08)

- Cisco "Understanding Delay in Packet Voice Networks" (5125-delay-details)
- iperf3 "Invoking iperf3" (software.es.net): `-s`, `-c`, port 5201, `-t` 10 s, `-u`, `-b` (default 1 Mbit/s for UDP, unlimited for TCP), `-R`
- Cisco Campus LAN and WLAN design guide: access, distribution and core layers, collapsed core
- Meraki Auto VPN Configuration Settings: spokes reach other spokes through their hubs; all hubs make a full mesh
- Cisco auto-negotiation tech note 10561-3: check speed and duplex
- SECL 1.0 Glossary PDF, read as text: hub, switch, star, bus, hierarchical star, full mesh, partial mesh, delay, bandwidth

## Doubts and unverified points

- **Propagation speed: the chapter and Cisco differ.** The chapter says about 200,000 km/s, or 5 ms per 1,000 km. Cisco's delay page uses the G.114 estimate of about 6 µs/km, or 6 ms per 1,000 km. Q10 states 200,000 km/s as an assumption in its stem, and its explanation shows that 6 µs/km leads to the same conclusions. FIX-ccst-net-course: the chapter could say "about 5–6 ms per 1,000 km (Cisco uses 6 µs/km after ITU-T G.114)".
- **Link at 100 Mbit/s because of a damaged pair: not verified.** The chapter's claim that a damaged pair can make a gigabit link come up at 100 Mbit/s was not found on a fetched page; the 10561-3 tech note does not say it. Q5 therefore names no cause. Its correct answer is only "check the negotiated speed", backed by the 94-versus-940 reasoning that the chapter teaches.
- **Delay order in Q6 comes from the definitions, not from a Cisco page.** The Cisco page gives queuing, then serialization, then the network, but no explicit order for one router. Processing has to come first because the router must choose the output interface before the packet can wait in that interface's output buffer. Propagation comes after serialization.
- **Q6 distractor "ack".** That a router does not wait for the next router to acknowledge each frame is general knowledge, not taken from a fetched page.
- **Glossary reference is old.** The SECL 1.0 Glossary dates from 2003–2006. It is used for definitions only, as in 28 mock-exam questions. No current accepted Cisco page with these topology definitions was found.
- **Meraki URL.** The canonical Meraki URL is under `/SASE_and_SD-WAN/MX/...`. The older `/MX/Site-to-site_VPN/...` path also served the page during the fetch.
- **No command-output exhibits.** iperf3 values appear in the stems as plain text, because the fetched iperf page shows no sample output. The only exhibit is Q7's network documentation, in prose.
- **Catalyst 9200 LED.** Nothing in the quiz depends on the alternating port-LED meaning.
