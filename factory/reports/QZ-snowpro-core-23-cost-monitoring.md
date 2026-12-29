# QZ-snowpro-core-23-cost-monitoring: report (2026-12-28)

10 questions, English only, draft: 7 single, 3 multi (positions 6, 7, 10). Difficulty 1, 1, 2, 2, 2, then 3 five times. Objectives in order: 2.4.1, 2.4.3, 2.4.4, 2.4.2, 2.4.5, 2.4.1, 2.4.3, 2.4.2, 2.4.4, 2.4.5. `check-quiz.ts`: 0 problem, 0 warning.

## Sources
`docs.snowflake.com` only, pages read as Markdown with the default identity of curl (not WebFetch, to read the exact text). No refusal; one guessed address gave 404. No SQL statement was run: there is no account.

## Close to a mock-exam question (compared by meaning)
- 02: `limit-exceeded-on-the-eighteenth` asks what happens to the objects after the limit. Here the limit isn't reached, and the question is which tool warns on a forecast.
- 04: `too-long-for-the-quota` has one warehouse and one long query. Here two warehouses share the quota, and the query ends before the second threshold.
- 06: `one-day-with-snowpipe` calculates one bill. Here cloud services are below 10%, and the question is which changes lower the bill.
- 07: `what-the-team-tag-covers` tests the inheritance of a tag, and has queries on a database as a wrong option too. Here the database is added directly, and the wrong options add a task on a warehouse and storage.
- 08: `what-the-monitor-has-seen` leaves out AI credits and calls cloud services negligible. Here the cloud services that aren't billed decide.
- 10: `who-pays-for-the-idle-hours` gives the idle time and asks to distribute it. Here the question is what explains the difference, untagged users included.

## Doubts
- 02: by default, a budget starts to notify when the forecast is more than 10% above the limit. The forecast of the stem (1,300 for 900) is far above, so the default doesn't matter.
- 03: that the Information Schema of `SNOWFLAKE` doesn't list the tables of other databases follows from "all the objects contained in the database".
- 05: a task that queries the view could send the email too; the stem says "which of these". `STORAGE_USAGE` doesn't match the invoice exactly, says its page: the question asks for a warning, not for a bill.
- 06 and 08: the figures are ours, calculated from the documented rules.
- 09: based on documented maximum latencies (8 hours, 3 hours, 45 minutes), which can change. The option on warehouses says "compute credits" because the cloud services column of that view can take 6 hours.
- 10: two other causes exist and aren't offered: queries of about 100 ms or less, and dropped or renamed users.
- Rule 19: options reread without the stem by the writer only, who knows the answers. The most exposed: 05 (the alert is the only option that isn't a budget or a monitor) and 07.

## Left out
Adaptive warehouses, per-user quotas, custom actions of budgets as an answer, cost anomalies, alerts on new data, organization views, prices, who pays for replication.

## Chapter 23, to check (not touched)
No error found on the points used here. Possible additions:
- Budgets: the notification starts by default at 110% of the limit, on the forecast; the threshold can be changed. A stored procedure can be called on the projected or on the actual consumption, while the table only says "expected spending".
- Budgets: adding a database doesn't add the warehouse of its tasks. This is only implied by "the supported objects it contains".
- Usage views: "45 minutes to 3 hours" has two exceptions worth one line: `QUERY_ATTRIBUTION_HISTORY` (8 hours, given later in the chapter) and the cloud services column of `WAREHOUSE_METERING_HISTORY` (6 hours).

## Deviations
None.
