# QZ-encc-12-private-connectivity-mpls-colocation

10 questions, `content/encc/quizzes/12-private-connectivity-mpls-colocation.yaml`. Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. Objectives: 1.2.1 = 4, 1.2.2 = 6. The right answer is the longest option in 2 of 7 singles. `check-quiz`: 0 problem, 0 warning.

## Sources

AWS Direct Connect and Site-to-Site VPN, Azure ExpressRoute and Google Cloud Interconnect pages, read with curl on 2026-12-22, no refusal. No www.cisco.com page was needed.

## Doubts

- 12-05: AWS documents an exception to the rule (a supernet that covers the VPCs, advertised by the site). The stem says that the site advertises only prefixes that don't cover them.
- 12-06: Microsoft lists the peering before the link of the virtual network, and asks for a working private peering before the link. The order of the question follows these two pages.
- 12-07: the place of the fault is read in the exhibit. The outbound filter is given only as an example of a cause.
- 12-09: the tag order is on Microsoft's IOS XE sample (`encapsulation dot1Q <s-tag> second-dot1Q <c-tag>`). The configuration was not run on a router.

## Chapter to complete / correct

- Chapter 12, sentence "Control of prefixes and attributes toward the cloud | Through the provider | Direct": add that a MED can't be sent or learned over a Layer 3 Partner Interconnect connection. Used in 12-04. https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/partner-overview
- Chapter 12, sentence "By default, it doesn't carry traffic between those VPCs.": add the documented exception (supernet advertised by the site on the same virtual interface), or keep "by default". https://docs.aws.amazon.com/directconnect/latest/UserGuide/direct-connect-gateways-intro.html
- Chapter 12, table of orders: the steps of a provider circuit (circuit, service key, Provisioned, peering, link of the virtual network) are not given as a list. Used in 12-06. https://learn.microsoft.com/en-us/azure/expressroute/expressroute-workflows
