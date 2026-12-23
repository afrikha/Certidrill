# FIX-spri-bank-unicast-2: correction pass, lots 1c and 1d

Date: 2026-12-23. Scope: the 60 files `spri-1c-*` and the 58 files `spri-1d-*` of `content/spri/questions/unicast/`. Lots 1a and 1b: other agent (read for the comparison only). Nothing created or deleted; ids, objectives, types, difficulty and `status: draft` unchanged.

- Checks: `CERT=spri npx tsx factory/validate.ts` with the prefixes `spri-1c-` and `spri-1d-`: 60 and 58 files, 0 problem. `npm run -s content:validate -- --cert spri`: 683 files, 0 problem, 0 warning.
- `single` questions: 1c a 9, b 12, c 13, d 10, right answer longest in 6 of 44; 1d a 9, b 13, c 11, d 10, right answer longest in 12 of 43.
- Recomputed by hand: dampening (reuse time, ceilings), 6to4 and NAT64 addresses, tunnel MTU, FlowSpec order, feasibility and rate, MAP-T ports, LFA inequalities, metric changes and remote LFA ring, SPF waits, hold times. No error found.

## Changed: content

- `spri-1c-dyn-persistent-restart-timer`: rewritten: the page gives the rule (persistence longer than the restart timer) and the range 1 to 65535, but no unit. The question depended on "seconds". The answer is now `bgp listen persistent` without a value (persistent indefinitely), right whatever the unit. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_irg-bgp-dynamic-neighbors.html
- `spri-1c-mapt-dd-elements`: the stem names RFC 7599; the explanation says that the IOS XE feature doesn't support the forwarding mapping rule. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_ip-nat-divi-v4v6.html
- `spri-1c-fs-validation-feasible`: the stem says "with the default behavior of these RFCs": the acceptance of an empty AS path is a default that can be disabled (section 4.1, b.2.2). Source: https://www.rfc-editor.org/rfc/rfc9117.txt
- `spri-1c-damp-suppress-ceiling`: the stem says that no other limit applies to the penalty, so an internal maximum of the implementation doesn't matter. Source: https://www.rfc-editor.org/rfc/rfc7196.txt
- `spri-1c-tun-mode-mismatch`: second reference added for the deciding fact (GRE is the default mode), which isn't on the page cited before. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/interface/command/ir-cr-book/ir-t2.html
- `spri-1d-addpath-xr-reflector-config`: the stem says that each path has its own next hop; reference added that shows `set path-selection all advertise` (no backup installed, all the paths announced). Source: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/217097-bgp-path-selection-in-ios-xr.html
- `spri-1d-pic-install-missing`: BGP command reference replaced by the tech note that shows both forms of `set path-selection` and their effect. Source: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/217097-bgp-path-selection-in-ios-xr.html
- `spri-1d-lfa-enable-protected-interface`: the guide says that the calculation is on by default, the command reference says disabled. The stem now gives the rule. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/ipv4-ipv6-loop-free-alternate-fast-reroute.html
- `spri-1d-pic-edge-node-failure-steps`: the stem says that no other route covers the loopbacks: the page isn't uniform about recursion through a shorter prefix (off for /32 next hops, but `bgp recursion host` off by default in IPv4). Explanation adapted. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_irg-bgp-mp-pic-0.html
- `spri-1d-pic-read-repair-path`: weights of the five paths made coherent (best 900, repair path 700, as in the Cisco sample). Source: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_irg-bgp-mp-pic-0.html
- `spri-1d-pic-border-link-next-hop-self`: rewritten: same decision and same facts as target t3 of `spri-1d-pic-failure-to-reaction`. It now asks why the failure became visible after `next-hop-self`; the two situations are in the stem. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_irg-bgp-mp-pic-0.html

## Changed: reference title only

The full page title replaces the shortened one. The URL is the one of the reference concerned.

- `spri-1c-6pe-broken-lsp`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/mpls/b-mpls/m_ip6-mpls-pe-rtr-xe.html
- `spri-1c-6pe-core-routers`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/mpls/b-mpls/m_ip6-mpls-pe-rtr-xe.html
- `spri-1c-6pe-label-after-php`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/mpls/b-mpls/m_ip6-mpls-pe-rtr-xe.html
- `spri-1c-6pe-or-6vpe`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/711x/l3vpn/configuration/guide/b-l3vpn-cg-asr9000-711x/implementing-ipv6-VPN-provider-edge-transport-over-mpls.html
- `spri-1c-6pe-order-packet`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/mpls/b-mpls/m_ip6-mpls-pe-rtr-xe.html
- `spri-1c-6pe-send-label-missing`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/mpls/b-mpls/m_ip6-mpls-pe-rtr-xe.html
- `spri-1c-6pe-xr-config`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/711x/l3vpn/configuration/guide/b-l3vpn-cg-asr9000-711x/implementing-ipv6-VPN-provider-edge-transport-over-mpls.html
- `spri-1c-6to4-derive-prefix`: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_ip6-6to4-tunls-xe.html
- `spri-1c-6to4-two-faults`: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_ip6-6to4-tunls-xe.html
- `spri-1c-abf-missing-permit`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/asr9k-r7-7/configuration/guide/b-ip-addresses-cg-asr9000-77x/Implementing-access-lists-and-prefix-lists.html
- `spri-1c-comm-forged-internal-value`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-routing-policy.html ; https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-route-filtering-and-policy-enforcement/bgp-community-and-extended-community-advertisements.html
- `spri-1c-comm-order-backup-request`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp.html
- `spri-1c-comm-received-not-acted-on`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp.html
- `spri-1c-comm-xe-reflector-strips`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-route-filtering-and-policy-enforcement/bgp-community-and-extended-community-advertisements.html
- `spri-1c-comm-xr-ebgp-standard-extended`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-route-filtering-and-policy-enforcement/bgp-community-and-extended-community-advertisements.html
- `spri-1c-comm-xr-keeps-no-export`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-routing-policy.html
- `spri-1c-damp-dampened-paths`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_bgp/command/irg-cr-book/bgp-s1.html ; https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_irg-int-features-0.html
- `spri-1c-damp-no-penalty`: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_irg-int-features-0.html
- `spri-1c-damp-policy-last-set`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-routing-policy.html
- `spri-1c-damp-policy-pass-default`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-routing-policy.html
- `spri-1c-damp-reuse-time`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-route-dampening-and-ecmp-stability-mechanisms/route-dampening.html
- `spri-1c-dyn-block-one-host`: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_irg-bgp-dynamic-neighbors.html
- `spri-1c-dyn-both-sides-listen`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-dynamic-neighbors-and-resource-management/bgp-dynamic-neighbors.html ; https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_irg-bgp-dynamic-neighbors.html
- `spri-1c-dyn-xr-as-list`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-dynamic-neighbors-and-resource-management/bgp-dynamic-neighbors.html
- `spri-1c-dyn-xr-limits`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-dynamic-neighbors-and-resource-management/bgp-dynamic-neighbors.html
- `spri-1c-dyn-xr-no-route-policy`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-dynamic-neighbors-and-resource-management/bgp-dynamic-neighbors.html ; https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp.html
- `spri-1c-fs-installed-no-match`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp-flowspec.html
- `spri-1c-fs-interface-exempted`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp-flowspec.html
- `spri-1c-fs-order-first-match`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp-flowspec.html
- `spri-1c-fs-xe-not-controller`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp-flowspec.html ; https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_bgp-flow-specification-client.html
- `spri-1c-fs-xr-client-bgp-config`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp-flowspec.html
- `spri-1c-mapt-allowed-source-port`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_ip-nat-divi-v4v6.html
- `spri-1c-nat64-dns64-prefix`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_iadnat-stateful-nat64.html
- `spri-1c-nat64-overload-missing`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_iadnat-stateful-nat64.html
- `spri-1c-nat64-stateful-choice`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_iadnat-stateful-nat64.html
- `spri-1c-nat64-stateless-design`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_iadnat-stateless-nat64.html ; https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_iadnat-stateful-nat64.html
- `spri-1c-pbr-default-next-hop`: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_ip6-pbr-xe.html
- `spri-1c-tun-gre-for-isis`: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_ip6-man-tunls-xe.html
- `spri-1c-tun-largest-ipv6-packet`: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_ip6-man-tunls-xe.html
- `spri-1c-tun-protocol-41-filtered`: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_ip6-man-tunls-xe.html
- `spri-1c-v6-dd-commands`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/asr9k-r7-7/configuration/guide/b-ip-addresses-cg-asr9000-77x/Implementing-access-lists-and-prefix-lists.html ; https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_ip6-pbr-xe.html
- `spri-1c-v6acl-dual-stack-gap`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/asr9k-r7-7/configuration/guide/b-ip-addresses-cg-asr9000-77x/Implementing-access-lists-and-prefix-lists.html
- `spri-1c-v6acl-neighbor-discovery`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/asr9k-r7-7/configuration/guide/b-ip-addresses-cg-asr9000-77x/Implementing-access-lists-and-prefix-lists.html
- `spri-1d-lfa-exclude-interface`: https://www.cisco.com/c/en/us/td/docs/routers/xr12000/software/xr12k_r4-3/routing/command/reference/b_routing_cr43xxr12k/b_routing_cr43xxr12k_chapter_0100.html
- `spri-1d-lfa-read-detail-output`: https://www.cisco.com/c/en/us/td/docs/routers/xr12000/software/xr12k_r4-3/routing/command/reference/b_routing_cr43xxr12k/b_routing_cr43xxr12k_chapter_0100.html
- `spri-1d-lfa-tiebreaker-requirements`: https://www.cisco.com/c/en/us/td/docs/routers/xr12000/software/xr12k_r4-3/routing/command/reference/b_routing_cr43xxr12k/b_routing_cr43xxr12k_chapter_0100.html
- `spri-1d-timers-isis-advertised-hold`: https://www.cisco.com/c/en/us/td/docs/routers/xr12000/software/xr12k_r4-3/routing/command/reference/b_routing_cr43xxr12k/b_routing_cr43xxr12k_chapter_0100.html

The titles of the content section were completed too where they were short.

## Doubts of the Q reports that are settled

- **`set path-selection all advertise`** and `backup 1 advertise install` (also open in QZ-spri-114 and in the notes on chapter 114): both forms are in the tech note, with their effect. The sentences of chapter 114 are right. https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/217097-bgp-path-selection-in-ios-xr.html
- `comm-xe-reflector-strips`: the tech note says "Without this command, the community attributes are not sent to the neighbor". The entry `neighbor send-community` of the command reference wasn't found in the parts opened.
- `damp-policy-last-set`, `damp-policy-pass-default`: `drop`, `pass` and the last `set dampening` are confirmed by the routing policy chapter.
- `pic-summary-hides-loss`: the BGP chapter says that the next-hop policy lets BGP resolve next hops only through routes with a long enough prefix, to avoid aggregates.
- `pic-neighbor-shutdown-maintenance`, `nsr-bgp-process-crash`, `timers-bgp-next-hop-event`: confirmed in the BGP chapter.
- `timers-spf-throttle-wait`: the OSPF chapter says that each wait is twice the previous one, up to the maximum.
- `diverse-path-igp-metric`, `addpath-advertise-not-selected`, `addpath-neighbor-overrides`: confirmed on the IOS XE pages.
- `nsr-isis-bfd-flap`: 15 ms x 3 = 45 ms is the example of the IS-IS chapter.

## Close pairs

- `pic-border-link-next-hop-self` and `pic-failure-to-reaction`: rewritten, see above.
- `spri-1b-xr-ebgp-path-hidden` (why the path is hidden) and `spri-1d-best-external-hidden-path` (which command shows it): kept, different decisions.
- `comm-order-backup-request` and `comm-received-not-acted-on`: kept, one asks for the sequence, the other for the cause of a fault.
- `nsf-isis-mixed-neighbors` and `nsr-isis-process-restart`: kept. Both lead to `nsf cisco`; the second one tests that it is added to `nsr`.
- `addpath-xr-reflector-config` and `pic-install-missing`: opposite policies, and each stem gives the reason (reflector outside the traffic path, ingress router).

## Not confirmed / left as is

- `timers-isis-lsp-lifetime`: the guide says that the refresh interval must be lower than the lifetime, and that the software adjusts an interval that isn't configured. It doesn't say what happens to a configured one. The stem gives both values and the symptom.
- `nat64-stateless-design`: the page doesn't speak of several parallel translators. The two right answers don't depend on it.
- `tun-gre-for-isis`: the page says that GRE carries CLNS; that IS-IS belongs to it is general knowledge, not on the page.
- `dyn-xr-no-route-policy`: the `!` mark after the prefix count wasn't found in the part of the BGP chapter read. The configuration without a policy is enough to answer.
- `bgp-graceful-restart` timers and `graceful-reset`: not read again; no doubt was reported on them.
- The titles of the IOS XR FlowSpec and 7.7 access list chapters were completed from partial quotes of the tool; a search result confirms the second one in full, the first one follows the other chapters of the same guide.
- All pages were read through a tool that returns extracts. No command was run on a device.

## Priority for the human review

- `spri-1c-dyn-persistent-restart-timer`: the unit of `bgp listen persistent` isn't on the page. The question no longer depends on it, but the case of an equal value rests only on the words "must be larger".
- `spri-1d-lfa-enable-protected-interface`: two Cisco pages contradict each other on the default; the rule is in the stem.
- `spri-1c-comm-xr-keeps-no-export`: the behavior of IOS XR comes from RFC 8642 (2019), quoted in the stem; no Cisco page read says it.
- `spri-1d-pic-border-link-next-hop-self`: new text; the role of the next hop is IP and BGP reasoning, the PIC page doesn't mention `next-hop-self`.

## Chapter to complete / correct

- `114-bgp-pic-additional-paths`: "If you then add `bgp additional-paths install`, the router reports an error." The IOS XE page says only that this command isn't needed, because best external enables PIC. The error wasn't found in the first 100,000 characters of the page (108,019 in all): remove the sentence or write "isn't needed". Source: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_irg-best-external-0.html

## Access and rules

- **One slip, mine:** the WebFetch of the tech note `IOSXR-Deployment-BestPractices.html` was sent in the same message as a local shell command (listing of titles). The other www.cisco.com WebFetch calls were alone in their message, and no message had two of them. Never curl on www.cisco.com.
- One guessed address (`rpl-commands.html`) answered 404. No refusal and no robot check. No instruction addressed to an AI noticed.
- RFCs read with curl from rfc-editor.org into the private scratch folder. No git command, no sub-agent.
