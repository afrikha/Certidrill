# G-cisa-08 — questions, domain `development`, 3.2.2 to 3.2.5 (2026-12-29)

## Result
- 44 `single` questions, English only, `status: draft`: 11 for each of 3.2.2, 3.2.3, 3.2.4 and 3.2.5. None missing.
- Difficulty: 9 easy (20 %), 24 medium (55 %), 11 hard (25 %). Right answers: 11 for each position. The right answer is the longest option in 8 questions of 44.
- `validate.ts` and `content:validate` with the prefix: 0 problem. `dups.py` at 0.6: no pair of this batch. At 0.25: the pairs down to about 0.30 were read, same words but another decision; the lower ones were not read one by one.
- Three questions keep a fixed order (`shuffle: false`, ascending values or days): twenty-extra-staff-until-june, orders-typed-again-after-a-return, claims-still-open-after-three-months.
- Each stem has 70 words or fewer, question included, tables and lists not counted.

## Compared by meaning
The bank (1,158 questions with the quizzes at the time) was read for 3.1.5, 3.2.1 and 2.2.3 too, and searched by keyword for the rest. Ideas dropped because the decision exists: code changed after its approval, search for installations outside the pipeline, differences explained by rounding, sales counted on another day, benefits without a starting value, old system still running, saving counted twice, independence of the reviewer. Closest pairs kept:
- expected-results-taken-from-the-program / 3b two-columns-typed-by-hand: there, results typed without a trace; here, expected results copied from the program.
- orders-typed-again-after-a-return / 3b last-hour-to-go-back: there, hours of technical work; here, the volume of orders to type again.
- calls-that-will-be-erased / 2b errors-never-measured: there, another source after the loss; here, the record to save before the launch.
- twenty-extra-staff-until-june / qz-32-05: there, the season; here, staff that the business case doesn't provide for.

## Deduced results (checked with a script)
- fewer-new-defects-each-week (rate of 10 %), dates-read-with-the-month-first, orders-typed-again-after-a-return (4,800 / 1,100; 4 May 2026 is a Monday), one-temporary-link-at-a-time (links counted for the 24 orders), twenty-extra-staff-until-june (6.3), payments-without-an-order (1.2 million), function-that-would-cost-more (60,000 against 70,000), claims-still-open-after-three-months (15.4 days as a minimum).

## Answers that rest on judgement (no page states them; human review)
- 3.2.2: one-developer-in-the-firm (compensating control), do-the-reviews-find-errors (errors found in review against later ones; SP 800-55 supports only the difference between implementation and effectiveness), version-4-built-again (the SSDF asks for the archive of the necessary files; that this includes the build tools is our reading).
- 3.2.3: orders-without-a-known-customer (links kept between tables), forty-users-free-for-two-weeks (order of the levels), severity-lowered-the-day-before (rule given in the stem).
- 3.2.4: two-systems-that-pay-suppliers, sales-deducted-from-the-stock-twice, one-temporary-link-at-a-time, shop-chosen-for-the-pilot. The strengths of parallel, phased and pilot changeover are flagged as unsourced in C-cisa-3; the facts of the stem decide, not a general ranking.
- 3.2.5: function-that-would-cost-more, twenty-extra-staff-until-june, three-times-as-many-frauds-found, second-phase-to-be-signed-in-may.

## Second answer still close (what decides)
- signature-on-a-harmful-package: a log or a stronger sign-in would help too; the sign-in isn't offered, and a log finds without preventing.
- same-function-in-four-programs: a course treats the origin; the question asks for the next step, and three copies are in use.
- rehearsals-by-the-suppliers-expert: a longer night would add a margin; the duration for the new team is unknown.
- three-times-as-many-frauds-found: next year's figure would be comparable, but says nothing about the situation before.
- customers-aged-exactly-65: a review by another developer would also work; it isn't offered.

## Rule 19
- Usual auditor's answers (scan again, larger sample, find the cause, second signature, owner's approval, invented data, log, wait and measure again) are WRONG options in more than a third of the questions.
- I read the options without the stems myself; this isn't an independent measure. Keys most likely to be guessed: differences-signed-each-month, signature-after-a-demonstration, one-developer-in-the-firm, orders-typed-in-the-old-system.

## Sources
- Read by extracts with curl's own identity: NIST SP 800-53 Rev. 5 (CM-3, CM-4, SA-3, SA-10, SA-11, SA-22), SP 800-204D, SP 800-218, SP 800-55 Vol. 1, IR 8397; OWASP Software Supply Chain Security Cheat Sheet; PCAOB AS 1105; learn.microsoft.com on testing, go-live, cutover, data migration, evaluation and safe deployment (rule 17; no product is named in the questions).
- `nvlpubs.nist.gov` answered 504 for SP 500-153 (one try): not read and not cited. No site refused access. isaca.org and the refused hosts were not opened.
- Organizations, amounts and dates are invented.

## Errors found elsewhere
- None in chapter 32 or in the existing questions of these objectives.
