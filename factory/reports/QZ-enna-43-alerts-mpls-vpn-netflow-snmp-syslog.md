# QZ-enna-43-alerts-mpls-vpn-netflow-snmp-syslog — end-of-chapter quiz (2026-12-23)

`content/enna/quizzes/43-alerts-mpls-vpn-netflow-snmp-syslog.yaml`: 10 questions (6 single, 2 multi, 1 dragdrop, 1 ordering), all on 4.1.3. Check: 0 problem, 0 warning. Single answers: c b d a c d; the right option is the longest in 2 of 6.

## Sources

- curl: docs.thousandeyes.com (Alert Metrics Reference, Alert Rules for Devices, Discovering Device-Layer Devices, Using the Device Layer View, Traffic Insights, Traffic Insights Alerts and Dashboards, Flow Record Requirements, network tests), Meraki "Network Alerts and Notifications", Splunk "Configure alert trigger conditions", RFC 5424.
- WebFetch, one per message: Cisco IOS XE 17.x MPLS VPN SNMP Notifications; Catalyst 9300 17.14 Configuring System Message Logs.
- No refusal.

## Doubts

- 05: the Catalyst 9300 page gives the range 0 to 7 and "numerically lower levels", but no table of keywords in the answer received. The value 3 of `errors` comes from RFC 5424 and chapter 43. The message texts are shortened and `%SYS-2-MALLOCFAIL` and `%SYS-6-LOGGINGHOST_STARTSTOP` weren't found on a page read.
- 06: the behavior of the manager (closing after 30 minutes) is a fact of the stem. The page says that the notification is sent only when the threshold is exceeded.
- 09 and 10: the answers follow from the figures of the exhibits. In 10, no cause is given for Brest beyond "routes or policy", in an explanation only.
- No question on implicit or invisible MPLS tunnels, on the operator of the label rules, or on IKEv2 and the ISAKMP notifications.

## Chapter to complete / correct

- Chapter 43, no sentence found wrong.
- To complete, chapter 43, section on syslog, sentence "Add an alert when a device sends **no** message for a day": the Splunk page describes a search that triggers when there are no events. Source: https://help.splunk.com/en/splunk-enterprise/alert-and-respond/alerting-manual/10.0/manage-alert-trigger-conditions-and-throttling/configure-alert-trigger-conditions
