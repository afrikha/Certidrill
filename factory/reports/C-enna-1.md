# C-enna-1 — course chapters 00, 11, 12, 13 (2026-12-22)

Files: `content/enna/course/chapters/` `00-getting-started.en.md`, `11-agent-types-placement.en.md` (1.1.1, 1.2.1), `12-active-passive-monitoring-baselines.en.md` (1.3.1, 1.6.1), `13-wan-insights.en.md` (1.4.1). All at or under 2,200 words (`wc -w`).

## Sources read

`P` = https://docs.thousandeyes.com/product-documentation.

- 11: `P/global-vantage-points` and its cloud-agents, enterprise-agents, endpoint-agents, what-is-browserbot, enterprise-agent-interface-selection, working-with-enterprise-agent-clusters, nat-traversal, proxy and Meraki pages; `P/getting-started/getting-started-with-cloud-and-enterprise-agents` (placement); `P/getting-started/getting-started-with-endpoint-agents`; `P/tests/network-tests`; `P/end-user-monitoring/test-settings/real-user-tests`.
- 12: RFC 7276, 7799, 5357, 8762 (rfc-editor.org); `P/alerts/creating-and-editing-alert-rules/dynamic-baselines`; `P/getting-started/getting-started-with-alerts` (baseline dashboard); `P/traffic-insights`; Catalyst Assurance 3.3.x, chapter Cisco AI Network Analytics (www.cisco.com).
- 13: `P/wan-insights` and its subpages; Cisco SD-WAN Analytics guide, vAnalytics.html (www.cisco.com). WebFetch returned a summary of the first 100,000 characters only; the last 24,590 weren't read.

## Doubts (no question may depend on these)

1. **Agent terms of 1.1.** The correspondence of "synthetic user agent, scripting agent, local collection agent" with ThousandEyes agents and tests is ours. Chapter 11 says so.
2. **Test types of Cloud Agents.** One page says that any test type can run on a Cloud Agent, others that some options (proxy for web tests) aren't available and that no agent runs BGP tests. Safe: "no web tests through a proxy". The networks where Cloud Agents sit are also described differently (tier 1, 2 and 3, or tier 2 and 3): not taught.
3. **Active or passive class of Cisco sources** (chapter 12 table). ThousandEyes documentation says "synthetic" for tests, and Meraki Insight "does not need synthetic probing"; the class of NetFlow and BFD probes is our application of the RFC 7799 definitions. Real user tests of the Endpoint Agent observe the user's pages but also send network probes, and SNMP polling isn't discussed by RFC 7799: neither is classified, so don't ask it.
4. **Dynamic baseline window.** The mean uses 24 hours, but the standard deviation uses the last three hours. Chapter 12 gives only the 24-hour window; chapter 41 should give the detail. No page says explicitly whether the baseline is computed per agent ("historical data of a specific test").
5. **Slow drift hidden by a dynamic baseline** follows from the 24-hour window; it isn't a sentence of the documentation. Give the window in the stem.
6. **WAN Insights pages of different ages.** `understanding-recommendations` still says that changes are made outside WAN Insights with a localized policy, while the pages updated in December 2026 describe Request to Apply and the AAR policy. The course follows the latter.
7. **AAR reaction time.** ThousandEyes writes "roughly an hour"; ENSDWI teaches the timers and enhanced AAR. No question on a duration here.
8. **Applications and tenants.** In multi-tenant deployments, SD-WAN Manager 20.12.1 and earlier (Cisco) or before 20.12 (ThousandEyes) support only the default application groups. Not taught.
9. **Included number of applications, licence and default thresholds per category**: seen on the pages, left out of the chapter or not to be tested without the value in the stem.

## Notes

- `docs.thousandeyes.com` pages carry a pointer for AI tools (`llms.txt`, `.md` versions): ignored.
- Chapter 11 mentions the Meraki BrowserBot limit, clusters and interface selection only for the choice and placement; chapter 21 owns the installation.
- Illustrative figures (clinic case, latency list, TWAMP timestamps, recommendation card, impact table) are invented and were recomputed. The card in chapter 13 is a table of documented items, not a copy of a screen.
