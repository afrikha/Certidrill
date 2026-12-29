# Q-cisa-4a — questions, domain `operations`, 4.1.1 to 4.1.5 and 4.2.1 (2026-12-28)

## Result
- 54 `single` questions, English only, `status: draft`: 9 for each of 4.1.1 to 4.1.5 and 4.2.1.
- Difficulty: 11 easy, 27 medium, 16 hard. Right answers: 11 a, 14 b, 15 c, 14 d. The right option is strictly the longest in 13 questions and strictly the shortest in 13. The stem with its question has 55 words on average; one exceeds 72 (four-accounts-for-four-jobs, 75).
- `validate.ts --prefix cisa-4a-` and `content:validate`: 0 problem. `dups.py` at 0.6: 0 pair among the 342 questions. At 0.25: the pairs that concern this batch were read; same subject, another decision. The stems of cisa-3b present at that time were compared too.
- Four questions keep a fixed order of options (`shuffle: false`): three-hundred-drawing-licenses, two-hundred-agreed-hours, order-for-more-storage, and disk-destroyed-on-thursday.

## Rule 19
- The usual auditor's answers (larger sample, more measures, report it, assess the risk, review by a manager, accept in writing) are wrong options in 19 questions: machines-for-busy-days, nine-hundred-containers, repair-program-without-a-log, four-hundred-unused-subscriptions, three-disks-in-the-storeroom, more-addresses-than-devices, three-weeks-for-a-library, laptops-back-from-repair, nine-nights-without-a-copy, records-set-aside-at-night, large-report-at-eleven, twenty-servers-on-a-sales-day, eight-thousand-visitors-on-friday, file-missing-for-three-nights, thirty-orders-at-midnight, after-the-last-exchange, fifteen-transfers-each-evening, forty-invoices-a-month, payments-stopped-halfway.
- In several questions the usual good practice is a wrong option, because a fact excludes it: forty-invoices-a-month (remove the cause), records-set-aside-at-night (later processing), thirty-orders-at-midnight (difference in time), machines-that-last-three-hours (the provider's log), laptops-bought-by-departments (the invoices).
- I read the options without the stems and rewrote 23 questions after that. This is not an independent measure: the target of less than 50 % is not proven. Keys most likely to be guessed: machines-for-busy-days, nine-hundred-containers, repair-program-without-a-log, file-missing-for-three-nights, file-confirmed-then-lost, five-seats-on-a-flight, nine-nights-without-a-copy, invoices-in-a-new-currency.

## Second answer still close (what decides)
- repair-program-without-a-log: removing standing access is common to two options; the program can't write a log.
- twenty-servers-on-a-sales-day: more servers may be needed later; the connections are used up first (20 x 25 = 500).
- forty-invoices-a-month: correcting the screen is the usual answer; the application ends four weeks before the change would be ready.
- records-set-aside-at-night: rests on the difference between "the owner" and "a manager" in the stem.
- file-confirmed-then-lost: confirming after a copy to an archive is defensible in some designs; it would leave the failure unknown to the sales system.
- price-file-in-a-shared-folder: a person who also controls the supplier's separate message could defeat the checksum; the stem gives no such access.
- large-report-at-eleven: tuning the application is not offered; the stem gives a year of growth and available money.

## Professional judgement, no page states the answer (human review)
- Rules internal to the invented companies (moves of a start time, agreement of an owner, revision of an agreement): the stem states them; the sources support only the principle.
- Direction of a test, sources for a population, sum of account numbers as a check (listed as unsupported in C-cisa-3: the question explains the arithmetic and uses no special term).
- Alert for a job that has not ended, on-call duty, longest path of a night: simple reasoning; Microsoft Learn supports the time limit of a step and the jobs that run side by side.
- Level of an alert compared with the time needed to extend a system: arithmetic.

## Sources
- Read by extracts, with curl's own identity: NIST SP 800-53 Rev. 5, 800-34 Rev. 1, 800-40 Rev. 4, 800-47 Rev. 1, 800-88 Rev. 2, 800-125, 800-144, 800-190, SP 500-153; OWASP Database Security (read, not cited) and Multi Tenant Security; PostgreSQL 19 documentation (constraints, ALTER TABLE, locking, serialization failures, archiving); Microsoft Learn (background jobs, scheduler, idempotence, job steps, capacity, reliability, monitoring, performance tests, autoscaling, message settlement, transaction log, concurrency). No product name in the stems, except Linux in twelve-containers-on-one-server.
- SP 800-125 (2011), SP 800-144 (2011), SP 800-190 (2017), SP 800-34 Rev. 1 (2010) and SP 500-153 (1988) are old: principles only.
- isaca.org and the refused hosts were not opened. No site refused access. One guessed NIST address of SP 500-153 and three guessed Learn addresses answered 404.
- All organizations, dates and amounts are invented; sums and dates checked.

## Deviations
- None on counts or types.
