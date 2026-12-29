# G-cism-15 — second series, domain `incident`, 4.1.5 and 4.2.1 to 4.2.3 (2026-12-29)

## Result
- 56 `single` questions, prefix `cism-x15-`, English only, `status: draft`: 14 for each objective. None missing.
- Difficulty: 11 easy, 28 medium, 17 hard (20 / 50 / 30 %). Right answers: 14 for each position. The right option is strictly the longest in 7 questions and strictly the shortest in 7.
- `validate.ts --prefix cism-x15-`: 0 problem. `dups.py` at 0.6: no pair. The pairs at 0.25 were compared by meaning, also with the batches x01 to x14 present at the end. Batch x16 (4.2.4 and 4.2.5) didn't exist yet: compare again once it is written.
- Thirteen questions keep a fixed order of options (`shuffle: false`): dates, durations and amounts in ascending order.

## Closest pairs kept (same subject, other decision)
- `objective-without-a-reason` / `cism-4b-rto-missed-in-test`: the objective has no business reason, so it changes; there, the owner maintains it, so the recovery changes.
- `objective-without-a-reason`, `data-loss-in-the-sum` / `cism-4b-rto-from-mtd`: same relation between the time limits. Here, which objective to set, and which term doesn't belong in the calculation.
- `limit-out-of-reach-until-june` / `cism-4b-supplier-slower-than-need`: the gap is planned and accepted by the authority; there, it is refused.
- `forty-copies-in-one-night` / `cism-4b-replica-and-ransomware`: rule by number against rule by time; there, the length of the retention.
- `one-disaster-in-ten-years`, `one-failure-every-two-years`: two cost comparisons on 4.2.3, fees of a contract and balance with the loss.
- `who-will-be-there-in-august` / `cism-4a-order-of-tabletops`: people chosen from the objective; there, the group without any exercise.

## Deduced results (recalculated with a script)
`a-date-for-the-exercise` (weekdays, six weeks, last working days), `labels-for-one-day` (28 hours), `same-loss-twice` (105,000), `customers-who-come-back` (35,000), `seats-on-the-second-day` (20), `time-to-replace-a-supplier`, `one-team-four-systems` (2, 5, 9, 14 hours), `from-eleven-at-night` (11 hours), `copies-after-the-intruder` (6.5 hours), `largest-database-in-time` (1,000 GB), `data-loss-in-the-sum` (18 hours), `eight-hours-of-a-contract` (Monday 15:00, 70 hours), `four-hours-in-december-only` (60,000), `where-money-can-be-saved`, `full-copy-on-sunday` (10; 7; 5.5; 5; 4 hours), `one-disaster-in-ten-years` (500, 360, 370, 330 thousand), `one-failure-every-two-years` (205, 110, 180, 460 thousand). By hand: `sales-have-doubled`, `objective-without-a-reason`.

## Answers that rest on judgement (the source supports the principle only)
- `real-alert-during-the-game`: the rule for stopping the game is a fact of the stem. The sources don't describe a real alert during an exercise.
- `scenario-known-in-advance`: that the leak changes nothing is our reasoning (same steps, locked tools).
- `which-objective-was-shown`, `before-the-hands-on-exercise`, `on-the-real-switches`, `what-one-hour-can-teach`, `who-will-be-there-in-august`: SP 800-84 supports the choice of people and criteria from the objective, not these exact decisions.
- `a-loss-that-closes-the-firm`: SP 800-34 lets the organization choose its scale; the share of the reserves is ours.
- `ratings-lowered-in-april`: an explanation deduced from dates, not a proof. The stem asks for the best explanation.
- `slow-but-not-stopped`: IR 8286D speaks of "loss or degradation"; the rest is ours.
- `from-eleven-at-night`: the objective is counted as unavailability of the system (SP 800-34), from the failure to the return of the system. Some organizations count from the declaration of the disaster: a person could reread it.
- `two-regions-one-account`: no page opened describes the suspension of an account after a dispute. The NCSC page supports only the principle that the customer must keep access.
- `eight-hours-of-a-contract`: the way of counting is written in the stem; no source.
- All organizations, figures, contracts and licenses are invented.

## Second answer still close (what decides)
- `sixty-days-without-a-catalog`: a cold site is common advice; 45 days of margin and the lowest cost exclude it.
- `three-approvals-three-delays`: an earlier file is excluded because each file is written after the previous exercise.
- `limit-out-of-reach-until-june`: some would record 20 hours as an interim objective; the need hasn't changed.
- `ready-site-without-staff`: beds at the site are excluded by a storm without warning.
- `closed-for-five-weeks`: an alert to someone on duty would be as good, so it isn't an option.

## Rule 19
- I read the options without the stems myself: about 27 of 56 answers could be guessed (48 %). This isn't an independent measure.
- Most likely to be guessed: `message-that-looked-real`, `a-question-for-a-tabletop`, `on-the-real-switches`, `change-during-the-project`, `who-receives-the-results`, `data-that-exists-nowhere-else`, `forty-copies-in-one-night`, `two-regions-one-account`, `which-copy-will-be-left`.
- Right answers that look less good than the others: `scenario-known-in-advance`, `real-alert-during-the-game`, `sixty-days-without-a-catalog`, `objective-without-a-reason`, `eight-power-cuts`, `two-hours-on-the-scenario`.

## Sources
- Read by extracts, with curl's own identity: SP 800-34 Rev. 1 (3.2 to 3.4, 5.1.2), SP 800-84 (sections 2 to 5), IR 8286D (dependencies, loss and degradation), the NCSC pages on creating exercises, on ransomware-resistant cloud backups and on offline backups, two pages of learn.microsoft.com (recovery objectives, disaster recovery).
- SP 800-34 (2010) and SP 800-84 (2006) are old, but not marked as withdrawn on their pages.
- The PDF of SP 800-53 Rev. 5 didn't download; it isn't cited. isaca.org and the refused hosts weren't opened. No site refused access.

## Errors found elsewhere
None.
