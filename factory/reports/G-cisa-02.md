# G-cisa-02 — questions, second series, domain `auditing`, 1.2.2 to 1.2.4 and 1.3.1 (2026-12-29)

## Result
- 52 `single` questions, English only, `status: draft`, prefix `cisa-x02-`: 13 for each of 1.2.2, 1.2.3, 1.2.4 and 1.3.1. None missing.
- Difficulty: 12 easy, 25 medium, 15 hard. Right answers: 13 in each position. The right option is strictly the longest in 11 questions and strictly the shortest in 6. Average stem with its question: 61 words; one reaches 71 (promise-in-a-separate-letter).
- `validate.ts --prefix cisa-x02-`: 0 problem. `dups.py` at 0.6: 0 pair. At 0.25, the pairs were compared by meaning.
- Three questions keep a fixed order of options (`shuffle: false`, ascending values): days-that-remain-for-tests, transfers-until-half-past-four, eight-thousand-a-day.

## Same subject as another question, other decision
- sales-below-the-forecast / `cisa-1a-contract-lowers-the-threshold`: the limit falls in both; here the tests left out amounts that now matter, there they already covered them.
- second-control-over-refunds / `cisa-1a-approval-control-fails`: here another control covers the risk, there none does.
- approved-by-the-author-at-weekends / `cisa-1b-approvals-by-a-trainee`: design here, operation there.
- negative-amounts-since-may / `cisa-1b-limits-kept-in-a-table` and `cisa-qz-12-05`: here the program and its settings are the same, but the data have changed.
- the-month-that-staff-expect / `cisa-1a-process-moved-since-last-year`: the reverse situation.
- Three questions were replaced, because batches x01 and x03, written at the same time, test the same decision (`cisa-x01-site-that-can-be-left-out`, `cisa-x03-a-clean-comparison-of-payments`, `cisa-x03-one-sample-for-two-tests`). Batch x03 was read as it stood then (49 questions), and batch x01 for 1.1.3, 1.1.4 and 1.2.1 only.
- eight-thousand-a-day / `cisa-x04-ten-days-to-recall-a-transfer`: both ask for an interval between two checks; the limit is a loss here, a time to recall there. To be read by a person.

## Rule 19
- The usual auditor's answers (more tests, understand the process first, ask the owner, report it) are wrong options in about 20 questions: 840-small-payments, three-controls-one-risk, seven-of-the-first-fifteen, paper-claims-destroyed, entries-that-disappear-on-friday, the-month-that-staff-expect, same-limit-in-sixty-branches, among others.
- About 20 questions offer names, dates, areas or numbers that mean little without the stem.
- The author alone read the options without the stems; this isn't an independent measure. Keys most likely to be guessed: one-page-in-another-font, reply-sent-to-the-finance-manager, scan-that-missed-two-networks, list-of-large-payments, two-other-paths, customers-who-sign-without-checking.

## Second answer still close (what decides) — for the human reviewer
- 840-small-payments: a cautious auditor would still sample; the unexamined total (100,000) is half of the amount that matters, and only an excess is looked for.
- last-test-of-the-program: testing each calculation twice is prudent; it doesn't replace the result on program changes.
- entries-that-disappear-on-friday: understanding the process normally comes first; the date of Friday decides.
- tests-made-by-others: the trainees have no interest in the result; they have never tested a control, and AS 2201 asks for competence as well.
- first-quarterly-review: postponing is right for a question about operation; the board asks about the design this month.
- twelve-departures-fifteen-closures: many auditors would start from the personnel list; the log can't be edited, and both sources were reliable.

## Answers that rest on judgement, without a page that states them
- "Compensating" and "corrective" as names of control types: AS 2201 defines preventive and detective only, and speaks of compensating and alternative controls.
- days-that-remain-for-tests, announcement-to-complete, one-test-too-many: general planning practice; AS 2101 supports the principle only.
- entries-that-disappear-on-friday: SP 800-53 AU-11 supports the retention period, not the order of the planning steps.
- damage-noticed-after-forty-days: our reasoning on SI-7 and CP-9.
- The PCAOB standards are written for audits of financial statements; the explanations take the principle.

## Deduced results
- Recalculated with a script: days-that-remain-for-tests (3 weeks x 4 days = 12; 45 / 12 = 3.75, so 4), eight-thousand-a-day (5 x 8,000 = 40,000; 10 x 8,000 = 80,000), sales-below-the-forecast (1% of 8 million = 80,000), three-errors-in-the-stock (75,000), 840-small-payments (9.1 - 9.0 million = 100,000), limit-for-each-of-five-branches (5 x 60,000 = 300,000), policy-changed-on-1-july (4, 4, 3 and 1 days).

## Sources
- Read by extracts, with curl's own identity: PCAOB AS 1101, 1105, 1201, 2101, 2105, 2110, 2201, 2301, 2305, 2310, 2401, 2601, 2605; NIST SP 800-53 Rev. 5 and SP 800-53A Rev. 5.
- No site refused access. isaca.org and the refused hosts were not opened.

## Errors found elsewhere
- None in the questions and chapter sections read.
