# QZ-ensld-31-wan-options-provider-vpns — report

File: `content/ensld/quizzes/31-wan-options-provider-vpns.yaml`. 10 questions, English only.
Objectives: 3.1.2 (01), 3.1.1 (02, 07), 3.1.3 (03), 3.1.4 (04), 3.1.5 (05), 3.1.6 (06), 3.2.3 (08, 10), 3.2.2 (09).
Types: 7 single, 2 multi (06, 10), 1 dragdrop (07). Difficulty: 1, 1, 2, 2, 2, then 3 for 06 to 10. Correct letters of the singles: a 2, b 1, c 2, d 2.
`npx tsx factory/check-quiz.ts ensld 31-wan-options-provider-vpns`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The bank questions on the eight objectives were read first (stems of all, options and answers of most). Nearest pairs:

- 03 and `me-dd-service-shape`, `me-shop-transfers`: the bank tests E-Tree against E-LAN; the quiz tests which sites must be roots.
- 04 and `dw-routed-protection`: the bank leaves the failure to the routers; here only optical protection fits.
- 06 and `ed-data-center-first`, `ed-branch-one-device`: a half-converted branch that became a transit site isn't in the bank.
- 07 (design 1) and `l2-evpn-both-links`: same fact (VPLS is single-active), asked as a consequence.
- 08 and `s2-shape-each-branch`: the bank answer is a shaper per site at the hub (Layer 2 service, one source); here several sources make this answer fail.
- 10 and `s3-same-as-everywhere`: `allowas-in` is one of three corrections here, next to the route limit and the choice of provider.

## Sources (fetched 2026-12-22)

- RFC 2328, 4271, 4364, 4762, 7209, 7432, 8317, read as `.txt` with WebFetch (extracts, not the full text; the long ones in part). The references give the `.html` address used by the bank.
- www.cisco.com, one WebFetch call per message, no refusal: Catalyst SD-WAN design guide (first 200,000 of 250,000 characters), DWDM introduction, LTE antenna guide (revision 4.0, October 2018), QoS at-a-glance for MPLS VPN providers (2005), tech note 112236 (`allowas-in`), IOS XE 17.x MPLS guide (`as-override`, not referenced). For the PDF files, the text was extracted from the copy saved by WebFetch.
- Mplify Carrier Ethernet page.

## Doubts

- 03: RFC 8317 says that a root communicates with roots and leaves; the Mplify page read doesn't mention several roots.
- 05: the RSRP and throughput values are invented. The Cisco guide advises against a basement and in favor of a better antenna place or a survey; it gives no table that links RSRP to throughput.
- 06: the guide says that underlay routing in a branch can create loops and a transit site. The two cures are deduced from it and from the chapter.
- 07: designs 3 and 4 rest on the chapter (BFD, address translation); no source was read again for them.
- 08: the source is from 2005. It states the principle (the customer depends on the PE-to-CE policy of the provider), which hasn't changed. The figures are invented.
- 09: the behavior is deduced from RFC 2328 (sections 2.1.1 and 12.4.1.4). The RFC discusses it for non-broadcast networks; the same model applies to an E-LAN that has lost its full reachability. No Cisco page read describes this exact case.
- 10: the AS path 64500 64500 follows from the description of `as-override` (replacement, then the usual addition of the provider AS). The route limits are facts of the exhibit.

## Chapter to complete / correct

Chapter `31-wan-options-provider-vpns`. No error found; these points deserve a sentence:

1. Section `layer2-services`, table row "Hub (root) to spokes (leaves); leaves cannot talk to each other": add that a service can have several roots, that roots reach one another, and that a second data center must be a root too (question 03). Source: https://www.rfc-editor.org/rfc/rfc8317.html
2. Section `l2vpn-design`, "Count adjacencies. On one E-LAN, *n* routers form up to n(n−1)/2 adjacencies [...] OSPF reduces them with a designated router": add the limit of the broadcast network type when the provider loses the path between two sites only (black hole), and the point-to-multipoint type as the cure (question 09). Source: https://www.rfc-editor.org/rfc/rfc2328.html, section 2.1.1
3. Section `l3vpn-design`, "**QoS.** The provider honors only the classes in the contract.": add that several sites can fill the circuit of one site together, so only the output of the provider edge router can protect voice; a shaper at one site isn't enough (question 08). Source: https://www.cisco.com/en/US/technologies/tk543/tk759/technologies_white_paper0900aecd80295abb.pdf
4. Section `l3vpn-design`, "the provider's timers, route limits and policies are part of your convergence": add the remedy for route limits, one summary per site (question 10). No Cisco source read for the limit; arithmetic.
5. Section `cellular`, "Survey the site and plan an external antenna.": add RSRP as the value to survey, and a short low-loss cable (question 05). Source: https://www.cisco.com/c/dam/en/us/td/docs/routers/access/interfaces/software/deployment/guide/guide_100413.pdf
6. Section `sdwan-edge`, "A branch that routes through both the overlay and the old WAN risks loops and becoming a transit site.": add the cure when a complete conversion isn't possible, announce only local prefixes on both sides (question 06). Source: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/SDWAN/cisco-sdwan-design-guide.html

No error noticed in the bank questions of these objectives; their facts weren't checked again.
