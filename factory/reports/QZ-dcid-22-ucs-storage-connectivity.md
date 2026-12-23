# QZ-dcid-22-ucs-storage-connectivity: quiz report (2026-12-23)

10 questions in `content/dcid/quizzes/22-ucs-storage-connectivity.yaml`: 2.2.1 = 3 (01, 04, 09), 2.2.2 = 3 (02, 06, 07), 2.2.3 = 4 (03, 05, 08, 10). Types: single 8, multi 1, dragdrop 1. Correct option the longest in 2 of 8 `single`.

Check: `npx tsx factory/check-quiz.ts dcid 22-ucs-storage-connectivity` → 0 problem, 0 warning.

## Sources read on 2026-12-23

`www.cisco.com` with WebFetch, each fetch alone in its message (extracts, not full text): UCS Manager 6.0 storage guide (SAN ports and port channels, twice; direct attached storage), appliance port tech note 116075, Intersight storage best practices; the Ethernet modes white paper and the disjoint Layer 2 chapter were read for quiz 21 the same day. Intersight domain policies with Playwright. No refusal, no instruction addressed to an AI, no git command, no sub-agent.

## Doubts

- No SAN port channel of the quiz has more than four links, so no answer depends on the open point on the limit (see below).
- 01: the pages read describe FCoE inside the domain only in part. That LAN and Fibre Channel share the adapter and IFM links comes from the chapter.
- 03: that the path of standalone servers would cross the fabric interconnects follows from the cabling. The tech note covers storage reached from outside the domain through the upstream network.
- 07: "no vPC for SAN uplinks" is the reading of the chapter. The pages say that a SAN port channel goes from a fabric interconnect to its MDS switch, one per side.
- 10: end-host mode for appliance ports is stated for X-Series Direct only. Design 4 also fails because switch mode has no fabric failover, so the answer doesn't rest on that point.
- Not tested, as the notes ask: restart on a change of Fibre Channel mode, Ethernet mode of an FCoE storage port, effect of *Warning* on an appliance port.
- Bandwidth figures are nominal and invented.

## Chapter to complete / correct

- `22`, section `storage-bandwidth`, table line "5 x 32G FC               160 Gbps     128 Gbps" and sentence "If one more link may fail at the same time, five are needed.": **new element on the limit of four links.** The UCS Manager 6.0 page gives the limit right after a sentence on the 9108 100G: "You can create up to two Fibre Channel port channels in each Cisco UCS domain with Cisco UCS Fabric Interconnects 9108 100G", then "Each Fibre Channel port channel can include a maximum of four uplink Fibre Channel ports." It names no other model, so the limit seems to concern X-Series Direct. WebFetch gives extracts: read the paragraph again before the correction. In the Intersight port policy help, "FC uplink port channel is 4" stands in a list next to "(combined) is 12" and "Ethernet ports per port channel is 16", so it looks like a number of port channels, not of links. Simplest correction: say "on X-Series Direct, at most four links in each Fibre Channel port channel". Sources: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Storage-Mgmt/6-0/b_ucsm_gui_storage_management_guide_6_0/m-san-ports-and-port-channels.html and https://intersight.com/help/saas/resources/domain_policies
- `22`, section `connection-options`, sentence "Cisco's UCS Manager guide recommends storage connected through northbound switches, and direct attachment for small implementations.": the extract of the 6.0 page on direct attached storage doesn't contain this recommendation. It says that switch mode suits a domain without a SAN. Find the page or soften the sentence. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Storage-Mgmt/6-0/b_ucsm_gui_storage_management_guide_6_0/m-direct-attached-storage.html
- `22`, section `fc-modes`, bullet "**VSAN numbers.** Some ranges don't work: 3040 to 4078 in switch mode, 3840 to 4079 in end-host mode with trunking or port channels.": the extract confirms the second range and VSAN 4079, but doesn't show the first. To read again on the same page.
