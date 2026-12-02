# QZ-gcp-pcde-51-performance-insights — report

File: `content/gcp-pcde/quizzes/51-performance-insights.yaml` (10 questions, 8 single, 2 multi). Check: 0 problem(s), 0 warning(s).
Objectives: 5.1.1 (q1, q3, q6, q7, q8, q10), 5.1.2 (q2, q4, q5, q9). Mock-exam stems for these objectives were read first. The quiz tests other decisions: Profiler Agent role, Firewall Rules Logging for hit counts, the ACCEPTED insight state, connection-pool saturation, Query Insights with sqlcommenter, the absence-alert window, the IAM recommender with overly permissive firewall insights, and Provisioned Throughput spillover compared with `dedicated`.

## Facts checked (WebFetch, 2026-12-01)
- Profiling Python applications: role `roles/cloudprofiler.agent` for user-created service accounts and Workload Identity.
- Firewall Insights overview: metrics need Firewall Rules Logging, and shadowed-rule insights come from the rules' configuration. Overly permissive insights cover rules with no hits, unused attributes and ranges that are too broad.
- Insights page: categories, states, and the fact that ACCEPTED content is immutable and kept 90 days. Key concepts: etag, recommendation states.
- Query Insights for PostgreSQL: gcloud flags, sqlcommenter tags, no extra charge on Enterprise or Enterprise Plus.
- Agent Platform observability overview: metrics are sampled every 60–120 s and take 180–420 s to become visible.
- Use Provisioned Throughput: spillover by default, `dedicated` returns 429, `shared` bypasses the order.
- SRE book, chapter 6: the four golden signals.

## Doubts / unverified
- q10: the fetched pages don't tie HTTP 429 quota failures under standard pay-as-you-go to shared capacity. That part comes from the chapter's table. The answer relies only on the verified behaviour of spillover compared with `dedicated`.
- The fetched pages don't say whether `google.compute.firewall.Insight` uses the `global` location, as the chapter's gcloud example states.
- The key concepts summary suggested that dismissing a recommendation, or returning it to ACTIVE, may be possible only in the console and not through the API. The chapter (and its gcloud examples) assumes these state changes work through gcloud. Check this before relying on `mark-dismissed` in content.

## Chapter issues
- The Application Monitoring overview names only traffic, latency and error rate as golden signals. The chapter's "golden signals" (four, with saturation) follow the SRE book. That isn't wrong, but the two sources differ.
- The Recommenders page lists the VM and MIG machine type recommenders under the Performance category, and seems to list the unattended project recommender under Security. Chapter 52 lists them under Cost (and Sustainability). Individual recommendations can carry a cost or performance impact, so consider rewording.
