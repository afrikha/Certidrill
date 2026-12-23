# FIX-enna-bank-insights-1 — correction pass, `enna-4a-*` and `enna-4b-*` (2026-12-23)

82 questions read, 11 files changed. `CERT=enna npx tsx factory/validate.ts --prefix enna-4a-` (45 files) and `--prefix enna-4b-` (37 files): 0 problem. `npm run -s content:validate -- --cert enna`: 0 problem, 0 warning for the questions; the 3 problems that it still reports at the last run are in quizzes, outside this task. The right answer is the longest option in 6 of 32 (4a) and 8 of 27 (4b) `single`.

`P` = https://docs.thousandeyes.com/product-documentation (35 cited pages read again with curl). www.cisco.com: 4 WebFetch, each alone in its message.

## Changed files

- `enna-4a-both-directions-loss`: the stem now defines the reported loss (a packet lost in at least one of two independent streams), so 1 − 0.94² = 11.6% rests on the stem. P/alerts/creating-and-editing-alert-rules/alert-metrics-reference
- `enna-4a-consecutive-minutes`: "5 consecutive minutes" is written in the stem. P/alerts/creating-and-editing-alert-rules/global-and-location-alert-conditions
- `enna-4a-covered-needs-bgp-test`: two pages say that the Covered Prefix condition has no effect outside BGP tests; the BGP alerts page allows a link to other tests with BGP data. The rule is now in the stem. P/alerts/creating-and-editing-alert-rules and P/tests/bgp-tests/bgp-alerts
- `enna-4a-dd-tcp-symptoms`: doubt settled. The HTTP server page defines Connect (three-way handshake not completed) and SSL (TLS negotiation not completed). Explanation and second reference added. P/tests/http-server-tests
- `enna-4a-leak-same-origin`: the stem asks for this incident and any detour of more than three ASes; the answer no longer supposes that every leak lengthens the path. P/tests/bgp-tests/bgp-alerts
- `enna-4a-path-change-threshold`: each monitor sees the withdrawal and the new announcement, and every monitor reports 6 changes, so the average and the value per monitor are the same. P/tests/bgp-tests/bgp-alerts
- `enna-4a-rpki-own-announcement`: 198.51.100.0/22 is larger than the documentation block; replaced by 2001:db8::/32 and a /48. The Invalid status for a prefix longer than maxLength is on the page. P/tests/bgp-tests/bgp-alerts/rpki
- `enna-4a-unknown-more-specific`: same address correction; the stem now says that only the Covered Prefix condition compares covered prefixes (C-enna-7 note). P/tests/bgp-tests/bgp-alerts
- `enna-4a-two-severities`: rewritten, because it asked the same decision with the same facts as `enna-4c-two-teams-one-test`. It now asks which alerts are active when two rules of one test are met. P/alerts/creating-and-editing-alert-rules and P/alerts/creating-and-editing-alert-rules/alert-severity
- `enna-4b-meraki-vpn-rate-limit`: "change state 38 times" instead of "go up and down 38 times", which could mean 76 events. https://documentation.meraki.com/Platform_Management/Product_Information/Network_Alerts_and_Notifications
- `enna-4b-syslog-history-level`: the keyword `snmp-server enable traps syslog` is confirmed. But IOS XE 17 has a second limit, `logging snmp-trap`, with severities 0 to 4 by default, so the old answer was not enough with default values. The exhibit now shows `logging snmp-trap 0 7` and `logging history warnings`; the device is a router; references replaced. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/snmp/configuration/xe-17-x/snmp-xe-17-book/nm-snmp-cfg-snmp-support.html and https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/snmp/command/nm-snmp-cr-book/nm-snmp-cr-s3.html

## Doubts settled without a change

- `enna-4b-vpn-isakmp-trap-missing`: syntax confirmed on the IPsec SNMP Support page (17.x). Cisco's MIB files (github.com/cisco/cisco-mibs, read, not cited) say that the notification is generated when an IKE Phase 1 tunnel becomes inactive, and that the policy and crypto map notifications report configuration changes.
- `enna-4b-vrf-threshold-count`, `vrf-two-notifications`, `vrf-log-without-refusal`: confirmed again on MPLS VPN SNMP Notifications (17.x).
- `enna-4a-mitigation-preparation`: the RPKI and BGP alerts pages give the rule and the mitigation case.
- `enna-4a-no-outage-isnt-proof`: the terminology page says that an outage must exceed system thresholds. The traces decide the answer.
- `enna-4b-mpls-label-not-shown`: the page's table and text describe the implicit tunnel; no operator of a label rule is used.
- `enna-4b-wired-laptops-stay-silent`, `rule-met-by-round`, `if-percent-of-port-speed`, `ord-first-flow-alert`: the deciding rule is in the stem. Figures recomputed.
- All the other figures (percentages of agents and monitors, windows of rounds, link delays, phases, throughput, thresholds) recomputed: correct. All the ThousandEyes, Meraki and Splunk titles compared with the pages: correct.

## Not confirmed / left as is

- The behavior of a Signal Quality condition on a wired laptop, and the speed used for a percentage of throughput: no page. Given as facts in the stems.
- IP Security VPN Monitoring (16.12.x, `enna-4b-crypto-message-branch-name`), the SNMP guide xe-16 and the Catalyst 9300 guide were not read again; the Q- report quotes them.
- Close pairs kept, because the decisions differ: `4a-exact-rule-manual` and `4d-optimization-for-all-tests`; `4a-both-directions-loss` and `4d-three-drills-one-alert`; `4a-dynamic-metrics` and `4b-endpoint-dynamic-baseline`; `4a-port-error-counter` (errors) and `4a-uplink-saturation-rule` (discards out), whose stems give the reason.

## Priority for the human review

- `enna-4b-syslog-history-level`: the guide says that both `logging snmp-trap` and `logging history` are needed, but gives no example where they differ. A check on a router would confirm it.

## Chapter to complete / correct

- Chapter 43 (`43-alerts-mpls-vpn-netflow-snmp-syslog.en.md`), section "Syslog: from message to alert": when the pass adds `logging history` (Q-enna-4b), add `logging snmp-trap` too, 0 to 4 by default on IOS XE 17. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/snmp/configuration/xe-17-x/snmp-xe-17-book/nm-snmp-cfg-snmp-support.html
- Chapter 41, rows "**Error Type** is Connect" and "**Error Type** is SSL": correct; the source is P/tests/http-server-tests.

## For the orchestrator (outside this task)

- `content/enarsi/questions/services/enarsi-4b-log-history-snmp-severity.yaml` has the same gap: `logging history notifications` may not be enough if `logging snmp-trap` keeps its default.
- `content/enna/quizzes/42-alerts-bgp-internet-insights.yaml` uses 198.51.100.0/22, which goes beyond the documentation block 198.51.100.0/24.
- The ThousandEyes pages contain a pointer to an index for AI tools; it was ignored. No site refused access.
