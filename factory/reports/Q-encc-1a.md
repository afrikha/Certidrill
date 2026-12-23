# Q-encc-1a — questions ENCC, domain `architecture`, objectives 1.1.1, 1.1.2, 1.2.1, 1.2.2

54 files `content/encc/questions/architecture/encc-1a-*.yaml`, all `draft`, English only. Validator: `54 files, 0 problem(s). Types: single=39 multi=9 dragdrop=4 ordering=2`.

- Per objective: 1.1.1 = 14 (10 single, 3 multi, 1 dragdrop), 1.1.2 = 14 (10 single, 2 multi, 1 dragdrop, 1 ordering), 1.2.1 = 13 (10 single, 2 multi, 1 dragdrop), 1.2.2 = 13 (9 single, 2 multi, 1 dragdrop, 1 ordering).
- Difficulty: 12 easy (22 %), 28 medium (52 %), 14 hard (26 %).
- Single answers spread: a 10, b 10, c 10, d 9. The right option is strictly the longest in 4 of 39 singles.
- Exhibits: 22 files, 15 lines at most.

## Sources fetched

- AWS Site-to-Site VPN and Direct Connect guides, Azure VPN Gateway and ExpressRoute pages, Google Cloud VPN and Cloud Interconnect pages: read with plain curl, no refusal. One guessed Google address returned 404. Four guessed AWS pages returned an empty shell (VPN-static-routing, VPNConcentrator, s2s-vpn-concentrator, large-bandwidth-tunnels) and are not cited.
- Cisco, read with WebFetch, one page per message: Cloud OnRamp for Multicloud whitepaper, and the AWS, Azure Virtual WAN and Google Cloud chapters of the Cloud OnRamp guide, Release 26.x and later. WebFetch returns extracts and summaries, not the full pages.
- Pointers to AI tools seen on pages and ignored: "Documentation index" (`llms.txt`) on Microsoft Learn, "View a markdown version of this page" on AWS.

## Doubts (review)

- **encc-1a-aws-existing-default-route**: the guide says that the default route to the transit gateway isn't added when the main route table already has one. The symptom (packets arrive, replies are lost) is a plain reading of the route table in the exhibit, not a Cisco statement.
- **encc-1a-aws-tag-second-region**: the guide says that VPN-to-tag connectivity stays in the region and doesn't cross peered transit gateways. That a second cloud gateway solves the case follows from this rule; the guide has no such example.
- **encc-1a-azure-several-service-vpns**: the whitepaper describes one service-side interface and one service VPN, with route leaking on the SD-WAN side. The configuration guide speaks of mapping "VPNs" to virtual networks. The question therefore gives the single interface in the stem and asks for the design that Cisco suggests.
- **encc-1a-gcp-scale-gateway**: the stem names SD-WAN Manager 20.15, because two to eight instances need 20.9.1 or later. The guide read is the one for 26.x.
- **encc-1a-aws-out-of-band-attachment**: the deletion by the audit is documented. The way to connect the VPC permanently is the normal tag and mapping workflow of the same guide.
- **encc-1a-aws-move-to-transit-gateway**: AWS documents the change of ASN on the customer device. The stem says that no other AWS value changes, so that the inside addresses aren't an issue.
- **encc-1a-one-port-two-clouds**: the comparison of virtual cross-connections and physical ports rests on the values in the exhibit. The page cited confirms the colocation models (Layer 2 or managed Layer 3) for Azure only.
- **encc-1a-dd-native-vpn-objects**: the references cover AWS and Google Cloud. The role of the local network gateway is on the page used for encc-1a-azure-two-onprem-routers.
- **encc-1a-firewall-ipsec-entries**: the IOS XE keywords `isakmp`, `non500-isakmp`, `esp` and `ahp` are well-known syntax, with no Cisco page cited.

## Overlap with other batches

Eight first drafts asked the same decision as a question of batches 1b, 2a, 3a or 5a, and were replaced. Four close neighbors remain, with a different decision or rule:

- encc-1a-aws-large-tunnels-count and encc-2a-dx-backup-tunnel-size (number of connections with Large Bandwidth Tunnels);
- encc-1a-gcp-havpn-packet-rate (Google, both directions together) and encc-2a-vpn-packets-per-second (AWS);
- encc-1a-expressroute-prefix-limit (summary or Premium) and encc-2a-er-private-peering-prefixes (no summary possible);
- encc-1a-azure-active-active-one-tunnel (the device can't have two tunnels) and encc-3a-az-active-active-single-tunnel.

## Chapter to complete / correct

No sentence was found wrong. To complete:

- **Chapter 11**, sentence "On Azure, Virtual WAN hubs don't support segmentation, so VPNs mapped to the same tag must not have overlapping addresses." Add that the routers have a single service-side interface, so one service VPN connects to the hub, and that Cisco suggests a VPN for the peering with route leaking on the SD-WAN side. Tested in encc-1a-azure-several-service-vpns. Source: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/whitepapers/cisco-catalyst-sdwan-cor-multicloud.html
- **Chapter 11**, sentence "When your router is behind NAT, Azure asks that it start the tunnel." Add the AWS rule: the customer gateway takes the address of the NAT device, and it needs no address with a private certificate from AWS Private CA. Tested in encc-1a-aws-cgw-behind-nat and encc-1a-aws-dynamic-address-certificate. Source: https://docs.aws.amazon.com/vpn/latest/s2svpn/cgw-options.html
- **Chapter 12**, sentence "Google also requires LACP, even for a single circuit." Add the contrast: ExpressRoute Direct supports neither LACP nor MLAG. Tested in encc-1a-erdirect-port-channel. Source: https://learn.microsoft.com/en-us/azure/expressroute/expressroute-erdirect-about
- **Chapter 12**, section `encryption`, row "On connections that support it, up to the Direct Connect location". Add the two modes: `should_encrypt`, the default, can fall back to unencrypted traffic, and `must_encrypt` can't. Tested in encc-1a-dx-macsec-must-encrypt. Source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/MACsec.html
