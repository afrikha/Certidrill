# Q-encc-1b: QUESTIONS, ENCC domain `architecture` (1.2.3, 1.3.1 to 1.3.4)

48 questions in `content/encc/questions/architecture/encc-1b-*.yaml`: 1.2.3 = 12, 1.3.1 = 9, 1.3.2 = 9, 1.3.3 = 9, 1.3.4 = 9. Types: 35 single, 8 multi, 3 dragdrop, 2 ordering. Difficulty: 11 easy, 25 medium, 12 hard. 21 questions have an exhibit, more than the third asked for. `factory/validate.ts` and `content:validate`: 0 problems. All reference addresses are accepted by `isDocsUrl`. In the `single` questions, the right answer is the longest option in 7 of 35; positions a 9, b 7, c 9, d 10.

## Doubts

1. `www.cisco.com` pages were read with WebFetch, which returns summaries with short quotes. The questions paraphrase them. Four are worth rereading on the page: `sdci-second-pair` (one gateway pair per ExpressRoute circuit), `csp-m365-ips-decrypt` (system-provided list), `csp-tenant-control` (decryption in the security profile), `csp-reserved-ip-scope` (IPv4 web traffic only).
2. `csp-m365-ips-decrypt` rests on a note of October 2024 that announces an improvement. The behavior of the compatibility option (proxy only) is given in the stem, but the answer (system-provided list) comes from that note.
3. `dia-tracker` is settled: the NAT DIA tracker page of the 26.x guide says that the NAT route is withdrawn from the service VPN and that the traffic is redirected over the overlay.
4. `sdci-gateway-capacity`: "a VXC between two gateways counts on both" is given in the stem as part of the rule. The Cisco page only says that the aggregate should not exceed the capacity of the gateway.
5. `cen-gateway-failover-size`, `cen-dual-gateway-nat`, `cen-outage-impact` and `cen-ord-session` rest on arithmetic or general routing, NAT and DNS behavior applied to the exhibit. Their references cover the design principle, not the exact case.
6. The titles of two Secure Access references ("Manage Tenant Control Profiles", "Manage the Data Loss Prevention Policy") come from a search result and from the bank, not from the HTML title.
7. Overlap with `encc-1a-`: a question on private and transit virtual interfaces on one Direct Connect gateway was replaced, because `encc-1a-dxgw-private-and-transit` tests the same decision. Files that `encc-1a-` added later were not compared.

## Chapter to complete / correct

- Chapter 13, section "The middle mile as a service", rows "First mile" and "Last mile": Cisco's page uses "last mile connectivity" for the access of the site to the PoP (satellite, internet, MPLS, 5G/LTE). Say that the vocabulary varies. No question uses these words. https://www.cisco.com/site/us/en/learn/topics/networking/what-is-sdci.html
- Chapter 13, sentence "Cisco recommends the Megaport location closest to the branch, not the one closest to the workload.": on the Equinix page, WebFetch reported the location that serves the cloud for cloud connections, and the location closest to each branch for links between branches. To be reread. No question depends on it. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/sdwan-cloud-interconnect-equinix.html
- Chapter 13, sentence "An interconnect gateway also connects to another interconnect gateway.": add that a VRF of the branches must also be configured on the gateways, with a centralized policy. Same page, and the Megaport page.
- Chapter 13, row "Azure" of the table of connections: add that only one pair of gateways can connect to a circuit. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/sdwan-cloud-interconnect-megaport.html . Also add the option for routers without Q-in-Q (one VXC per peering). https://docs.megaport.com/cloud/megaport/microsoft
- Chapter 14, sentence "Microsoft publishes its endpoints as a web service, and recommends domain names as the primary source": for VPN split tunneling, Microsoft recommends the IP ranges of the Optimize category, not domain names. https://learn.microsoft.com/en-us/microsoft-365/networking/microsoft-365-vpn-split-tunnel
- Chapter 14, sentence "Microsoft therefore asks for local DNS **and** local internet egress together.": add that the resolver must be near the exit, so a local resolver with a distant exit makes things worse. https://learn.microsoft.com/en-us/microsoft-365/networking/microsoft-365-network-connectivity-principles
- Chapter 15, exam trap "therefore a proxy that decrypts": confirmed for Secure Access. Tenant controls require decryption, enabled in the security profile of the rule. This settles doubt 6 of C-encc-2. https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/internet-saas-resource-intro/manage-tenant-controls.html
- Chapter 15, sentence "non-web traffic doesn't use the reserved address": add IPv6 traffic. https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/manage-network-infrastructure-intro/secure_access_nat_as_a_service.html
- Chapter 15, table of Webex Edge Connect: add that AS-path prepending has no effect with a private ASN, and that link priority communities replace it. https://help.webex.com/en-us/article/13d11e/Webex-Edge-Connect
- Chapter 15, section "The Microsoft 365 exception": add the premium add-on. https://learn.microsoft.com/en-us/azure/expressroute/expressroute-faqs

## Access notes

- **Rule slip:** one WebFetch of `www.cisco.com` (Secure Access NAT as a Service) was sent in the same message as a local shell command. A first fetch, of the Megaport chapter, was also sent with two local shell commands. No message held two `www.cisco.com` fetches, and no fetch was refused.
- Not found (404): `securitydocs.cisco.com/docs/csa/olh/120684.dita`, two guessed Equinix addresses and one guessed Google Cloud address.
- Microsoft Learn, Megaport and Equinix pages carry pointers meant for AI tools (`llms.txt`, `AGENTS.md`). Ignored.
