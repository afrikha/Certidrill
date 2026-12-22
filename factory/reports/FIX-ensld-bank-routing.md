# FIX-ensld-bank-routing — question bank, ENSLD (300-420 v1.1), domain `routing`

Date: 2026-12-22. All 171 questions read (1a 49, 1b 23, 1c 55, 1d 44). 74 files changed: 9 for content or sources, 65 for reference titles only. Ids, objectives, types, difficulty, answers and `status: draft` unchanged; no file created or deleted in the bank. `content:validate -- --cert ensld`: 0 problem(s), 0 warning(s).

## Changed files: content and sources

- `ensld-1b-summary-black-hole`: exhibit now says that the access switches are EIGRP stubs. Without that, D1 could learn the lost subnet through another access switch and nothing would be dropped. Explanation completed. https://www.cisco.com/c/en/us/td/docs/solutions/Enterprise/Campus/routed-ex.html
- `ensld-1c-ospf-range-stable-metric`: the stem no longer says that a *high-cost* link changes the metric: RFC 2328 and Cisco's routed access guide take the highest component cost, RFC 1583 the lowest, and IOS XE is compatible with RFC 1583 by default. The answer no longer depends on the rule; RFC 1583 replaces RFC 2328 as reference. https://www.rfc-editor.org/rfc/rfc1583.html and https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_ospf/command/iro-cr-book/ospf-a1.html
- `ensld-1c-ospf-abr-pair-black-hole`: reference RFC 5185 replaced with RFC 2328 (16.2: an ABR ignores a summary equal to its own active range), the source of the answer. https://www.rfc-editor.org/rfc/rfc2328.html
- `ensld-1c-ospf-direct-link-two-blocks`: reference 13703 replaced with RFC 3509, which describes the Cisco ABR: with an active backbone connection, only backbone summaries are examined. https://www.rfc-editor.org/rfc/rfc3509.html
- `ensld-1c-ospf-range-on-one-abr`: explanation of option c said "/24 routes", a length that the stem doesn't give; now "longer prefixes". https://www.rfc-editor.org/rfc/rfc2328.html
- `ensld-1c-ospf-merger-area-link`: the explanation called a virtual link "temporary", which the cited page doesn't say; it now says that area 10 remains its transit area. https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/13703-8.html
- `ensld-1d-ovl-isis-over-tunnel`: ISATAP reference replaced with "Implementing Tunnels", which shows a GRE tunnel with IS-IS and IPv6. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ir-impl-tun-xe.html
- `ensld-1d-rr-crossed-session-loss`: Cisco source added for different cluster IDs, and one sentence in the explanation. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_bgp/command/irg-cr-book/bgp-a1.html
- `ensld-1d-rr-shared-id-one-session`: reference replaced with the `bgp cluster-id` command page (stable sessions between all peers of the cluster). https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_bgp/command/irg-cr-book/bgp-a1.html

## Changed files: reference titles only

Full page title, with the bracketed product, the "Design Zone - " prefix where the page has it, and the " - Cisco" suffix.

- `ensld-1b-access-security-two`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-sha-256.html ; https://www.cisco.com/c/en/us/td/docs/solutions/Enterprise/Campus/routed-ex.html
- `ensld-1b-authenticated-wrong-prefix`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-sha-256.html ; https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/16406-eigrp-toc.html
- `ensld-1b-bfd-carrier-stays-up`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-14/configuration_guide/rtng/b_1714_rtng_9300_cg/configuring_bidirectional_forwarding_detection.html
- `ensld-1b-choose-second-carrier`: https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/16406-eigrp-toc.html
- `ensld-1b-dd-query-behavior`: https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/16406-eigrp-toc.html ; https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-eigrp-stub-rtg.html
- `ensld-1b-dd-site-designs`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-eigrp-stub-rtg.html ; https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-enhanced-igrp.html
- `ensld-1b-dmvpn-hub-timers`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_eigrp/command/ire-cr-book/ire-i1.html ; https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-enhanced-igrp.html
- `ensld-1b-dual-hub-single-default`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-enhanced-igrp.html ; https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-eigrp-stub-rtg.html
- `ensld-1b-leak-map-specific-path`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_eigrp/command/ire-cr-book/ire-i1.html ; https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/16406-eigrp-toc.html
- `ensld-1b-make-path-feasible`: https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/16406-eigrp-toc.html
- `ensld-1b-named-mode-wide-metrics`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-wid-met.html
- `ensld-1b-no-transit-branches`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-eigrp-stub-rtg.html
- `ensld-1b-regional-hub-query-boundary`: https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/16406-eigrp-toc.html ; https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-eigrp-stub-rtg.html
- `ensld-1b-requirement-excludes-eigrp`: https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/16406-eigrp-toc.html
- `ensld-1b-routed-access-query-bounds`: https://www.cisco.com/c/en/us/td/docs/solutions/Enterprise/Campus/routed-ex.html
- `ensld-1b-second-as-assessment`: https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/16406-eigrp-toc.html
- `ensld-1b-steer-with-delay`: https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/16406-eigrp-toc.html ; https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-enhanced-igrp.html
- `ensld-1b-stub-still-receives-routes`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-eigrp-stub-rtg.html
- `ensld-1b-summary-metric-fixed`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-enhanced-igrp.html
- `ensld-1b-two-router-branch-stub-site`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-iwan-simpl.html ; https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-eigrp-stub-rtg.html
- `ensld-1c-af-ce-business-units`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_bgp/configuration/xe-17/irg-xe-17-book/configuring-a-basic-bgp-network.html
- `ensld-1c-af-default-activation`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_bgp/configuration/xe-17/irg-xe-17-book/configuring-a-basic-bgp-network.html
- `ensld-1c-af-drag-requirements`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-18/configuration_guide/vxlan/b_1718_bgp_evpn_vxlan_9300_cg/bgp_evpn_vxlan_overview.html
- `ensld-1c-af-ipv6-policy-missing`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_bgp/configuration/xe-17/irg-xe-17-book/configuring-a-basic-bgp-network.html
- `ensld-1c-af-multicast-rpf-topology`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_bgp/configuration/xe-17/irg-xe-17-book/configuring-a-basic-bgp-network.html
- `ensld-1c-af-separate-reflectors`: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/25160-bgp-maximum-prefix.html
- `ensld-1c-af-separate-sessions`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_bgp/configuration/xe-17/irg-xe-17-book/configuring-a-basic-bgp-network.html
- `ensld-1c-filter-maximum-prefix-value`: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/25160-bgp-maximum-prefix.html
- `ensld-1c-filter-no-policy-ios-xe`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-external-sp-0.html
- `ensld-1c-filter-order-new-provider`: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/217964-configure-sample-for-bgp-with-two-differ.html
- `ensld-1c-filter-partial-routes`: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/217964-configure-sample-for-bgp-with-two-differ.html
- `ensld-1c-filter-scrub-communities`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-external-sp-0.html
- `ensld-1c-filter-subsidiary-as`: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/217964-configure-sample-for-bgp-with-two-differ.html
- `ensld-1c-filter-tag-at-entry`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-external-sp-0.html
- `ensld-1c-filter-transit-two-filters`: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/217964-configure-sample-for-bgp-with-two-differ.html
- `ensld-1c-ospf-area-best-external-exit`: https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/13703-8.html
- `ensld-1c-ospf-area-gateway-only-default`: https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/6208-nssa.html
- `ensld-1c-ospf-area-plan-review`: https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/13703-8.html
- `ensld-1c-ospf-backbone-partition`: https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/13703-8.html
- `ensld-1c-ospf-branches-in-one-area`: https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/13703-8.html
- `ensld-1c-ospf-core-link-convergence`: https://www.cisco.com/c/en/us/support/docs/ip/ip-routing/211432-Change-of-Default-OSPF-and-IS-IS-SPF-and.html
- `ensld-1c-ospf-drag-area-types`: https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/13703-8.html ; https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/6208-nssa.html
- `ensld-1c-ospf-drain-before-upgrade`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_ospf/configuration/xe-17/iro-xe-17-book/iro-stub-router.html
- `ensld-1c-ospf-dual-stack-one-protocol`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ip6-route-ospfv3-add-fam-xe.html
- `ensld-1c-ospf-filter-toward-one-area`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_ospf/command/iro-cr-book/ospf-a1.html
- `ensld-1c-ospf-hide-transit-links`: https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/213404-open-shortest-path-first-prefix-suppress.html
- `ensld-1c-ospf-internet-default`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_ospf/configuration/xe-16/iro-xe-16-book/iro-cfg.html ; https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_ospf/command/iro-cr-book/ospf-a1.html
- `ensld-1c-ospf-lsa-limit-alert-only`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/rtng/b_1712_rtng_9300_cg/configuring_ospf_link_state_database_overload_protection.html
- `ensld-1c-ospf-nssa-missing-default`: https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/6208-nssa.html ; https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_ospf/command/iro-cr-book/ospf-a1.html
- `ensld-1c-ospf-order-key-replacement`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-ospfv2-crypto-authen.html
- `ensld-1c-ospf-partner-connection`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-external-sp-0.html
- `ensld-1c-ospf-primary-abr-default`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_ospf/command/iro-cr-book/ospf-a1.html ; https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/13703-8.html
- `ensld-1c-ospf-security-controls`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-ospfv2-crypto-authen.html ; https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/rtng/b_1712_rtng_9300_cg/configuring_ospf.html
- `ensld-1c-ospf-slow-intra-area-path`: https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/118879-configure-ospf-00.html
- `ensld-1c-ospf-stub-without-externals`: https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/13703-8.html
- `ensld-1c-ospf-summarize-external-routes`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_ospf/configuration/xe-16/iro-xe-16-book/iro-cfg.html
- `ensld-1c-ospfv3-auth-no-ipsec`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-ospfv3-authtrailer.html
- `ensld-1c-path-community-not-sent`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-external-sp-0.html
- `ensld-1c-path-drag-attribute-scope`: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/13753-25.html
- `ensld-1c-path-med-same-provider`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-external-sp-0.html
- `ensld-1c-path-nearest-exit`: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/13753-25.html
- `ensld-1c-path-outbound-whole-as`: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/13753-25.html
- `ensld-1c-path-provider-upstream-failure`: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/217964-configure-sample-for-bgp-with-two-differ.html ; https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/13753-25.html
- `ensld-1c-path-strict-backup-community`: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/13753-25.html
- `ensld-1c-path-two-ways-strict-backup`: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/16137-cond-adv.html

## Doubts of the Q reports, settled

- 1a, partition avoidance: the command acts when the border router has no active adjacency left in the area, and not on a loss of connectivity inside the area. `isis-border-l1-link` and `isis-drag-tools` are right. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_isis/command/irs-cr-book/irs-l1.html
- 1a, throttling: maximum wait of 5,000 ms for SPF and LSP generation, hello 10 s with a multiplier of 3 (17.9 guide). `isis-multi-fast-stable` is right. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-9/configuration_guide/rtng/b_179_rtng_9300_cg/configuring_is_is_routing.html
- 1a, a leaked route ranks below Level 1 and Level 2 routes: RFC 5302, 3.2, read in the text. https://www.rfc-editor.org/rfc/rfc5302.html
- 1b, default route at a dual-homed site: the guide says that a hub with a floating summary keeps advertising the default after losing the core, limits that method to sites with one exit, and recommends a distribute list to send only the default route. Withdrawal of the learned default follows from RFC 7868 (a destination that is lost is advertised as unreachable); the guide doesn't state it in those words. `dual-hub-single-default` and `dd-site-designs` are right. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-enhanced-igrp.html
- 1b, wide metrics: 64-bit metrics in named mode only, up to about 4.2 terabits, equal-cost sharing of fast links in classic mode. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-wid-met.html
- 1b, stuck in active: SIA-query after 90 seconds, then Cisco resets the adjacency (RFC 7868, 4.4.1). https://www.rfc-editor.org/rfc/rfc7868.html
- 1c, ABR black hole and direct link between ABRs: RFC 2328, 16.2 and RFC 3509 (see the changed files).
- 1c, `bgp safe-ebgp-policy`: default and check per address family confirmed; communities aren't sent by default. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-external-sp-0.html
- 1c, `max-lsa` and `warning-only`: confirmed. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/rtng/b_1712_rtng_9300_cg/configuring_ospf_link_state_database_overload_protection.html
- 1c, a plain NSSA ABR generates no default route: confirmed. https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/6208-nssa.html
- 1d, different cluster IDs: Cisco recommends them when the sessions of a cluster can't stay stable. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_bgp/command/irg-cr-book/bgp-a1.html
- 1d, IS-IS over GRE: Cisco gives a configuration example. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ir-impl-tun-xe.html
- 1d, diverse path: configured on a route reflector only, and the page asks for no upgrade of clients. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg_diverse_path.html
- 1d, eiBGP multipath: only one edge router of the site, because of the loop. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-eibgp-multipath-for-nonvrf-interfaces.html
- 1d, IPv6 over protected mGRE: the IPv6 over DMVPN page documents an IPv4 transport, mGRE and IPsec. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/sec_conn_dmvpn/configuration/xe-16/sec-conn-dmvpn-xe-16-book/ip6-dmvpn-xe.html
- 1d, one NAT64 prefix per stateful translator: RFC 6052, 3.4. Router failure detected in 38 seconds, about 3 seconds with VRRPv3: RFC 7381. https://www.rfc-editor.org/rfc/rfc7381.html

Subnets, summaries, metrics, feasibility conditions, MTU and table sizes were recalculated: no error found. No retired product is a correct answer.

## Near-duplicates

No pair across batches has the same objective, decision and answer. Opposite answers are right for their stems: `1a-isis-multitopology` / `1a-isis-single-topology`; `1c-ospf-dual-stack-one-protocol` (one protocol wanted) / `1d-ds-two-igps` (OSPFv2 must not change); `1d-ls-reflector-one-path` (additional paths possible) / `1d-rr-shadow-second-path` (capability missing). Two matching questions repeat one decision of a single-choice question of their own batch: `1b-dd-site-designs` (t4) with `1b-dual-hub-single-default`, `1d-ovl-dd-tunnel-types` (t5) with `1d-ovl-many-branches`. Left as is.

## Chapter to complete / correct

- `14-ospf-design`, to correct: "By RFC 2328 that metric is the largest component cost, so it can change when a component fails". IOS XE is compatible with RFC 1583 by default, and RFC 1583 uses the smallest cost. Say that the metric comes from one component (largest in RFC 2328, smallest in RFC 1583) and keep the advice of a fixed `cost`. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_ospf/command/iro-cr-book/ospf-a1.html and https://www.rfc-editor.org/rfc/rfc1583.html
- `14-ospf-design`, to complete: an ABR with an active backbone connection examines only the summaries received in area 0. https://www.rfc-editor.org/rfc/rfc3509.html ; name `warning-only` for `max-lsa` and `area nssa default-information-originate`. https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/6208-nssa.html
- `12-is-is-design`, to complete after "**L1 paths win over L2 paths.** An L1/L2 router prefers an intra-area route, even when the Level 2 path is faster.": a leaked route ranks below both. https://www.rfc-editor.org/rfc/rfc5302.html
- `11-addressing-plans`, to correct: "or assign from the leftmost bits first (RFC 3531)". The RFC uses leftmost bits for the leftmost part only, rightmost bits for the last part and centermost bits for the parts between them. https://www.rfc-editor.org/rfc/rfc3531.html
- `16-bgp-scaling-load-sharing`, to complete after "Neither is wrong.": Cisco's command reference recommends different cluster IDs when stable sessions can't be maintained. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_bgp/command/irg-cr-book/bgp-a1.html ; add that paths from confederation peers are treated as internal in best-path selection. https://www.rfc-editor.org/rfc/rfc5065.html
- `17-ipv6-migration`, to complete in the row "| GRE | Point-to-point | Few stable sites; IPv6 with a routing protocol and other protocols |": GRE can carry an IS-IS adjacency. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ir-impl-tun-xe.html ; also the 38-second and 3-second figures, and separate monitoring of each protocol (https://www.rfc-editor.org/rfc/rfc7381.html), and one NAT64 prefix per stateful translator (https://www.rfc-editor.org/rfc/rfc6052.html).
- `15-bgp-policy-path-preference`, to complete in the row "| Announce through one provider only if the other fails |": name conditional advertisement. https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/16137-cond-adv.html (page not opened again in this pass)
- `13-eigrp-design`: nothing to correct found. The `receive-only` and `connected` keywords of `eigrp stub` appear only in distractors.

## Not confirmed / left as is

- www.cisco.com pages were read with WebFetch, one per message: extracts made by a small model, long pages in part. Pages not listed in this report were not opened again; their questions rest on the reading of the Q batches.
- " - Cisco" was seen on 17 pages opened here. It was added to the titles of the other Cisco HTML pages by analogy.
- Metric of an area range on IOS XE: the command reference gives the RFC 1583 default but not the resulting cost, and the routed access guide says "maximum". No question depends on it now.
- HMAC-SHA-256 for EIGRP: the guide shows only named-mode steps and doesn't say that named mode is mandatory. `1b-access-security-two` says only that it is configured in named mode.
- The rule for withdrawal in `1b-dual-hub-single-default` remains a deduction from RFC 7868, as said above.
- FTP with stateful NAT64: Cisco's page contradicts itself; no question of the domain depends on it. The sentence of chapter 17 remains for the course pass.
