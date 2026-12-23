# QZ-enna-12-active-passive-monitoring-baselines — end-of-chapter quiz (2026-12-22)

`content/enna/quizzes/12-active-passive-monitoring-baselines.yaml`: 10 questions (6 single, 3 multi, 1 dragdrop). Check: 0 problem, 0 warning. Objectives: 1.3.1 = 7, 1.6.1 = 3. Single answers: d a b c b a; the right option is the longest in 1 of 6.

## Sources

Read with curl: RFC 5357, 7276, 7799 and 8762 (rfc-editor.org); Dynamic Baselines and Getting Started with Alerts (docs.thousandeyes.com). No refusal. No `www.cisco.com` page was needed. The ThousandEyes pages carry a pointer for AI tools: ignored.

## Doubts

- 10: the constant clock difference is given in the stem, and the answer is arithmetic. RFC 5357 gives the timestamps, not this reasoning.
- 09: the limit is computed from the means in the exhibit. The question speaks of the condition, not of the alert, and doesn't ask whether an alert clears.
- 07: BFD in asynchronous mode is proactive in RFC 7276; its class (active) applies the definition of RFC 7799 to dedicated packets, as chapter 12 does. The capture on a mirror port isn't an example of RFC 7276.
- 03: traceroute can be incomplete when routers don't answer. The question asks only for the function.
- No question on the class of real user tests or SNMP polling, nor on a baseline computed per agent.

## Chapter to complete / correct

- Chapter 12, sentence "ThousandEyes dynamic baselines look back over a **24-hour window** with at least 24 data points, one per hour if the test runs hourly." To complete: the standard deviation uses the last three hours, while its mean uses 24 hours (already reported in Q-enna-1c). Question 02 speaks of the mean only. Source: https://docs.thousandeyes.com/product-documentation/alerts/creating-and-editing-alert-rules/dynamic-baselines
- No sentence found wrong.
