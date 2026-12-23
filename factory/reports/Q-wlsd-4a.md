# Q-wlsd-4a — questions for 4.1.1 and 4.1.2 (2026-12-23)

## Result
- 50 files in `content/wlsd/questions/availability/`, prefix `wlsd-4a-`: 4.1.1 = 18 (`lag-`), 4.1.2 = 32 (`sso-`).
- Types: single 37, multi 8, dragdrop 3, ordering 2. Difficulty: easy 12, medium 26, hard 12. Exhibits: 20 (40 %, a little above a third).
- Correct positions of the `single`: a 8, b 10, c 10, d 9. The correct option is strictly the longest in 11 of 37.
- `CERT=wlsd npx tsx factory/validate.ts --prefix wlsd-4a-`: 0 problem. `content:validate`: 0 problem, 0 warning.

## Rule slip
- **Once, two www.cisco.com WebFetch calls went out in the same message**: the SSO deployment guide (PDF) and the first part of the best practices guide. All the other www.cisco.com fetches were alone in their message. No `curl` on that site, no git command, no sub-agent.

## Sources read
`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`

| Page | Read as | Used for |
|---|---|---|
| `CG/m_vewlc_high_availability.html` | WebFetch extracts, characters 0 to 200,000 of 224,803 | conditions of the pair, RMI, gateway check and its static route, what is lost, standby at its RMI address |
| `CG/m_lacp_pagp.html` | WebFetch extract | one VLAN on one port channel, no failover between port channels, at least two ports, one speed for each group |
| `CG/m_mesh_ewlc.html` | WebFetch extract, first 100,000 characters | only root access points support SSO |
| https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html | WebFetch extracts, characters 0 to 300,000 of 324,861 | load balancing on both sides, allowed VLANs, RADIUS addresses, 30 m of copper |
| https://www.cisco.com/c/dam/en/us/td/docs/wireless/controller/9800/17-6/deployment-guide/c9800-ha-sso-deployment-guide-rel-17-6.pdf | text extracted locally from the copy stored by WebFetch | topologies, fault table, no preemption, LACP on the standby, three controllers |
| https://www.cisco.com/c/dam/en/us/td/docs/wireless/controller/9800/17-4/deployment-guide/c9800-n-plus-1-high-availability-wp.pdf | same | SSO compared with N+1 |
| `configuring_etherchannels.html` and `configuring_cisco_stackwise_virtual.html` (Catalyst 9500, 17.13) | WebFetch extracts | modes, default load balancing, loss of a link or of a switch |

No refusal. No instruction addressed to an AI in the extracts.

## Figures (invented, recomputed)
- `lag-links-for-the-busy-hour`: 7.5 + 3 = 10.5 Gb/s in each direction; 8 Gb/s for one link at 80 %, 16 for two; 10.5 / 30 = 35 % with three links left.
- `lag-video-leaves-at-the-access`: 11 + 2 + 4 + 2 = 19; without the video 6; 10 Gb/s remain.
- `lag-one-direction-is-uneven`: 8.3 Gb/s in each direction. `lag-three-links-on-one-side`: 10 or 30 Gb/s remain, then 20, for 17.
- `lag-narrow-point-of-the-path`: remaining 50 / 30 / 10 / 10 Gb/s for 18 / 24 / 12 / 6.
- `lag-pair-with-guest-switch`: 2 controllers x 2 port channels x 2 links = 8 ports.
- `sso-smallest-management-subnet`: 2 x 3 + 1 = 7 addresses, /28. `sso-fact-still-missing`: 590 access points for 2,000.

## Doubts
1. **`sso-calls-lose-their-priority`**: the guide says that the flow states of the application recognition are lost at a switchover in local mode. That a call in progress is no longer marked and a new call is marked is a consequence given in the stem, not a sentence of Cisco. To reread before publishing.
2. **Fault table of the pair** (`sso-dd-lost-path-to-result`, `sso-four-pairs-one-ready`, `sso-work-on-the-power-feed`): the detailed table comes from the 17.6 guide; the 17.18 extract confirms the main lines. The questions ask for the result, not for the name of the state of a controller that lost its redundancy port link.
3. **`sso-event-that-ends-calls`**: the times are in the stem (tests of the customer, about 8 seconds for the default gateway check). Nothing asks for an exact time.
4. **Double crossing of the port channel**: arithmetic on the path of centrally switched traffic, stated in the stems that need it.
5. **`sso-fact-still-missing`**: asks about the management VLAN only. I found no sentence of Cisco on the client VLANs.
6. **`sso-fan-failure-nobody-saw`**: recent releases also show some information on the standby through the active controller. The stem says that the platform receives the values of the active one only.
7. **`sso-three-controllers-in-stock`, `sso-capacity-of-a-pair`**: capacities are in the stem or the exhibit.
8. Not asked, because the pages differ or say nothing: the switch that carries the redundancy link, LACP on a virtual pair.

## Overlap to watch
- `sso-guests-after-each-switchover` (mobility MAC address) was written, then removed: `wlsd-3c-pair-sheet-before-the-failover` tests the same decision.
- `sso-three-controllers-in-stock` is near `wlsd-4b-np-dd-pair-and-third-controller`: here the choice of the devices, there the consequences.
- `lag-switch-with-management-fails` is near `wlcor-3b-two-port-channels-plan`: here the effect of a failure, there the error of a plan.
- `sso-hour-of-the-planned-switchover` is near `wlcor-6a-clients-kept-by-switchover`: same fact, here to choose a time.
- `lag-hsrp-cores`, `lag-one-direction-is-uneven`, `sso-dd-lost-path-to-result` and `sso-gateway-restarts` are near examples of chapters 41 and 42, with other data.
- `wlsd-4b-` had 37 files and `wlsd-4c-` 18 when I compared.

## Chapter to complete / correct
- `42-stateful-switchover` (optional, section `links`): add "Monitor the standby at its RMI address, with SSH, NETCONF or RESTCONF: its web interface isn't available there." Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_vewlc_high_availability.html
- `41-link-aggregation`: nothing to correct.
