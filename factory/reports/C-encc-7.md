# C-encc-7 — course chapters 52, 53, 54, 55 (ENCC)

Read on 2026-12-22.

## Files

`52-diagnose-ipsec-azure-google-cloud`, `53-diagnose-secure-internet-gateway`, `54-diagnose-routing`, `55-diagnose-sdwan-cloud-connections` (`content/encc/course/chapters/*.en.md`), at most 2,200 words each (`wc -w`).

## Main sources

- **Azure** (learn.microsoft.com/en-us/azure/vpn-gateway/): about-vpn-devices (default policy), ipsec-ike-policy-howto, troubleshoot-site-to-site-cannot-connect, -disconnected-intermittently, troubleshoot-vpn-with-azure-diagnostics, reset-gateway, configure-bgp, vpn-gateway-vpn-faq.
- **Google Cloud** (docs.cloud.google.com/network-connectivity/docs/): vpn how-to/checking-vpn-status, support/troubleshooting, supported-ike-ciphers, mtu-considerations, choosing-networks-routing; router support/troubleshoot-bgp-sessions, -bgp-peering, -bgp-routes, concepts/learned-routes.
- **AWS** (docs.aws.amazon.com/vpn/latest/s2svpn/): Cisco_Troubleshooting, vpn-limits, vpn-route-priority, VPNRoutingTypes.
- **Cisco IOS XE**: support notes 221221, 115934, 223291, 214728 (IPsec), 13752, 218027, 19345, 5242 (BGP), 7112 (OSPF), 22327 (recursive routing); 17.x guides on IKEv2, virtual tunnel interfaces and IP security VPN monitoring.
- **Cisco Secure Access** (securitydocs.cisco.com/docs/csa/olh/): 120435 (IPsec parameters), 120419 (tunnel, MTU), 120440 (group status), 121341 (ISR), 121340 and 160646 (Catalyst SD-WAN), 161358 (CLI checks), 122504 (BGP); support notes 222485, 224207.
- **Catalyst SD-WAN**: secure internet gateway guide 26.x, Secure Access integration page (17.x), note 221655 (Zscaler), Cloud OnRamp guide 26.x (multicloud, AWS, Azure, Google Cloud), note 222290.
- RFC 7296 for the names of the IKEv2 notifications and for IKE_AUTH without a Diffie-Hellman exchange.

## Doubts and points for the reviewers

1. **`UP-IDLE`** (52): "IKE SA without IPsec SA" comes from a search excerpt of an old Cisco command reference, not from a page read in full. Chapter 51 uses the same reading.
2. **Assembled outputs.** The layouts come from the documentation, but the values were changed for the examples: `show crypto session detail` with 412 packets sent and none received (52); `show ip bgp summary` with an Azure neighbor in Active (54); `show ip route vrf 1` (55), where the bracketed distance and metric are not taken from note 222290; `show ip route vrf 1 | include` (55). None was run on a router.
3. **Tracker down** (53): no page shows a `Down` line of `show endpoint-tracker`. The example shows an Up line, then the log message from note 221655, shortened.
4. **IOS XE debug texts.** No Cisco page read gives the IKEv2 debug lines of a failed negotiation. Chapter 52 names the RFC 7296 notifications and quotes no debug line.
5. **Recursive routing** (54): note 22327 describes GRE tunnels. Its application to an IPsec tunnel interface isn't stated there.
6. **AWS route quota** (54): the quota page doesn't state what happens above 100 or 1,000 routes. The table says so.
7. **APIPA on Azure** (54): the FAQ says that the gateway initiates the BGP session in all cases, configure-bgp says that it doesn't with APIPA. Both ask for the on-premises router to initiate; the chapter states only this.
8. **Secure Access parameters**: the parameter page lists SHA-1 and allows PFS with conditions. The chapter keeps AES-GCM-256, groups 19 and 20, no PFS, like chapter 35. The Catalyst SD-WAN page for manual tunnels gives an older cipher suite for IKE (AES-256-CBC-SHA1, group 14): not reused.
9. **Tracker source address** (53): the restriction on 169.254.0.0/16 comes from the Secure Access page for manual tunnels (custom trackers). The self-zone inspection comes from the integration page.
10. **Azure page of the Cloud OnRamp guide** contradicts itself on the number of hubs per region and on the SKU scale values: chapter 55 gives neither. Note 222290 uses an ASN offset (68520) outside its own range: not used.
11. **Cloud OnRamp prerequisites** (55): "template or configuration group attached" merges the pages of the three providers.
12. Diagnosis tables with "start with" or a scope (one branch, all branches) are a method, not a statement of a product page.
13. The troubleshooting chapter of the Cloud OnRamp guide has only links, no content. No Cisco page was found that treats BFD failures toward a cloud gateway; chapter 55 relies on the OMP and TLOC rules already verified for ENSDWI.

## Access notes

- www.cisco.com: WebFetch only, never curl, no refusal; its answers are summaries, and the chapters paraphrase them. **Rule "one WebFetch per message, no other call" not followed twice:** 22327-gre-flap.html and cloud-onramp-for-multicloud.html were each fetched in the same message as one Bash call on local files. Two WebSearch calls, both allowed on www.cisco.com, were also sent in one message.
- securitydocs.cisco.com: WebFetch returned only the navigation menu; the pages were read with curl (HTTP 200).
- 404: `vpn/concepts/ike-v2-ipsec`, `router/concepts/bgp-session-states`, `route-priorities` and `bgp-timers` on docs.cloud.google.com; `about-compliance-crypto` on Microsoft Learn; a first address of note 115934.
- Microsoft Learn pages contain a documentation index pointer aimed at AI tools: ignored.
