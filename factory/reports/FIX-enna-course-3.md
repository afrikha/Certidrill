# FIX-enna-course-3: chapters 34 to 38 and 41 to 47, and their quizzes (2026-12-23)

The 12 chapters and the 12 quizzes were read in full. 12 chapters and 1 quiz changed. No answer key changed. No bank question was changed: no correction makes one wrong. No error of fact was found except the unqualified default in chapter 38; the other edits are additions that bank or quiz questions rely on.

`TE` = https://docs.thousandeyes.com/product-documentation, `CI` = https://www.cisco.com/c/en/us.

## Changed files

- `34-diagnose-dns-proxy-vpn`: bypass list compared without name resolution, TLS-decrypting proxy and its CA certificate (TE/global-vantage-points/enterprise-agents/proxy/configuring-an-enterprise-agent-to-use-a-proxy-server); option **Perform network measurements to the proxy** (TE/tests/http-server-tests/proxy-metrics); fallback of split include limited to Windows, Tunnel all DNS and distant site (CI/support/docs/security/anyconnect-secure-mobility-client/116016-technote-AnyConnect-00.html).
- `35-diagnose-real-time-streaming`: "voice and video" targets, also in the key points. The markings EF, AF41 and CS3 are in the table of the same document (https://www.cisco.com/en/US/technologies/tk543/tk759/technologies_white_paper0900aecd80295aa1.pdf); grouping in the Table tab of a dynamic test (TE/end-user-monitoring/viewing-data/endpoint-agent-dynamic-tests-view).
- `36-diagnose-web-applications`: code 502 beside 504 (https://www.rfc-editor.org/rfc/rfc9110); cost of many domains; static files as slow as the page.
- `37-ddos-dns-hijacking`: SYN cookies (https://www.rfc-editor.org/rfc/rfc4987); black hole by source with uRPF (https://www.rfc-editor.org/rfc/rfc5635); community 65535:666 (https://www.rfc-editor.org/rfc/rfc7999); company that still announces its prefix during a diversion; SERVFAIL (https://www.rfc-editor.org/rfc/rfc4035); Valid doesn't exclude a change on the server that signs; split DNS (https://www.rfc-editor.org/rfc/rfc9499).
- `38-bgp-hijacking-route-leaks`: **default behavior qualified**, Cisco's documents contradict each other (CI/td/docs/ios-xml/ios/iproute_bgp/configuration/xe-16/irg-xe-16-book/bgp-origin-as-validation.html against CI/td/docs/ios-xml/ios/iproute_bgp/command/irg-cr-book/bgp-a1.html, whose default allows Invalid prefixes); a validating network can still be diverted by its provider; route with OTC received from a customer (https://www.rfc-editor.org/rfc/rfc9234); maximum-prefix limit (CI/support/docs/ip/border-gateway-protocol-bgp/25160-bgp-maximum-prefix.html).
- `41-alerts-network-conditions`: one sensitivity for adaptive detection and quantile baseline (TE/alerts/creating-and-editing-alert-rules/adaptive-alerting); combined loss in both directions, 1 − 0.9 × 0.9 = 19 % (TE/alerts/creating-and-editing-alert-rules/alert-metrics-reference); bandwidth metrics from Enterprise Agents only (TE/tests/thousandeyes-metrics-what-do-your-results-mean and TE/tests/network-tests).
- `42-alerts-bgp-internet-insights`: **Include covered prefixes** (TE/tests/bgp-tests/monitoring-a-single-prefix); Reachability above 0 % for squatting (TE/tests/bgp-tests/bgp-alerts); **Any BGP Hop** as the clearer condition to detect a path through an AS (same page and alert metrics reference).
- `43-alerts-mpls-vpn-netflow-snmp-syslog`: `maximum routes … warning-only` (CI/td/docs/routers/ios/config/17-x/mpls/b-mpls/m_mp-vpn-snmp-notify.html); limit of 25 Meraki alerts (https://documentation.meraki.com/Platform_Management/Product_Information/Network_Alerts_and_Notifications); allow-listed traffic monitors (TE/traffic-insights/traffic-insights-management/allow-listing-managing-traffic-monitors); `logging history` and `logging snmp-trap` (CI/td/docs/ios-xml/ios/snmp/configuration/xe-17-x/snmp-xe-17-book/nm-snmp-cfg-snmp-support.html); Splunk search that triggers at 0 events (https://help.splunk.com/en/splunk-enterprise/alert-and-respond/alerting-manual/10.0/manage-alert-trigger-conditions-and-throttling/configure-alert-trigger-conditions).
- `44-alerts-end-user-experience`: content of the notification (TE/alerts/alert-notifications); throughput in dynamic baselines (TE/alerts/creating-and-editing-alert-rules/dynamic-baselines); marker not present, choice of a page, Component Load with its domain (alert metrics reference); silent rule when nobody has the VPN tag (TE/global-vantage-points/endpoint-agents/configuring/dynamic-tags); ICMP blocked by some VPNs (TE/global-vantage-points/endpoint-agents/tests-and-network-integrations/endpoint-agent-vpn-support).
- `45-dashboards-audiences`: Total, Active Time, comparison with the previous timespan, relative colors of the Heatmap, Pie, Table and Map (TE/dashboards/dashboard-widgets); filter by Key or by Tag, Add Data Source (TE/dashboards/dashboard-filters); tags needed before Office vs Remote (TE/dashboards/dashboard-templates); anonymization of a new embed (TE/dashboards/embedding-dashboard-widgets-in-external-web-sites).
- `46-validate-alerts`: "N/A (No Longer Valid)", blocked alert ended by unassigning the rule (TE/alerts/alert-clearing); agents listed at the start of an alert (TE/alerts/creating-and-editing-alert-rules/global-and-location-alert-conditions); clear message when the rule is deleted or removed (TE/alerts/standard-notification-methods/classic-webhooks-for-alert-notifs); end of a real-time window (TE/alerts/alert-clearing/alert-suppression-windows); **Apply Changes** for all the tests of the rule (TE/alerts/alert-optimizations).
- `47-capacity-planning-qos`: excess bandwidth shared equally by default (CI/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-scheduling.html); branch-to-branch traffic through the hub (CI/td/docs/routers/sdwan/26x-later/network-topology/network-topology/hub-and-spoke-ref/hub-and-spoke-configuration.html); on-demand tunnels (CI/td/docs/routers/sdwan/17-x/systems-interfaces/systems-interfaces-guide-17-x/dynamic-on-demand-tunnels.html); per-tunnel QoS (CI/td/docs/routers/sdwan/26x-later/forwarding-qos/forwarding-qos-guide/per-tunnel-qos.html).
- Quiz 42, question 09: 198.51.100.0/22 went beyond the documentation block. It is now 2001:db8::/32 with its two /33 halves and a ROA up to /33. Same reasoning, same answers (b, c).

## Not confirmed / left as is

- Chapter 34, Tunnel all DNS and distant site; chapter 36, many domains and static files; chapter 37, record changed on the signing server; chapter 38, traffic diverted by a provider that doesn't validate: conclusions from documented facts, no page states them in these words.
- Chapter 42, **No BGP Hop**: the ThousandEyes pages describe the operator in ways that don't fit together (absent from the entire path, "meets all of", "not in, in"). The chapter gives no operator.
- Chapter 43: the SNMP guide says that `logging snmp-trap` and `logging history` are both needed. The chapter doesn't give the default of `logging history` (warnings, read by earlier passes only).
- Chapter 45: the template page still says labels, other pages say that labels became tags. The chapter says tags.
- Chapter 44: Event Detection lists five event types for all agents, but the metrics reference gives only Gateway Issue and VPN Issue for Endpoint Experience rules. Not added; no question depends on it.
- The other 11 quizzes agree with the changed chapters. `factory/profiles/enna.md`: no outdated trap found for these chapters, not changed.

## Priority for the human review

- Chapter 38, paragraph after the `show ip bgp` output (default for Invalid routes).
- Chapter 43, sentence on `logging history` and `logging snmp-trap`.
- Quiz 42, question 09 (new prefixes).

## Checks

`factory/check-cert.ts enna`: 0 problem. `factory/check-quiz.ts enna`: 0 problem, 0 warning. `content:validate -- --cert enna`: 0 problem, 0 warning. Nine chapters have about 2,200 words or less; 34, 45 and 47 are a little longer (2,297, 2,290 and 2,227 words).

## Access notes

- **Deviation from the access rule**: the fetch of the QoS PDF on www.cisco.com was sent in the same message as a local command. The other fetches of www.cisco.com were each alone in their message.
- www.cisco.com was read through WebFetch, so as extracts. The SNMP guide and the QoS scheduling page were read up to character 100,000 only.
- docs.thousandeyes.com pages point automated readers to other versions of their text (`llms.txt`): ignored.
- No access refused.
