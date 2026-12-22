# Q-encc-2b: questions, ENCC domain `design` (2.3.1, 2.4.1)

Date: 2026-12-22. 46 standalone questions in `content/encc/questions/design/`, prefix `encc-2b-`, English only, all `status: draft`.

## Counts

| Objective | Questions | single | multi | dragdrop | ordering | easy / medium / hard |
|---|---|---|---|---|---|---|
| 2.3.1 | 18 | 14 | 2 | 1 | 1 | 5 / 10 / 3 |
| 2.4.1 | 28 | 19 | 6 | 2 | 1 | 6 / 13 / 9 |

- Total: single 33, multi 8, dragdrop 3, ordering 2; 11 easy, 23 medium, 12 hard.
- Correct option of the single questions: a 9, b 8, c 8, d 8. The correct option is the only longest one in 5 of 33 (tied for longest in 4 more).
- Exhibits: 21 of 46.
- `shuffle: false` at the top level in three files whose options follow the order of the exhibit: `encc-2b-gcp-partner-macsec-coverage`, `encc-2b-personal-data-location`, `encc-2b-backhaul-link-capacity`.
- Checks: `CERT=encc npx tsx factory/validate.ts --prefix encc-2b-` gives `46 files, 0 problem(s)`; `npm run -s content:validate -- --cert encc --prefix encc-2b-` gives 0 problem and 0 warning.

## Sources (fetched on 2026-12-22)

- NIST: SP 800-53 Rev. 5 (PDF and CSRC page: SC-7(3), SC-7(4), SC-7(5), SC-7(7), SC-8(1), CA-3, SA-9(5)), SP 800-77 Rev. 1 (PDF), Risk Management Framework, Cryptographic Module Validation Program.
- AWS: FedRAMP, ISO 27001 and shared responsibility pages; Direct Connect (encryption, MACsec); Site-to-Site VPN (tunnel options, private IP VPN); VPC (network ACLs, security groups, route priority, gateway route tables, internet gateway, NAT gateway, gateway endpoints, peering security groups); transit gateway (how it works, attachments, network function attachments); Network Firewall (route tables, domain lists).
- Microsoft Learn: FedRAMP, NSG, service tags, routing of a virtual network, default outbound access, VPN over ExpressRoute private peering, coexistence, Azure Firewall (hybrid network, load balancer, DNAT), Virtual WAN (routing intent, internet access).
- Google Cloud: FedRAMP, MACsec and HA VPN over Cloud Interconnect, routes, static routes, policy-based routes, VPC Network Peering, firewall policies and their evaluation order, firewall endpoints, Cloud Armor.

## Points to check in review

- `encc-2b-gcp-default-route-two-groups`: the Google pages describe the priority of learned routes differently by best path selection mode. The exhibit therefore gives the priority of each route and the rule that decides. The answer (a tagged static route) doesn't depend on the mode.
- `encc-2b-aws-same-prefix-dx-and-vpn`: the preference of the Direct Connect gateway route, and the display of the preferred route only, are documented. The page on private IP VPN says that the two attachments can use different route tables. No page shows this exact repair.
- `encc-2b-azure-regulated-prefix-in-tunnel`: covers the direction from Azure only. The direction from the data center needs the same method on the company's routers.
- `encc-2b-central-egress-vpc-isolation`: the placement of the blackhole route is shown in the AWS whitepaper on multi-VPC infrastructure (Centralized egress), whose path isn't accepted by `lib/vendors.ts`. The reference is the transit gateway guide, which documents blackhole routes.
- `encc-2b-fedramp-service-out-of-scope`: the exhibit is an example. It names no real service, because the scope lists change.
- `encc-2b-iso-certificate-for-agency` and the other FedRAMP questions test the principle and use the levels High and Moderate as the provider pages do.
- `encc-2b-fips-evidence`: the CMVP page says that FIPS 140-2 certificates moved to the historical list after September 21, 2026. The question doesn't ask which version of FIPS 140 applies.
- `encc-2b-choose-internet-exit` and `encc-2b-limit-external-connections` are choices of a design: the requirements in the stem decide, not a provider rule.

## Overlap with the other batches

I compared the topics with the batches present in the bank. Close pairs that remain, with a different decision:

- `encc-2b-nacl-outbound-sessions` (ephemeral ports of replies, inbound) and `encc-3b-c8k-nacl-outbound` (IKE replies, outbound).
- `encc-2b-dx-link-encryption-hosted` (type of connection) and `encc-1a-dx-macsec-must-encrypt` (encryption mode).
- `encc-2b-backup-path-requirements` and `encc-2b-aws-same-prefix-dx-and-vpn` use the private IP VPN, which `encc-1a-aws-encrypt-to-tgw` and `encc-3a-aws-private-ip-allowed-prefix` also cover: here, the backup path and the route preference.
- `encc-2b-gcp-default-route-two-groups` and `encc-3a-az-default-route`, `encc-3a-gcp-default-advertisement`: default route by group of machines, and effect or advertisement of the route.

`encc-2b-peered-spokes-bypass-firewall` and `encc-2b-hybrid-inspection-route-tables` test rules that chapter 24 states almost directly (exact peer prefix, table on `GatewaySubnet`), with other values and other wrong options.

## Chapter to complete / correct

- **Chapter 23 (`23-regulatory-compliance`)**, MACsec table, Google Cloud: "Between your router (or the provider's) and Google's edge router, not beyond". To make explicit: with Partner Interconnect, only the link between the provider's edge router and Google's edge router is encrypted, not the segment between your router and the provider. Source: https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/macsec-overview
- **Chapter 23**, "Route the regulated prefixes to the VPN attachment.": to complete. For the same prefix, a transit gateway prefers the route propagated by the Direct Connect gateway to the one of the VPN over private Direct Connect. Source: https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html
- **Chapter 23**, "FIPS 140 validates the cryptographic module that runs the algorithm.": could add that FIPS 140-2 certificates are on the historical list after September 21, 2026. Source: https://csrc.nist.gov/projects/cryptographic-module-validation-program
- **Chapter 24 (`24-cloud-security-policies`)**, "by default, hierarchical policies, then VPC firewall rules, then global and regional network firewall policies": the page places the regional system firewall policies between the hierarchical policies and the VPC firewall rules. Source: https://docs.cloud.google.com/firewall/docs/firewall-policies-rule-eval-order
- **Chapter 24**, "A blackhole route for the other VPC ranges can block traffic between spokes.": to complete with the place of the route, the transit gateway route table associated with the spokes. In the table of the egress VPC, it would not match, because the routes of the spokes are more specific. Source: https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html (route evaluation, blackhole routes).
- **Chapter 24**, "With third-party appliances, you use a static route or a policy-based route whose next hop is an internal passthrough load balancer.": a static route can't match or fit within a subnet route, so traffic between two subnets of the same VPC network needs a policy-based route. Source: https://docs.cloud.google.com/vpc/docs/routes
- **Chapter 24**, table of backhaul, Azure, "A UDR for 0.0.0.0/0 with next hop Internet": to complete. In a private subnet, a route with next hop Internet doesn't work without an explicit outbound method. Source: https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/default-outbound-access
- **Chapter 24**, table of backhaul, AWS: could add that the route of a gateway endpoint (S3) is more specific than the default route, so this traffic doesn't go to the data center. Source: https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html
- **Chapter 24**, Virtual WAN: could give the settings of the forced tunnel mode, a private policy with 0.0.0.0/0 as an additional prefix and no internet policy. Source: https://learn.microsoft.com/en-us/azure/virtual-wan/about-internet-routing
- **Chapter 24**, east/west on AWS: could add that a rule that references a security group doesn't allow the traffic when a middlebox appliance forwards it. Source: https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-security-groups.html

## Access

- All the pages used returned HTTP 200, and no site refused access. Four AWS addresses returned an almost empty page and were not used.
- One page of `www.cisco.com` was read with WebFetch, alone in its message. A web search limited to `www.cisco.com` was sent in the same message as shell commands. No question cites a Cisco page: every deciding fact is on the provider or NIST side.
- Microsoft Learn pages contain a pointer to an index for AI tools (`llms.txt`), and AWS pages a link to a markdown version. I ignored them.
