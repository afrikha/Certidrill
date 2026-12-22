# FIX-ensld-course-1 — course chapters 11 to 17 (ENSLD, 300-420 v1.1)

Date: 2026-12-22. Seven chapters changed in `content/ensld/course/chapters/`. No quiz changed: the 70 questions of quizzes 11 to 17 were read against the corrected chapters, and their answers agree with them. No bank question becomes wrong. Section markers, front matter, ids and minutes unchanged. Chapters 12 to 17 are now between 2,220 and 2,287 words (`wc -w`), slightly above the 2,200 of the brief.

RFCs were read in the text (rfc-editor.org). www.cisco.com pages were read with WebFetch, one per message: extracts made by a small model, some pages in part.

## Changes

### 11-addressing-plans
- RFC 3531 corrected: leftmost bits first for the first level only, rightmost for the last, center for the levels between. https://www.rfc-editor.org/rfc/rfc3531.html
- Growth gap: the free block must complete an aligned pair (4 with 5, never 1 with 2); key point changed too. Alignment arithmetic; reference given by QZ-ensld-11, not reread: https://www.rfc-editor.org/rfc/rfc4632.html
- /48 per site: RFC 7381 still mentions it as historical guidance, beside RFC 6177; reason for the /56 of the worked example. https://www.rfc-editor.org/rfc/rfc7381.html and https://www.rfc-editor.org/rfc/rfc6177.html

### 12-is-is-design
- A leaked route ranks below Level 1 and Level 2 routes (3.2). https://www.rfc-editor.org/rfc/rfc5302.html
- Why both border routers need the same leaking policy (longest match). Deduced; source page not opened again: https://www.cisco.com/c/en/us/support/docs/ip/integrated-intermediate-system-to-intermediate-system-is-is/13796-route-leak.html
- Consequence of the smallest component metric, and two smaller summaries as the cure. Consequence deduced; source page not opened again: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-9/configuration_guide/rtng/b_179_rtng_9300_cg/configuring_is_is_routing.html
- Overload bit: immediate when set manually, after a restart with `on-startup`. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_isis/command/irs-cr-book/irs-l1.html
- Order of the multitopology migration. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ip6-route-mult-isis-xe.html

### 13-eigrp-design
- Corrected: the example "B takes over immediately, although C has the better total". C now has a total of 4,500, so B is also the lowest remaining total. "Used at once" and the row "Feasible successors" of the query table carry the same condition. https://www.rfc-editor.org/rfc/rfc7868.html (3.2)
- Two neighbors can't be feasible successors of each other. Deduced from the feasibility condition, same RFC.
- Stub keywords `static` and `redistributed`; `redistribute static` is still necessary. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_eigrp/command/ire-cr-book/ire-a1.html

### 14-ospf-design
- Corrected: metric of a range, largest component cost in RFC 2328, smallest in RFC 1583, with which IOS XE is compatible by default. https://www.rfc-editor.org/rfc/rfc2328.html , https://www.rfc-editor.org/rfc/rfc1583.html and https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_ospf/command/iro-cr-book/ospf-a1.html
- Corrected: authentication limits replay but doesn't exclude it. https://www.rfc-editor.org/rfc/rfc5709.html
- An ABR with an active backbone connection examines only the summaries of area 0. https://www.rfc-editor.org/rfc/rfc3509.html
- `area 1 nssa default-information-originate` named. https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/6208-nssa.html
- `redistribute maximum-prefix`: stops at the limit; `warning-only` only logs. That it applies to each router follows from its place in the configuration of each one. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-lim-routes-0.html
- `max-lsa` with `warning-only` only logs (confirmed by FIX-ensld-bank-routing, page not opened again). https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/rtng/b_1712_rtng_9300_cg/configuring_ospf_link_state_database_overload_protection.html
- Same ranges on every ABR, but fixed costs may differ on purpose. The `cost` keyword is documented in the OSPF command reference above; the design is deduced.

### 15-bgp-policy-path-preference
- Exception to the filter on own prefixes (6.1.4). https://www.rfc-editor.org/rfc/rfc7454.html
- Why `^$` alone isn't enough: routes redistributed through the IGP are originated again with an empty AS path. Deduced from https://www.rfc-editor.org/rfc/rfc4271.html (not opened at that section in this pass)
- LOCAL_PREF policies and prefix limits are also per family. Basis: QZ-ensld-15, page not opened again: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_bgp/configuration/xe-17/irg-xe-17-book/configuring-a-basic-bgp-network.html
- Conditional advertisement named. https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/16137-cond-adv.html

### 16-bgp-scaling-load-sharing
- Cluster IDs settled: one shared ID by default, overlay clusters with different IDs if stable sessions can't be maintained. `ensld-1d-rr-crossed-session-loss` stays right. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_bgp/command/irg-cr-book/bgp-a1.html . The stricter older rule is mentioned: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/26634-bgp-toc.html
- MED oscillation: the cycle in one sentence, and the preferred cure (IGP metrics higher between clusters). https://www.rfc-editor.org/rfc/rfc3345.html (2.3)
- Confederation: next hop set in both directions (5.1; both directions deduced); a path from another member AS counts as internal (5.3). https://www.rfc-editor.org/rfc/rfc5065.html
- Multipath: a router behind the multipath router needs no multipath (deduced: only the best path is advertised). https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-multi-load-0.html
- IPv6 equivalent of the /24 limit: /48 (6.1.3). https://www.rfc-editor.org/rfc/rfc7454.html

### 17-ipv6-migration
- Corrected: "not available for FTP" and the IOS XE multicast sentence removed; the protocols are now attributed to RFC 6146, and the chapter asks to check the gateway functions of the release. Cisco's page contradicts itself on FTP and on ICMP. https://www.rfc-editor.org/rfc/rfc6146.html and https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_iadnat-stateful-nat64.html
- 464XLAT: server with a global IPv4 address, no inbound or peer-to-peer IPv4. https://www.rfc-editor.org/rfc/rfc6877.html
- DNSSEC: the validating client must synthesize the address itself. https://www.rfc-editor.org/rfc/rfc6147.html
- GRE: carries IS-IS, and IPv4 over an IPv6 transport. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ir-gre-ipv6-tunls-xe.html
- Tunnel path below 1,280 bytes: outer packets must be fragmented. https://www.rfc-editor.org/rfc/rfc7676.html
- IPv6-mostly: order of the steps; hosts keep the leases they hold. https://www.rfc-editor.org/rfc/rfc8781.html and https://www.rfc-editor.org/rfc/rfc8925.html (order partly deduced)
- Happy Eyeballs acts only during connection setup. https://www.rfc-editor.org/rfc/rfc8305.html
- Monitoring per protocol, 38 seconds against about 3 seconds with VRRPv3, client address in an HTTP header. https://www.rfc-editor.org/rfc/rfc7381.html
- One NAT64 prefix per translator when they share no state (3.4). https://www.rfc-editor.org/rfc/rfc6052.html

## Not confirmed / left as is

- 13: RFC 7868 isn't consistent (3.2 against 3.5) when a feasible successor isn't the lowest remaining total. IOS XE behavior not verified; the chapter no longer depends on it.
- 13: `receive-only` and `connected` appear only in distractors: not added. The reason for BFD is taught in chapters 21 and 24.
- 14: default limit of 10,240 redistributed routes since 17.11.1 (search extract, Catalyst 9600): not added. The 17.x router guide says that there is no default value.
- 14: resulting cost of a range on IOS XE: the command reference names RFC 1583 as the default but gives no cost rule. The chapter gives both RFC rules.
- 12: LAN Automation with OSPF as underlay (search extract only): not added; "default" remains correct.
- 12, quiz question 04: a Catalyst 9300 17.16 page limits key management to EIGRP and RIPv2, while the IS-IS chapter of 17.9 describes several keys with lifetimes. Not settled; the question and the chapter follow the IS-IS chapter.
- 15: IPv6 next hop on a shared IPv4 session: only implied by the chapter; no answer depends on it.
- 16: RFC 3345 also cites the comparison of all MEDs, with a warning: not added; quiz question 10 explains it.
- Not taught as settled, as the pipeline notes ask: auto-summary default, ULA or IPv4 preference, `multipath-relax` on IOS XE, ICMP and FTP with stateful NAT64.
