# Q-encc-4a — questions ENCC, domain `sdwan`, objective 4.1.1 (2026-12-22)

41 files `content/encc/questions/sdwan/encc-4a-*.yaml`, all `draft`, English only. Validator: `41 files, 0 problem(s)`.

- Types: single 30, multi 7 (5 "Choose two.", 2 "Choose three."), dragdrop 3, ordering 1.
- Difficulty: 10 easy, 20 medium, 11 hard.
- By subject: AWS 13, Azure 10, Google Cloud 9, common to the three clouds 9.
- Single answers: a 8, b 7, c 8, d 7. The correct option is the longest in 8 of 30, mostly by a few characters.
- Exhibits: 12 of 41. One configuration extract and one `show ip route vrf` extract; the others are inventory or plan tables written for the scenario, not SD-WAN Manager screens.

## Sources read (2026-12-22)

- Cisco Catalyst SD-WAN Cloud OnRamp Configuration Guide, Release 26.x and Later: `cloud-onramp-for-multicloud.html` (first 100,000 characters, then the interconnect and audit part), `cloud-onramp-multi-cloud-aws.html`, `cloud-onramp-multi-cloud-azure.html`, `cloud-onramp-multi-cloud-google-cloud.html`. Each was read twice, the second time for exact quotes of the deciding facts. WebFetch answers are summaries.
- IP Routing Configuration Guide, IOS XE 17.x, "Configuring a Basic BGP Network" (`aggregate-address`); Cisco Catalyst SD-WAN Design Guide (`restrict`).
- Microsoft Learn: Azure Virtual WAN FAQ (no virtual network gateway in a spoke VNet). Google Cloud: Naming resources.
- `www.cisco.com`: one WebFetch per message, no curl. No access was refused.

## Doubts and choices

- No question depends on the doubts of C-encc-5: no Azure SKU scale edit, no AWS GovCloud, no Google Cloud tag over several regions, no BGP into OMP redistribution on the AWS transit gateway.
- The pages disagree on the default of "Use for cloud gateway" for Azure and Google Cloud accounts, and on what the periodic audit repairs on Azure. Not asked.
- `gcp-one-vpn-many-tags`: the Cisco sentence, "only one VPN can be mapped to one or more tags", can mean one VPN for the gateway or one VPN for each set of tags. The correct option uses a single VPN and the wrong ones put two VPNs on the same tag, so the answer holds in both readings.
- `gcp-apis`: the guide names the "Network Connectivity Center Alpha API"; the question says "Network Connectivity API".
- `aws-existing-tgw-*` and `aws-connect-later` need SD-WAN Manager 20.18.1 or 20.16.1; the stems of the first three give or imply the release.
- Not covered on purpose, because ENSDWI already asks it: IAM role, one AWS gateway per region, marketplace subscription, orange cells, intra-tag communication, two-hour audit, overlapping VPNs on Azure.
- The diagnosis of the same feature (cell colors, audit findings, MTU of N4 gateways) is left to `encc-5b-`.

## Chapter to complete / correct

Chapter `41-cloud-onramp-multicloud`. Nothing contradicts the pages read. Sentence not confirmed in the parts read:

- "A cloud gateway and an interconnect gateway must use the same configuration method, either templates or configuration groups." The AWS page says that, from 20.15.1, SDCI cloud gateways can't be created with configuration groups. To check: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/cloud-onramp-multi-cloud-aws.html

Facts that the questions use and the chapter doesn't give:

| After the sentence | To add | Source |
|---|---|---|
| "An existing transit gateway needs an ASN different from that of the routers." | Default route table association and propagation cleared, auto accept of shared attachments selected, registration in a global network, a transit gateway route table; the VPC is then connected in the AWS portal. "Connect later" creates the routers without a transit gateway | `cloud-onramp-for-multicloud.html` |
| "Types can't be combined. Delete the VPN-based gateways before you create Connect-based ones." | PAYG only with the VPN-based and Connect-based transit gateway solutions; a new tunnel count in the global settings doesn't change existing gateways; full mesh of transit VPCs for site-to-site traffic between regions; the default route option can't be changed after creation | `cloud-onramp-multi-cloud-aws.html`, `cloud-onramp-for-multicloud.html` |
| "Two conditions often decide a question: the branch must be configured by feature templates, …" | Detach all the sites before deleting the gateway; each service VPN is one VPN attachment | `cloud-onramp-multi-cloud-aws.html` |
| "At least two free Catalyst 8000V entries exist in SD-WAN Manager." | With templates (AWS): a template attached to both, same license type | `cloud-onramp-multi-cloud-aws.html` |
| "Rebalance VNets redistributes them, and can disrupt traffic." | Only VNets set to Auto move; a tag can be attached to a chosen gateway | `cloud-onramp-multi-cloud-azure.html` |
| "When you turn it on, the internet traffic of the VNets goes through the SD-WAN branches." | The other direction, branch traffic to a secured hub: no static default route in the service VPN of the branch | `cloud-onramp-multi-cloud-azure.html` |
| "A change applies only to new gateways." | The settings of an existing Google Cloud gateway can't be edited; all instances of a gateway have the same type | `cloud-onramp-multi-cloud-google-cloud.html` |

The files of the table are under https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/.
