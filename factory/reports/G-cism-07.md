# G-cism-07 — questions, second series, domain `risk`, 2.3.3 to 2.3.5 (2026-12-29)

## Result
- 42 `single` questions, English only, `status: draft`, prefix `cism-x07-`: 14 per objective. None missing.
- Difficulty: 9 easy, 21 medium, 12 hard (21 / 50 / 29 %). Right answers: a 10, b 11, c 11, d 10. The right option is strictly the longest in 9 questions (21 %) and strictly the shortest in 7.
- `validate.ts --prefix cism-x07-`: 0 problem. `dups.py cism 0.6 40`: 0 pair. Pairs at 0.25 compared by meaning with the bank, including the batches x01 to x06 as they stood; the 1.1.x, 3.x and 4.x questions of these batches were compared by `dups.py` only. Batches x08 and later did not exist yet: compare again at the end.
- Three stems have 71 to 73 words without their lists (twelve-of-fourteen-sites, ten-years-without-a-loss, still-red-in-september).
- Eight drafts were replaced because another batch already tests the decision: a control opened later against income (x06), a director who wants a talk before the meeting (x03), a red threshold equal to the board's limit (x03), a control worth its cost only for the whole group (x02, x06), one event with its causes in one line (x04), scanner results as risk lines (x05), slack in a schedule (x02), priorities that nobody passes on (x02).

## Nearest pairs left
- the-gateway-in-two-places / `cism-qz-23-09`: an action or a control that supports another risk (which action to change, against who pays for the alert).
- project-that-carried-the-treatment / x06 on the archives (2.3.2): a cancelled project leaves a risk without treatment (who chooses again, against which cost is now justified).
- passport-copies-destroyed / `cism-2c-retired-system-entry`: the reverse situation, nothing is left. brewery-shop-reopens is the third moment.
- four-crossings-this-morning / `cism-2c-tolerance-exceeded-now`: limit passed, against limit not yet passed.
- which-limit-comes-first / `cism-1b-indicator-early-warning`: ranking of four risks, against the calculation of one threshold.

## Rule 19
- The usual careful answer (assess again, test again, wait for more data, inform the board, train) is WRONG in about 15 questions, for example still-red-in-september, nine-thefts-instead-of-three, sixth-of-five, medium-was-the-target, orders-by-telephone, fewer-risks-since-the-bonus, nine-hotels-one-solution, average-of-four-risks.
- About 16 questions offer names, dates or amounts that mean nothing without the stem.
- I read the options without the stems myself; this is not an independent measure. Keys most likely to be guessed: project-that-carried-the-treatment, brewery-shop-reopens, passport-copies-destroyed, two-tools-until-march, sales-department-divided, fewer-risks-since-the-bonus.

## Second answer still close (what decides)
- project-that-carried-the-treatment: "the board has accepted the risk" is excluded because the board wasn't told about the tool.
- backups-at-a-provider: "record the access as accepted" is excluded because nobody has examined it. Encryption may be the right response later.
- brewery-shop-reopens: a new entry linked to the old one would be defensible elsewhere; the stem says that the register keeps one entry per risk, with its history.
- still-red-in-september: "too early to judge" is excluded by four months at one theft instead of five, with a stable number of customers.
- nine-hotels-one-solution: a joint study is excluded because the same software already has a check that works.
- sixth-of-five: the request for next year is needed too; the committee asks for a smaller loss in the meantime.

## Answers that rest on professional judgement (no page states them)
- subscription-ends-after-a-year (IR 8286B supports the full life-cycle cost, not this field of the plan), finished-says-the-it-manager (IR 8286B: describe the response by its outcome), sales-department-divided, two-meetings-before-the-control, two-tools-until-march, sixth-terminal-at-zero, green-since-the-spring, sixth-of-five.
- four-crossings-this-morning follows IR 8286C Rev. 1: values past the tolerance are reported between two reports, early warnings in the normal report.
- marketing-moves-in-with-payroll: SP 800-39, appendix F, says that a unit should not transfer a risk to another without its informed consent. It is written for decentralized governance.
- average-of-four-risks: expected values add up even when events are linked. This is a mathematical fact, not a sentence of the reference.
- one-team-four-actions: the rule "reduction per month of work" is ours; the result was checked on all the orders.
- All companies, figures, limits and internal rules are invented.

## Deduced results (recalculated with a script)
one-team-four-actions (24 orders), two-failures-make-a-fraud (0.20 / 0.30 / 0.20 / 0.24 %), counter-that-starts-again-in-january (3), still-red-in-september (60, 44 in September, 24 in February), which-limit-comes-first (margins 0, 1, 4, 3 months), fraud-up-by-a-fifth (0.08 then 0.06 %), average-of-four-risks (700,000), flooded-last-year (64 % over 20 years), a-report-less-than-a-month-old (31 May to 7 June).

## Not tested
- Restricted access to the risk register (chapter 23): the sources opened don't state it directly.

## Sources
- Read by extracts, with curl's own identity: IR 8286 Rev. 1, 8286A Rev. 1, 8286B (update 1), 8286C Rev. 1; SP 800-39, 800-30 Rev. 1, 800-55 Vol. 1; the NCSC page on engaging with boards. SP 800-30 supports a likelihood stated for a period and one event that uses several weaknesses, not the multiplication in two-failures-make-a-fraud, which is ordinary probability. References point to the landing pages; the point is in the PDF.
- isaca.org and the refused hosts were not opened. No site refused access.

## Errors found elsewhere
- None in chapter 23 nor in the 33 stems already written on 2.3.3 to 2.3.5 (their explanations were not read).
