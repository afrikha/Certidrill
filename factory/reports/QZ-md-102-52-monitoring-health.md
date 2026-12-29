# QZ-md-102-52-monitoring-health — notes

`content/md-102/quizzes/52-monitoring-health.yaml`: 10 questions, `draft`. Checker: 0 problem, 0 warning.
Objectives: 5.2.1 (q3, q7), 5.2.2 (q1), 5.2.3 (q4, q8), 5.2.4 (q6), 5.2.5 (q2, q9), 5.2.6 (q5, q10). Positions 6–10: yesno_statements, dragdrop, multi, single, multi.
Sources: Learn pages read on 2026-12-28. Nothing was run in a tenant.

## Chapter: sentences to correct or complete

- Remediations, detection table, "`exit 0`, any other code, or no output": Learn attaches "empty output" to the case of an exit code other than 1. As written, the row can suggest that `exit 1` without output doesn't trigger the remediation. Learn doesn't settle that exact case. Suggested: "`exit 0` or any other code (even with no output)". No question depends on it: in q8 every script writes something.
- Audit logs, "Graph can return two years of events": add that the date filter of the admin center covers the previous year at most. q7 (event 16 months old) can be answered from the current sentence, but the limit explains why Graph is needed.

No mock-exam question of 5.2.x was found wrong on the points checked.

## Deduced or not stated word for word on Learn

- q4: the Learn schedule list describes Daily as "daily at a specified time" and recommends "every seven days" for heavy scripts. The interval in days of a Daily schedule comes from the chapter; the exact field label wasn't checked in the portal (the question calls it "Interval").
- q6: Learn says "regressed by more than the percentage you specify" without saying whether the threshold is relative or in points. The values (75 to 60, 80 to 78) give the same answer in both cases.
- q8: Microsoft 365 Business Premium is excluded because it isn't in the Learn license list; Learn doesn't name it.
- q9: Learn says that the push certificate is needed to manage Apple devices and has a 30-day grace period. The symptom (no response since the expiry) is deduced. "A new certificate means enrolling again" comes from chapter 12.
- q10: no Intune-specific alert procedure on Learn; the question combines the Intune log delays with Azure Monitor rules. No literal value of a log column is used.

## Avoided

- Run remediation (still "(preview)" on the Remediations page), Message center email preferences (Learn pages disagree), delay of the first Endpoint analytics data (24 or 25 hours).

## French

French labels follow the French chapter; not checked in a French portal.
