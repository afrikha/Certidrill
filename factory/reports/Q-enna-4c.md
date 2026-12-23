# Q-enna-4c — questions ENNA, domain `insights`, objectives 4.2.2, 4.3.1

41 files `content/enna/questions/insights/enna-4c-*.yaml`, all `draft`, English only.

- 4.2.2 = 18 (13 single, 3 multi, 1 dragdrop, 1 ordering), 4.3.1 = 23 (17 single, 4 multi, 2 dragdrop).
- Difficulty: 10 easy (24 %), 21 medium (51 %), 10 hard (24 %).
- Single answers spread: a 7, b 8, c 8, d 7. The right option is strictly the longest in 4 of 30 singles.
- Exhibits: 19 files, 8 lines at most.

Checks: `CERT=enna npx tsx factory/validate.ts --prefix enna-4c-` and `content:validate -- --cert enna --prefix enna-4c-`: 0 problem.

## Sources (read 2026-12-22 with plain curl)

`P` = https://docs.thousandeyes.com/product-documentation

- Alerts: `P/alerts/creating-and-editing-alert-rules` and its pages `alert-metrics-reference`, `global-and-location-alert-conditions`, `alert-severity`, `dynamic-baselines`; `P/alerts/default-alert-rules`; `P/alerts/alert-notifications`; `P/alerts/alert-clearing/alert-suppression-windows`; `P/event-detection`.
- Endpoint Agents: `P/global-vantage-points/endpoint-agents`, dynamic tags, data collected, VPN support; `P/end-user-monitoring/test-settings/real-user-tests`; real user tests view.
- Browser tests: transaction test view, waterfall page, when to use a page load test.
- Dashboards: overview, widgets, templates, filters, sharing and snapshots, embedded widgets, excluded periods, drill-down, using the dashboard.

No `www.cisco.com` page was needed or fetched. All figures in the exhibits are invented and recomputed.

## Doubts (review)

1. **Audiences** (`board-closed-figures`, `director-receives-alerts`, `rules-for-service-desk`, `dd-audience-metrics`): no page assigns metrics to executives or teams. The stem states the need of each reader, and the answer rests on it.
2. **`no-alert-when-vpn-is-down`** (priority): the pages say that a dynamic tag is removed when its criterion is no longer met, and that a test can run only while the VPN is connected. The silent rule is the consequence, not a quoted sentence. The exhibit shows 0 laptops with the tag and 0 results.
3. **`partner-page-false-alerts`** (priority): the reference lists `Any Page (all, any)` without defining the two words. The explanation of the wrong option reads "all" as "all the pages". The right answer (page chosen by its host) doesn't depend on it.
4. **`receipt-stage-never-reached`**: the operator "is not present" is documented for markers. The behavior of the script is given in the stem.
5. **`both-parts-of-threshold`**: the stem says that both parts are needed and what the percentage refers to. The page only says that a number and a percentage are selected.
6. **`page-load-state-conditions`**: the three states are documented, without a detailed definition of "incomplete" and "has error". The right options use the plain meaning (missing script, limit reached).
7. **`red-cells-below-target`**: relative colors, automatic scaling and optional bounds are on the widgets page. The advice to fix the bounds is ours, in the explanation only.
8. **`availability-with-exclusion`** (priority): 252 / 264 = 95.5 %. The page says that suppressed data is left out of the calculation of the availability.
9. **`office-remote-preparation`**: the template page still says labels, the current name is tags.
10. **`test-without-alert-status`**: the rows of the widget are described in words (color), not copied from a screen.

No question depends on the points listed as unsettled in `factory/cisco12-pipeline.md` (clearing with fewer agents, "any of" or "the same" for Endpoint rules, VPN loss as a metric, underlay with a full tunnel, calculation of the experience score, transaction completion, default severity).

## Overlap with the other batches

`enna-4a-`, `enna-4b-` and `enna-4d-` were compared by stem. Two drafts repeated a decision of `enna-4b-signal-rule-without-data` and `enna-4b-signal-operator-reversed`; they were replaced by `page-load-state-conditions` and `before-first-employee`. Remaining neighbor: `both-parts-of-threshold` (which round meets both parts) and `enna-4b-threshold-number-and-percent` (how many laptops are needed).

## Chapter to complete / correct

No sentence was found wrong. To complete:

- **Chapter 44**, section `vpn-users`, after "The rule on this test then speaks only of VPN users: Latency ≥ 200 ms for 10 agents and 20 % of agents, for example.": add that when nobody can connect, no computer has the tag, so the rule has no results and stays silent. Tested in `no-alert-when-vpn-is-down`. Source: https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/configuring/dynamic-tags
- **Chapter 44**, same section, "Two limits apply.": add that some VPNs block ICMP and that ThousandEyes recommends TCP-based tests. Tested in `icmp-probes-in-tunnel`. Source: https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/tests-and-network-integrations/endpoint-agent-vpn-support
- **Chapter 44**, section `browser`, table row "Transaction test": add the operators of a marker ("is present", "is not present", duration) and the choice of one page by URL, host or number. Tested in `receipt-stage-never-reached` and `partner-page-false-alerts`. Source: https://docs.thousandeyes.com/product-documentation/alerts/creating-and-editing-alert-rules/alert-metrics-reference
- **Chapter 44**, same section: add a third-party component that never loads (`Component Load` is incomplete, with its domain). Tested in `payment-component-only`. Same source.
- **Chapter 45**, section `widgets`, row "Compare two dimensions … **Heatmap**": add that the colors are relative to the other cells, unless the scale has fixed bounds. Tested in `red-cells-below-target`. Source: https://docs.thousandeyes.com/product-documentation/dashboards/dashboard-widgets
- **Chapter 45**, section `metrics`, table of measures: add Total and Active Time (alert metrics), and the option Show Comparison to Previous Timespan. Tested in `dd-measure-for-question` and `card-value-and-evolution`. Same source.
- **Chapter 45**, section `templates-filters`: add the filter by key (future tags included) against the filter by tag (exact tag), and the second data source in one filter. Tested in `future-locations-included` and `filter-skips-bgp-widget`. Source: https://docs.thousandeyes.com/product-documentation/dashboards/dashboard-filters
- **Chapter 45**, same section, row **End User Office vs Remote**: add that the tags of the two groups must exist first. Tested in `office-remote-preparation`. Source: https://docs.thousandeyes.com/product-documentation/dashboards/dashboard-templates
- **Chapter 45**, section `sharing`, sentence "Check first that it exposes no personal data of Endpoint Agent users.": add that anonymization is selected by default in a new embed and removes the location of Endpoint Agents, so a map stays empty. Tested in `embedded-map-without-data`. Source: https://docs.thousandeyes.com/product-documentation/dashboards/embedding-dashboard-widgets-in-external-web-sites

## Access notes

- Three guessed ThousandEyes addresses returned 404 and were dropped. No access was refused.
- `docs.thousandeyes.com` pages carry a pointer to `llms.txt` and `.md` versions for AI tools. Ignored.
- No git command was run.
