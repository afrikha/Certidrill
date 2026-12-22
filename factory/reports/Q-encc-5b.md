# Report Q-encc-5b

49 questions in `content/encc/questions/operation/encc-5b-*.yaml`: 5.2.1 = 17, 5.2.2 = 17, 5.3.1 = 15. Types: single 36, multi 8, dragdrop 3, ordering 2. Difficulty: 11 easy, 26 medium, 12 hard.
`CERT=encc npx tsx factory/validate.ts --prefix encc-5b-`: 49 files, 0 problem(s). Correct answer is the longest option in 6 of 36 `single`; positions a10 b10 c9 d7.

## Sources
- With curl: Cloud Router and Network Connectivity Center pages on docs.cloud.google.com, AWS Site-to-Site VPN, VPC and EC2 user guides, Azure VPN Gateway pages on Microsoft Learn.
- www.cisco.com with WebFetch: notes 218027, 13752, 25160, 13753, 5242, 7112, 13684, 13692, 13699, 15986, 22327, 214510, 222290; the 17.x object tracking and IP SLA guides, the static route command reference; the Cloud OnRamp for Multicloud guide (AWS, Azure, Google Cloud), OMP route redistribution, port hopping.

## Doubts
- `encc-5b-ospf-forwarding-address`: note 7112 describes this case with an old bug, and says that OSPF doesn't install the route when the forwarding address is itself external. The correction (advertise the network with `network`) follows from this rule; the note doesn't give it word for word.
- `encc-5b-prefix-list-exact-match`: the pages read document the implicit deny and the `ge`/`le` keywords, not the exact match without them. The question relies on this well-known behavior, already used in ENARSI.
- `encc-5b-probe-follows-backup-path`: no page describes this oscillation. The stem states that the probe follows the routing table, and the exhibit shows the cycle.
- `encc-5b-branch-connect-second-wan`: Cisco says that the routes to the outside addresses must be added by hand with several WAN interfaces. The failure of the second tunnel is given in the stem.
- `encc-5b-bfd-firewall-controllers-only`: note 214510 is written for vEdge routers. The port hopping page gives the base port 12346.
- `encc-5b-aws-weak-crypto-remap`: applies to one upgrade only (17.11 with SD-WAN Manager 20.11.1), stated in the stem.
- `encc-5b-gcp-account-rejected`: the guide lists the roles and forbids `universe_domain`. That the authentication fails is given in the stem; the missing role is a second fault of the preparation.
- Outputs are shortened, and some exhibits are tables made for the question (settings, change logs, packet counters), not product screens.

## Overlap with other batches
Batch 3c was written at the same time. Eight questions were replaced after comparison with it (same ASN for several branches, MED between two ASs, tracked failover sequence, place of the static routes for each cloud, `state` against `reachability`, `match external` without `internal`, passive interface with area mismatch, iBGP routes into OSPF). Neighbors that remain, with another decision or a diagnosis instead of a configuration: `encc-5b-prefix-list-exact-match` and `encc-3c-bgp-prefix-list-lengths`; `encc-5b-floating-static-too-good` and `encc-3c-static-floating-behind-ibgp`; `encc-5b-maximum-prefix-reached` and `encc-3c-bgp-maximum-prefix-warning`.

## Not used
Points listed as unsettled in the pipeline notes and in C-encc-7: AWS behavior above its route quota, side that starts BGP on Azure with APIPA, effect of BFD alone toward a gateway, `endpoint-tracker` down line, recursion with IPsec tunnels (note 22327 covers GRE only).

## Access
- No site refused access. Not found (404): Google `router/how-to/disable-remove-bgp-sessions`. Note 222302 has no data plane content, so 214510 was used.
- One slip against the rule of one WebFetch per message on www.cisco.com: the reading of note 25160 was sent with a trivial local shell command. All the other readings were alone.
- Microsoft Learn pages contain a pointer to an index for AI tools (`llms.txt`), and AWS pages a link to a markdown version. Both were ignored.

## Chapter to complete / correct
- Chapter 54 (`54-diagnose-routing.en.md`), "`redistribute ospf` into BGP takes only internal routes (intra-area and inter-area) by default. [...] Add the types:". Add that `match external` alone leaves out the internal routes, and that N1 and N2 routes of an NSSA need `match nssa-external`. Source: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/5242-bgp-ospf-redis.html
- Chapter 54, table row "Default route missing | `redistribute static` doesn't include 0.0.0.0/0 | `default-information originate`". Add the other direction: OSPF into BGP also leaves out the default route; use `default-information originate` in BGP or `network 0.0.0.0`. Same source.
- Chapter 54, table row "External LSA present, route absent | [...] | Correct the route or the list". Say how: the forwarding address must be known through an internal OSPF route. Source: https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/7112-26.html
- Chapter 54, Cloud Router: give the solution when routes learned from one peer aren't advertised to another (hybrid spokes of Network Connectivity Center with site-to-site data transfer). Source: https://docs.cloud.google.com/network-connectivity/docs/network-connectivity-center/concepts/overview
- Chapter 55 (`55-diagnose-sdwan-cloud-connections.en.md`), "Both are options in the global settings, so check whether they are enabled before you rely on them." Add that, for Azure, an upgrade of SD-WAN Manager disables both by default. Source: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/cloud-onramp-multi-cloud-azure.html
- Chapter 55, table row "`m` routes and `B` routes | The gateway knows both sides | Provider's route table, security group, policies of chapter 56". Add that the default route toward the transit gateway goes only into the main route table of the VPC: a subnet with its own table needs a manual route. Source: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/cloud-onramp-multi-cloud-aws.html
- Chapter 55, AWS prerequisites: add the hop limit of 2 when SD-WAN Manager runs on an EC2 instance with IMDSv2 and uses an IAM role, and the manual routes to the outside addresses for Branch Connect with several WAN interfaces. Same AWS source.
