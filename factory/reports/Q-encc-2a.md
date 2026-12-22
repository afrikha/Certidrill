# Q-encc-2a: questions, ENCC domain `design` (2.1.1, 2.2.1)

Date: 2026-12-22. 56 standalone questions in `content/encc/questions/design/`, prefix `encc-2a-`, English only, all `status: draft`.

## Counts

| Objective | Questions | single | multi | dragdrop | ordering | easy / medium / hard |
|---|---|---|---|---|---|---|
| 2.1.1 | 28 | 20 | 5 | 2 | 1 | 7 / 14 / 7 |
| 2.2.1 | 28 | 21 | 4 | 2 | 1 | 7 / 14 / 7 |

- Total: single 41, multi 9, dragdrop 4, ordering 2; 14 easy, 28 medium, 14 hard.
- Correct option of the single questions: a 10, b 9, c 12, d 10. The correct option is the only longest one in 2 of 41 (tied for longest in 6 more).
- Exhibits: 31 of 56.
- Checks: `CERT=encc npx tsx factory/validate.ts --prefix encc-2a-` gives `56 files, 0 problem(s)`; `npm run -s content:validate -- --cert encc --prefix encc-2a-` gives 0 problem and 0 warning.

## Overlap with the other batches

Batches encc-1a, encc-1b, encc-3a and part of encc-5a appeared in the bank while this one was being written. I compared the stems and answers and replaced 12 of my drafts that tested a decision already present there: second VIF on a hosted connection, ExpressRoute prefix limit, Secure Access tunnel count and secondary hub, MED over Layer 3 Partner Interconnect, Classic VPN for a static-only device, HA VPN with one peer address, two routers to an Azure VPN gateway, private IP VPN, VPN route quota, ECMP on a transit gateway, global dynamic routing alone.

As a result, this batch has no Cisco Secure Access question. Close pairs that remain, with a different decision:

- `encc-2a-vpn-packets-per-second` (AWS) and `encc-1a-gcp-havpn-packet-rate` (Google Cloud): same kind of calculation, other limits and result.
- `encc-2a-remote-site-unstable-internet` chooses acceleration; `encc-1a-aws-accelerate-existing` and `encc-3a-aws-accelerated` ask how to obtain it.
- `encc-2a-dx-backup-tunnel-size` and `encc-1a-aws-large-tunnels-count`: choice of a design, and number of connections.
- `encc-2a-azure-vpn-maintenance-gap` and `encc-3a-az-active-active-single-tunnel`: choice of the gateway mode, and repair of a missing tunnel.

Batches that were not in the bank at the time of this check (2b, 3b, 3c, 4x, and the rest of 5x) were not compared.

## Sources (fetched on 2026-12-22)

- AWS: Direct Connect SLA, Site-to-Site VPN SLA, Direct Connect User Guide (resiliency toolkit, failover test, quotas, LAG, dedicated and hosted connections, virtual interfaces, gateways, MACsec, BGP communities), Site-to-Site VPN User Guide (quotas, tunnel options, redundancy, route priority, acceleration, static and dynamic routing), VPC Connectivity Options whitepaper, Reliability Pillar (availability arithmetic).
- Microsoft Learn: ExpressRoute (high availability, disaster recovery, resiliency, Metro, Direct, gateways, FastPath, Global Reach, BFD, QoS, circuits and peering, coexistence with VPN, FAQ), VPN Gateway (high availability, SKUs, FAQ), Azure Architecture Center.
- Google Cloud: Cloud Interconnect overview, best practices, 99.9% and 99.99% layouts, Partner and Dedicated overviews, application awareness, BFD, product choice.
- Megaport: speed of a termed VXC, private VXC.
- Cisco: Catalyst 8000V High Availability guide (overview), IOS XE 17.x class-based shaping. The `www.cisco.com` pages were read through WebFetch, one per message, so I saw extracts and not the full pages.

## Points to check in review

- `encc-2a-availability-in-series`: the availability of the router and of the internet access are planning figures given in the exhibit. Only the 99.95% of the VPN comes from a provider SLA. The Reliability Pillar page says that it is kept for historical reference; the formulas are still on it.
- `encc-2a-shaper-without-child-policy`: the configuration was written from the shaping guide and was not run on a router.
- `encc-2a-ospf-to-the-cloud-edge`: no provider page says that OSPF is refused on a managed gateway. The protocols supported by each endpoint are given in the exhibit, and the two references do not list OSPF for the Catalyst 8000V.
- `encc-2a-c8000v-pair-next-hop`: relies on the overview page only (BFD between the peers, route table changed by API).
- `encc-2a-dx-sites-over-aws-backbone`: the rule on virtual interfaces is documented. The page that I read does not say in so many words that the two interfaces must be on the same Direct Connect gateway; the answer uses the same one.
- `encc-2a-match-goal-to-routing-tool`: covers three clouds with two references (AWS and Azure). The MED on Cloud Router is documented on the HA VPN topologies and Dedicated Interconnect pages.
- Google Cloud also documents a 99.99% layout in a single metropolitan area. The questions on 99.99% therefore state that the loss of a metro or of a region must be survived.
- No SLA percentage is given for ExpressRoute: I found no number on the pages that I read.

## Chapter to complete / correct

- **Chapter 22 (`22-bandwidth-qos-routing`)**: "With IPsec, the devices on the path see only the outer header. If your policy classifies on addresses, protocol or ports, use `qos pre-classify`, which classifies on the original header…". The page cited, https://www.cisco.com/c/en/us/support/docs/quality-of-service-qos/qos-policing/10106-qos-tunnel.html, says "Tunnels configured with IP Security (IPsec) are outside the scope of this document." Another source is needed for IPsec.
- **Chapter 21, table of SLA layouts**: to complete. The AWS SLA also has a 95% level for a single dedicated connection, and the 99.99% level has conditions outside the topology: Enterprise Support plan, Well-Architected Review, private endpoints in two Availability Zones, ports of a LAG counted as one connection. Source: https://aws.amazon.com/directconnect/sla/. Tested by `encc-2a-dx-lag-in-each-location`, `encc-2a-dx-9999-missing-conditions` and `encc-2a-match-dx-setup-to-sla`.
- **Chapter 21, Google Cloud 99.99%**: "at least four connections; the multi-region layout uses…" is correct. It could add that a single-region layout with four connections in one metropolitan area also exists. Source: https://docs.cloud.google.com/network-connectivity/docs/interconnect/tutorials/dedicated-creating-9999-availability.
- **Chapter 22, hosted connections**: could add that a hosted connection accepts one virtual interface only, a quota that cannot be increased (chapter 13 already gives the rule for the partner side). Source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/limits.html.
- **Chapters 21 and 22, facts to add**: a search for these terms in the English chapters found nothing, and questions use them (the sources are in the question files): the AWS maintenance communities 7224:2200 and 65535:0, the common NAT pool for Microsoft peering, FastPath, SiteLink, the committed term speed of a VXC, and the high availability of a Catalyst 8000V pair by a change of the cloud route table.

## Access

- All the pages used returned HTTP 200, and no site refused access. Four Megaport addresses that I guessed returned 404; I took the right ones from the site map.
- Microsoft Learn and Megaport pages contain a pointer to an index for AI tools (`llms.txt`). I ignored it.
