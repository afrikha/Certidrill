# Report Q-enna-4b

37 questions in `content/enna/questions/insights/enna-4b-*.yaml`: 4.1.3 = 19, 4.2.1 = 18. Types: single 27, multi 6, dragdrop 3, ordering 1. Difficulty: 9 easy, 19 medium, 9 hard. 17 questions have an exhibit.
`CERT=enna npx tsx factory/validate.ts --prefix enna-4b-`: 37 files, 0 problem(s). The correct answer is the longest option (ties included) in 8 of 27 `single`; positions a6 b7 c7 d7.

## Sources (read on 2026-12-22)
- docs.thousandeyes.com, with `curl`: alert metrics reference, conditions, default rules, severity, device rules, dynamic baselines, alert notifications, creating and editing alert rules; device discovery, discovery results and device layer view; Traffic Insights (overview, alerts, flow records, forwarders, traffic monitors, allow-listing, application recognition); MPLS tunnel inference; Endpoint Agent (dynamic tags, collected data, local networks, real user tests, VPN support); Event Detection.
- documentation.meraki.com: Network Alerts and Notifications; Syslog Server Overview. help.splunk.com: trigger conditions; throttle alerts. RFC 3416 and RFC 5424 (searched by keyword, not cited).
- www.cisco.com, one WebFetch alone per message: MPLS VPN SNMP Notifications (17.x), Configuring SNMP Support (first 100,000 of 139,180 characters), IPsec SNMP Support (17.x), Configuring System Message Logs (Catalyst 9300, 17.14.x, read twice), IP Security VPN Monitoring (16.12.x). WebFetch returns a summary with quotes, not the full page.

## Doubts
- `syslog-history-level`: the page gives `logging history level` and the default level (warnings), but writes `snmp-server enable trap` without the exact `syslog` keyword. The exhibit uses `snmp-server enable traps syslog`.
- `vpn-isakmp-trap-missing`: the page lists `isakmp tunnel stop` without describing when it is sent. The question limits itself to an IKEv1 tunnel that ends; IKEv2 coverage is not tested.
- `if-percent-of-port-speed`: no page read says from which speed the percentage is calculated. The fact is given in the stem.
- `wired-laptops-stay-silent`, `rule-met-by-round`: no page describes a Signal Quality condition on a wired laptop. The behavior is given in the stem.
- `mpls-label-not-shown`: "implicit" follows the table of the ThousandEyes page (RFC 4950 disabled, TTL-propagate enabled). No question depends on the operator of a label rule.
- `ord-first-flow-alert`: a rule could be created earlier in the interface. The stem says that it is created only when the data of R1 is accepted.
- `meraki-vpn-rate-limit`: the page gives 25 alerts per 10 minutes, per event type and network, webhooks included. The number is shown in the stem (25 received).
- `one-site-hidden-in-fleet`: same idea as chapter 44, with other figures.
- Show output, poll values and laptop data are invented examples; the figures agree with each other.

## Not used
Syslog as a ThousandEyes alert, an alert metric for the type of connection or the VPN, any of / the same for Endpoint rules, Signal Quality values converted to dBm between the two ends, operators of MPLS label rules, polling of the MPLS-VPN-MIB.

## Access
No site refused access. One guessed Meraki address and one guessed www.cisco.com address returned 404 and were dropped. The ThousandEyes pages contain a pointer to an index for AI tools (`llms.txt`); it was ignored.

## Chapter to complete / correct
- Chapter 43 (`43-alerts-mpls-vpn-netflow-snmp-syslog.en.md`), section "Syslog: from message to alert", after "`logging trap notifications` (5) corrects it.": add that messages sent as SNMP notifications follow another limit, `logging history`, whose default is warnings. Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-14/configuration_guide/sys_mgmt/b_1714_sys_mgmt_9300_cg/configuring_system_message_logs.html
- Chapter 43, section "NetFlow: alerts on the traffic itself", after "which sends them to the cloud platform.": add that the forwarder accepts only allow-listed traffic monitors. Source: https://docs.thousandeyes.com/product-documentation/traffic-insights/traffic-insights-management/allow-listing-managing-traffic-monitors
- Chapter 43, sentence "Meraki groups the alerts of the same type during 10 minutes in one email, so this delay is normal.": add the limit of 25 alerts per 10 minutes for each event type and network. Source: https://documentation.meraki.com/Platform_Management/Product_Information/Network_Alerts_and_Notifications
- Chapter 43, section "MPLS": add `maximum routes <limit> warning-only`, which logs without refusing routes. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/mpls/b-mpls/m_mp-vpn-snmp-notify.html
- Chapter 44, section "Four families of rules": add that the notification lists agents (type Application) or visited sites (type Endpoint). Source: https://docs.thousandeyes.com/product-documentation/alerts/alert-notifications
