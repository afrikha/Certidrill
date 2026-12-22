# QZ-ensld-25-multicampus-route-control-vrfs — report

File: `content/ensld/quizzes/25-multicampus-route-control-vrfs.yaml`. 10 questions, English only: 2.3.3 = 01, 08; 2.3.4 = 03, 07; 2.3.5 = 02, 05, 06, 09; 2.3.7 = 04, 10.
Types: 8 single, 1 dragdrop (06), 1 multi (07, three answers). Difficulty: 1, 1, 2, 2, 2, then 3 for 06 to 10. Correct letters of the singles: a 2, b 2, c 2, d 2.
`npx tsx factory/check-quiz.ts ensld 25-multicampus-route-control-vrfs`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 24 bank questions on the four objectives (`ensld-2b-sum-*`, `flt-*`, `vrf-*`, `ensld-2c-rd-*`) were read first, with the neighboring ones in routing, wan and services. The nearest pairs:

- 07 and `2b-flt-campus-as-transit`: the bank stops a campus from being a transit; the quiz makes it a transit for two pairs only, in both directions.
- 09 and `2b-flt-reachability-is-not-learning`: same principle (a default route covers a prefix that isn't learned). The bank adds an ACL or a VRF; in the quiz the VRFs exist and meet again in the global table of the Internet edge.
- 10 and `2c-rd-external-eigrp-wrong-path`: the bank's answer is the inbound tag filter; the quiz starts with that filter in place and tests its cost (chapter: "R2 no longer has the path through R1 as a backup").
- 03 and `1c-ospf-partner-connection`: the bank chooses the protocol at a partner border; the quiz chooses the form of the filter.
- 06 and `2b-vrf-when-mpls`, `2b-vrf-guest-over-foreign-core`: the quiz compares four techniques; the landlord's core of network 2 is also the setting of the second one.

## Sources (read 2026-12-22)

- WebFetch, extracts made by a small model, one www.cisco.com call per message: tech notes 8606, 15986 and 26634 (first part), VRF-lite for Catalyst 9500 17.18, OSPF command reference A (first part), OSPF inbound filtering 17.x, routed access design guide (first part), Nexus 9000 10.2 VRF route leaking (not cited).
- Path Isolation Design Fundamentals: WebFetch returned no text; the text was extracted from the PDF that WebFetch saved. Pages up to 24 were read.
- RFC text downloaded from rfc-editor.org, relevant sections only: 2328 (12.4.3), 3704 (2.2), 4271 (9.1.2), 4364 (P routers), 4577 (4.2.5.1), 7348 (MTU).
- `Network_Virtualization/ServEdge.html` now gives a page without the guide. It wasn't replaced by an unofficial copy.

## Doubts

- 09: no page read describes traffic between VRFs that follows the default route to a shared exit. It is deduced from IP forwarding: E1 has one table, no filter and a route to each VRF. The PDF only says that a default route is typically leaked at the Internet edge.
- 10: deduced from the administrative distances, the inbound filter page ("no effect on LSA flooding") and the chapter. Not tested in a lab. The result of option b assumes that the North routes redistributed by one router reach the other through South.
- 08: RFC 2328, 12.4.3, condenses intra-area routes only. The IOS XE command reference extract doesn't repeat this limit.
- 06: GRE for network 2 is Cisco's advice for a core that isn't under the control of the organization. VXLAN could also cross an IPv4 core; the stem asks for a different technique for each network, and only VXLAN fits network 4. The figures 8 bytes (two labels) and about 50 bytes (VXLAN over IPv4) are header arithmetic.
- 05: the comparison with a router without VRF rests on the command reference (the checks concern an OSPF process associated with a VRF).
- No question depends on the number of VRFs that VRF-lite can support (listed as unsettled in the pipeline notes).

## Chapter to complete / correct

Chapter `25-multicampus-route-control-vrfs`:

1. Section `vrf-path-isolation`, to correct: "Cisco's campus virtualization guide considers VRF-lite complex to operate beyond about **8 VRFs** and points to MPLS above that." The first half is right (Table 1, note 1: more than 8 VRFs is complex to manage, operate and troubleshoot). The second half skips a step: the guide puts EVN (Easy Virtual Network) up to 32 virtual networks, and names MPLS above 32. Either mention the intermediate step as history or write that the guide presents MPLS for large numbers of VRFs. Source: https://www.cisco.com/c/dam/en/us/td/docs/solutions/Enterprise/Campus/Network_Virtualization/sccsol-over.pdf
2. Section `redistribution-design`, to complete: "Clear policy boundary, AS path loop prevention, separate administrations". The AS path protects a route only while it stays in BGP. A route redistributed into the IGP at one border and back into BGP at another starts with a new AS path, so each border should advertise only the prefixes of its own campus. Deduced from RFC 4271, 9.1.2 (loop detection reads the AS_PATH attribute). Source: https://www.rfc-editor.org/rfc/rfc4271.html
3. Section `summarization-boundaries`, to complete: the OSPF row "ABR (between areas) or ASBR (external routes) only" doesn't say that a range condenses only the intra-area routes of an area. A second level of summary (block, then campus) isn't possible with ranges in one OSPF domain; question 08 uses this. Source: https://www.rfc-editor.org/rfc/rfc2328.html
4. Section `inter-vrf-services`, to complete: "User VRFs then have no route to one another, because routes imported from one VRF are not passed on to a third." Add that a default route toward a shared exit can still join them if this device has routes to all the VRFs and no packet filter; question 09 uses this (deduction, see Doubts). Source for the default route leaked at the Internet edge: the PDF of point 1.
5. Section `redistribution-design`, to complete: "The cost is that R2 no longer has the path through R1 as a backup." Give the remedy: the EIGRP domain extended over the link between the two border routers; question 10 uses this (deduction). Source for the filter: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-inbound-0.html

Mock-exam questions: no error found in the 24 questions.
