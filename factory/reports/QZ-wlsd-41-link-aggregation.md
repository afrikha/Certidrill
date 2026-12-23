# QZ-wlsd-41-link-aggregation — quiz report (2026-12-23)

`content/wlsd/quizzes/41-link-aggregation.yaml`: 10 questions, objective 4.1.1. Types: single 7, multi 1, dragdrop 1, ordering 1. Check: `npx tsx factory/check-quiz.ts wlsd 41-link-aggregation` → 0 problem, 0 warning. The right answer is the longest option in 1 of 7 `single` questions; positions a 1, b 3, c 2, d 1.

## Sources read

www.cisco.com pages were read with WebFetch, which returns extracts: check the wording before quoting.

- 17.18 LAG chapter: a VLAN on one port channel only, management VLAN on one, no automatic failover between port channels, at least two ports, no mix of speeds, traffic of a failed port moves to the others.
- Best practices guide, characters 100,000 to 200,000: LAG preferred, PortFast trunk, no part in spanning tree, `src-dst-mixed-ip-port` on both sides, LACP on an SSO pair from 17.1.
- SSO deployment guide 17.6 (PDF, text extracted locally from the copy that WebFetch stored): one port channel on each controller, links spread over the pair of switches, redundancy ports back to back, "recommended topology"; LACP to monitor the links of the standby.
- Catalyst 9500, 17.13: EtherChannel chapter (modes, default balancing on the source MAC address) and StackWise Virtual chapter (loss of a link or of a switch).

## Calculations

- 05: (6 - 3) + (2 - 1) = 4 Gb/s.
- 08: Coimbra 0, Bilbao 10, Aarhus 20, Eindhoven 25, Dresden 30 Gb/s.
- 09: 18 / 25 = 72 %; 18 / 20 = 90 %.
- 10: 8, 10, 12.5, 15.6, 19.5, 24.4, 30.5, 38.1 Gb/s from year 0 to year 7; limits 16 (one switch lost), 24 (one link lost), 32 (all links).

## Doubts

- `05`, `10`: the double crossing of the port channel is arithmetic on the path; the stems describe this path.
- `06`: that two controllers can't share a port channel is shown by the topologies of the deployment guide ("single L2 port-channel on each box"), not by a sentence that forbids it. The stem says "physical controllers", because the guide excludes LACP on a virtual pair.
- `03`: "takes a long time" describes the normal behavior of spanning tree; no duration is asked.
- `09`: the speeds of the controller ports are data of the case; no model is named.
- `07`, t3: the page asks for the same Layer 2 configuration on both sides; the effect on one WLAN is the reading of the chapter ("Part of the VLANs doesn't pass").
- Not asked: the switch that carries a redundancy link that isn't direct, and the switch side of the static mode (the 17.18 page contradicts itself).

## Neighbors in the bank

- `04` and `wlsd-4a-lag-switch-with-management-fails`: same topology, here the rule on VLANs, there the effect of a failure (t5 of `07` is one line of a matching).
- `07`, t2 and `wlsd-4a-lag-one-direction-is-uneven`; `06` (d) and the same question: one element of a larger review.
- `10` and `wlsd-4a-lag-links-for-the-busy-hour`: same rule, here the year in which an existing design fails.

## Chapter to complete / correct

- `41-link-aggregation`: nothing wrong found.

## Access and rules

- Every www.cisco.com WebFetch of this chapter was alone in its message. No `curl` on that site.
- No refusal. No instruction addressed to an AI seen. No git command, no sub-agent, no page saved in the repository.
