# QZ-enna-46-validate-alerts — end-of-chapter quiz (2026-12-23)

`content/enna/quizzes/46-validate-alerts.yaml`: 10 questions (7 single, 2 multi, 1 dragdrop), all on 4.4.1. Check: 0 problem, 0 warning. Single answers: c b d a b d a; the right option is the longest in 1 of 7.

## Sources

Read with curl on docs.thousandeyes.com: Alerts, Alert Clearing, Alert Suppression Windows, Alert Notifications, custom webhooks, classic webhooks, Default Alert Rules, Global and Location Alert Conditions, Adaptive Alerting, Viewing Alerts. No refusal. No `www.cisco.com` page was needed.

## Doubts

- 04: the classic webhooks page gives the three causes of a clear event (alert cleared, rule deleted, rule removed from the test). The stem excludes an edit of the conditions and a suppression.
- 06: the page describes this case ("continuous alert"). The stem says that the loss continues without a break.
- 09: the thresholds 60, 80 and 90% are examples on the page ("might be"), so the exhibit gives them as data. The page says that the sensitivity also adjusts the anomaly threshold; the stem therefore asks to assume constant probabilities.
- 10: all the agents are good again. The question doesn't touch the case of fewer agents than the condition.
- No question on whether a clear message is sent without the setting, on "the same" with partly different agents, or on a default severity.

## Chapter to complete / correct

- Chapter 46, no sentence found wrong.
- To complete, section "Validate the notification": `ALERT_NOTIFICATION_CLEAR` is also sent when the rule is deleted or removed from the test during the alert (question 04). Source: https://docs.thousandeyes.com/product-documentation/alerts/standard-notification-methods/classic-webhooks-for-alert-notifs
- To complete, section "Validate clearing and suppression": at the end of a real-time window, an alert that is still active goes back to **Active Alerts**, with a new "triggered" notification and the same Alert ID (question 06). Source: https://docs.thousandeyes.com/product-documentation/alerts/alert-clearing/alert-suppression-windows
