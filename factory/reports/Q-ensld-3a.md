# Q-ensld-3a — questions 3.1.1 to 3.1.6 and 3.2.1 to 3.2.3 (ensld, English only)

47 questions in `content/ensld/questions/wan/`, prefix `ensld-3a-`: 3.1.1 to 3.1.5 = 5 each, 3.1.6 = 4, 3.2.1 to 3.2.3 = 6 each.
Types: 34 single, 8 multi, 3 dragdrop, 2 ordering. Difficulty: 12 easy, 23 medium, 12 hard. 16 questions with an exhibit. Checker: 0 problem, 0 warning.

## Sources

- RFCs were read as `.txt` on www.rfc-editor.org. The references give the `.html` address (HTTP 200 checked).
- www.cisco.com, www.mplify.net and learn.microsoft.com were read with WebFetch, which summarizes pages and reads long ones in parts. For the PDF guides, the text was extracted from the file that WebFetch saved, and only the relevant passages were read.
- No refusal. One guessed Mplify address returned 404; the right page was found by search.

## Doubts to review

1. **Old sources.** The Layer 2 WAN and cellular guides date from 2014, the WAN summary from 2017, the DWDM introduction from about 2001 and the data center interconnect guide from the vSphere 4 period. They support principles only. The 25-router figure isn't used.
2. **`s3-same-as-everywhere`**: the page read describes `allowas-in`. The distractor about the provider replacing the AS number (`as-override`) is excluded by the stem; no Cisco page was read for it.
3. **`dm-design-review`**: Cisco writes that two spokes behind PAT "may be" unable to build a direct tunnel. The question therefore says that the requirement "between any two spokes" isn't met.
4. **`dm-dd-phases`**: the pages read compare phases 2 and 3. The description of phase 1 (point-to-point GRE, hub only) follows chapter 32.
5. **`dm-order-shortcut`**: the sequence is assembled from the shortcut switching guide and tech note 220217. The path of the resolution reply (direct or through the hub) varies, so the question doesn't mention it.
6. **`l3-hub-route-targets`**: RFC 4364, section 4.3.5, gives the two route targets. Real designs can use two VRFs or two connections at the hub; the question doesn't go into this.
7. **`me-macsec-service-fit`**: the maximum MACsec overhead (32 bytes) is given in the stem and comes from general knowledge of IEEE 802.1AE. The Cisco page confirms the need for EAPOL transparency; it also mentions that the EAPOL destination address can be changed, which the stem excludes ("standard EAPOL settings").
8. **`ed-order-migration`**: the design guide gives control components, then data center, then remote sites. The pilot branch and the removal of the CE router at the end are project logic.
9. **`s2-one-vlan-two-sites`**: the use of both links by the overlay follows from equal-cost routing; the overview page read doesn't describe this exact design.
10. **`l2-remaining-duties`**: BFD is only an example in the explanation; no reference is given for it.

## Overlap

- `ensld-1b-bfd-carrier-stays-up` already tests fast detection on a carrier Ethernet link, so 3.2.2 has no BFD question. `ensld-1d-ovl-many-branches` already tests the choice of DMVPN, so 3.2.1 tests its design instead.
- `s3-backdoor-line-preferred` and `s3-dd-pe-ce-routing` both name the sham link (answer in the first, distractor in the second).
- The GET VPN item of `dm-dd-phases` touches 3.2.6 (`ensld-3b-`).

## Chapter to complete

- 31: port-based and VLAN-based Metro Ethernet services (EPL, EVPL) and service multiplexing on one port (`me-one-port-many-sites`).
- 31: a point-to-point service needs no MAC address learning in the provider network, and a multipoint service can limit the number of addresses (`l2-mac-limit`).
- 31: route targets for a hub-and-spoke VPN, overlapping addresses in separate VPNs, a default route announced by a central site, IPv6 VPN support (`l3-*`).
- 31: SoO is named only in the table; the rule "same value on all the connections of a site" isn't stated (`s3-eigrp-two-connections`).
- 31: two SIM cards in one modem are active/standby, with a switchover of several minutes (`ce-two-sims-one-modem`).
- 31: MACsec over a carrier service needs the provider to forward EAPOL frames (`me-macsec-service-fit`).
- 31: "an overlay with loop protection" could name VXLAN EVPN (`s2-one-vlan-two-sites`).
- 32: the NHRP steps between redirect and shortcut route (request, reply) aren't detailed (`dm-order-shortcut`).
- 53: with a Layer 2 provider, the customer manages the BGP sessions with the cloud; with a managed Layer 3 service, the provider does (`s2-cloud-own-bgp`).
