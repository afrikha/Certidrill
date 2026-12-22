# QZ-encc-46-application-policies (2026-12-22)

10 questions, objective 4.3.3. Check: `0 problem(s), 0 warning(s)`. Types: single 7, ordering 1, multi 1, dragdrop 1. The correct option is the longest in 2 of 7 `single`.

Pages read on 2026-12-22 with WebFetch, one per message (summaries with short quotes): `AAR/app-aware-routing.html`, `AAR/configure-the-monitoring-of-data-plane-tunnel-performance.html`, `config-centralized-policies.html` (policies guide 26.x), `forwarding-qos.html`, the policy sequence page (policy groups guide 26.x), the command reference `config-cmd.html` (up to character 100,000). No access was refused.

## Doubts

- 04: the page on tunnel performance describes the BFD Hello packets of the tunnels. That the path behind the cloud router isn't measured follows from it and is written in the chapter.
- 06: the order is the one of the workflow for SD-WAN Manager with device templates on `forwarding-qos.html`.
- 08: that each policy acts on the sending router comes from the chapter; the AAR page confirms that only the traffic from the service side to the tunnels is affected.
- 09: the bucket values are invented. The rule (mean of the six buckets) is on the monitoring page, for loss and latency. That page doesn't explain jitter, so the SLA class of the question has none.
- 10: the policies are summarized in a table and were not run. `nat fallback`, `restrict` and `strict` follow the command reference and the AAR page.
- Avoided: a local color of the data policy combined with `strict` when only another color meets the SLA class. The AAR page says that the strict action is kept, but doesn't describe this case.

## Chapter to complete / correct

Chapter `46-application-policies`.

- "With the default values, a poll interval of 10 minutes and a multiplier of 6, a slow degradation takes 10 to 60 minutes to move the traffic." The monitoring page says that with the defaults application-aware routing acts every 60 minutes ("These default values take action only every hour"). Reread and align: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/policies/policies-configuration-guide/AAR/configure-the-monitoring-of-data-plane-tunnel-performance.html. No question depends on the reaction time.
- To add on the same page: the decision uses the mean of all the buckets, so a recent loss is averaged with older values (question 09).
- "AAR selects a tunnel among those that routing allows … AAR does not move the traffic to the data center because the tunnels to Cloud1 are slow": not found in the pages read. Cite a source or soften it. Not tested.
