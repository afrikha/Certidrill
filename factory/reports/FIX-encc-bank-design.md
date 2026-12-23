# FIX-encc-bank-design: correction pass, ENCC question bank, domain `design`

Date: 2026-12-22. All 102 questions (`encc-2a-` 56, `encc-2b-` 46) read; ids, objectives, types, difficulty and `status: draft` unchanged. 10 files changed. The answer letter changes in no file; the text of one correct option changes (`encc-2b-aws-same-prefix-dx-and-vpn`).

## Changed files

- `encc-2b-aws-same-prefix-dx-and-vpn`: the correct repair is now a static route to the VPN attachment, because the documentation says that a static route comes before any propagated route for the same CIDR. The former repair (stop a propagation) was deduced. https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html (route evaluation order)
- `encc-2a-dx-sites-over-aws-backbone`: the rule "same Direct Connect gateway" is now in the exhibit. Source: https://aws.amazon.com/directconnect/faqs/ (not cited in the question, because `lib/vendors.ts` does not accept this path).
- `encc-2a-dx-9999-missing-conditions`: "Business Support plan" replaced with "AWS Business Support+", because Business Support ends on January 1, 2027. https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html
- `encc-2a-er-gateway-in-one-zone`: the gateway is described as an older zonal gateway, because Microsoft now creates ExpressRoute gateways zone-redundant. https://learn.microsoft.com/en-us/azure/expressroute/expressroute-about-virtual-network-gateways
- `encc-2a-azure-vpn-gateway-sku`: the 45 Mbps for each shop include both directions, so the total of 1.8 Gbps has one reading. https://learn.microsoft.com/en-us/azure/vpn-gateway/about-gateway-skus
- `encc-2a-ospf-to-the-cloud-edge`: second reference replaced with the data sheet, which names OSPF and BGP; the former page doesn't mention OSPF. https://www.cisco.com/c/en/us/products/collateral/routers/catalyst-8000v-edge-software/catalyst-8000v-edge-software-ds.html
- `encc-2b-gcp-hierarchical-ssh`: "No other firewall policy exists", which also covers the regional system policies. https://docs.cloud.google.com/firewall/docs/firewall-policies-rule-eval-order
- `encc-2b-order-inbound-packet-aws`: the explanation gives the reason for the first two steps (the address is translated before delivery to the VPC; the gateway route table contains only VPC ranges). https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html
- `encc-2a-shaper-without-child-policy`, `encc-2a-er-private-peering-priority`: full title of the Cisco page. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-regpkt-cls-0.html

## Doubts of the Q- reports settled without a change

- `encc-2b-central-egress-vpc-isolation`: the transit gateway guide (example of a centralized internet exit) says that a blackhole route for each VPC CIDR prevents communication between VPCs. The place of the route follows from the exhibit and the longest prefix.
- `encc-2a-c8000v-pair-next-hop`: BFD over a tunnel and the update of the route table by the API of the provider are on the overview page.
- `encc-2a-shaper-without-child-policy`: the shaping guide shows a child policy with `bandwidth percent` attached in `class-default` of the parent; the scheduling guide confirms the rate in bits per second.
- `encc-2a-match-goal-to-routing-tool`: "smallest MED value" is on https://docs.cloud.google.com/network-connectivity/docs/router/concepts/learned-routes. It is not cited, because a question has two references at most.
- `encc-2a-priority-from-google-cloud`: the Interconnect overview names Dedicated and Cross-Cloud Interconnect for application awareness, and not Partner Interconnect.
- `encc-2a-data-centers-over-microsoft-network`: Spain and Italy are in the list of Global Reach locations.
- `encc-2a-bfd-on-which-links`: the lack of BFD support is written for HA VPN, Azure VPN Gateway and Transit Gateway Connect.
- `encc-2b-gcp-default-route-two-groups`: the exhibit gives the priorities and the rule, so the best path selection mode doesn't decide.

## Close pairs compared

- Quizzes 21 to 24 against the bank, all the pairs named in the QZ- reports: `encc-2a-er-prefer-one-circuit`, `encc-2a-order-usable-throughput`, `encc-2a-dx-prefer-remote-location`, `encc-2a-many-vpcs-transit-interface`, `encc-2b-azure-regulated-prefix-in-tunnel`, `encc-2b-fedramp-service-out-of-scope`, `encc-2b-backup-path-requirements`, `encc-2b-nacl-outbound-sessions`, `encc-2b-gcp-hierarchical-ssh`, `encc-2b-appliance-mode-attachment`. The facts or the decision differ each time, and no answers contradict each other. `encc-2b-backup-path-requirements` refuses an internet backup and quiz 23 question 10 accepts one: each stem gives its rule.
- Pairs of the Q- reports with 1a, 3a and 3b: different decisions, no change.
- Inside the domain: `encc-2a-requirements-for-dedicated-port` and `encc-2b-dx-link-encryption-hosted` share one fact (no MACsec on a hosted connection), with different objectives and tasks. Kept.

## Not confirmed / left as is

- `encc-2a-ospf-to-the-cloud-edge`: no provider page says in words that OSPF is refused on a managed gateway. The exhibit gives the protocols of each endpoint, so the answer doesn't depend on it.
- `encc-2a-availability-in-series`: the availability of the router and of the internet access are planning figures of the exhibit. Arithmetic recomputed.
- The configuration of `encc-2a-shaper-without-child-policy` follows the guide and was not run on a router.

## Priority for the human review

- No question of the domain stays with an unsettled deciding fact. `encc-2b-aws-same-prefix-dx-and-vpn` can leave the priority list; one look at its new correct option is enough.

## Chapter to complete / correct

- **Chapter 23 (`23-regulatory-compliance`)**, "Route the regulated prefixes to the VPN attachment.": in addition to the point of Q-encc-2b.md, name the documented method, a static route to the VPN attachment, which comes before the propagated Direct Connect route. Source: https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html
- **Chapter 24 (`24-cloud-security-policies`)**, "A blackhole route for the other VPC ranges can block traffic between spokes.": confirmed by the example of a centralized internet exit on the same page.

## Access

- `www.cisco.com`: four pages read with WebFetch, one alone per message (extracts, not full pages; the last 13,653 characters of the scheduling guide were not read), and one web search. No refusal. The titles of all the other reference pages were compared with the pages: no difference. The two NIST PDF files have no page title; their titles were checked on the cover.
- Microsoft Learn and AWS pages contain pointers for AI tools. Ignored.
