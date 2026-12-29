# G-cisa-12 — CISA, domain `operations`, 4.3.4 and 4.4.1 to 4.4.3, second series (2026-12-29)

## Result
- 52 `single` questions, English only, `status: draft`, prefix `cisa-x12-`: 13 for each of 4.3.4, 4.4.1, 4.4.2 and 4.4.3. None missing.
- Difficulty: 12 easy, 25 medium, 15 hard. Right answers: 13 in each position. The right option is strictly the longest in 6 questions and strictly the shortest in 12. Stems of 70 words at most (tables not counted), 57 on average.
- `validate.ts` and `content:validate`: 0 problem. `dups.py` at 0.6: no pair with this batch. At 0.25, the closest pairs were compared by meaning, also with batches x08 to x11 and x13 as they stood at that moment.
- Seven questions keep a fixed order of options (`shuffle: false`): medium-then-critical-in-june, parts-for-forty-eight-hours, one-server-for-five-departments, calls-payroll-and-invoices, copy-of-noon-that-can-t-be-read, orders-that-keep-arriving, power-back-at-one.
- Five first drafts were replaced, because they were too close to a question of this batch, of x13 or of an older one.

## Same subject as another question, other decision
- forty-patches-on-the-first-day / `cisa-5b-image-corrected-on-monday`, `cisa-5c-ten-old-flaws-each-quarter`: here the model of new servers has never been updated.
- version-4-is-still-there / `cisa-5c-version-number-that-did-not-change`: there a false alarm; here a real flaw. `cisa-4b-forty-deviations-on-one-port` shares words only.
- what-a-four-means / `cisa-x05-four-divisions-four-scales`: same principle (a common scale), in an impact analysis.
- medium-then-critical-in-june / `cisa-4b-four-patches-and-their-limits`: here the rating changes on the way.
- six-hundred-blank-forms, calls-payroll-and-invoices / `cisa-4c-on-paper-until-june`: here a stock of forms, and a limit set by a substitute.
- orders-that-keep-arriving / `cisa-4c-twenty-minutes-for-each-hour`: here new orders go on arriving.
- orders-damaged-from-eight-o-clock / `cisa-4c-damage-at-six-in-the-evening`: there the event; here the measure (detection).
- four-hundred-orders-on-saturday / `cisa-4c-claims-copied-every-hour`, `cisa-4c-enrolment-in-september`: here a loss stated in orders, and a rate that varies.
- copy-of-noon-that-can-t-be-read / `cisa-x13-a-copy-unreadable-since-the-twelfth`: same event; there a chain of partial copies, here the hours lost.
- one-server-for-five-departments / `cisa-4c-loss-that-speeds-up`: here losses added over departments.
- back-tomorrow-without-a-loss / `cisa-4c-four-offers-for-recovery`, `cisa-qz-44-10`: the closest by structure; other figures and another trap.
- prices-typed-each-morning / `cisa-4c-labels-before-parcels`: here how a manual link is found.
- customers-who-now-accept-a-day / `cisa-4c-nine-hours-out-of-ten`, `cisa-x07-two-hours-or-eight`: here an old finding that the business has overtaken.

## Deduced results (sums and dates redone with a script)
- sixty-machines-without-the-patch (97% = 1,940 of 2,000; 60% for the payment servers), medium-then-critical-in-june (17 June), who-returns-on-the-first-day (total 470 with claims first, against 490, 490 and 530), parts-for-forty-eight-hours (28 h), one-server-for-five-departments (2 days), orders-that-keep-arriving (18 h after the failure), four-hundred-orders-on-saturday (30 min), copy-of-noon (11 h), from-six-to-nineteen (9 h and 4 h), power-back-at-one (noon + 5 h = 17:00), customers-who-now-accept-a-day (20 h left for the system).
- By hand: statistics-copied-like-orders (95% of the volume), two-tasks-for-one-person, six-hundred-blank-forms (two days).

## Unverified or limited facts
- Limits, company rules, contracts and ratings are invented and stated in the stems. The pages cited support the principle, not the case.
- corrected-patch-on-day-22 and ranked-by-lost-sales: the legal duties (printed labels, daily control of the water) are data of the stem; no law was checked.
- SP 800-34 Rev. 1 (2010) supports 35 questions: principles only. SP 800-115 (2008), SP 800-128 (2011) and SP 800-184 (2016) are old too.
- IR 8286D deals with the use of impact analyses for cybersecurity risk; it is cited for the principle of consistent criteria.
- payments-refused-by-the-bank: SP 800-34 asks for contacts for connections with other organizations and for tests of external connectivity; registering an address in advance is deduced.

## Answers that rest on judgement (human review)
- trial-of-one-afternoon: installing at once could be defended during an attack; two recent patches stopped servers within the first hour, so a trial of a few hours decides.
- corrected-patch-on-day-22: asking now for an exception is prudent; the corrected patch leaves eight days within the limit.
- thirty-five-identical-exceptions: some companies would keep the exceptions; six years and one same text decide.
- summary-in-place-of-the-plan: the principle comes from a control of SP 800-53 (CP-8) on telecommunications providers, extended here to another supplier.
- from-24-to-48-hours and penalties-after-four-hours: which figure comes first is reasoning on the role of the owner.
- power-back-at-one: a cautious director would leave at once; the reliable forecast and the deadline of noon decide.
- intruders-whose-way-in-is-unknown: a partial restoration in a clean network could be discussed; the stem allows three days on paper.
- port-open-from-nine-to-five: a more frequent comparison would help too; it isn't offered.
- machine-that-is-no-longer-made: moving the programs is another route; the option covers it.

## Rule 19
- Usual answers are wrong options where the stem rules them out: test again, ask for an approval, review more often, ask for an exception, repeat the exercise, wait for the full trial.
- The author alone read the options without the stems; this isn't an independent measure. Keys most likely to be guessed: ranked-by-lost-sales, sixty-machines-without-the-patch, cameras-in-four-factories, half-of-the-staff-at-home, alert-read-at-eight-o-clock.

## Sources
- Read by extracts: NIST SP 800-34 Rev. 1, 800-40 Rev. 4, 800-53 Rev. 5, 800-115, 800-128, 800-184, IR 8286D (update of February 2025; the older page is withdrawn and isn't cited); two Microsoft Learn pages. A product name appears only in titles of references.
- Requests were sent with curl's own identity, except one to `www.ncsc.gov.uk`, sent without any User-Agent by mistake. It answered 200; the page was neither used nor cited.
- No site refused access. isaca.org and the refused hosts were not opened.

## Errors found elsewhere
- None in the questions and chapter sections read.
