# A-enna — architect report (2026-12-22)

Cisco CCNP Enterprise concentration exam, Designing and Implementing Enterprise Network Assurance v1.0 (300-445 ENNA), code `enna`, English only.

## Files written

- `content/enna/objectives.yaml`: 4 domains (`platforms`, `collection`, `analysis`, `insights`), 23 groups, **35 objectives** (8 / 10 / 9 / 8). Group titles and unsplit objectives verbatim (compared by script with `factory/sources/cisco/300-445-v1.0.txt`). Fifteen objectives come from the split ordered by the task (2.6, 3.1, 3.2, 3.4, 4.1, 4.2), in Cisco's words cut into parts; the header says so.
- `content/enna/blueprint.yaml`: 90 min, 55–65 questions (hypothesis, said in the header), pass 80/100, weights 0.20 / 0.25 / 0.30 / 0.25, `maxPerObjective: 4` (3 / 3 / 4 / 4 per domain, largest kept). Everything else is copied from ENCC, except 10 new level titles.
- `content/enna/course/course.yaml`: 5 modules, **29 chapters** (`00-getting-started` + 28: 6 / 8 / 7 / 7); `00` and `11-agent-types-placement` free; all draft, `references: []`. `00` has 10 minutes, like ENCC; the others 15–25.
- `factory/plans/enna.json`: professional, 683; each objective in exactly one chapter, in the module of its domain (checked by script).
- `factory/profiles/enna.md`: 442 words (`wc -w`).

## Checks

- `npx tsx factory/check-cert.ts enna`: `referential OK: enna v300-445 ENNA v1.0, 4 domains, 35 objectives`; 64 course problems, all expected (29 missing chapter files + 35 objectives without a section).
- `npm run -s content:validate -- --cert enna`: the same 64 course problems, nothing on the blueprint or objectives.
- Hosts: 15 sample addresses (ThousandEyes, DevNet, Meraki, Webex, Splunk, RFC Editor, OpenTelemetry, ITU, Chrome DevTools, OASIS, W3C, NIST, www.cisco.com) are all accepted by `isDocsUrl`. Nothing to add to `lib/vendors.ts`.

## Chapter choices

The task's example list gives more than 29 chapters, so some items are grouped:

- **11** = agent types + placement (1.1, 1.2). **12** = active, passive and hybrid monitoring + baselines (1.3, 1.6).
- **21** = Enterprise Agents on servers and on Catalyst and Meraki devices: 2.1 is one objective, so it can't be in two chapters.
- **24** = DNS and voice tests. **25** = all web tests + Meraki Insight, which has no objective of its own (2.3.d "Web").
- **28** = both halves of web authentication. If it exceeds 2,200 words, 2.6.1 and 2.6.2 can be split without changing the objectives.
- **33** = gateway, local network, Wi-Fi, DNS server, proxy and VPN gateway (3.2.1, 3.2.2); same remark.
- Densest: 11, 21, 25, 28, 33, 43. In 21 and 25, a second chapter would need a split objective (orchestrator's decision).

## Weights for the task generator

Per topic, average about 1.0 inside each domain. They compare topics, whatever their number of objectives.

| Topic | Weight | Reason |
|---|---|---|
| 1.1 | 1.2 | agent choice decides many scenarios |
| 1.2 | 1.2 | many placement scenarios |
| 1.3 | 0.9 | two RFCs and two protocols, finite facts |
| 1.4 | 0.7 | one feature, partly covered by ENSDWI |
| 1.5 | 1.1 | six products |
| 1.6 | 0.8 | few concepts, taken up again in 4.1 |
| 1.7 | 1.1 | four integration types to tell apart |
| 1.8 | 1.0 | average |
| 2.1 | 1.1 | several forms of installation |
| 2.2 | 0.8 | "Describe"; three operating systems |
| 2.3 | 1.9 | four sub-topics, the core of the domain |
| 2.4 | 0.8 | one objective; three kinds of tests |
| 2.5 | 0.6 | "Describe"; overlaps 2.3.d |
| 2.6 | 0.8 | two objectives, finite facts |
| 3.1 | 1.1 | loss, congestion, jitter, routing: central |
| 3.2 | 1.2 | seven kinds of problems |
| 3.3 | 0.7 | one objective, but many waterfall exhibits |
| 3.4 | 1.0 | four kinds of attacks or incidents |
| 4.1 | 1.7 | twelve conditions in the topic text |
| 4.2 | 1.0 | average |
| 4.3 | 0.8 | four audiences, limited variety |
| 4.4 | 0.7 | few documented procedures |
| 4.5 | 0.8 | one objective, open to several scenarios |

Per objective, where not equal inside the topic:

| Objectives | Weights | Reason |
|---|---|---|
| 2.3.1 / 2.3.2 / 2.3.3 / 2.3.4 | 1.2 / 0.9 / 0.7 / 1.2 | network and web tests have the most options; voice has two test types |
| 2.6.1 / 2.6.2 | 0.9 / 1.1 | OAuth, SAML and SSO give more scenarios |
| 3.1.1 / 3.1.2 | 1.2 / 0.8 | three symptoms against one; BGP returns in 3.4.3 |
| 3.2.1 / 3.2.2 / 3.2.3 | 1.1 / 1.1 / 0.8 | streaming overlaps 2.3.3 |
| 3.4.1 / 3.4.2 / 3.4.3 | 0.8 / 0.8 / 1.4 | hijack, leak and RPKI are the best documented |
| 4.1.1 / 4.1.2 / 4.1.3 | 1.1 / 1.0 / 0.9 | syslog and VPN have few documented alert fields |

## Facts verified for the profile's traps

Read on 2026-12-22 with `curl`. `P` = https://docs.thousandeyes.com/product-documentation.

| Fact | Page |
|---|---|
| Cloud Agents can't run web-layer tests through a proxy; Enterprise Agents run every test type except BGP tests, which no agent runs | `P/global-vantage-points`; `P/global-vantage-points/cloud-agents` |
| BrowserBot (Chromium) runs page load and transaction tests; HTTP server tests use a cURL library | `P/global-vantage-points/enterprise-agents/what-is-browserbot` |
| Agent-to-server combines forward and reverse paths; agent-to-agent gives direction-specific results, UDP and throughput | `P/tests/network-tests` |
| DNS server test queries chosen servers; DNS trace follows the delegation from the root | `P/tests`; `P/tests/dns-tests` |
| Wait, receive, blocking, DOM load and page load times; jitter as mean deviation of latency; MOS from codec, delay, loss and discards; end-to-end latency against hop latency | `P/tests/thousandeyes-metrics-what-do-your-results-mean` |
| Forwarding loss against terminal loss | `P/internet-and-wan-monitoring/path-visualization` |
| ECMP: traces and end-to-end probes can take different paths; three traces per round by default | `P/internet-and-wan-monitoring/path-visualization/path-trace` |
| MPLS tunnels: explicit, implicit, opaque, invisible (the last can't be detected) | `P/internet-and-wan-monitoring/path-visualization/mpls-tunnel-inference-using-deep-path-analysis` |
| Global and location conditions, "any of" / "the same", rounds met out of total | `P/alerts/creating-and-editing-alert-rules/global-and-location-alert-conditions` |
| Dynamic baselines: 24-hour window, at least 24 data points; quantile, standard deviation, percentage, absolute | `P/alerts/creating-and-editing-alert-rules/dynamic-baselines` |
| Notification at the start of the alert, optionally at the end; scheduled suppression windows stop the evaluation | `P/alerts/alert-notifications`; `P/alerts/alert-suppression-windows` |
| RPKI Valid, Invalid, NotFound; RPKI authorizes the origin only | `P/tests/bgp-tests/bgp-alerts/rpki`; RFC 6811 |
| Covered prefix alert for a more-specific hijack; path to a mitigation provider's AS during DDoS mitigation | `P/tests/bgp-tests/bgp-alerts` |
| BGP reachability doesn't verify packet delivery | `P/tests/bgp-tests` |
| Route leak = propagation beyond the intended scope | RFC 7908, section 2 |
| Hybrid Type I and Type II | RFC 7799, section 3.8 |
| Lame delegation can lead to hijacked resolution; cache poisoning of a recursive server | NIST SP 800-81r3 (PDF on nvlpubs.nist.gov) |
| Endpoint Agent: network tests go to the proxy when there is one; VPN underlay and overlay | `P/global-vantage-points/endpoint-agents`; `…/tests-and-network-integrations/endpoint-agent-vpn-support` |
| OpenTelemetry stream: metrics, traces, logs; API limit per organization per minute, HTTP 429 | `P/integration-guides/opentelemetry`; https://developer.cisco.com/docs/thousandeyes/rate-limits/ |

## Doubts and points for the writers

1. **Alert fields for 4.2.** In the alert metrics reference, the endpoint metrics include **CPU Utilization** and **Memory Load** (Windows-based Endpoint Agents only) and **Signal Quality**. The only VPN item my keyword search found is the event type **VPN Issue** of Event Detection (with **Gateway Issue**), and I found no metric for "wired to wireless". Don't invent one: https://docs.thousandeyes.com/product-documentation/alerts/creating-and-editing-alert-rules/alert-metrics-reference.
2. **Alert fields for 4.1.3.** Found there: **MPLS Label** (path trace), device discards and errors (SNMP), Traffic Insights throughput and connections per second (flow data). No syslog field.
3. **"Origin AS against path" is not absolute.** RFC 7908 type 5 is a leak with re-origination, so the origin changes. The profile says "often". That a leak keeping its origin stays RPKI Valid is my deduction from RFC 6811, not a quoted sentence. A stem must give both origin and path.
4. **"DOM load time" is defined in two ways** by ThousandEyes: `DOMContentLoaded` on the metrics page, "end of the final object load" on the waterfall page. Use the first.
5. **BGP "Reachability"** also has two definitions: share of the round during which one monitor had a route (metrics page), share of monitors with a route (BGP alerts page). State the meaning in the stem.
6. **Client certificates**: an HTTP server test can present one; the SSO page says that transaction tests can't do SSO when one is required.
7. **NTLM** is still listed on the SSO page, although its support is ending (R-cisco-24). Never a correct answer.
8. **Old pages.** The agent comparison page (last updated two years ago) still describes Endpoint Agents as browser plug-ins; use the Endpoint Agents page. The WAN Insights page says that it uses the former names vManage and vAnalytics.
9. **MOS scale**: ThousandEyes writes 1 to 5. ITU-T G.107 was not reread for its exact range; check before a question on the scale.
10. **Left out of the profile**: VPN split tunnel (the VPN page read doesn't mention it) and executives against operations dashboards (no source read; what is documented is that a dashboard is shared inside the organization and a snapshot can be scheduled, e-mailed and shared outside). ICMP limited by a device is only supported indirectly (metrics page: devices "might rate-limit, filter, or route ICMP differently").
11. **1.1 agent names**: the correspondence with Cloud, Enterprise and Endpoint Agents and transaction tests is ours; chapter 11 says so once, and no question rests on it.
12. **Question count and passing score**: not published; hypotheses noted in the blueprint.

## Access notes

- No `www.cisco.com` page was fetched: the exam facts and the Cisco product facts (Catalyst Center, SD-WAN, Secure Client, PPR) come from R-cisco-24 and were not reread. Writers must read those pages.
- Three guessed ThousandEyes addresses returned 404 and were dropped; no access was refused.
- `docs.thousandeyes.com` pages carry a pointer to an `llms.txt` index and `.md` versions, meant for AI tools. Ignored.
- Long pages (alert metrics reference, DNS tests, NIST PDF) were searched by keyword, not read in full.

## Orchestrator decision after the review (2026-12-22)

Chapters 28 and 33 are split, because the chapters of the earlier waves that held two dense objectives exceeded 2,200 words: **28** basic, digest and bearer tokens (2.6.1), **29** OAuth, SAML and SSO (2.6.2); **33** default gateway, local network and Wi-Fi (3.2.1), **34** DNS server, proxy and VPN gateway (3.2.2). The old chapters 34 to 37 are now 35 to 38. The course has 31 chapters (`00` + 30).
