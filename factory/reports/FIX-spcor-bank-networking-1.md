# FIX-spcor-bank-networking-1 — correction pass, SPCOR bank, domain `networking`, lots 2a, 2b and 2c (2026-12-23)

161 questions reread (50 + 62 + 49). 119 files changed: 20 in their text or their sources, 99 in the title of a reference only. No wrong answer found. The prefixes `spcor-2a`, `spcor-2b` and `spcor-2c` give 0 problems, and `content:validate -- --cert spcor` gives 0 problems and 0 warnings. Lots 2d, 2e and 2f are in the report of the other agent.

## Changed files: text or sources

- `spcor-2a-adv-border-default-behavior`: stem: level 1 neighbors in the area, level 2 neighbors in other areas, instead of "in the backbone". https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irs-ovrvw-cf.html and https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5000/routing/b-ncs5000-routing-cli-reference/b-ncs5000-routing-cli-reference_chapter_01.html
- `spcor-2a-adv-leak-for-ldp`: same decision, same answer and same policy name as `spcor-2d-rpl-isis-leak-attachment`; rewritten as a fault (policy applied from level 1 into level 2, with both effects). Id, objective, type and difficulty kept. https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-routing-policy.html
- `spcor-2a-adv-route-type-order`: explanation: section 3.2 of RFC 5302 named. https://www.rfc-editor.org/rfc/rfc5302.txt
- `spcor-2a-topo-spf-count`: the reference now cited says that a router runs a separate calculation for each level, so the multiplication is no longer a deduction. It replaces the IOS XE page. https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5000/routing/b-ncs5000-routing-cli-reference/b-ncs5000-routing-cli-reference_chapter_01.html
- `spcor-2a-topo-xe-missing-lines`: explanation of option c: the default value of `isis ipv6 metric` is not on the page, so it is no longer stated. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ip6-route-mult-isis-xe.html and https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-is-is.html
- `spcor-2b-adj-key-chain-comparison`: IOS XE page that gives `ip ospf authentication key-chain` and "If the key ID is not found, the packet is dropped"; it replaces RFC 2328. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-ospfv2-crypto-authen.html
- `spcor-2b-adv-dd-summary-command`: the IOS XE page now cited shows both `summary-address` and `area ... range`; it replaces the command reference, which has no `summary-address` in the part read. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-cfg-0.html
- `spcor-2b-area-v6-range-32-networks`: stem: "to the OSPFv3 configuration" instead of "to the IPv6 unicast address family": the reference shows the command in router configuration mode only. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_ospf/command/iro-cr-book/ospf-a1.html
- `spcor-2c-adv-aggregate-as-path`: current command reference in place of the CRS 4.0 one. https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/cumulative/command/reference/b-bgp-cr-cisco8000/m-bgp-commands-8k.html
- `spcor-2c-adv-aggregate-no-option`: option d and explanation follow the page (the aggregate is created if a more specific BGP route is available); current reference in place of CRS 4.0. https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/cumulative/command/reference/b-bgp-cr-cisco8000/m-bgp-commands-8k.html
- `spcor-2c-adv-block-always-announced`: explanation of option b, same rule; current reference for the aggregate. https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/cumulative/command/reference/b-bgp-cr-cisco8000/m-bgp-commands-8k.html
- `spcor-2c-adv-dd-sources`: target t2, same rule; current reference for `aggregate-address` and `default-originate`. https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/cumulative/command/reference/b-bgp-cr-cisco8000/m-bgp-commands-8k.html
- `spcor-2c-adv-summary-only-hides-inside`: current command reference in place of the CRS 4.0 one. https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/cumulative/command/reference/b-bgp-cr-cisco8000/m-bgp-commands-8k.html
- `spcor-2c-adv-suppressed-still-used`: current command reference in place of the CRS 4.0 one. https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/cumulative/command/reference/b-bgp-cr-cisco8000/m-bgp-commands-8k.html
- `spcor-2c-adv-xe-network-mask`: doubt 6 settled: a network on a classful boundary needs no mask, any other needs `mask` and an exact route. Explanations and source corrected. https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/19345-bgp-noad.html
- `spcor-2c-adv-xr-conditional-default`: the condition of the route policy is on a current page ("the default route is advertised if any route in the BGP table matches the policy"); CRS 4.0 removed. https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/cumulative/command/reference/b-bgp-cr-cisco8000/m-bgp-commands-8k.html
- `spcor-2c-nbr-ibgp-loopback-needs`: Cisco note on sessions between loopbacks in place of the CRS 4.0 reference. https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/13751-23.html
- `spcor-2c-nbr-multihop-value`: CRS 4.0 reference removed; the current page is enough. https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-enabling-and-setting-up-bgp/t-enable-bgp-routing.html
- `spcor-2c-nbr-xr-two-links-ttl-one`: doubt 2: the stem says that the routers are adjacent and requires a TTL of 1; the explanation no longer states a default TTL. CRS 4.0 removed. https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-enabling-and-setting-up-bgp/t-enable-bgp-routing.html
- `spcor-2c-sel-xr-default-metric`: current command reference in place of the CRS 4.0 one. https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/cumulative/command/reference/b-bgp-cr-cisco8000/m-bgp-commands-8k.html

## Changed files: title of a reference only

The address is the one whose title was completed.

- `spcor-2a-adv-exact-summaries`: https://www.cisco.com/c/en/us/td/docs/routers/xr12000/software/xr12k_r4-1/routing/command/reference/routing_cr41xr12k_chapter3.html
- `spcor-2a-adv-summary-one-border`: https://www.cisco.com/c/en/us/td/docs/routers/xr12000/software/xr12k_r4-1/routing/command/reference/routing_cr41xr12k_chapter3.html
- `spcor-2a-area-dd-link-adjacency`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irs-ovrvw-cf.html
- `spcor-2a-area-ipv6-same-net`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irs-ovrvw-cf.html
- `spcor-2a-area-l1-mismatch`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irs-ovrvw-cf.html
- `spcor-2a-area-level-1-database`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irs-ovrvw-cf.html
- `spcor-2a-area-net-inventory`: https://www.cisco.com/c/en/us/td/docs/routers/xr12000/software/xr12k_r4-1/routing/command/reference/routing_cr41xr12k_chapter3.html and https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irs-ovrvw-cf.html
- `spcor-2a-area-order-rename`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irs-ovrvw-cf.html
- `spcor-2a-area-read-long-net`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irs-ovrvw-cf.html
- `spcor-2a-area-system-id-from-loopback`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irs-ovrvw-cf.html
- `spcor-2a-area-two-nets-neighbors`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irs-ovrvw-cf.html
- `spcor-2a-area-valid-net`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irs-ovrvw-cf.html
- `spcor-2a-met-cost-to-passive-loopback`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irs-netd-0.html
- `spcor-2a-met-level-in-output`: https://www.cisco.com/c/en/us/td/docs/routers/xr12000/software/xr12k_r4-1/routing/command/reference/routing_cr41xr12k_chapter3.html
- `spcor-2a-met-one-side-only`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irs-netd-0.html
- `spcor-2a-met-xe-ipv6-only`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ip6-route-mult-isis-xe.html and https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irs-netd-0.html
- `spcor-2a-topo-adjacency-check-off`: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_ip6-route-isis-xe.html and https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ip6-route-mult-isis-xe.html
- `spcor-2a-topo-cost-per-family`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ip6-route-mult-isis-xe.html
- `spcor-2a-topo-dd-modes`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ip6-route-mult-isis-xe.html
- `spcor-2a-topo-ipv6-on-one-end`: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_ip6-route-isis-xe.html
- `spcor-2a-topo-ipv6-only-link`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ip6-route-mult-isis-xe.html
- `spcor-2a-topo-read-lsp`: https://www.cisco.com/c/en/us/td/docs/routers/xr12000/software/xr12k_r4-1/routing/command/reference/routing_cr41xr12k_chapter3.html
- `spcor-2a-topo-separate-ipv6-paths`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ip6-route-mult-isis-xe.html
- `spcor-2a-topo-transition-step`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ip6-route-mult-isis-xe.html
- `spcor-2b-adj-dd-setting-and-rule`: https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/13685-13.html
- `spcor-2b-adj-elect-dr-bdr`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-ospf.html
- `spcor-2b-adj-full-on-lan`: https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/13685-13.html
- `spcor-2b-adj-inherited-timers`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-ospf.html and https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/ospf-commands.html
- `spcor-2b-adj-null-on-one-link`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/ospf-commands.html and https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-ospf.html
- `spcor-2b-adj-own-role-on-segment`: https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/13685-13.html
- `spcor-2b-adj-passive-area-core-link`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-ospf.html
- `spcor-2b-adj-xr-place-of-type`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-ospf.html
- `spcor-2b-adv-dd-v3-lsa-content`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-ospf.html
- `spcor-2b-adv-default-route-always`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/ospf-commands.html
- `spcor-2b-adv-e1-against-e2-metric`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-ospf.html
- `spcor-2b-adv-way-to-remote-asbr`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-ospf.html
- `spcor-2b-area-border-on-a-link`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-ospf.html
- `spcor-2b-area-find-abr-and-asbr`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-ospf.html
- `spcor-2b-area-nssa-behavior`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-ospf.html
- `spcor-2b-area-number-two-forms`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/ospf-commands.html
- `spcor-2b-area-one-link-two-areas`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/ospf-commands.html
- `spcor-2b-area-split-effects`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-ospf.html
- `spcor-2b-area-stub-keep-best-abr`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-ospf.html
- `spcor-2b-area-two-default-costs`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/ospf-commands.html and https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-ospf.html
- `spcor-2b-area-virtual-link-line`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-ospf.html
- `spcor-2b-bp-before-as-path-length`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp.html
- `spcor-2b-bp-change-without-update`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp.html
- `spcor-2b-bp-confederation-length`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp.html
- `spcor-2b-bp-each-router-nearest-exit`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp.html
- `spcor-2b-bp-external-over-near-exit`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp.html
- `spcor-2b-bp-four-paths-table`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp.html
- `spcor-2b-bp-med-default-rules`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp.html
- `spcor-2b-bp-network-over-aggregate`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp.html
- `spcor-2b-bp-new-path-changes-winner`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp.html
- `spcor-2b-bp-order-last-criteria`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp.html
- `spcor-2b-bp-two-reflectors-cluster-list`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp.html
- `spcor-2b-bp-unusable-next-hop`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp.html
- `spcor-2b-bp-xr-groups-by-as`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp.html
- `spcor-2b-met-area-cost-inherited`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/ospf-commands.html and https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-ospf.html
- `spcor-2b-met-drain-before-work`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/ospf-commands.html
- `spcor-2b-met-ipv6-other-path`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/ospf-commands.html
- `spcor-2b-met-reference-forgotten`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/ospf-commands.html
- `spcor-2b-met-smallest-reference`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/ospf-commands.html
- `spcor-2b-met-two-ends-two-costs`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/ospf-commands.html
- `spcor-2b-met-wrong-process`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/ospf-commands.html
- `spcor-2c-adv-network-lines-match`: https://www.cisco.com/c/en/us/td/docs/routers/crs/software/crs_r4-0/routing/command/reference/rr40crs1book_chapter1.html
- `spcor-2c-adv-xr-verify-sent`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-dynamic-neighbors-and-resource-management/display-bgp-system-and-network-statistics.html
- `spcor-2c-af-choose-labeled-unicast`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/bgp-commands.html
- `spcor-2c-af-pe-two-services`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp.html
- `spcor-2c-af-xe-ipv4-over-ipv6`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/16-6/configuration_guide/b_166_rtng_9300_cg/b_166_rtng_9300_cg_chapter_0100.html
- `spcor-2c-af-xe-link-local-peer`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/16-6/configuration_guide/b_166_rtng_9300_cg/b_166_rtng_9300_cg_chapter_0100.html
- `spcor-2c-af-xe-no-default-family`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_bgp/command/irg-cr-book/bgp-a1.html and https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_bgp/command/irg-cr-book/bgp-m1.html
- `spcor-2c-af-xe-route-map-wrong-place`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/16-6/configuration_guide/b_166_rtng_9300_cg/b_166_rtng_9300_cg_chapter_0100.html
- `spcor-2c-af-xr-family-refused`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-core-bgp-configurations/r-bgp-address-family-configuration-and-behavior.html and https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/bgp-commands.html
- `spcor-2c-af-xr-ipv6-without-policy`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp.html and https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-core-bgp-configurations/r-bgp-address-family-configuration-and-behavior.html
- `spcor-2c-af-xr-summary-default-family`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-core-bgp-configurations/r-bgp-address-family-configuration-and-behavior.html
- `spcor-2c-nbr-dd-xr-commands`: https://www.cisco.com/c/en/us/td/docs/routers/crs/software/crs_r4-0/routing/command/reference/rr40crs1book_chapter1.html and https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-enabling-and-setting-up-bgp/t-enable-bgp-routing.html
- `spcor-2c-nbr-hold-time-result`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-neighbor-and-session-configuration/t-adjust-bgp-timers.html
- `spcor-2c-nbr-reflect-from-nonclient`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp.html
- `spcor-2c-nbr-reflector-pe-side`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-routing-optimisation-and-convergence-techniques/c-bgp-route-reflectors.html
- `spcor-2c-nbr-xr-group-precedence`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-core-bgp-configurations/r-precedence-of-configuration-template-inheritance-in-bgp.html and https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp.html
- `spcor-2c-nbr-xr-ipv6-only-router-id`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp.html
- `spcor-2c-nbr-xr-no-session`: https://www.cisco.com/c/en/us/td/docs/routers/crs/software/crs_r4-0/routing/command/reference/rr40crs1book_chapter1.html and https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-enabling-and-setting-up-bgp/t-enable-bgp-routing.html
- `spcor-2c-nbr-xr-summary-established`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-dynamic-neighbors-and-resource-management/display-bgp-system-and-network-statistics.html
- `spcor-2c-sel-attract-two-providers`: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/13753-25.html
- `spcor-2c-sel-backup-link-one-side`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-path-selection-and-route-preference/pr-how-bgp-path-selection-works.html and https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-path-selection-and-route-preference/r-influencing-path-selection.html
- `spcor-2c-sel-dd-need-tool`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-path-selection-and-route-preference/pr-how-bgp-path-selection-works.html
- `spcor-2c-sel-default-local-pref`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-path-selection-and-route-preference/r-influencing-path-selection.html and https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-path-selection-and-route-preference/pr-how-bgp-path-selection-works.html
- `spcor-2c-sel-local-pref-direction`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-path-selection-and-route-preference/r-influencing-path-selection.html
- `spcor-2c-sel-med-option-everywhere`: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/13753-25.html and https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/bgp-commands.html
- `spcor-2c-sel-order-new-exit`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-path-selection-and-route-preference/pr-how-bgp-path-selection-works.html
- `spcor-2c-sel-prepend-count`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-path-selection-and-route-preference/pr-how-bgp-path-selection-works.html
- `spcor-2c-sel-two-changes-path2`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-path-selection-and-route-preference/pr-how-bgp-path-selection-works.html and https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/13753-25.html
- `spcor-2c-sel-weight-one-router`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-path-selection-and-route-preference/pr-how-bgp-path-selection-works.html and https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-path-selection-and-route-preference/r-influencing-path-selection.html
- `spcor-2c-sel-xe-policy-not-applied`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_bgp/configuration/xe-17/irg-xe-17-book/configuring-a-basic-bgp-network.html
- `spcor-2c-sel-xr-as-path-ignore`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/bgp-commands.html and https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-path-selection-and-route-preference/pr-how-bgp-path-selection-works.html
- `spcor-2c-sel-xr-compare-router-id`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/bgp-commands.html and https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-path-selection-and-route-preference/r-suppressing-best-path-changes.html
- `spcor-2c-sel-xr-med-value`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-path-selection-and-route-preference/pr-how-bgp-path-selection-works.html and https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-path-selection-and-route-preference/r-influencing-path-selection.html
- `spcor-2c-sel-xr-missing-med`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/bgp-commands.html and https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-path-selection-and-route-preference/r-influencing-path-selection.html

## Figures recomputed

By script: IS-IS and OSPF costs and best paths (`met-one-side-only`, `met-force-path-through-r2`, `topo-cost-per-family`, `met-reference-forgotten`, `met-equal-cost-value`), external type 1, stub default route, highest cost of the range, adjacencies on the segment, area 520, the /58, /59 and /60, the /26 mask. All agree with the answers. The other figures (NET lengths, the /19, the smallest reference, AS path lengths, timers) were checked by reading only.

## Doubts settled without a change

- `nssa no-redistribution default-information-originate` is one valid line, and `no-redistribution` acts on an NSSA ABR. https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5500/routing/b-ncs5500-routing-cli-reference/b-ncs5500-routing-cli-reference_chapter_010.html
- `propagate level`: level 1 into level 2 is automatic, the opposite is disabled by default. NCS 5000 IS-IS reference.
- Metric 0 of a passive interface and 10 of an active one on IOS XE: on the page cited.

## Close pairs left as they are

- `spcor-2a-area-circuit-type-between-borders` and `spcor-2e-nbr-isis-interface-level`: same command in the answer, but a design choice on a link with two adjacencies against a fault read in two configurations.
- `spcor-2b-bp-confederation-length` and `spcor-2d-attr-count-path-length`: confederation segments against an AS set.
- `spcor-2c-nbr-xr-two-links-ttl-one` and `spcor-2e-nbr-bgp-connected-check-not-enough`: the stems give the reason of the different results.
- `spcor-2f-` was compared with a list of stems and answers up to `2f-dl-read-capture` only; the files after it were not compared.

## Not confirmed / left as is

- Reference not opened again in this pass: the CRS 4.0 BGP reference. It stays in `adv-block-always-announced`, `adv-dd-sources` and the other questions on `network` and `backdoor`: no current IOS XR page read gives the rule of the exact route.
- `range` with the highest cost, `redistribute` and `show ospf border-routers` on IOS XR: the NCS 5500 reference is cut at `queue limit`, before these commands. The XR 12000 4.0 reference stays, and the stem of `adv-range-cost-event` gives the rule.
- The pages of notes 13753, 13685, 13703 and 6208, of the IS-IS and OSPF guides (ASR 9000, 26.x), of the OSPF and OSPFv3 references (ASR 9000, NCS 5500 chapter 011), of the old XR 12000 references and of the RFCs were not opened again. The facts taken from them rest on the Q- reports.
- Titles completed from the form of the same book or from other files, not read on the page: the two ASR 9000 guides and the ASR 9000 OSPF reference above, notes 13753 and 13685, `bgp-a1`, `bgp-m1`, the XR 12000 and CRS references, and the Cisco 8000 pages "How BGP path selection works", "BGP address family configuration and behavior" and "Enable BGP routing".
- `af-xr-family-refused`: line or commit is still not known; the stem doesn't say it.

## Priority for the human review

- `spcor-2a-adv-leak-for-ldp`: new question; its exhibit is composed from the syntax of the command reference.
- `spcor-2b-adj-mask-after-type-change` and `spcor-2a-adv-route-type-order`: the rule comes from an RFC named in the stem, and no Cisco page read confirms it for IOS XR or IOS XE.
- `spcor-2a-adv-xe-leak-metric-style`: rests on one sentence of the IOS command reference.
- Composed `show` outputs of the three lots: compare their format with a router.

## Chapter to complete / correct

Nothing to add to the Q- reports.

## Access and rules

- **Two rule slips, both mine:** a WebSearch went out in the same message as the WebFetch of "Configuring a Basic BGP Network", and an empty shell command (`echo`) in the same message as the WebFetch of "Implementing Routing Policy". Every other www.cisco.com WebFetch was alone in its message.
- No `curl` on www.cisco.com. No refusal (401, 403, 429). No instruction addressed to an AI noticed.
- No git command, no sub-agent, no page saved in the repository.
