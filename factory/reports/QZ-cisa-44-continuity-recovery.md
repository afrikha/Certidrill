# QZ-cisa-44-continuity-recovery — end-of-chapter quiz (2026-12-28)

## Result
- 10 `single` questions, English only, `status: draft`. Objectives: 4.4.1 (01, 08), 4.4.2 (04), 4.4.3 (03, 07), 4.4.4 (02), 4.4.5 (05, 10), 4.4.6 (06, 09). Difficulty: 1, 1, 2, 2, 2, then 3 five times. Right answers: a 2, b 3, c 3, d 2. Question 04 keeps a fixed order (`shuffle: false`, ascending values).
- `check-quiz.ts`: 0 problem, 0 warning. Stems: 70 words at most, question included.
- Compared with the CISA bank and the other quizzes by the method of `dups.py`. Closest: 07 / nine-changes-out-of-fourteen (0.46: there, changes not made at the recovery site; here, a dependency restored too late), 03 / five-hours-to-find-the-director (0.39: there, no deputy; here, conditions that leave out the event), 06 / nine-hours-out-of-ten (0.35: there, plan against limit; here, tasks that run together).
- By meaning: 10 is near twenty-minutes-for-each-hour (retyping after a failure; here it depends on the interval between copies, and a price decides). 07 is near labels-before-parcels and key-in-the-main-building (hidden dependency; here it is known and the order must change). 05 is near rooms-rented-to-twelve-companies (shared capacity; there, find the event; here, the remedy).

## Rule 19
- Usual auditor's answers are wrong options in 05 (repeat the exercise), 07 (a more demanding exercise), 08 (likelihood, further approval) and 09 (keep open, ask for a second exercise).
- 01, 02, 04, 06 and 10 offer statements, comparisons, durations or prices that mean little without the stem.
- I read the options without the stems myself; this isn't an independent measure, and the two blind tests are still to be run. Most likely to be guessed: 07, 08 and 05.

## Second answer still close (what decides)
- 05: a busier exercise has some value; excluded because the contract already shows that machines aren't promised.
- 07: stopping the main site would give stronger proof later; excluded because the dependency is known and the plan would fail as it stands.
- 08: two separate computer centers would also reduce the risk; not offered, because the question is about the analysis.
- 09: a new action on the contract; excluded because the contract already sets the limit and the exercises.
- 10: the restoration in three hours also meets the limit; excluded by its cost.

## Professional judgement, no page states the answer (human review)
- 08: two limits that each suppose the other service works. SP 800-34 supports the interdependencies, not this case.
- 09: closing an action when another measure has solved the problem. SP 800-84 supports action items after an exercise, not the closure.
- 06: the longest of the tasks done together sets the time. The page cited says only that some steps can run in parallel.
- 02: SP 800-209 supports an inventory of data and backup sets; the comparison with the planned copies comes from the chapter.
- 04 and 10: the sums are ours. SP 800-34 supports the recovery point and the reprocessing time added to the recovery time.
- Points flagged in `C-cisa-4.md` for this chapter (definitions of the parallel and full interruption tests, the observer's role, the most serious break in the chain) and the doubts of `Q-cisa-4c.md` aren't used.

## Sources
- Read by extracts, with curl's own identity instead of WebFetch: NIST SP 800-34 Rev. 1, 800-84, 800-209; two pages of learn.microsoft.com (capacity reservation, disaster recovery; rule 17). These two describe a product; the stems and explanations name none. The pages of the three NIST publications show no withdrawal.
- isaca.org and the refused hosts were not opened. No site refused access.
- Organizations, amounts and dates are invented; sums checked.

## Chapter and bank
- No error found in chapter 44 or in the 48 mock-exam questions of 4.4.1 to 4.4.6.
