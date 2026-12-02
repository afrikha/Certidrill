# QZ-gcp-pcde-43-metrics-dashboards-alerts — end-of-chapter quiz

## Output
`content/gcp-pcde/quizzes/43-metrics-dashboards-alerts.yaml`: 10 questions `gcppcde-qz-43-01` to `-10`, English only, `status: draft`.
- Objectives: Q1 4.3.1, Q2 4.3.3, Q3 4.3.2, Q4 4.3.4, Q5 4.3.3, Q6 4.3.1, Q7 4.3.3, Q8 4.3.3, Q9 4.3.5, Q10 4.3.4.
- Types: 8 single, 2 multi (Q8, Q9; "Choose two.", 5 options, no scoring NOTE since multi is all_or_nothing).
- Difficulty: 1, 1, 2, 2, 2, then 3 x5.
- Check: `npx tsx factory/check-quiz.ts gcp-pcde 43-metrics-dashboards-alerts` -> 0 problem(s), 0 warning(s).

## Overlap with the mock exam
Avoided the bank's decisions for 4.3.x (group by zone, delta aligner, rate on counter, percentile via builder, PromQL monitored_resource error alone, dashboards as code, pinned filter ignored, playbook, SQL variable, log count metric, absence, forecast, budget email, pricing reduction, Discord relay, Pub/Sub channel setup, Slack private channel, PagerDuty severity/reopen, private endpoint, all the Gemini Cloud Assist setup/access/residency questions) and the SRE-domain fast/slow burn and metrics-scope questions. Q6 combines name mapping + `_bucket`/`le` + `monitored_resource`, which touches gcppcde-4b-mx-promql-monitored-resource and gcppcde-4b-mx-percentile-latency but tests the full PromQL query.

## Facts verified (WebFetch, docs.cloud.google.com, 2026-12-01)
- PromQL mapping: first `/` -> `:`, other special characters -> `_`; distribution `_count`/`_sum`/`_bucket`; `monitored_resource` required when the metric maps to several resource types.
- AlertPolicy combiner: `AND` satisfied even on different resources; `AND_WITH_MATCHING_RESOURCE` requires all conditions on at least one resource.
- Snoozes: stop alert creation and notifications for a period; future start; up to 16 policies; Cloud Scheduler for recurring windows; can't be deleted, kept 13 months.
- Log-based alerting policies: individual entries, counts need log-based metrics, one condition, don't operate on excluded logs, autoclose default 7 days.
- Notification channels: groups must accept mail from `alerting-noreply@google.com`; webhooks public only, basic auth needs a 401 + `WWW-Authenticate` challenge, token auth via query parameter, payload 1.2 by default; Google Chat channel is Preview.
- Disable billing with notifications: budget -> Pub/Sub -> Cloud Run function removes billing account; resources might be deleted; notification delay.
- Pinned filters/variables: pinned filters saved with default values, ignored by widgets that filter the same label; temporary filters session-only; `${var}` vs `${var.value}`.
- Gemini Cloud Assist overview: Preview; Google recommends validating all output.

## Doubts / not verified
- Q6/Q9: the `le` label for `histogram_quantile` isn't named on the PromQL mapping page (standard Prometheus histogram behaviour).
- Q4 option a ("email channels don't use a verification code"): not stated on the page; email channels are not listed as needing verification there (SMS is).
- Q10 option d: the "Monitoring NotificationChannel Editor" role name was not re-fetched.

## Chapter issues (content/gcp-pcde/course/chapters/43-metrics-dashboards-alerts.en.md)
- Webhook row: worth adding that basic auth only works if the endpoint challenges with 401 + `WWW-Authenticate`, and that token auth passes the token as a URL query parameter.
- Snoozes: the chapter mentions them in one word; add that they also stop alert (incident) creation, can be scheduled ahead, cover up to 16 policies, and can't be edited for policies/filters or deleted.
- Combiner `AND` vs `AND_WITH_MATCHING_RESOURCE` is listed without explaining the difference (different resources vs same resource), which is the exam trap.
- Budget automation: the chapter says "automate an action from its Pub/Sub messages"; could name the documented pattern (Cloud Run function removing the billing account, with the data-loss warning).
- 4.3.5: profile says Gemini Cloud Assist investigations "shut down 2026-04-10", chapter says "require a Premium Support contract or account-team access since 2026-04-10"; the fetched overview page has no 2026 availability note, so the two statements should be reconciled.
