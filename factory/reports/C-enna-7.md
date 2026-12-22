# C-enna-7 — course chapters 41 to 44 (2026-12-22)

| Chapter | Objectives | Words (`wc -w`) |
|---|---|---|
| 41-alerts-network-conditions | 4.1.1 | 2153 |
| 42-alerts-bgp-internet-insights | 4.1.2 | 2175 |
| 43-alerts-mpls-vpn-netflow-snmp-syslog | 4.1.3 | 2078 |
| 44-alerts-end-user-experience | 4.2.1, 4.2.2 | 2112 |

Check: `npx tsx factory/check-cert.ts enna` with the four chapters: 0 problem.

## Sources read

`P` = https://docs.thousandeyes.com/product-documentation (read with curl).

- 41: `P/alerts`; `P/alerts/creating-and-editing-alert-rules` and its pages `global-and-location-alert-conditions`, `dynamic-baselines`, `adaptive-alerting`, `alert-severity`, `alert-metrics-reference`; `P/alerts/default-alert-rules`; `P/alerts/alert-clearing`; `P/getting-started/getting-started-with-alerts`; `P/device-layer/using-the-device-layer-view`.
- 42: `P/tests/bgp-tests/bgp-alerts` and `/rpki`; `P/internet-insights`, `/int-terminology`, `/using-alerts-and-dashboards-with-internet-insights` with `/my-affected-tests` and `/setting-up-alert-rules-for-int`; `P/event-detection`.
- 43: `P/device-layer/discovering-device-layer-devices`; `P/alerts/creating-and-editing-alert-rules/alert-rules-for-devices`; `P/traffic-insights`, `/traffic-insights-alerts-dashboards`, `/traffic-insights-system-requirements/flow-record-requirements`; `P/internet-and-wan-monitoring/path-visualization/mpls-tunnel-inference-using-deep-path-analysis`; Meraki "Network Alerts and Notifications", "Syslog Server Overview and Configuration", "Meraki Device Reporting"; Splunk "Configure alert trigger conditions" and "Throttle alerts"; RFC 5424.
- 43, www.cisco.com (WebFetch, one per message; the tool returns a summary with quotes): MPLS VPN SNMP Notifications, MPLS VPN MIB Support, IPsec SNMP Support (IOS XE 17.x), IP Security VPN Monitoring (16.12), Catalyst Center Platform 3.3.x "event notifications".
- 44: `P/alerts/creating-and-editing-alert-rules/alert-metrics-reference`; `P/global-vantage-points/endpoint-agents` with `/configuring/dynamic-tags`, `/how-endpoint-agents-work/data-collected-by-endpoint-agent`, `/tests-and-network-integrations/endpoint-agent-vpn-support`; `P/end-user-monitoring/viewing-data/endpoint-agent-local-networks-view`, `/endpoint-agent-real-user-tests-view`; `P/end-user-monitoring/test-settings/real-user-tests`; `P/event-detection`.

## Doubts (no question may rest on these points)

1. **Clearing of an alert.** `P/alerts` says that an alert clears on the first round where the rule is no longer met (3 agents required, 2 left: cleared). `P/alerts/alert-clearing` and the getting-started page say that it stays active until the **last** agent no longer meets the location condition. Safe: it is cleared when no agent meets the condition.
2. **Notification at the end of an alert.** `P/alerts` says two notifications by default (start and clear); `P/alerts/alert-notifications` and the getting-started page say that the one at the end is optional. Not taught in 41; concerns chapter 46.
3. **Reachability** has two definitions (share of monitors with a route; share of the round during which a monitor had one). The stem must say which one. **Persistence of BGP rules**: a time interval in consecutive minutes (conditions page), but one example of the BGP page uses "two of three consecutive rounds". Only the interval is taught.
4. **Covered prefixes and other conditions.** The page says that covered prefixes are evaluated only by the Covered Prefix condition when the "Covered Prefixes" box is checked. That a BGP Origin or RPKI Status condition ignores a hijacked /25 follows from this sentence; no page gives the example. A stem on it must quote the sentence.
5. **Throughput of agent-to-agent tests**: the reference gives only the operator ≥. For low throughput, chapter 41 uses the HTTP Server metric (≤ and ≥).
6. **Discards in Device rules**: the reference defines them as "UDP packets arriving too late", a definition that belongs to voice. Chapter 41 uses the meaning of the Device Layer view page.
7. **"any of" / "the same" for Endpoint rules**: the conditions page limits this choice to Network & App Synthetics and Routing, but the default Endpoint rules are listed with "the same 3 agents". The number **and** percentage of agents is documented for scheduled tests.
8. **Wired to wireless.** No alert metric exists for the type of connection. The agent collects it and the views filter on "connection", but the dynamic tag page doesn't list wired/wireless among its examples of criteria. The chapter uses the subnet, which is listed.
9. **Signal Quality**: only the two ends are documented (0 % = −100 dBm, 100 % = −50 dBm). Don't ask for a conversion in between. **Experience Score**: calculated from the DOM load time (metrics reference) or from availability and content speed (view page). Only the 0 to 100 scale is safe.
10. **Event types**: the event page lists seven types with "all agents" for five of them; the metrics reference lists only Gateway Issue and VPN Issue for Endpoint Experience. Both agree on these two.
11. **MPLS label rules.** Operators differ between rows of the reference (in / not in; is / is not empty). The effect of implicit or invisible tunnels on a rule is a consequence of the tunnel page, not a quoted sentence.
12. **IPsec SNMP notifications**: `snmp-server enable traps isakmp tunnel {start | stop}` is documented; whether it covers IKEv2 tunnels wasn't found. The command that enables the crypto session syslog messages isn't on the page read; the chapter gives only the message and its severity.
13. **Unreachable device in a Device rule**: no page describes the behavior. The chapter only advises an extra test.

## Notes

- No syslog field exists in the ThousandEyes alert metrics reference: chapter 43 says "none documented".
- docs.thousandeyes.com pages carry a pointer for AI tools (`llms.txt`, `.md` versions). Ignored.
- No access was refused. Notifications, suppression windows and tests of a rule are left to chapter 46, dashboards to 45, WAN Insights alerts to 14 and 47.
- `references: []` in course.yaml wasn't touched; the addresses above can fill it.
