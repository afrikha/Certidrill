# QZ-ensld-53-cloud-connectivity-service-models — report

File: `content/ensld/quizzes/53-cloud-connectivity-service-models.yaml`. 10 questions, English only.
Objectives: 5.5.1 (01, 03, 07, 08, 09, 10), 5.6.1 (02, 04, 05, 06).
Types: 6 single, 2 multi (04, 06), 1 dragdrop (07), 1 ordering (08). Difficulty: 1, 1, 2, 2, 2, then 3 for 06 to 10.
`npx tsx factory/check-quiz.ts ensld 53-cloud-connectivity-service-models`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 22 bank questions on 5.5.1 and 5.6.1 (`ensld-5b-cc-*`, `ensld-5b-sm-*`) were read first. The nearest pairs:

- 03 and `cc-multi-design-review`: the bank finds that MACsec doesn't cover the branches. The quiz chooses the encryption to add to a hosted connection.
- 04 and `cc-public-service`: the bank keeps the public addresses of the service (public virtual interface). The quiz requires a private address (private endpoint and name resolution).
- 05 and `sm-multi-saas-tasks`, `cc-onramp-saas`: the bank lists the tasks that remain, or names the function that selects the exit. The quiz chooses the path from delays and a failure.
- 06 and `sm-multi-always-yours`: same principle. The quiz compares the same finding (database engine) in IaaS and PaaS, and adds the exposure of a PaaS database.
- 08 and `cc-order-direct-connect`: the bank orders the delivery of a port. The quiz orders the migration of production from a VPN.
- 09 and `cc-prefix-limit`: the bank summarizes to stay below the limit. In the quiz the summary is already on the private connection, and it causes the wrong return path.

## Sources (fetched 2026-12-22)

- AWS Direct Connect user guide: encryption, MACsec, hosted and dedicated connections, routing and BGP communities, quotas. AWS Site-to-Site VPN guide: route priority (read, not cited: path not accepted by `lib/vendors.ts`).
- Azure ExpressRoute: overview, connectivity models, circuits and peering, encryption, FAQ, virtual network gateways, VPN as a backup. Private endpoint overview, shared responsibility, Microsoft 365 connectivity principles (read, not cited: paths not accepted by `lib/vendors.ts`).
- NIST SP 800-145 (text extracted from the PDF).
- www.cisco.com: cloud-first case study and Cloud OnRamp for SaaS 26.x, one WebFetch call per message, no refusal. Their answers are extracts. No question cites them.

## Doubts

- 04: the ExpressRoute page confirms that private endpoints are reachable through the gateway. The need for name resolution to the private address comes from the private endpoint page, which can't be cited.
- 06: that the customer sets the exposure of a PaaS database comes from the shared responsibility page (network controls: shared) and from the chapter. The cited NIST text supports only the split between platform and application.
- 07: "partner" and "MPLS direct connect" are separate options, as in the chapter. Microsoft also calls the MPLS carrier a connectivity provider; the stem therefore says that the second customer has no MPLS access.
- 08: engineering reasoning. The sources support the prefix limit that closes the session, the preference in both directions and the failover test, but no page gives this sequence.
- 09: the route choice of the cloud is stated in the exhibit. It matches AWS (virtual private gateway) and Azure.
- 10: all prices, volumes and the limit per tunnel are invented and stated in the exhibits. The principle (metered plan: inbound free, outbound charged) is that of ExpressRoute.
- Nothing was tested on a device or in a cloud.

No bank question on 5.5.1 or 5.6.1 was found wrong.

## Chapter to complete / correct

Chapter `53-cloud-connectivity-service-models`. No sentence was found wrong. Additions suggested:

1. Section `requirements-first`, sentence: "Private options exchange routes with the cloud over BGP, run by you or by your carrier, so the design also includes prefixes, filters and a preferred path in both directions." Add how the return path is chosen: the longest prefix first, then the private connection before the VPN for the same prefix. A summary on the private connection with longer prefixes on the backup VPN brings the return traffic over the VPN. Questions 08 and 09 use it. Sources: https://learn.microsoft.com/en-us/azure/expressroute/use-s2s-vpn-as-backup-for-expressroute-privatepeering and https://docs.aws.amazon.com/directconnect/latest/UserGuide/routing-and-bgp.html
2. Section `requirements-first`, sentence: "Providers charge outbound volume, and the rate differs between the Internet and private connections." Add that some providers also sell a plan with all data included, so the outbound volume decides between the two plans, and that inbound data is free in the metered plan of ExpressRoute. Question 10 uses it, with the rules in its exhibit. Source: https://learn.microsoft.com/en-us/azure/expressroute/expressroute-introduction
3. Section `service-models`, table row "Typical fault", cell: "Assuming that private connectivity to IaaS also covers PaaS". Add the solution: a private endpoint in the virtual network, and name resolution to its private address for the sites too. Question 04 uses it. Sources: https://learn.microsoft.com/en-us/azure/expressroute/expressroute-about-virtual-network-gateways and https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview
4. Section `private-connection-traps`, sentence: "The default is 100 per address family on an AWS private or transit interface, and 4,000 IPv4 prefixes on Azure private peering." Add that both can be raised (AWS up to 1,000 with prefix controls, Azure 10,000 with Premium). No question depends on it. Sources: https://docs.aws.amazon.com/directconnect/latest/UserGuide/limits.html and https://learn.microsoft.com/en-us/azure/expressroute/expressroute-circuit-peerings
5. Section `wan-integration`, sentence: "It chose a software-defined interconnect." Add that in the chosen variant, without cloud gateways, the traffic between the clouds isn't encrypted by the network; the variant that extends the overlay into the clouds encrypts it, at a higher cost. No question depends on it. Source: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/SDWAN/Cisco-Cloud-First-Case-Study-4Dachs-Consulting.html
