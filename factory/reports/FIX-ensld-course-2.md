# FIX-ensld-course-2 — correction pass, ENSLD chapters 21 to 27 and 31 to 33

Scope: 10 chapters and their quizzes. Section markers, ids and `status: draft` unchanged; no new section. Sources read 2026-12-22. WebFetch returns extracts made by a small model; the PDF guides were read as text from the copy that WebFetch saved.
"(QZ)" or "(bank)" after a URL: page cited by the quiz or bank agent, not fetched again here.

## 21-campus-high-availability

- Corrected, `nsf-nsr`: graceful restart no longer "takes precedence" over NSR. IOS XE runs graceful restart with NSF-aware peers and NSR with the others, and an option can prefer NSR. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-nsr-sso-0.html
- Corrected, `worked-example` and the last table of `bfd-design`: nothing depends any more on OSPF NSR on StackWise Virtual. Requirement 4 is now a partner core with default OSPF settings, and the answer uses NSF. NSF on StackWise Virtual: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/26-x/configuration_guide/ha/b_26x_ha_9500_cg.pdf . The NSR page names redundant route processors only: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-nsr-ospf-0.html
- Completed: automatic reload of the former active switch after the repair of the StackWise Virtual link. Same HA guide.
- Completed: BFD detection time (multiplier of the peer, slower rate). https://www.rfc-editor.org/rfc/rfc5880.html
- Completed: no BFD on IBGP over an IGP that already uses it. https://www.rfc-editor.org/rfc/rfc5882.html
- Completed: subinterface row of the BFD table, BFD with static routes. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-12/configuration_guide/rtng/b_1712_rtng_9500_cg/configuring_bidirectional_forwarding_detection.html
- Completed: effect of missing preemption; limit of the GLBP port cost fix to a VLAN on one access switch. https://www.cisco.com/c/dam/en/us/td/docs/solutions/Enterprise/Campus/HA_campus_DG/hacampus-dg.pdf (QZ, bank)
- Completed: end of the grace period. https://www.rfc-editor.org/rfc/rfc3623.html
- Completed: stack uplinks on members other than the active switch. https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-campus-lan-wlan-design-guide.html (bank)

## 22-campus-layer2-stp-convergence

- Completed: MST blocks per instance, prune all the VLANs of an instance or none, no VLAN in instance 0; the text says that Cisco pages disagree on the MST maximum. https://www.cisco.com/c/en/us/support/docs/lan-switching/spanning-tree-protocol/24248-147.html
- Completed: loop guard against UDLD. https://www.cisco.com/c/en/us/support/docs/lan-switching/spanning-tree-protocol/10596-84.html
- Completed: only aggressive UDLD detects one-way traffic on correctly connected fibers. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-17/configuration_guide/lyr2/b_1717_lyr2_9300_cg/configuring_unidirectional_link_detection.html
- Completed: three missing hellos (6 seconds), half-duplex links are shared. https://www.cisco.com/c/en/us/support/docs/lan-switching/spanning-tree-protocol/24062-146.html (QZ, bank)
- Completed: an access switch becomes a transit if a VLAN spans closets without a Layer 2 link between the distribution switches. HA campus design guide above (bank).

## 23-poe-wol-layer2-security

- Completed: VLAN maps, table row and key point. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ipv4_acls.html
- Completed: critical voice, restricted and guest VLANs. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-18/configuration_guide/sec/b_1718_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html
- Completed: Class 4 devices start at 15.4 W. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-11/configuration_guide/int_hw/b_1711_int_and_hw_9300_cg/configuring_poe.html
- Completed: perpetual PoE is configured before the devices are connected and doesn't cover an MCU upgrade. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/int_hw/b_1712_int_and_hw_9300_cg/configuring_perpetual_poe_and_fast_poe.html
- Completed: mechanism of double tagging, `vlan dot1q tag native`. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg/configuring_ieee_802_1q_tunneling.html (QZ)
- Completed: port security violation modes. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/port_security.html (bank)
- Completed: loop guard and EtherChannel guard. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/lyr2/b_1712_lyr2_9300_cg/configuring_optional_spanning_tree_features.html (QZ, bank)
- Completed: UPS sized with the PoE load and the switch (arithmetic, no source).
- Reworded: the UPOE power at the device shows both published values, 51 W and 54.4 W (from `C-ensld-3.md`), and is out of the key points.

## 24-multicampus-topologies-convergence

- Corrected, `optimal-topologies`: OSPF metrics alone don't prevent transit; a second hub path or separate areas do. https://www.rfc-editor.org/rfc/rfc6987.txt and https://www.rfc-editor.org/rfc/rfc3509.txt
- Completed: two standalone stub routers don't back each other up; use `stub-site`. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-eigrp-stub-rtg.html
- Completed: Cisco keeps the default OSPF reference bandwidth in an EtherChannel campus. https://www.cisco.com/c/en/us/td/docs/solutions/Enterprise/Campus/Borderless_Campus_Network_1-0/Borderless_Campus_1-0_Design_Guide.pdf
- Completed: debounce timer, default and maximum. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-13/configuration_guide/int_hw/b_1713_int_and_hw_9500_cg/configuring_link_debounce_timer.html
- Completed: LACP `min-links`. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg/configuring_etherchannels.html (bank)
- Completed: an SVI can stay up after a fiber cut. https://www.cisco.com/c/en/us/td/docs/solutions/Enterprise/Campus/routed-ex.html (bank)

## 25-multicampus-route-control-vrfs

- Corrected, `vrf-path-isolation`: the sentence on "8 VRFs" is reworded; the old guide gives 8 for VRF-lite, 32 for EVN and MPLS above that. https://www.cisco.com/c/dam/en/us/td/docs/solutions/Enterprise/Campus/Network_Virtualization/sccsol-over.pdf
- Completed: an OSPF range condenses intra-area routes only. https://www.rfc-editor.org/rfc/rfc2328.txt (12.4.3)
- Completed: the AS path is lost in an IGP. https://www.rfc-editor.org/rfc/rfc4271.html (deduced)
- Completed: EIGRP on the R1-R2 link restores the backup. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-inbound-0.html (filter only; the remedy is deduced)
- Completed: a default route toward a shared exit can join VRFs (deduced from IP forwarding, no source).

## 26-sd-access-architecture

- Completed: author and reader clusters, disaster recovery 1+1+1 or 3+3+1, no automated migration to Pub/Sub yet. https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html
- Completed: dynamic default border. https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/cisco-validated-solution-profiles/validated_profile_financial_vertical_sda_sdwan.html
- Completed: backup internet. https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/cisco-validated-solution-profiles/validated_profile_ites_vertical.html (QZ)
- Completed: roaming sequence, end of the AP tunnel on the edge node. https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/220427-implement-software-defined-access-for-wi.html (QZ)
- Completed: why the egress device enforces SGT rules. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/cts/b_1715_cts_9300_cg/cisco_trustsec_overview.html (QZ)

## 27-sd-access-fabric-design

- Completed: EtherChannel to the Layer 2 border and reason to disable the SVI, MTU of the multisite remote border, UDP servers and ICMP type 3 code 4, scope of the IPv6 multicast limit. SD-Access design guide above.
- Completed: a border that loses its default route. Financial validated profile above.
- Quiz `27-sd-access-fabric-design.yaml`, question 06: the explanation named a virtual network "USERS" that isn't in the exhibit; now "the merged network". Answer unchanged.

## 31-wan-options-provider-vpns

- Completed: optical protection for a client that can't change path. https://www.cisco.com/c/dam/global/de_at/assets/docs/dwdm.pdf (bank)
- Completed: EAPOL frames for WAN MACsec, option to change their destination address. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m-macsec-as-a-service.html (bank)
- Completed: one active SIM per modem, failover after minutes, two modems for two active connections. https://www.cisco.com/c/en/us/td/docs/routers/iot-antennas/cellular-pluggable-modules/b-cellular-pluggable-interface-module-configuration-guide/m-sim-cards-on-the-pim.html
- Completed: RSRP survey, low-loss cable. https://www.cisco.com/c/dam/en/us/td/docs/routers/access/interfaces/software/deployment/guide/guide_100413.pdf
- Completed: several E-Tree roots. https://www.rfc-editor.org/rfc/rfc8317.txt
- Completed: EPL and EVPL. https://www.mplify.net/wp-content/uploads/2008/04/MEF-Presentation-Overview-of-MEF-6-1-and-10-3.pdf (bank)
- Completed: MAC limit, no MAC learning on an E-Line. https://www.rfc-editor.org/rfc/rfc8214.html (bank)
- Completed: VXLAN EVPN as an overlay. https://www.rfc-editor.org/rfc/rfc7432.html (QZ, bank)
- Completed: broadcast and point-to-multipoint OSPF types on an E-LAN. https://www.rfc-editor.org/rfc/rfc2328.txt (2.1.1)
- Completed: hub-and-spoke route targets, address reuse, same Site of Origin value on all the connections of a site. https://www.rfc-editor.org/rfc/rfc4364.txt
- Completed: IPv6 VPN is a separate offer, like multicast VPN. https://www.rfc-editor.org/rfc/rfc4659.txt
- Completed: only the PE output queue protects the voice of a site. https://www.cisco.com/en/US/technologies/tk543/tk759/technologies_white_paper0900aecd80295abb.pdf (QZ)
- Completed: a half-converted SD-WAN branch announces its own prefixes only. https://www.cisco.com/c/en/us/td/docs/solutions/CVD/SDWAN/cisco-sdwan-design-guide.html (QZ)
- Completed: one summary per site under a route limit (arithmetic, no source).

## 32-ipsec-gre-dmvpn-getvpn

- Corrected, `get-vpn`: the lifetime of 86,400 seconds is removed. The page gives it for the rekey key, but gives 3,600 and 86,400 for the traffic key; the chapter says that the two keys have separate lifetimes. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-get-vpn.html
- Completed: fail-close exceptions, receive-only migration. Same page.
- Completed: on-demand and periodic dead peer detection. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-ipsec-dead-peer-0.html
- Completed: GRE keepalives don't work with tunnel protection at both ends. https://www.cisco.com/c/en/us/support/docs/ip/generic-routing-encapsulation-gre/118370-technote-gre-00.html
- Completed: fragmentation before encapsulation, reassembly by the host. https://www.cisco.com/c/en/us/support/docs/ip/generic-routing-encapsulation-gre/25885-pmtud-ipfrag.html
- Completed: IPv6 MSS. https://www.rfc-editor.org/rfc/rfc8200.txt (8.3)
- Completed: ESP in UDP, AH and NAT. https://www.rfc-editor.org/rfc/rfc3948.txt
- Completed: static VTI with an access list. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-ipsec-virt-tunnl-0.html (bank)
- Completed: algorithms to avoid. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-cfg-vpn-ipsec-0.html (bank)
- Corrected: the shortcut switching link goes to the 17.x page; its figures (1,000 advertisements against 1,000,000) are confirmed there. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_nhrp-switch-enhancemts-dmvpn-0.html
- Completed: phase 1 when the hub must inspect the traffic. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-conn-dmvpn-dmvpn-0.html (QZ)
- Completed: traffic between spokes behind PAT counts in the hub uplink. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-conn-dmvpn-dt-spokes-b-nat-0.html (QZ)
- Completed: NHRP request and reply; multicast copies with regional hubs (see "Not confirmed").

## 33-wan-high-availability

- Reworded, `connection-models`: a site with a cellular backup is no longer given as single-homed; local services are named for a site without a second path. https://www.rfc-editor.org/rfc/rfc4116.txt and bank question `ensld-3b-single-local-services`
- Completed: dependency on the aggregate of provider A. Same RFC.
- Completed: the source address must match the exit. https://www.rfc-editor.org/rfc/rfc3704.txt (4.3)
- Completed: LAN port failure on the primary router. https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/15986-admin-distance.html (QZ; distances only, the rest is deduced)
- Completed: lower and upper limits of the detection time (arithmetic, as in quiz question 07).
- Completed: delay on the up state only. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/26-x/configuration_guide/ip/b_26x_ip_9300_cg/configuring_enhanced___object_tracking.html (QZ, bank)
- Completed: transit VLAN on existing trunks (from the bank question `ensld-3b-multi-router-hairpin`).

## Not confirmed / left as is

- Chapter 21, OSPF NSR on StackWise Virtual: no page read confirms or excludes it. The chapter asks for a check of the platform.
- Chapter 21, default choice between BGP graceful restart and NSR: the command reference was not read. The chapter tells the reader to check the release. The same page also lists "NSR and SSO is not supported" as a restriction, against its own title; not used.
- Chapter 21, HSRP with NSF/SSO: "not supported" stays attributed to the Catalyst 9500 guide.
- Chapter 22, MST maximum: 64 stays in the platform table, with a note on the disagreement.
- Chapter 23, VLAN maps: the page says "all packets (routed or bridged)" in one place and "bridged traffic only" in another. The chapter follows the first, like the bank.
- Chapter 23, delay of Fast PoE: no figure given.
- Chapter 32, phase 3: the page confirms the redirect and the shortcut route, not the whole sequence nor that the remote spoke sends the reply. The text agrees with the bank question `ensld-3a-dm-order-shortcut`.
- Chapter 32, multicast with regional hubs: the page describes the hierarchy, not the replication. One copy per regional hub is deduced, as in quiz question 09.
- Chapters 21 and 25 still use old design guides (campus HA, network virtualization), and chapter 33 the 2017 WAN guide.
- Chapter 31, BGP sessions with a cloud: belongs to chapter 53, not added.
- Length: the chapters now have about 2,260 to 2,620 words (`wc -w`, tables and markup included), above the 2,200 of the brief. They had 2,100 to 2,500 before this pass.
- Remarks on chapters 34 and 35 in `FIX-ensld-bank-wan.md`: out of scope here.
- Bank: no question became wrong.

## Checks

- `npx tsx factory/check-cert.ts ensld`: 0 problems.
- `npx tsx factory/check-quiz.ts ensld 27-sd-access-fabric-design`: 0 problems, 0 warnings.
- `npm run -s content:validate -- --cert ensld`: 0 problems, 0 warnings.
