# FIX-ensld-bank-campus — correction pass, `content/ensld/questions/campus/`

Scope: 171 questions (ensld-2a 60, 2b 53, 2c 58), all read once; arithmetic, subnets and exhibits recomputed. Ids, objectives, types, difficulty and `status: draft` unchanged. Check: `npm run -s content:validate -- --cert ensld` gives 684 question files, 0 problem(s), 0 warning(s); the only problems left in that run are missing quiz files, written by another agent. Sources read 2026-12-22 through WebFetch (extracts of a small model); the HA campus guide was read as text from the PDF that WebFetch saved.

## Changed files: content

- `ensld-2a-fhrp-glbp-two-hop-path.yaml`: **wrong as written.** With a VLAN on eight access switches, no spanning tree can leave all 16 uplinks forwarding, even if the D1-D2 trunk is blocked. The VLAN now exists on one access switch (a triangle), where Cisco's fix (higher port cost on the secondary root, toward the primary root) gives two forwarding uplinks. Same answer. Source: https://www.cisco.com/c/dam/en/us/td/docs/solutions/Enterprise/Campus/HA_campus_DG/hacampus-dg.pdf
- `ensld-2b-conv-optical-protection.yaml`: the default debounce timer is 240 ms, so an interruption of less than 150 ms didn't need a setting. The interruption is now up to 400 ms; the explanation gives the default (240 ms) and the maximum (1,200 ms). Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-13/configuration_guide/int_hw/b_1713_int_and_hw_9500_cg/configuring_link_debounce_timer.html
- `ensld-2b-ls-polarization.yaml`: the percentages of the exhibit didn't add up to 100 and were called a load; they are now shares (97/3, 4/96). Source: https://www.cisco.com/c/dam/en/us/td/docs/solutions/Enterprise/Campus/HA_campus_DG/hacampus-dg.pdf
- `ensld-2c-virtual-network-count.yaml`: the limit of 12 BGP sessions now covers only the virtual networks of the list, so a handoff for INFRA_VN doesn't disturb the count. Source: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html
- `ensld-2a-svl-valid-pair.yaml`: the exhibit now states Network Advantage, which StackWise Virtual requires. Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ha/b_1715_ha_9500_cg/configuring_cisco_stackwise_virtual.html
- `ensld-2a-stp-two-limits-exceeded.yaml` and `ensld-2a-stp-logical-pair-instances.yaml`: the number of MST instances is removed (orchestrator note). The limit of 300 Rapid PVST+ instances is confirmed for the base Catalyst 9500 models. Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-16/configuration_guide/lyr2/b_1716_lyr2_9500_cg/configuring_spanning_tree_protocol.html
- `ensld-2a-stp-virtual-port-budget.yaml`: "published limit" replaced by the limit of the exhibit; the page doesn't give one. Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-16/configuration_guide/lyr2/b_1716_lyr2_9500_cg/configuring_spanning_tree_protocol.html
- `ensld-2a-fhrp-predictable-vlan-split.yaml`: reference to the HA guide replaced by RFC 9568, which says that VRRPv3 has no authentication (the Catalyst page is silent). Source: https://www.rfc-editor.org/rfc/rfc9568.html
- `ensld-2b-poe-dd-event-feature.yaml` and `ensld-2b-poe-stackpower-guarantee.yaml`: the StackPower modes are not in the parts of the command reference that could be read; the reference is now the StackPower white paper, which confirms both modes. Source: https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9300-series-switches/white-paper-c11-741945.html

## Changed files: reference titles only

"[Support]", "- Cisco" or both added so that each URL has one full title in this domain. The ending was seen on the pages fetched; for the others it follows the same pattern.

- `ensld-2a-fc-legacy-accelerators.yaml`: https://www.cisco.com/c/en/us/support/docs/lan-switching/spanning-tree-protocol/24062-146.html , https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/lyr2/b_1712_lyr2_9300_cg/configuring_optional_spanning_tree_features.html
- `ensld-2a-fc-morning-start.yaml`: https://www.cisco.com/c/en/us/support/docs/lan-switching/spanning-tree-protocol/24062-146.html , https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/lyr2/b_1712_lyr2_9300_cg/configuring_optional_spanning_tree_features.html
- `ensld-2a-fc-one-way-fiber.yaml`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/lyr2/b_1712_lyr2_9300_cg/configuring_optional_spanning_tree_features.html
- `ensld-2a-fc-shared-link-type.yaml`: https://www.cisco.com/c/en/us/support/docs/lan-switching/spanning-tree-protocol/24062-146.html
- `ensld-2a-mst-map-in-advance.yaml`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/lyr2/b_1712_lyr2_9300_cg/configuring_multiple_spanning_tree_protocol.html
- `ensld-2a-mst-region-mismatch.yaml`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/lyr2/b_1712_lyr2_9300_cg/configuring_multiple_spanning_tree_protocol.html
- `ensld-2a-stp-small-block-mode.yaml`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/lyr2/b_1712_lyr2_9300_cg/configuring_multiple_spanning_tree_protocol.html
- `ensld-2b-conv-backup-already-known.yaml`: https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/13677-19.html
- `ensld-2b-conv-flapping-circuit.yaml`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iri-pi-event-damp.html
- `ensld-2b-conv-lfa-candidates.yaml`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-14/configuration_guide/rtng/b_1714_rtng_9500_cg/configuring_ospfv2_loop_free_alternate_ip_fast_reroute.html
- `ensld-2b-conv-long-fib-update.yaml`: https://www.cisco.com/c/en/us/td/docs/solutions/Enterprise/Campus/routed-ex.html
- `ensld-2b-conv-order-ospf-failure.yaml`: https://www.cisco.com/c/en/us/td/docs/solutions/Enterprise/Campus/routed-ex.html
- `ensld-2b-conv-svi-hides-fiber-cut.yaml`: https://www.cisco.com/c/en/us/td/docs/solutions/Enterprise/Campus/routed-ex.html
- `ensld-2b-dai-switch-without-support.yaml`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/sec/b_1712_sec_9300_cg/configuring_dynamic_arp_inspection.html
- `ensld-2b-dd-port-protections.yaml`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/lyr2/b_1712_lyr2_9300_cg/configuring_optional_spanning_tree_features.html , https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/sec/b_1712_sec_9300_cg/configuring_port_based_traffic_control.html
- `ensld-2b-dot1x-radius-unreachable.yaml`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-18/configuration_guide/sec/b_1718_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html
- `ensld-2b-flt-campus-as-transit.yaml`: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/26634-bgp-toc.html
- `ensld-2b-flt-dd-tool.yaml`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_ospf/command/iro-cr-book/ospf-a1.html , https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-inbound-0.html
- `ensld-2b-flt-filter-by-origin.yaml`: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/26634-bgp-toc.html
- `ensld-2b-flt-ospf-distribute-list.yaml`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_ospf/command/iro-cr-book/ospf-a1.html , https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-inbound-0.html
- `ensld-2b-flt-reachability-is-not-learning.yaml`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ipv4_acls.html
- `ensld-2b-flt-second-border-router.yaml`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/protocol_independent_features.html
- `ensld-2b-ls-bundle-min-links.yaml`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_ospf/command/iro-cr-book/ospf-a1.html , https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg/configuring_etherchannels.html
- `ensld-2b-ls-one-large-flow.yaml`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/protocol_independent_features.html
- `ensld-2b-ls-ospf-reference.yaml`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_ospf/command/iro-cr-book/ospf-a1.html
- `ensld-2b-ls-parallel-fibers.yaml`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg/configuring_etherchannels.html
- `ensld-2b-order-dai-deployment.yaml`: https://www.cisco.com/c/en/us/support/docs/ip/dynamic-host-configuration-protocol-dhcp-dhcpv6/217055-operate-and-troubleshoot-dhcp-snooping.html , https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/sec/b_1712_sec_9300_cg/configuring_dynamic_arp_inspection.html
- `ensld-2b-poe-power-at-device.yaml`: https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9300-series-switches/guide-c07-744813.html
- `ensld-2b-poe-reserved-emergency-ports.yaml`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-11/configuration_guide/int_hw/b_1711_int_and_hw_9300_cg/configuring_poe.html , https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/command_reference/b_1715_9300_cr/interface_and_hardware_commands.html
- `ensld-2b-poe-supplies-lowest-rating.yaml`: https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9300-series-switches/nb-06-cat9300-ser-data-sheet-cte-en.html , https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/command_reference/b_1715_9300_cr/interface_and_hardware_commands.html
- `ensld-2b-port-security-phone-pc.yaml`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/port_security.html
- `ensld-2b-private-vlan-cameras.yaml`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/sec/b_1712_sec_9300_cg/configuring_port_based_traffic_control.html , https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/vlan/b_1715_vlan_9300_cg/configuring_private_vlans.html
- `ensld-2b-sum-best-entry-point.yaml`: https://www.cisco.com/c/en/us/td/docs/solutions/Enterprise/Campus/routed-ex.html
- `ensld-2b-sum-discard-route.yaml`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_ospf/command/iro-cr-book/ospf-a1.html
- `ensld-2b-sum-hide-campus-changes.yaml`: https://www.cisco.com/c/en/us/td/docs/solutions/Enterprise/Campus/routed-ex.html
- `ensld-2b-sum-least-renumbering.yaml`: https://www.cisco.com/c/en/us/td/docs/solutions/Enterprise/Campus/routed-ex.html
- `ensld-2b-sum-possible-places.yaml`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_ospf/command/iro-cr-book/ospf-a1.html
- `ensld-2b-topo-peering-over-user-vlans.yaml`: https://www.cisco.com/c/en/us/td/docs/solutions/Enterprise/Campus/routed-ex.html
- `ensld-2b-topo-square-to-triangle.yaml`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ha/b_1715_ha_9500_cg/configuring_cisco_stackwise_virtual.html
- `ensld-2b-vacl-block-inside-vlan.yaml`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/sec/b_1712_sec_9300_cg/configuring_port_based_traffic_control.html , https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ipv4_acls.html
- `ensld-2b-vacl-implicit-drop.yaml`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ipv4_acls.html
- `ensld-2b-vrf-adjacency-count.yaml`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-18/configuration_guide/rtng/b_1718_rtng_9500_cg/configuring_vrf_lite.html
- `ensld-2b-vrf-overlapping-addresses.yaml`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-18/configuration_guide/rtng/b_1718_rtng_9500_cg/configuring_vrf_lite.html
- `ensld-2b-vrf-protect-shared-hardware.yaml`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-18/configuration_guide/rtng/b_1718_rtng_9500_cg/configuring_vrf_lite.html
- `ensld-2b-vrf-route-target-plan.yaml`: https://www.cisco.com/c/en/us/support/docs/multiprotocol-label-switching-mpls/multiprotocol-label-switching-vpns-mpls-vpns/47807-routeleaking.html
- `ensld-2b-wol-config-review.yaml`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-18/configuration_guide/sec/b_1718_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html
- `ensld-2b-wol-local-broadcast-tool.yaml`: https://www.cisco.com/c/en/us/support/docs/switches/catalyst-3750-series-switches/91672-catl3-wol-vlans.html
- `ensld-2b-wol-two-settings.yaml`: https://www.cisco.com/c/en/us/support/docs/switches/catalyst-3750-series-switches/91672-catl3-wol-vlans.html , https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-18/configuration_guide/sec/b_1718_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html
- `ensld-2c-rd-dd-flaw-symptom.yaml`: https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/8606-redist.html
- `ensld-2c-rd-external-eigrp-wrong-path.yaml`: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/15986-admin-distance.html , https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/8606-redist.html
- `ensld-2c-rd-missing-refusal.yaml`: https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/8606-redist.html
- `ensld-2c-rd-primary-border.yaml`: https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/8606-redist.html
- `ensld-2c-rd-single-exit-campus.yaml`: https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/8606-redist.html
- `ensld-2c-rd-two-additions.yaml`: https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/8606-redist.html
- `ensld-2b-poe-stackpower-guarantee.yaml`: also the title of the Catalyst 9300 data sheet.

## Doubts of the Q reports, settled without a change

- 2a, `nsr-provider-refuses`: the BGP NSR page says that eBGP peers don't need to be NSF-aware. It describes a provider edge router; the principle is the same. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-nsr-sso-0.html
- 2a, `bfd-asymmetric-detection`, `ospf-helper-exit`, `bfd-ibgp-over-igp`: confirmed by RFC 5880 (6.8.4), RFC 3623 (3.1, 3.2) and RFC 5882 (4.4, 10.2).
- 2a, figures of the 2008 design guide (900 ms HSRP failover, 1 to 3 s SSO, preempt delay 50 percent above the boot time, chain of access switches, ARP and MAC timers): confirmed in the text. https://www.cisco.com/c/dam/en/us/td/docs/solutions/Enterprise/Campus/HA_campus_DG/hacampus-dg.pdf
- 2a, StackWise Virtual: the former active switch enters recovery mode whatever the priority; fast hello and enhanced PAgP can run together. https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9000/nb-06-cat-9k-stack-wp-cte-en.html
- 2b, `vacl-implicit-drop`: default drop with a match clause for the packet type, default forward without one: confirmed. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ipv4_acls.html
- 2b, `poe-supplies-lowest-rating`: the five values of the table are those of the data sheet for the C9300-48U.
- 2b, Wake on LAN: PortFast is required, otherwise control is bidirectional. Confirmed on the 802.1X page (17.18).
- 2c, "each control plane node holds the full database", "LAN Automation sets the MTU to 9100", fabric zones restrict the VNs of the edge nodes: all three confirmed. https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html
- 2c, also confirmed there: RLOCs need a /32 route, APs need a nondefault route to the WLC, at most 4 external borders, no Layer 2 handoff on an edge node or Fabric in a Box, 2 control plane nodes with fabric wireless, Fabric in a Box for fewer than 1,000 endpoints and 50 APs, AP to WLC 20 ms, lower border priority preferred, same control plane design for a site and its SD-Access transit.
- 2c, `rd-external-eigrp-wrong-path` and `low-mtu-circuit-policy`: administrative distances (170 against 110) and header arithmetic rechecked; the answers hold.

## Near-duplicates

- No objective is shared between the three batches, and no pair inside an objective has the same decision. `ensld-2c-small-building-no-fabric` (2.4.1) and `ensld-2a-lf-stretched-vlan-all-uplinks` (2.2.3) both end in a StackWise Virtual pair, but the first asks when a fabric isn't justified. Kept.

## Chapter to complete / correct

- Chapter 21, sentence "For BGP on IOS XE, graceful restart takes precedence over NSR when both are configured for a peer.": too absolute. The page says that NSR "dynamically detects NSF-aware peers and runs graceful restart with those CE routers", and that preference of NSR over graceful restart was added with the `prefer` keyword of `bgp ha-mode sso`. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-nsr-sso-0.html
- Chapter 21, sentence "Cisco's fix is to raise the port cost so that spanning tree blocks the link **between** the distribution switches, not the uplinks.": add that this leaves both uplinks forwarding only if the VLAN exists on one access switch; with several access switches, spanning tree still blocks uplinks. Source: https://www.cisco.com/c/dam/en/us/td/docs/solutions/Enterprise/Campus/HA_campus_DG/hacampus-dg.pdf (Figures 40 and 41; the limit follows from the spanning tree itself, the guide doesn't state it)
- Chapter 21, sentence "Detection time is the interval multiplied by the multiplier.": add that, in asynchronous mode, the multiplier is the one received from the peer and the interval is the slower of the peer's transmit interval and the local receive interval. Source: https://www.rfc-editor.org/rfc/rfc5880.html
- Chapter 21: add that BFD for IBGP is generally unwise if the IGP already uses BFD. Source: https://www.rfc-editor.org/rfc/rfc5882.html
- Chapter 22, sentence "UDLD sends messages every 15 seconds by default and expires after about three intervals, so it protects against a hidden fault": add that normal mode doesn't detect one-way traffic on correctly connected fibers, and aggressive mode does. Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-17/configuration_guide/lyr2/b_1717_lyr2_9300_cg/configuring_unidirectional_link_detection.html
- Chapter 23: VLAN maps are not taught, although 2.2.5 names them and two questions use them (routed and bridged traffic, no direction, default drop when a match clause exists for the packet type). Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ipv4_acls.html
- Chapter 23, table row "Unknown device on a port": add the critical voice VLAN and the difference between critical, restricted and guest VLANs. Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-18/configuration_guide/sec/b_1718_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html
- Chapter 24, sentence "On optical paths with protection switching, a link debounce timer hides the switchover": add the default (240 ms) and the maximum (1,200 ms, Cisco's value behind DWDM protection modules). Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-13/configuration_guide/int_hw/b_1713_int_and_hw_9500_cg/configuring_link_debounce_timer.html
- The other additions listed in `Q-ensld-2a.md`, `Q-ensld-2b.md` and `Q-ensld-2c.md` remain valid.

## Not confirmed / left as is

- Precedence between BGP graceful restart and NSR: the command entries (`bgp ha-mode sso`, `neighbor ha-mode sso`) could not be read, because the text of the command reference pages is cut before them. No question depends on it.
- The BGP NSR page also lists "The combination of BGP Nonstop Routing (NSR) and Stateful Switchover (SSO) is not supported" among its restrictions, against its own title and prerequisites. Read as an extract only; no change made.
- `topo-circuit-diversity`: common ducts and separate building entrances are general engineering knowledge, not read on a Cisco page.
- `conv-optical-protection`: Cisco warns that some interfaces may still report short interruptions. The question asks for the design element, not for a guarantee.
- `order-sda-transit-path`: the guide confirms the elements (border, transit control plane, border to border), not the whole sequence in one place.
- HSRP with SSO: not supported according to the Catalyst guide, SSO-aware according to the IOS XE 17.x guide. No question depends on it.
- Pages not fetched again, because the answers that cite them raised no doubt on reading: RSTP, REP and redistribution distance tech notes, MST, GLBP, private VLANs, port security, port-based traffic control, DAI, DHCP snooping, Wake-on-LAN tech note, EtherChannels, VRF-lite, LFA, IP event dampening, OSPF filtering and command reference, routed access guide, Campus LAN guide, path isolation, Borderless Campus and vPC PDFs, 90 W guide, perpetual PoE.
