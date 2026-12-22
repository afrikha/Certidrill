# QZ-ensdwi-43-segmentation-topologies — report

`content/ensdwi/quizzes/43-segmentation-topologies.yaml`: 10 questions, all `status: draft`. `check-quiz.ts`: 0 problems, 0 warnings (run again after the reread).

| Position | Objective | Type | Topic |
| --- | --- | --- | --- |
| 01 | 4.3.1 | single | Command that lists VRFs and interfaces |
| 02 | 4.3.2 | single | Topology page: activate, then deploy |
| 03 | 4.3.1 | single | Devices that need the VRF of a new segment |
| 04 | 4.3.2 | single | BFD sessions of a hub and of a spoke (40 routers, 2 hubs) |
| 05 | 4.3.1 | single | Redistribute a leaked route into OSPF |
| 06 | 4.3.1 | dragdrop | Cause of four segmentation symptoms |
| 07 | 4.3.1 | single | One-way effect of a VPN membership policy |
| 08 | 4.3.2 | ordering | Route from spoke to spoke through a transport gateway |
| 09 | 4.3.1 | multi (2) | Leaked routes and OMP, in both directions |
| 10 | 4.3.2 | multi (3) | Review of a simplified hub-and-spoke plan |

## Sources

- All cited pages were read with WebFetch on 2026-12-22. WebFetch returns summaries and short quotes, not full text.
- For the VPN membership direction, the text extracts of QZ-ensdwi-41 (scratchpad) were also searched. They match the WebFetch answer on the policy operation page: the policy is always applied to the OMP updates sent to the routers, and no direction is set.
- No `show` output is used as an exhibit. The exhibits of 05 and 09 follow the `route-replicate` listings of "Configure route leaking" and the `sdwan omp` lines of the Segmentation guide. The exhibit of 10 is a plan, not device output.

## Doubts for review

1. **10, VRF 40 on the hub.** No fetched page says that a transport gateway needs the VRF to re-originate its routes. This is deduced from the per-VRF routing tables and labels.
2. **04, session between the two hubs.** Cisco says that hubs receive all TLOCs. The session between Hub1 and Hub2 is deduced from that sentence; no page gives a count.
3. **05, `redistribute static` as a wrong option.** Cisco states the need for the `vrf` keyword for BGP (`redistribute connected vrf 1` instead of `redistribute connected`). The question applies the same rule to OSPF. The syntax line on the page includes `subnets`; the complete example on the same page omits it. The question uses the form with `subnets`.
4. **09, leaked routes and OMP.** "OMP doesn't advertise any leaked routes from service VPNs into the overlay network" is a note in the configuration example for route leaking, not an item of the restrictions page.
5. **07 and 10, sites outside the membership policy.** Cisco says that the Controllers send all VPN routes when there is no membership policy. The questions apply this to sites that the policy does not list.
6. **06, distribution of the causes.** The symptoms are described in prose and combine several pages; no single page lists them.
7. No answer depends on `export-to`, on the default action keyword of a VPN membership policy, or on the default OMP advertisement of connected routes.

## Chapter 43: points for FIX-ensdwi-course

1. **Leaked routes and OMP.** The chapter says that OMP routes do not take part in leaking. It does not say the reverse, that OMP does not advertise leaked service VPN routes into the overlay. Question 09 relies on it, so a sentence in section sharing-between-vpns would help.
2. **Redistribution of leaked routes.** The chapter says that they must be redistributed, without the command. Question 05 uses `redistribute vrf 50 static subnets route-map ...`; an example would help.
3. **Hub VRFs.** The simplified hub-and-spoke section could say that the hub needs every VRF that spokes use between them (question 10), if a reviewer confirms doubt 1.

No error was found in the mock-exam questions read for 4.3.1 and 4.3.2.
