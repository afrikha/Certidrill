# QZ-ensld-15-bgp-policy-path-preference — report

File: `content/ensld/quizzes/15-bgp-policy-path-preference.yaml`. 10 questions, English only.
Objectives: 1.5.1 = 01, 06; 1.5.2 = 02, 03, 09; 1.5.3 = 04, 05, 07, 08, 10.
Types: 6 single, 2 multi (06, 09), 1 ordering (07), 1 dragdrop (08). Difficulty: 1, 1, 2, 2, 2, then 3 for 06 to 10. Correct letters of the singles: c, a, d, b, c, b.
`npx tsx factory/check-quiz.ts ensld 15-bgp-policy-path-preference`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The bank questions on 1.5.1, 1.5.2 and 1.5.3 (`ensld-1c-af-*`, `-filter-*`, `-path-*`) were read first. The nearest pairs:

- 03 and `filter-maximum-prefix-value`: the bank asks for the value of the limit; the quiz asks which filter protects against a leak from the partner's own network.
- 06 and `af-ipv6-policy-missing`: the bank asks for a missing outbound filter; the quiz audits LOCAL_PREF and the prefix limit per family, and the outbound filters are sufficient.
- 09 and `filter-transit-two-filters`: both have the prefix list of own blocks as a correct option. The cause differs: redistribution through OSPF empties the AS path, so `^$` accepts the routes.
- 10 and `path-strict-backup-community`: both use a community that gives a value below the provider's 80. In the quiz, three of the four designs send the right community, and the outbound policy decides between them.
- 08 and `path-two-ways-strict-backup`: the bank asks how to repair a prepended backup; the quiz asks where the traffic of five networks enters.

## Sources (fetched 2026-12-22)

- WebFetch extracts (made by a small model, not the full text): RFC 1998, 4271, 4760, 7454; Cisco 13753, 25160, 217964, "Configuring a Basic BGP Network" and "Connecting to a Service Provider Using External BGP" (IOS XE 17.x). Sections 6.1.4 and 9 of RFC 7454 were also read in the text file from rfc-editor.org.
- BGP command reference, page `bgp-m1`: the extracts were cut before `neighbor maximum-prefix`. Not cited.
- Deviation from the wave rule: the first www.cisco.com call (13753) was sent in the same block as three calls to rfc-editor.org. There was never more than one www.cisco.com call in a message, and all the later ones were alone.

## Doubts

- 06: no page read says in one sentence that the prefix limit counts one family only. It is deduced from the guide: the command is entered in the address-family submode, and address-family configuration applies to the submode where it is entered.
- 07: the order was worked out by hand from the best-path steps, not tested on a device.
- 08: "each prefers routes from its customers" is given in the stem. RFC 1998 documents this practice (100 for customers, 80 for other providers); it doesn't discuss prepending. The effect of prepending follows from LOCAL_PREF being compared before the AS path length.
- 09: the leak is deduced from RFC 4271 (5.1.2: a route originated by a router has an empty AS path inside the AS; 9.4: routes of an IGP can be injected into BGP) and from OSPF having no AS path. No Cisco page read describes this exact scenario.
- 10: the communities 64501:10 and 64502:70 are invented; the values 100, 80 and 70 are those of RFC 1998.

## Chapter to complete / correct

Chapter `15-bgp-policy-path-preference`:

1. Section `route-filtering`, sentence: "Inbound, a network that takes the full table rejects its own prefixes, special-purpose prefixes, prefixes that are too specific and, unless requested, the default route (RFC 7454)." Complete it: RFC 7454, 6.1.4, adds that in some cases, such as multihoming scenarios, the filter on own prefixes should not be applied, because it breaks the redundancy (a site that must reach another site of the company through the Internet). Source: https://www.rfc-editor.org/rfc/rfc7454.html
2. Section `route-filtering`, sentence: "Use two independent outbound filters: a prefix list of your own blocks **and** the `^$` filter. A mistake in one is then stopped by the other." Add the case that shows why: external routes redistributed into the IGP and back into BGP are originated again with an empty AS path, so `^$` accepts them and only the prefix list stops them. Question 09 tests this. Source: https://www.rfc-editor.org/rfc/rfc4271.html
3. Section `address-families`, sentence: "**Policy is per family.** A filter in IPv4 doesn't protect IPv6." Add that LOCAL_PREF policies and prefix limits must also be repeated for each family. Question 06 tests this. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_bgp/configuration/xe-17/irg-xe-17-book/configuring-a-basic-bgp-network.html

No error found in the mock-exam questions on 1.5.1, 1.5.2 and 1.5.3. `ensld-1c-filter-inbound-full-table` (own prefixes rejected) stays correct with point 1, because its stem says that the prefixes are originated from one site only.
