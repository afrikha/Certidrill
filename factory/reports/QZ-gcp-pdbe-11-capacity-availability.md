# QZ-gcp-pdbe-11-capacity-availability — report

File: `content/gcp-pdbe/quizzes/11-capacity-availability.yaml` (10 questions, 8 single, 2 multi; objectives 1.1.1 ×2, 1.1.2 ×2, 1.1.3 ×2, 1.2.1 ×2, 1.2.2 ×2). Check: 0 problem(s), 0 warning(s).

Facts verified on docs.cloud.google.com (2026-12-01): Cloud SQL HA, instance settings (storage type not modifiable; automatic storage increase steps, manual resize before bulk loads), maintenance (timing Any/Week 1/Week 2/Week 5, reschedule limits 28 days for Week 1–2 and 7 days for Week 5, deny periods), read pools, Spanner CPU utilization (65 % / 45 %), Spanner editions and tiered storage, Bigtable performance (14,000 writes/s per SSD node, 90 % CPU and 70 % storage for throughput workloads), Bigtable quotas (5 TB SSD per node), Bigtable routing and writes.

## Doubts
- Spanner tiered storage page carries no launch-stage label; treated as GA (editions page lists it for Enterprise and Enterprise Plus, no Preview mention).
- Q6 asks only for storage cost: the Enterprise edition's compute price is higher than Standard; the stem says storage is the largest bill item.

## Chapter / mock-exam issues found
- Mock question `gcppdbe-1b-sql-maint-timing-staging` answers with a "preview" maintenance timing; the current Cloud SQL maintenance page lists only Any, Week 1, Week 2 and Week 5. Check it.
- Mock question `gcppdbe-2c-spanner-five-nines-configs`: the stem says data can be stored anywhere in the United States and counts a dual-region configuration as correct, but dual-region configurations exist only in Australia, Canada, Germany, India and Japan.
- Chapter 11, maintenance: the docs give Enterprise edition maintenance as 5–10 minutes per instance with connectivity lost "less than 60 seconds on average"; the chapter's "about 30 seconds on average" isn't on the current page.
- Chapter 11, AlloyDB maintenance: the AlloyDB maintenance overview mentions deny periods only in passing (no length or recurrence rules); the chapter's statement wasn't fully confirmed.
- Chapter 11, Bigtable: the quotas page now lists higher per-node limits for SSD clusters with tiered storage (32 TB Enterprise, 64 TB Enterprise Plus, at most 5 TB on SSD); the chapter only gives 5 TB SSD / 16 TB HDD.
- Spanner multi-region 99.999 % SLA: not visible in the part of the configurations page I could fetch (dual-region 99.999 % is); not used in the quiz.
