# QZ-enna-44-alerts-end-user-experience — end-of-chapter quiz (2026-12-23)

`content/enna/quizzes/44-alerts-end-user-experience.yaml`: 10 questions (6 single, 3 multi, 1 dragdrop). Objectives: 4.2.1 = 5, 4.2.2 = 5. Check: 0 problem, 0 warning. Single answers: b d c a b c; the right option is the longest in 1 of 6.

## Sources

Read with curl: docs.thousandeyes.com (Alert Metrics Reference, Global and Location Alert Conditions, Default Alert Rules, Event Detection, Manage dynamic tags for Endpoint Agents, Endpoint Agent VPN Support, Endpoint Agents, data collected by the Endpoint Agent), Meraki "Network Alerts and Notifications". No refusal. No `www.cisco.com` page was needed.

## Doubts

- 05: no page says how an Endpoint Agent reports a period without any connection. The stem says that the laptops have no other connection, so nothing can be sent at that moment, and the question asks for a warning "at once".
- 06: the stem says that the tags follow the subnets. The page says that tags are evaluated continuously, without a delay in minutes.
- 08: "Page Load is incomplete" and the 30-second limit are given in the stem. The rounds are read as in chapter 41.
- 09: figures and thresholds are in the exhibit. "In this round" avoids any statement about rounds or the number of visited sites.
- No question on a VPN metric, on the type of connection as a metric, on the calculation of the Experience Score, or on a value of Signal Quality between the two documented ends.

## Chapter to complete / correct

- Chapter 44, no sentence found wrong.
- To complete, chapter 44, sentence "In scheduled tests, latency, jitter and the HTTP times can use a dynamic baseline.": the list of the Dynamic Baselines page also has **Throughput** for the Endpoint HTTP-server rule. Source: https://docs.thousandeyes.com/product-documentation/alerts/creating-and-editing-alert-rules/dynamic-baselines
- To complete, chapter 44, "Method 1: an event": the Event Detection page also gives event types for all agents (Local Network, Network Outage, Network, Proxy Issue and others), while the metrics reference lists only Gateway Issue and VPN Issue for Endpoint Experience. No question depends on this. Source: https://docs.thousandeyes.com/product-documentation/event-detection
