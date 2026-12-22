# QZ-ensld-26-sd-access-architecture — report

File: `content/ensld/quizzes/26-sd-access-architecture.yaml`. 10 questions, English only, objective 2.4.1.
Types: 7 single (01 to 05, 09, 10), 1 multi (06), 1 dragdrop (07), 1 ordering (08). Difficulty: 1, 1, 2, 2, 2, then 3 for 06 to 10.
`npx tsx factory/check-quiz.ts ensld 26-sd-access-architecture`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 24 bank questions on 2.4.1 were read. For the 28 on 2.5.1, the stems and options were read in part (the listing was cut in the middle), then all 28 were searched for the control plane and backup topics of question 10. The nearest pairs:

- 01, 05 and `anycast-gateway-mobility`: the bank asks which element keeps the address; the quiz asks which mapping value changes (01) and which pool size and flooding setting to choose (05).
- 04 and `wireless-without-wlc-bottleneck`: the bank chooses the design; the quiz follows a packet in over-the-top wireless.
- 06 and `underlay-proposal-review`: other faults (VRFs on intermediate nodes, default permit).
- 08 and `first-packet-order`: the bank orders a first packet; the quiz orders a wireless roam.
- 09 and `mgmt-disaster-recovery`: here, several clusters share one policy.
- 10 and `transit-control-plane-match` (2.5.1): same incompatibility rule, opposite decision. The bank's new site must take LISP/BGP to share the transit; here the new sites need Pub/Sub, and the old one stays outside their transit.
- 10 and `control-plane-new-fabric`, `transit-between-metro-sites`: the quiz combines the loss of an upstream router, backup internet access and a site that must stay on LISP/BGP.

## Sources (fetched 2026-12-22)

WebFetch returns extracts made by a small model, not the page itself.

- SD-Access Solution Design Guide (whole length, in three parts).
- Tech note 220427, SD-Access wireless (client join and roam steps).
- Validated Profile: IT-Enabled Services (SD-Access) Vertical (first 200,000 of 204,212 characters).
- SD-Access Deployment Using Cisco Catalyst Center (first 100,000 of 404,998 characters).
- Catalyst 9300 TrustSec guide 17.15, overview. RFC 9300.

No refusal and nothing worked around. In one message, the call to www.cisco.com for tech note 220427 was sent together with a web search limited to www.cisco.com; there was never more than one WebFetch per message on this host.

## Doubts

- 03: the TrustSec guide says that a device other than the egress one can enforce when it already knows the destination group. The stem excludes this case.
- 04: the full path is deduced from the end point of the CAPWAP tunnel (tech note 220427) and the position of the controller. No page read gives this exact example.
- 07: the outer addresses are deduced from RFC 9300 and from the tech note (the edge node handles the client as a wired one). Not checked on a real capture.
- 08: the tech note was written for Cisco DNA Center. It has one more step, the update of the forwarding table of the new AP by the controller, which the question leaves out.
- 09: "an upgrade of the author doesn't stop provisioning on the readers" is deduced from the separate clusters. The guide doesn't say it in the extracts read.
- 10: the IP-based transit to C next to an SD-Access transit between A and B is deduced from the two transit types. The incompatibility between LISP/BGP sites and Pub/Sub transit nodes, and the lack of a supported migration, are written by Cisco.
- Full titles of the TrustSec guide and of the two validated profile pages come from the search results; WebFetch returned shorter titles.

## Chapter to complete / correct

No error found. Chapter `26-sd-access-architecture`, sentences to complete:

1. Section `automation-operations`: "Large companies can connect several Catalyst Center clusters to one ISE deployment to share policy while each region manages its own fabrics." Add that sharing requires multiple-cluster operation: the first cluster is the author, and up to four readers receive the groups, contracts and extranet policy. Clusters integrated independently share nothing. Question 09 uses it. Source: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html
2. Section `overlay-control-plane`: "Faster convergence, less protocol interaction, dynamic default border and backup internet through another site". Explain the two terms: a border that loses its default route is withdrawn from the control plane, without BGP per virtual network between the borders; a site can use the internet access of another site over a Pub/Sub transit. Add that migration from LISP/BGP to Pub/Sub isn't supported yet. Question 10 uses it. Source: https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/cisco-validated-solution-profiles/validated_profile_ites_vertical.html
3. Section `wireless-architecture`: "When a client roams to an AP behind another switch, the WLC updates the mapping and the client keeps its address." Add the sequence: the AP informs the WLC, the WLC updates the MAC entry, the control plane node informs both edge nodes, and the new edge node updates the IP entry. Question 08 uses it. Source: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/220427-implement-software-defined-access-for-wi.html
4. Section `wireless-architecture`, table row "Client traffic", "**VXLAN from the AP to its edge node**": add that this tunnel ends on the edge node, which encapsulates again from its own Loopback 0. Question 07 uses it. Same source as point 3.
5. Section `security-architecture`: "enforced where traffic leaves the fabric toward the destination". Add the reason: the packet carries only the source group, and the egress device knows the destination group. Question 03 uses it. Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/cts/b_1715_cts_9300_cg/cisco_trustsec_overview.html

No error noticed in the 24 mock-exam questions of 2.4.1. They were read to avoid repetition, not checked again one by one.
