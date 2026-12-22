# C-encc-1 — COURSE, ENCC (300-440 v1.0), English only

Files: `content/encc/course/chapters/00-getting-started.en.md`, `11-internet-based-connectivity.en.md` (1.1.1, 1.1.2), `12-private-connectivity-mpls-colocation.en.md` (1.2.1, 1.2.2), `13-sdci-cross-connect.en.md` (1.2.3). 1,767, 2,200, 2,195 and 2,031 words (`wc -w`). `check-cert` and `content:validate`: 0 problems in these chapters.

## Sources (all read 2026-12-22; `www.cisco.com` with WebFetch, the others with `curl`)

`course.yaml` was not edited: the references are for the orchestrator to copy.

**00**: facts of the exam from `factory/reports/R-cisco-23.md` and `factory/profiles/encc.md`; confusing pairs from the pages below and from the table of `factory/reports/A-encc.md`.

**11**
- https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html ; `.../how_it_works.html` ; `.../VPNTunnels.html` ; `.../CGRequirements.html` ; `.../vpn-limits.html` ; `.../accelerated-vpn.html`
- https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-vpngateways ; `.../vpn-gateway-highlyavailable` ; `.../vpn-gateway-vpn-faq` ; `.../vpn-gateway-bgp-overview`
- https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/overview ; `.../vpn/concepts/topologies`
- https://www.cisco.com/c/en/us/td/docs/routers/sdwan/whitepapers/cisco-catalyst-sdwan-cor-multicloud.html (updated 2026-06-01)
- Cloud OnRamp guide 26.x: `cloud-onramp-multi-cloud-aws.html`, `cloud-onramp-multi-cloud-azure.html`, `cloud-onramp-multi-cloud-google-cloud.html`

**12**
- https://docs.aws.amazon.com/directconnect/latest/UserGuide/Welcome.html ; `.../WorkingWithVirtualInterfaces.html` ; `.../dedicated_connection.html` ; `.../hosted_connection.html` ; `.../Colocation.html` ; `.../direct-connect-gateways-intro.html` ; `.../limits.html` ; `.../MACsec.html` ; https://docs.aws.amazon.com/vpn/latest/s2svpn/private-ip-dx.html
- https://learn.microsoft.com/en-us/azure/expressroute/expressroute-introduction ; `.../expressroute-connectivity-models` ; `.../expressroute-circuit-peerings` ; `.../expressroute-routing` ; `.../expressroute-about-encryption` ; `.../expressroute-workflows` ; `.../expressroute-config-samples-routing` (IOS XE sample)
- https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/overview ; `.../dedicated-overview` ; `.../partner-overview` ; `.../macsec-overview` ; `.../ha-vpn-interconnect` ; `.../terminology`

**13**
- https://www.cisco.com/site/us/en/learn/topics/networking/what-is-sdci.html
- Cloud OnRamp guide 26.x: `cloud-onramp-for-multicloud.html` (20.16.1 and later), `sdwan-cloud-interconnect-megaport.html` and `sdwan-cloud-interconnect-equinix.html` (20.15.x and earlier; the last third of both pages was not read)
- https://docs.megaport.com/mve/cisco ; `.../mve/cisco/plan-deployment` ; `.../mve/cisco/sdci-mpls` ; `.../mve/mcr-mve-diversity` ; `.../connections/overview` ; `.../mcr` ; `.../cloud/megaport/aws` (also `/microsoft`, `/google`)
- https://docs.equinix.com/fabric/ ; https://docs.equinix.com/network-edge/ ; https://docs.equinix.com/fabric-cloud-router/

## Doubts (no question may depend on them)

1. **"Regional cross-connect" is not defined** on any Cisco, Megaport or Equinix page read. Chapter 13 says which meaning it gives to the words. Do not ask for a definition.
2. **Hosted VIF speeds.** The Cisco guide gives 50 Mbps to 1 Gbps for hosted VIFs, and presents hosted connections as the choice above 1 Gbps. Megaport gives up to 5 Gbps for a hosted VIF, and AWS lists hosted connections from 50 Mbps. The course gives no hosted VIF speed.
3. **Changing the speed of a hosted connection.** AWS says the partner can change it if it supports that. Megaport says it can't be changed. Not in the course.
4. **Transit gateways per Direct Connect gateway.** AWS: 6. Cisco's Megaport chapter: 3. Not in the course.
5. **Google Cloud redundancy through SDCI.** The guides for 20.15.x and earlier require it toward a Google cloud gateway. The workflow of 20.16.1 and later shows Enable or Disable. The course says only what a redundant connection contains.
6. **"No transit virtual interface on a hosted VIF"** comes from Megaport's page, about its own model. The AWS pages read don't state it as a general rule. Name Megaport in the stem.
7. **Encryption between an interconnect gateway and a native service.** The course applies the clouds' own statements (Direct Connect, ExpressRoute and Cloud Interconnect don't encrypt by default). The Cisco chapters read don't contrast the two modes; they only describe the encrypted interconnect to a cloud gateway.
8. **Branch to cloud gateway over the internet.** The Cisco chapters read don't describe the transport or the colors of these tunnels. Chapter 11 says only "through SD-WAN tunnels". Colors belong to chapters 41 and 55.
9. **Direct Connect gateway and VPC-to-VPC traffic.** Not carried by default, but AWS documents an exception when the site advertises a supernet that covers the VPCs. Avoid absolute wording.
10. **IKE between SD-WAN edge routers.** ENSDWI chapters 11 and 12 mention an IKEv2 option in Release 26.2.1, so chapter 11 says "by default".
11. **Topic 1.3 "SaaS cloud providers"**: chapter 00 refers to chapter 14 for the explanation.
12. **Stateful and stateless filters**: chapter 00 gives the pair for AWS only.
13. **IOS XE sample** (chapter 12): follows Microsoft's IOS XE sample. BGP syntax compared with the examples of https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_bgp/configuration/xe-17/irg-xe-17-book/configuring-a-basic-bgp-network.html (only the first half of the page was read), Q-in-Q tag order with https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/lan-wan/b-lan-wan/m_lnsw-ieee-qvlan.html.
14. **Worked example** (chapter 13): Equinix lists Paris and Singapore among its Fabric Cloud Router metros. Whether a Catalyst 8000V is available in both PoPs at either provider was not checked. It is an illustration, not a fact to test.

## Access notes

- No fetch was refused. One guessed Equinix address returned 404.
- Megaport pages carry a pointer to an `llms.txt` index for AI tools, and Equinix pages link to one. Ignored. WebFetch also reported, on the Megaport chapter of the Cisco guide, a text asking for verbatim quotation under formatting rules. It was not followed.
- WebFetch returns summaries of the Cisco pages: reread a page before quoting it.
