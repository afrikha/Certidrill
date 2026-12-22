# Report C-encc-3 — chapters 23, 24, 31, 32

Files: `content/encc/course/chapters/{23-regulatory-compliance,24-cloud-security-policies,31-ikev2-tunnels-catalyst-8000v,32-tunnels-to-aws}.en.md`. Pages read in December 2026.

## Main sources

- 23: NIST SP 800-53 Rev. 5 and SP 800-77 Rev. 1 (PDF); aws.amazon.com/compliance (fedramp, fips, iso-27001-faqs, shared-responsibility-model); learn.microsoft.com offering-fedramp and expressroute-about-encryption; cloud.google.com/security/compliance/fedramp; Direct Connect, ExpressRoute and Interconnect encryption pages.
- 24: AWS VPC, Transit Gateway, Network Firewall and WAF guides; Azure Virtual Network, Azure Firewall, VPN Gateway and Virtual WAN pages; Google Cloud VPC, Cloud NGFW, Cloud NAT and Cloud Armor pages.
- 31: IOS XE 17.x Security and VPN Configuration Guide (IKEv2, VTI, IPsec, DPD); Cisco tech notes 214728 (multi-SA VTI), 25885 (MTU, MSS), 222485 (syntax of `esp-gcm 256`, `dpd`, output of `show crypto ikev2 sa`); Catalyst 8000V guides for AWS, Azure and Google Cloud; RFC 7296.
- 32: AWS Site-to-Site VPN user guide and Transit Gateway guide (Connect); AWS CLI reference for the inside addresses of a Connect peer; sample configuration that AWS provides for Cisco IOS.

## Doubts

1. **Chapter 24, wording of 2.4.** "Inbound connectivity to the internet" is read as connections coming *from* the internet, as in `R-cisco-23.md`. Cisco doesn't define it.
2. **Chapter 32, tunnel MTU.** AWS gives 1,399 bytes on its requirements page and 1,422 to 1,446, by algorithm, on its best practices page. The chapter gives both and configures 1,399 / 1,359. A question must state the value.
3. **Chapter 23, FedRAMP vocabulary.** AWS uses the 2026 words ("Certified", Class C, Class D), Microsoft and Google still use "P-ATO" and High/Moderate. Test the principle, not the words.
4. **Chapter 31, DPD timers.** SP 800-77 advises against probes under one minute; Cisco (`dpd 10 2 periodic`) and AWS (`dpd 10 10 on-demand`) examples use 10 seconds. The chapter follows the vendors and doesn't mention the NIST advice.
5. **Chapter 31, on-demand and periodic DPD** are described on a Cisco page that covers `crypto isakmp keepalive` (IKEv1). The IKEv2 guide only gives the two keywords.
6. **Chapter 31, UDP 500 and 4500 on AWS and Google Cloud.** Only the Azure guide of the Catalyst 8000V lists these ports. For AWS the row rests on the RFC and the VPN firewall rules; for Google Cloud the chapter only says that ingress is denied by default.
7. **Chapter 31, 1,460-byte network.** The 1,398-byte result is arithmetic (62 bytes, from the AWS table), not a value published by Google or Cisco for the Catalyst 8000V.
8. **Chapter 31, `show crypto ikev2 sa`.** The output follows the format of tech note 222485, with the addresses and the group of the example; it was not captured on a device.
9. **`tunnel vrf`** (front-door VRF) isn't taught: not found in the pages read. `esp-sha256-hmac` isn't in the transform table of the 17.x IPsec page; its syntax was seen in the SP 800-77 examples for Cisco IOS.
10. **Customer gateway ASN**: AWS pages give two different ranges. The chapter gives none.
11. **Chapter 32, Connect**: that the transit gateway uses the second and third addresses of the /29 comes from an example in the AWS CLI reference; the guide only fixes the first one, for the appliance.

## Access

- `www.iso.org` answered 403; not worked around. What the chapter says about ISO/IEC 27001 comes from AWS, Microsoft and NIST pages.
- The security command reference (`sec-cr-c3.html`) was cut before `crypto ipsec transform-set`; defaults for the SA lifetime, DF bit and fragmentation commands were left out.
- One rule slip: the first WebFetch of www.cisco.com was sent in the same message as a shell command for another site. All the later ones were alone in their message.
- Some pages carry a pointer meant for AI agents ("Documentation index", llms.txt on learn.microsoft.com; "View a markdown version" on AWS). Ignored.
