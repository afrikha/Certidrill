# A-encc — architect report (2026-12-22)

Cisco CCNP Enterprise concentration exam, Designing and Implementing Secure Cloud Connectivity v1.0 (300-440 ENCC), code `encc`, English only.

## Files written

- `content/encc/objectives.yaml`: 5 domains (`architecture`, `design`, `ipsec`, `sdwan`, `operation`), 17 groups, **38 objectives** (9 / 4 / 8 / 6 / 11). Group titles and lettered items verbatim (compared by script with `factory/sources/cisco/300-440-v1.0.txt`). Seventeen objectives come from the split ordered by the task (3.1, 3.3, 4.1, 5.1, 5.2, 5.3), in Cisco's words cut into parts; the header says so.
- `content/encc/blueprint.yaml`: 90 min, 55–65 questions (hypothesis, said in the header), pass 80/100, weights 0.15 / 0.15 / 0.25 / 0.25 / 0.20, `maxPerObjective: 4` (3 / 4 / 4 / 4 / 3 per domain, largest kept). Everything else is copied from ENSDWI, except 10 new level titles.
- `content/encc/course/course.yaml`: 6 modules, **29 chapters** (`00-getting-started` + 28); `00` and `11-internet-based-connectivity` free; all draft, `references: []`. `00` has 10 minutes, like ENSDWI; the others 15–25.
- `factory/plans/encc.json`: professional, 683; each objective in exactly one chapter, in the module of its domain (checked by script).
- `factory/profiles/encc.md`: 454 words.

## Checks

- `npx tsx factory/check-cert.ts encc`: `referential OK: encc v300-440 ENCC v1.0, 5 domains, 38 objectives`; 67 course problems, all expected (29 missing chapter files + 38 objectives without a section).
- `npm run -s content:validate -- --cert encc`: the same 67 course problems, nothing on the blueprint or objectives.
- Hosts: 33 sample addresses, covering the hosts and paths listed in the task, are all accepted by `isDocsUrl`. Nothing to add to `lib/vendors.ts`.

## Chapter choices

- **31 = tunnel basics + 3.2.** The basics (IKEv2, IPsec profile, VTI, MTU/MSS) have no objective of their own, and an objective can be in one chapter only. They are taught on 3.2, where both ends run IOS XE; 32–35 then give only what each cloud changes. It is the densest chapter: keep the cloud-side deployment of the Catalyst 8000V to one table.
- **41 = one chapter for the three clouds**, not two as in the task's example, because 4.1.1 is one objective. If it exceeds 2,200 words, 4.1.1 would have to be split (orchestrator's decision).
- **53** groups the two secure internet gateway diagnoses (5.1.4 and 5.3.2). **37** groups OSPF, redistribution and static routes. **56** holds the three policy diagnoses.
- **12** explains Direct Connect, ExpressRoute and Cloud Interconnect; **13** keeps to SDCI.

## Weights for the task generator

Per topic, average 1.0 inside each domain:

| Topic | Weight | Reason |
|---|---|---|
| 1.1 | 0.8 | two "Describe" items that domains 3 and 4 take up again |
| 1.2 | 1.1 | three items, taught only here |
| 1.3 | 1.1 | four items, short ones |
| 2.1 | 1.1 | many scenarios (three clouds, private and VPN backup) |
| 2.2 | 1.1 | many scenarios (bandwidth, QoS, sharing, routing) |
| 2.3 | 0.7 | few facts that lead to one defensible answer |
| 2.4 | 1.1 | three traffic directions on three clouds |
| 3.1 | 1.4 | four endpoints, the core of the exam |
| 3.2 | 0.6 | one objective |
| 3.3 | 1.0 | BGP, OSPF, static |
| 4.1 | 1.2 | three clouds plus the gateway |
| 4.2 | 0.6 | one feature, already covered by ENSDWI |
| 4.3 | 1.2 | three policy families |
| 5.1 | 1.2 | four endpoints |
| 5.2 | 1.0 | average |
| 5.3 | 0.8 | few documented outputs |
| 5.4 | 1.0 | average |

Per objective, where not equal inside the topic:

| Objectives | Weights | Reason |
|---|---|---|
| 3.1.1 / 3.1.2 / 3.1.3 / 3.1.4 | 1.2 / 1.0 / 0.9 / 0.9 | AWS has both IPsec and GRE (Transit Gateway Connect); Google Cloud has fewer variants |
| 3.3.1 / 3.3.2 / 3.3.3 | 1.3 / 0.9 / 0.8 | BGP is the protocol of the native endpoints |
| 4.1.1 / 4.1.2 | 1.2 / 0.8 | three clouds against one gateway workflow |
| 5.1.1 / 5.1.2 / 5.1.3 / 5.1.4 | 1.1 / 1.0 / 0.9 / 1.0 | AWS publishes a Cisco IOS diagnosis page |
| 5.3.1 / 5.3.2 | 1.1 / 0.9 | same reason as 4.1 |

## Facts verified for the profile's traps

Read on 2026-12-22 (cloud pages with `curl`, `www.cisco.com` with WebFetch, whose answers are summaries: reread before quoting).

| Fact | Page |
|---|---|
| Direct Connect, ExpressRoute and Cloud Interconnect don't encrypt by default | https://docs.aws.amazon.com/directconnect/latest/UserGuide/encryption-in-transit.html; https://learn.microsoft.com/en-us/azure/expressroute/expressroute-about-encryption; https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/overview |
| AWS VPN: two tunnels, one SA pair per tunnel, tunnel interface with "no additional encapsulation (for example, GRE or IP in IP)" | https://docs.aws.amazon.com/vpn/latest/s2svpn/CGRequirements.html |
| AWS: ECMP on a transit gateway with BGP only, not on a virtual private gateway; asymmetric routing recommended; longest prefix first; identical prefixes: Direct Connect BGP, then static VPN, then VPN BGP | https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-route-priority.html; https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-limits.html |
| Transit Gateway Connect: GRE, BGP only (no static routes), eBGP multihop TTL 2, no BFD; carried by a VPC or Direct Connect attachment | https://docs.aws.amazon.com/vpc/latest/tgw/tgw-connect.html |
| Azure: BGP and ECMP required with several on-premises devices; in active-active mode each instance has its own tunnel | https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-highlyavailable |
| Azure with APIPA: the on-premises device starts BGP | https://learn.microsoft.com/en-us/azure/vpn-gateway/configure-bgp |
| Azure: 4,000 prefixes, the BGP session is dropped above; NAT-T supported, the on-premises device should start the tunnel | https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-vpn-faq |
| Google: peer behind NAT only with one-to-one NAT, UDP 500 and 4500; `no-proposal-chosen` means no common cipher | https://docs.cloud.google.com/network-connectivity/docs/vpn/support/troubleshooting |
| Virtual WAN: a private traffic routing policy sends branch, virtual network and inter-hub traffic through the hub's security solution; appliance mode keeps flows symmetric on an AWS transit gateway | https://learn.microsoft.com/en-us/azure/virtual-wan/how-to-routing-policies; https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html |
| Security groups stateful, network ACLs stateless (AWS); Azure network security groups and Google firewall rules stateful | https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html; https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview; https://docs.cloud.google.com/firewall/docs/firewalls |
| IOS XE: iBGP routes not redistributed into an IGP by default; OSPF into BGP takes only intra- and inter-area routes by default | https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/5242-bgp-ospf-redis.html |
| IOS XE IKEv2: with pre-shared keys, the default local identity is the IP address; a profile needs a `match identity` or `match certificate` statement | https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-cfg-ikev2-flex.html |
| Secure Access: one distinct `identity local email` per tunnel, one loopback source per VTI, `ebgp-multihop`, `maximum-paths 2`; public ASN 32644 for new organizations, 64512 kept by older ones | https://www.cisco.com/c/en/us/support/docs/security/secure-access/222485-configure-network-tunnel-between-cisco-s.html |

Not fetched again: recursive routing, TLOC colors, policy direction and SIG trackers come from the existing course chapters of ENCOR (23) and ENSDWI (33, 41, 42, 51).

## Doubts and points for the writers

1. **"Active-active needs two tunnels and BGP" is not a general rule.** Azure requires BGP with several on-premises devices; its page doesn't say so for a single device in active-active mode. On AWS, both tunnels can be up without BGP, but ECMP needs BGP and a transit gateway. HA VPN always uses BGP. The profile avoids the general sentence.
2. **GRE in 3.1.** GRE to a native cloud endpoint was confirmed only for AWS Transit Gateway Connect, which isn't carried by the internet but by a VPC or Direct Connect attachment. No GRE endpoint was looked for on Azure VPN Gateway or HA VPN. For secure internet gateways, R-cisco-23 confirms GRE for Zscaler; for Cisco Secure Access it was not confirmed. Check before writing.
3. **FedRAMP vocabulary is changing.** AWS's page now says "FedRAMP Certification" (Class C, formerly Moderate baseline) under the "Consolidated Rules for 2026" and calls the P-ATO a legacy designation. Test the principle (the customer's own system still needs its authorization), not the words "authorized", "certified", "Moderate" or "Class C".
4. **AWS MTU.** The requirements page asks for 1,399 bytes; the best-practice page gives a table by algorithm (maximum 1,446, MSS 1,406). Give the value in the stem.
5. **Default DH groups.** R-cisco-23 notes DH group 2 in Azure's default phase 1. Samples use a custom policy with strong groups.
6. **Stateful against stateless.** Network ACLs (stateless) exist only on the AWS side of this comparison: Azure network security groups and Google Cloud firewall rules are stateful. Don't write a three-cloud rule with a stateless filter in each.
7. **Secure Access lab.** The guide was run on IOS XE 17.9.4a, below the 17.15 target: check the commands in the 17.x guide.
8. **Question count and passing score**: not published; hypotheses noted in the blueprint.
9. Topic 1.3's "SaaS cloud providers" is kept verbatim; chapter 14 explains it once. No question on Cloud OnRamp for SaaS "policy groups or templates only".

## Access notes

- **Rule slip:** the WebFetch of the IKEv2 guide on `www.cisco.com` was sent in the same message as one shell command (`curl` on AWS, Microsoft and Google pages). The other two Cisco fetches were alone. No fetch was refused.
- The IKEv2 guide was read up to character 100,000 of about 115,000.
- Microsoft Learn pages carry a pointer to an `llms.txt` index meant for AI tools. Ignored.
