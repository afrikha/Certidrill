# QZ-enna-41-alerts-network-conditions — end-of-chapter quiz (2026-12-23)

`content/enna/quizzes/41-alerts-network-conditions.yaml`: 10 questions (6 single, 3 multi, 1 dragdrop), all on 4.1.1. Check: 0 problem, 0 warning. Single answers: a d c c b d; the right option is the longest in 1 of 6.

## Sources

Read with curl on docs.thousandeyes.com: Global and Location Alert Conditions, Adaptive Alert Detection, Dynamic Baselines, Default Alert Rules, Alert Metrics Reference, Alert Clearing. No refusal. No `www.cisco.com` page was needed.

## Doubts

- 07: the delay of a link is defined in the stem. The page computes it from the lowest response times of the agents; one agent and one path avoid the general case.
- 09 and 10: the patterns are arithmetic on the documented rules (All or Any, any of or the same, fraction of a percentage). Sets of agents that overlap only partly never decide: a pair either fails in the required rounds or doesn't. In 10, "2 of 3" is read as in the page ("for every three rounds, the alert rule will activate if the condition(s) were met twice"), without consecutive rounds.
- No question on the end of an alert, on the unit of discards, or on low throughput of an agent-to-agent test.

## Chapter to complete / correct

- Chapter 41, no sentence found wrong.
- To complete, chapter 41, section on adaptive detection: with adaptive detection, one sensitivity setting also covers the quantile baseline. Source: https://docs.thousandeyes.com/product-documentation/alerts/creating-and-editing-alert-rules/adaptive-alerting
