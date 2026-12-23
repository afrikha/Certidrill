# FIX-enna-bank-insights-2: correction pass, ENNA bank, domain `insights`, batches 4c and 4d

All 89 questions were read (41 `enna-4c-`, 48 `enna-4d-`), and the figures that decide an answer were recomputed. 17 files changed. No answer key changed, except that `enna-4d-temporary-rule` is a new question under the same id. Checks: `factory/validate.ts` and `content:validate -- --cert enna --prefix` give 0 problem and 0 warning for both prefixes (the whole certification only misses the quizzes of chapters 46 and 47, not written at that time). The right option is the longest in 4 of 30 (4c) and 9 of 35 (4d) single questions.

`P` = https://docs.thousandeyes.com/product-documentation

## Changed files

- `enna-4c-availability-with-exclusion` (priority): the window is now assigned to the test; the explanation uses the sentence of the page ("Suppressed data is effectively missing data", availability included). 252 / 264 = 95.5 % confirmed. P/dashboards/excluding-periods-of-data-from-a-dashboard-sharelink
- `enna-4c-no-alert-when-vpn-is-down` (priority): the stem says that the test runs only on laptops with the tag; the explanation rests on the threshold of 10 agents. Second reference replaced. P/global-vantage-points/endpoint-agents/configuring/dynamic-tags and P/global-vantage-points/endpoint-agents/tests-and-network-integrations/endpoint-agent-vpn-support
- `enna-4c-partner-page-false-alerts` (priority): the meaning of "any" and "all" is now in the stem, because the page doesn't define them. P/alerts/creating-and-editing-alert-rules/alert-metrics-reference
- `enna-4c-page-load-state-conditions`: the right option uses the documented meaning of "is incomplete" (page not fully loaded). P/alerts/creating-and-editing-alert-rules/global-and-location-alert-conditions
- `enna-4d-branch-to-branch-through-hub` (priority): the right option names on-demand direct tunnels. The hub-and-spoke page says that spoke-to-spoke traffic crosses the transport gateway; the added page says that traffic then "takes the direct route through the on-demand tunnel". https://www.cisco.com/c/en/us/td/docs/routers/sdwan/17-x/systems-interfaces/systems-interfaces-guide-17-x/dynamic-on-demand-tunnels.html
- `enna-4d-provider-polices-300` (priority): the empty queues of R1 are now an observation in the stem. The page gives the same case (provider that polices below the port rate, shaper in the parent, queues in the child). https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/qos_mqc/configuration/xe-17/qos-mqc-xe-17-book/qos-hierar-sched.pdf
- `enna-4d-priority-class-too-large`: the design rule (each class keeps its need, guarantees below 75 %) and the ERP need are in the stem; the right option gives 10 %. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-scheduling.html
- `enna-4d-sampled-export`: interval of 10 instead of 5, the exact case of the page (a tenth). 10 × 4.5 = 45 Mbps, 90 %. P/wan-insights/how-it-works/estimating-bandwidth
- `enna-4d-upload-full`: error corrected in the explanation. A 95th percentile of 96 % doesn't mean "almost always close to" the limit. P/wan-insights/how-it-works/capacity-planning
- `enna-4d-assistant-one-peak`: the number of intervals above 80 % is in the exhibit; the percentiles alone didn't exclude 2 % of the time. Same page.
- `enna-4d-circuits-worth-an-upgrade`, `enna-4d-evidence-for-capacity`: the criterion of the company is in the stem. Same page.
- `enna-4d-site-survives-circuit-loss`: the traffic of the two circuits is taken at the same hour, so that the sums are right. Same page.
- `enna-4d-optimization-for-all-tests`: the right option says "move" (copy made and test removed from the old rule). P/alerts/alert-optimizations and P/alerts/creating-and-editing-alert-rules
- `enna-4d-endpoint-maintenance-alert`: the real-time suppression itself sends one message; stem and explanation now agree with it. P/alerts/alert-clearing/alert-suppression-windows
- `enna-4d-calls-toward-branch`: the explanation adds the shaper needed if the interface is faster than the branch circuit. Hierarchical scheduling page above.
- `enna-4d-temporary-rule`: rewritten, because it asked the same decision as `enna-4d-ord-temporary-rule`. It now asks what a successful temporary rule proves about the production rule. P/alerts

## Points settled without a change

- `enna-4d-payload-invalid-at-end` (priority): the page gives the same template line, the triggered sample of the test and the failure for a cleared alert. P/integration-guides/custom-webhooks
- `enna-4d-agents-switched-off`: offline agents are "not included when evaluating alert rule conditions". P/alerts
- `enna-4c-receipt-stage-never-reached`: operators "is present", "is not present" and duration confirmed. Alert metrics reference.
- `enna-4c-both-parts-of-threshold`: the page confirms a number and a percentage for scheduled Endpoint tests; the stem gives the way to combine them.
- `enna-4c-red-cells-below-target`, `enna-4c-test-without-alert-status`: relative colors, optional bounds, and "no color" confirmed. P/dashboards/dashboard-widgets
- `enna-4c-office-remote-preparation`: the template page says labels; other pages say that labels became tags. The explanation gives both words.
- `enna-4c-board-closed-figures`, `director-receives-alerts`, `rules-for-service-desk`, `dd-audience-metrics`: the need of each reader is in the stem.
- `enna-4d-too-much-ef`: the format of the line `Priority: … kbps, burst bytes …, b/w exceed drops: …` was seen in search extracts of the Cisco per-VPN QoS guide, not on the page itself. 40 × 90 kbps = 3.6 Mbps.
- `enna-4d-hub-overruns-small-spoke`: confirmed on the per-tunnel QoS page.
- `enna-4d-two-corrections-no-upgrade`, `one-change-two-limits`, `order-before-threshold`: sums recomputed, right.
- **Close pairs.** Those named in the reports were compared: different decisions. `enna-4c-event-rule-notifications` and `enna-1c-int-event-detection-to-oncall` (domain `platforms`) use the same fact (e-mail and custom webhook only) in two formats; left as is.
- **Titles.** The 36 ThousandEyes references were compared with the title of the page: no difference.

## Not confirmed / left as is

- The alerts overview says that a clear message is sent by default, two other pages say that it is an option. `enna-4d-email-end-missing` gives the observation in its stem, so it doesn't depend on this.
- Not read again in this pass: policing and shaping (19645), NAT DIA, application-aware routing, QoS At-a-Glance. The batch report says that they were read.

## Priority for the human review

- `enna-4c-partner-page-false-alerts`: the definition of "any" and "all" in the stem is ours.
- `enna-4d-priority-class-too-large`: 75 % is a point to check in the Cisco guide; it is a limit only through the design rule of the stem.
- `enna-4d-branch-to-branch-through-hub`: the Cisco pages describe the direct route; no page gives a figure for the relief of the hub, which is arithmetic from the exhibit.

## Chapter to complete / correct

Only what the Q- reports don't say:

- **Chapter 47**, section `topology`: with the note on branch-to-branch traffic, name on-demand tunnels. The first packets use the backup path through the hub, then the direct tunnel. Source: the on-demand tunnels page above.
- **Chapter 46**, section `clearing-suppression`: no change needed; it already says that a suppressed alert is announced as "cleared".

## Access notes

- `www.cisco.com`: six WebFetch calls, each alone in its message; extracts, not raw text. No refusal.
- `docs.thousandeyes.com`: plain curl. Its pages carry a pointer to `llms.txt` and `.md` versions; not used.
- No git command.
