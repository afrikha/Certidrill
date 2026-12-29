# G-cisa-13 — questions, second series, domain `operations`, 4.4.4 to 4.4.6 (2026-12-29)

## Result
- 39 `single` questions, English only, `status: draft`, prefix `cisa-x13-`: 13 for each objective. None missing.
- Difficulty: 9 easy, 19 medium, 11 hard (23 / 49 / 28 %). Right answers: a 9, b 10, c 10, d 10. The right option is strictly the longest in 8 questions and strictly the shortest in 8. Stems with their question: 70 words at most, tables not counted.
- `validate.ts` and `content:validate`: 0 problem. `dups.py` at 0.6: no pair with this batch. At 0.25, the closest pairs were compared by meaning.
- Four questions keep a fixed order (`shuffle: false`): a-disk-lost-during-the-copy, a-copy-unreadable-since-the-twelfth, data-that-grow-each-quarter, four-sites-at-45-percent.
- Batch x12 (4.4.1 to 4.4.3) had no file yet when this one ended: compare the two once it is written.

## Same subject as another question, other decision
- a-copy-unreadable-since-the-twelfth, a-copy-window-of-two-hours / 4c-copies-needed-on-friday: there, which copies are needed; here, the effect of a bad copy, and the choice between types of copy.
- a-disk-lost-during-the-copy / the 4.4.2 question on a fire at 18:00 (22 hours lost): there, the transport of the copies; here, the time that a copy takes.
- three-hours-four-times / 4c-two-directors-want-to-be-first: there, an order of priority; here, what separate exercises prove.
- three-hundred-orders-on-sunday / 4c-full-stop-on-a-quiet-sunday: the reverse situation.
- a-reader-that-takes-twelve-days / 4c-eight-days-with-an-empty-room: there, the room is enough; here, what to buy in advance.
- a-new-tool-in-june / 4c-restored-within-six-hours: there, the quality of the test; here, its date.
- eighteen-days-of-orders / 5c-programs-from-a-clean-backup: there, find the sound copy; here, the cost of a copy that mixes programs and data.

## Deduced results
- Recalculated with a script: four-files-asked-for-in-november (dates and retention), four-sites-at-45-percent (90 and 180 %), a-fee-for-each-use (300,000 / 275,000 / 240,000 / 285,000), data-that-grow-each-quarter (6.25, 7.5, 8.75 and 10 hours), four-criteria-after-an-exercise (54 of 60 needed), eighteen-days-of-orders.
- Worked out by hand: a-copy-window-of-two-hours (6 hours against 10 or more), a-disk-lost-during-the-copy (24 + 5), three-hours-four-times (3, 6, 9, 12), courses-on-the-recovery-machines (4, 8 and 9 hours), a-reader-that-takes-twelve-days (10 - 3 = 7).

## Answers that rest on judgement, no page states them (human review)
- two-disks-on-friday: the NCSC page says never to have all backups connected at once; the order of the two steps is our deduction.
- a-tape-that-never-arrived: SP 800-53 supports accountability for media in transport, not this comparison.
- six-operators-in-one-town, insured-for-each-lost-day, two-servers-in-one-room, courses-on-the-recovery-machines: reasoning on facts of the stem; the references support the principle only.
- an-exercise-and-a-real-failure, one-responsible-person-for-each-action, three-hundred-orders-on-sunday, a-new-tool-in-june: the rules of the companies are invented and written in the stems. SP 800-34 says that unplanned maintenance can be used to carry out and document an exercise; the extension to a real failure is ours.
- patient-files-on-rented-machines: SP 800-53 (MP-6) requires sanitization before release for reuse; its application to an exercise is ours.
- fourteen-steps-and-a-plan-of-twelve: the sources ask an exercise to validate the content of the plan, not this case.

## Second answer still close (what decides)
- a-factory-that-never-stops: the manufacturer's copy is a good first step; the proof asked for concerns the factory's own machines.
- three-hours-four-times: a joint exercise is prudent; the times and the two technicians already give the result.
- two-discussions-and-one-silence: a restoration would be useful too; the gap concerned the link between directors and technicians.
- a-level-that-changes-once-a-year: the gap until January remains and could be recorded; the date of 30 September comes first.
- a-contract-to-sign-tomorrow: an exercise also matters, but only once the contract is in force.
- four-sentences-in-a-supplier-report: "four hours" leaves two for the application, which isn't proven either.

## Rule 19
- Usual careful answers (test again, confirm with the owner, a joint exercise, a longer retention, more frequent copies, a review by others) are WRONG options in about 15 questions. About 15 questions offer names, dates, numbers or systems that mean little without the stem.
- I read the options without the stems myself; this isn't an independent measure. Most likely to be guessed: patient-files-on-rented-machines, six-operators-in-one-town, four-sentences-in-a-supplier-report, insured-for-each-lost-day, two-servers-in-one-room.

## Sources
- Read by extracts, with curl's own identity: NIST SP 800-34 Rev. 1, 800-53 Rev. 5 (CP-4, CP-6, CP-7, CP-9; MP-5 and MP-6 cited from their titles and known content, MP-6 located in the text), 800-84, 800-209; NCSC, "Offline backups in an online world"; PostgreSQL 25.2; learn.microsoft.com, three pages (principle only, no product named).
- SP 800-34 dates from 2010 and SP 800-84 from 2006; their pages show no withdrawal.
- isaca.org and the hosts known to refuse were not opened. No site refused access; one guessed NCSC address answered 404 and isn't used.

## Errors found elsewhere
- None in chapter 44 or in the 29 existing questions of these objectives.
