# Report C-encc-4 — ENCC chapters 33, 34, 35, 36

Files: `content/encc/course/chapters/33-tunnels-to-azure.en.md` (3.1.2), `34-tunnels-to-google-cloud.en.md` (3.1.3), `35-tunnels-to-secure-internet-gateway.en.md` (3.1.4), `36-bgp-cloud-networks.en.md` (3.3.1).

## Doubts (no question may depend on them)

1. **No Cisco guide for IOS XE to Azure or Google Cloud.** The configurations of chapters 33 and 34 are assembled from the provider's parameters and the IOS XE 17.x IKEv2 and VTI syntax. They were not run on a router. The identity that Azure and Google present (`match identity remote address` with the public address) is not stated on the provider pages read.
2. **GRE.** The provider pages list only IPsec for Azure VPN Gateway and Cloud VPN ("not documented" in the chapters, not "refused"). GRE to Secure Access: not documented for network tunnel groups. GRE to another SIG is confirmed only in the Catalyst SD-WAN SIG guide (Zscaler, generic third party); the plain IOS XE GRE example of chapter 35 is generic, not a provider's sample.
3. **PFS mismatch.** The Azure pages say that the connection cannot be established; the IKEv2 exchange (chapters 31 and 52) shows the fault at the first rekey. Chapter 33 says "doesn't always show at once". Do not test the moment.
4. **Azure MSS.** 1,350 recommended with a tunnel MTU of 1,400 (TCP/IP tuning page); the gateway itself clamps at 1,360 (VPN devices page). Give the page or avoid the number.
5. **APIPA and BGP initiation.** One FAQ entry says that Azure gateways start BGP even toward APIPA peers, then asks the on-premises speaker to start it; "Configure BGP" says Azure does not start it. The chapter keeps: the on-premises router starts.
6. **Secure Access tunnel ID format.** Documentation: `<org><hub>.sse.cisco.com`; article 222485: `<org>-<hub>-sse.cisco.com`. The chapter says to copy the dashboard value.
7. **Secure Access, NAT and ECMP.** "ECMP is not supported by tunnels with NAT mappings" against other pages that describe ECMP with outbound NAT. Not taught.
8. **Secure Access multihop.** The article configures `ebgp-multihop 255` although the peer is in the /30 of the tunnel; the documentation gives a default hop count of 1. Chapter 35 omits the command. Do not test it.
9. **PBR with two interfaces** (`set interface Tunnel1 Tunnel2`): Cisco's ISR guide shows Tunnel1 only; the use of the next listed interface when the first is down comes from a search result on the route-map command reference, not from the page itself.
10. **AWS Site-to-Site VPN BGP timers and BFD**: not found on the AWS pages read, so not stated (10 s and 30 s, no BFD, are for Transit Gateway Connect only).
11. **`neighbor maximum-prefix`, `timers`, `transport connection-mode`** were checked in the older IOS BGP command reference, not in a 17.x page. The effect of `passive` on an APIPA peer is a consequence of the two documented facts.
12. **AS loop between two sites with the same ASN**: standard BGP behavior (RFC 4271), not a provider statement.
13. Azure still lists DH group 2 in its default phase 1 set (page read in December 2026); a change of the default would date the sentence.
14. **Google external address**: Cloud VPN refuses documentation addresses, so the example addresses of chapter 34 cannot be typed as they are (said in the chapter).

## Main sources

- Azure (learn.microsoft.com/en-us/azure/vpn-gateway/): vpn-gateway-about-vpn-devices, ipsec-ike-policy-howto, vpn-gateway-about-compliance-crypto, vpn-gateway-highlyavailable, configure-bgp, vpn-gateway-vpn-faq, vpn-gateway-howto-aws-bgp, vpn-gateway-connect-multiple-policybased-rm-ps, about-gateway-skus; virtual-network/virtual-network-tcpip-performance-tuning.
- Google (docs.cloud.google.com/network-connectivity/docs/): vpn/concepts/overview, topologies, supported-ike-ciphers, mtu-considerations; vpn/how-to/configuring-peer-gateway, interop-guides; router/concepts/bfd, learned-routes, advertised-routes; router/quotas; router/how-to/managing-bgp-timers.
- Secure Access (securitydocs.cisco.com/docs/csa/olh/): 120415, 120419, 120435, 118900, 121341, 122504, 122508; article 222485 on www.cisco.com.
- AWS: s2svpn/vpn-route-priority, vpn-limits; vpc/latest/tgw/tgw-connect, transit-gateway-quotas.
- IOS XE: IKEv2, VTI and tunnel guides 17.x; BGP command reference; best path tech note 13753.

## Method notes

- **Rule slip**: one www.cisco.com WebFetch was sent in the same message as a WebSearch. All the others were alone in their message.
- Microsoft Learn pages carry a pointer addressed to AI readers (documentation index `llms.txt`): ignored.
- The Secure Access guide for China (static routing only, 50 tunnels) describes a different offer: not used.
