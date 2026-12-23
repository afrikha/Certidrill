# QZ-dcid-34-san-oversubscription: quiz report (2026-12-23)

`content/dcid/quizzes/34-san-oversubscription.yaml`: 10 questions, all 3.3.3. Types: single 7, multi 1, dragdrop 1, ordering 1. The right answer is the longest option in 0 of 7 `single` questions. Check: 0 problem, 0 warning.

## Sources read on 2026-12-23

- www.cisco.com with WebFetch, each page alone in its message (extracts, not the full text): MDS 9.x interface buffers; MDS 9.x congestion management (characters 0 to 200,000 of 297,000); slow-drain and SAN congestion FAQ.
- Two PDFs, the slow-drain white paper (2016) and the SAN design paper (2017): WebFetch returned them unreadable. The text was extracted from the copies that WebFetch stored outside the repository.

## Doubts

- All loads, ports and distances are invented and given in the stem or exhibit. Calculations use nominal speeds. The ratio of 6:1 in `34-10` is a rule of the fictional company, not a Cisco recommendation.
- `34-03`, `34-04`, `34-10`: the SAN design paper supports the two redundant fabrics, not the calculations.
- `34-05`: 31 km is a division (500 / 16), for full frames.
- `34-07`: the formula, the direction of the receive credits and the fact that both sides may differ are in the guide. The case is my application.
- `34-08`: the FAQ says that dynamic ingress rate limiting drops no frame and doesn't need an upgrade of end devices. The extracts of the congestion chapter don't say so.
- `34-09`: the order comes from the example of the white paper (host, switch 2, ISL, switch 1, array).

## Overlap

Neighbours in the mock exam: `34-06` and `dcid-3c-os-dd-finding-response` (one remedy per finding there; here, only one remedy is judged, and one case appears after the failures); `34-07` and `dcid-3c-os-credits-small-frames` (one direction there, two different directions here); `34-10` and `dcid-3c-os-isl-two-failures` (here, the ratio and the ports of the director also decide); `34-08` and `dcid-3c-os-mu-protect-shared-isl`.

## Chapter to complete / correct

- `34-san-oversubscription`, section `credits-distance`, sentence "They come from a pool shared by a group of ports, require the Enterprise license, and are set on both sides of the link.": the receive credits of one side are the transmit credits of the other, and the numbers don't have to match. Each side is calculated with the average size of the frames that it receives (tested by `34-07`). Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/configuring_interface_buffers.html
- `34`, section `slow-drain`, sentence "It then stops returning credits to the previous switch.": complete it with the last step. The first switch also stops returning credits to the array port, so other hosts that read from this port wait too (tested by `34-09`). Source: https://www.cisco.com/c/dam/en/us/products/collateral/storage-networking/mds-9700-series-multilayer-directors/whitepaper-c11-737315.pdf

## Access

No refusal, no instruction addressed to an AI, no git command, no sub-agent.
