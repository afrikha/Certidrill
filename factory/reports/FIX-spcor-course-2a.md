# FIX-spcor-course-2a — correction pass, SPCOR chapters 21 to 26 and their quizzes (2026-12-23)

Seven files changed: the six chapters and the quiz of chapter 21. Checks: `check-cert.ts spcor` 0 problem, `check-quiz.ts spcor` 0 problem and 0 warning, `content:validate -- --cert spcor` 0 problem and 0 warning. No bank question changed: no correction makes one wrong. Status `draft` kept.

Short names: `XR9/` = https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/ ; `XE17/` = https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/ ; `8K/` = https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/

## Changed files

- `course/chapters/21-is-is-areas-routes`
  - **Error corrected**: "An adjacency can therefore form before the IP addresses are right". IOS XE checks by default that the IPv4 address of the hello is present and in the same subnet. https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_ip6-route-isis-xe.html
  - `eq 32` replaced by `ge 25`, as decided, with the lengths that it passes (25 to 32).
  - Same system ID on two routers: the effect was on no page. The line now says only that their LSPs have the same identity. `XE17/m_irs-ovrvw-cf.html` (the system ID must be unique).
  - Order of the route types: section 3.2 of https://www.rfc-editor.org/rfc/rfc5302.txt named.
  - Reason to keep the /32 out of summaries (quiz 21-10): exact match, https://www.rfc-editor.org/rfc/rfc5036.txt
- `quizzes/21-is-is-areas-routes`
  - 21-02: the explanation no longer says that an adjacency doesn't need correct IP addresses (same source as above). Answer unchanged.
  - 21-06: `ge 25` in the exhibit and in the explanation. 10.0.0.1/32 is still leaked, 10.30.5.0/24 still isn't; costs 80 and 50, 20 and 40 checked again. Answer unchanged.
- `course/chapters/22-is-is-metrics-topologies`
  - Metric 0 of a passive interface on IOS XE. `XE17/m_irs-netd-0.html`
  - `no adjacency-check` while IPv6 is added. https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_ip6-route-isis-xe.html
  - Overload bit for each topology (quiz 22-08). `XR9/implementing-is-is.html`
- `course/chapters/23-ospf-adjacencies-metrics`: the BDR takes the place of the DR (quiz 23-05). https://www.rfc-editor.org/rfc/rfc2328.txt (9.4)
- `course/chapters/24-ospf-areas-routes`
  - `nssa no-redistribution`. https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/6208-nssa.html
  - `multi-area-interface`. https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/ospf-commands.html
- `course/chapters/25-bgp-sessions-address-families`
  - Smallest multihop value, `ignore-connected-check` with a TTL of 1. `8K/r-wrapper-enabling-and-setting-up-bgp/t-enable-bgp-routing.html`
  - `timers` of a neighbor before `timers bgp`. `8K/r-wrapper-bgp-neighbor-and-session-configuration/t-adjust-bgp-timers.html`
  - IOS XE: route map outside a family, link-local peers. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/16-6/configuration_guide/b_166_rtng_9300_cg/b_166_rtng_9300_cg_chapter_0100.html
  - `show bgp summary` means IPv4 unicast on IOS XR. `8K/r-wrapper-core-bgp-configurations/r-bgp-address-family-configuration-and-behavior.html`
  - Cluster ID and cluster list (quiz 25-10). https://www.rfc-editor.org/rfc/rfc4456.txt (7 and 8)
- `course/chapters/26-route-policies-route-maps`
  - **Error corrected**: "IOS XR evaluates the routes again by itself": the condition (route refresh negotiated, or soft reconfiguration configured) is added. `XR9/implementing-routing-policy.html`
  - **Precision**: `set community` without `additive` keeps the well-known communities on IOS XR. https://www.rfc-editor.org/rfc/rfc8642.txt (4)
  - Table of the conditions that the bank tests, `delete community in`, `set med igp-cost`. https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/routing-policy-language-commands.html and `XR9/implementing-routing-policy.html`
  - Attach points: OSPF `default-information originate`, IS-IS `metric-type`, leaking with a test on the destination only. `XR9/implementing-routing-policy.html`
  - IS-IS tags: wide metrics, leaking by tag, summary without a tag. `XE17/m_irs-fscpc-0.html`
  - `no redistribute … route-map` by protocol. `XE17/m_iri-ip-prot-indep-0.html`
  - Effect of `continue` on the `set` lines. Page not opened in this pass, read by Q-spcor-2e and FIX-spri-course-3: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_irg-route-map-continue.html

## Settled without a change

- `metric` in the address family of the IS-IS instance is a default that the interface overrides (doubt of QZ-spcor-22): https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5000/routing/b-ncs5000-routing-cli-reference/b-ncs5000-routing-cli-reference_chapter_01.html
- The default route of a totally NSSA is a type 3 LSA (doubt 12 of C-spcor-4): tech note 6208-nssa says it.
- The 60 questions of the six quizzes were read again. No answer changed.

## Not confirmed / left as is

- `deny` line in a prefix list called by a route map (chapter 26): Cisco's note 49111 says it for access lists only. Quiz 26-04 uses an access list.
- `range` with the highest cost, `redistribute` defaults on IOS XR (chapter 24) and the smallest metric of an IS-IS summary (quiz 21-05): old references (4.0, 4.1) only, not opened again.
- `max-metric router-lsa` isn't applied when NSR or graceful restart is enabled (ASR 9000 OSPF reference). Not added to chapter 23: no question relies on it.
- The guide names `bgp auto-policy-soft-reset` for the new evaluation of the routes. The extract doesn't say clearly that it is on by default, so the chapter says "can".
- www.cisco.com was read with WebFetch, which returns extracts.

## For another agent

- Chapter 210, section `isis`: optional line in the table of the parameters: on IOS XE, an IPv4 address in another subnet also blocks the adjacency, unless `no adjacency-check` or multitopology is configured. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_ip6-route-isis-xe.html

## Priority for the human review

1. Chapter 21, first section: the sentence on the subnet check of IOS XE.
2. Chapter 26, section `compared`: the condition of the new evaluation on IOS XR.
3. Chapter 26, section `rpl-rules`: the new table of conditions.

## Access and rules

- **One slip, mine**: the two parts of the NCS 5000 IS-IS command reference were fetched by two WebFetch calls in the same message. Every other www.cisco.com WebFetch was alone in its message. No `curl` on that site.
- One web search limited to cisco.com. No refusal (401, 403, 429), no instruction addressed to an AI noticed.
- No git command, no sub-agent, no page saved in the repository (RFC texts in the private folder).
