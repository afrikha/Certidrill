# QZ-ensld-12-is-is-design — report

File: `content/ensld/quizzes/12-is-is-design.yaml`, 10 questions (7 single, 1 multi, 1 dragdrop, 1 ordering), all 1.2.1. check-quiz: 0 problem(s), 0 warning(s).

| Pos | Diff. | Type | Decision tested |
|---|---|---|---|
| 1 | 1 | single | Two default routers in different areas: Level 2 adjacency only |
| 2 | 1 | single | Role of the attached bit (against overload, up/down, pseudonode) |
| 3 | 2 | single | No tags needed for leaking: up/down bit |
| 4 | 2 | single | Annual key change: both keys in one key chain, overlapping acceptance |
| 5 | 2 | single | Planned reload: overload bit set manually, not on startup |
| 6 | 3 | ordering | Single topology to multitopology: wide metrics, transition, cutover, IPv4-only links |
| 7 | 3 | single | Leaking on one border router only: the longest match creates a detour |
| 8 | 3 | multi (2 of 5) | Border router still attached through a depot after losing the core: Level 2 on the border link, or conditional attached bit |
| 9 | 3 | single | Smallest-component summary metric: two /17 on both border routers |
| 10 | 3 | dragdrop | Paths of four flows: default to the nearest border router against leaked route with real cost |

The 23 `ensld-1a-isis-*` questions of 1.2.1 were read first. Nearest neighbours: 5 uses the same tool as `isis-overload-isolation` and `isis-overload-wait-bgp` but tests manual against startup; 8 turns one row of `isis-drag-tools` (conditional attached bit) into a scenario with a second solution.

## Sources fetched (2026-12-22)

- Cisco, one call per message: tech notes 200293, 200472, 24509, 13796; IS-IS command reference L to V; IOS XE 17.x multitopology and IS-IS security chapters; Catalyst 9300 17.9 IS-IS chapter; Catalyst 9300 17.16 protocol-independent features (key chains, not cited).
- RFC 1195, 3277, 5120, 5302, 5304, 5305.
- WebFetch answers are extracts made by a small model, not the full pages. The first URL tried for note 200472 returned 404; the right one was found with a search.

## Doubts

- Scenarios and figures of questions 7 to 10 are mine, computed from the documented rules (longest match, closest attached router, smallest component metric, Level 2 cost carried by the leaked route). No Cisco example shows them.
- Question 8: the command reference says that Level 1-2 routers set the attached bit when they see other areas, that adjacent Level 1-2 routers in different areas may lose the backbone, and that the route map limits the bit. That Level 2 on the link between the border routers also solves the case is deduced from normal Level 2 routing.
- Question 6: the multitopology page asks for transition mode on all routers, then its removal. It doesn't say whether IPv6 is interrupted while the keyword is removed router by router, so the stem places this step in a maintenance window. Wide metrics first is deduced from the wide format of the multitopology information and from the page's instruction to use `metric-style wide`.
- Question 5: tech note 24509 doesn't describe maintenance. The command reference says that the bit is set immediately without `on-startup`; the procedure follows from that.
- Question 4: the 17.9 guide describes several keys with lifetimes in IS-IS, but the 17.16 protocol-independent page says that key management is available for EIGRP and RIP version 2 only. The IS-IS chapter is the one cited.
- Not tested: default route toward an overloaded Level 1-2 router, exact `metric-style transition` keywords, the optional `metric` keyword of `summary-address` (seen only in a search extract).

No mock-exam question of 1.2.1 was found to be wrong.

## Chapter to complete / correct

Chapter `12-is-is-design`: nothing wrong found; five sentences to complete.

- "Both border routers need the same policy." Say why: a prefix leaked on one border router only is more specific than the default route, so it attracts the whole area, even stations closer to the other one. https://www.cisco.com/c/en/us/support/docs/ip/integrated-intermediate-system-to-intermediate-system-is-is/13796-route-leak.html
- "Metric detail is lost: the summary takes the smallest component metric". Add the design consequence: a border router close to one component attracts all the traffic; two smaller summaries on both routers correct it. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-9/configuration_guide/rtng/b_179_rtng_9300_cg/configuring_is_is_routing.html
- "Set it manually and wait for traffic to move". Add that the bit takes effect immediately, while `on-startup` acts only after a restart. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_isis/command/irs-cr-book/irs-l1.html
- "During migration, `multi-topology transition` sends both kinds of information, but single-topology restrictions still apply until every router has moved." Add the order: transition mode on all routers, then its removal, then the IPv4-only links. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ip6-route-mult-isis-xe.html
- "**L1 paths win over L2 paths.** An L1/L2 router prefers an intra-area route, even when the Level 2 path is faster." Add that a leaked route ranks below both (already noted by the bank FIX). https://www.rfc-editor.org/rfc/rfc5302.html
