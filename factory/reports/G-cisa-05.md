# G-cisa-05 — questions, second series, domain `governance`, 2.2.1 to 2.2.5 (2026-12-29)

## Result
- 55 `single` questions, English only, `status: draft`, prefix `cisa-x05-`: 11 per objective. None missing.
- Difficulty: 12 easy, 27 medium, 16 hard (22 / 49 / 29 %). Right answers: a 13, b 15, c 14, d 13. The right option is strictly the longest in 9 questions (16 %) and strictly the shortest in 9.
- `validate.ts --prefix cisa-x05-`: 0 problem. `dups.py cisa 0.6 40`: 0 pair. `dups.py` at 0.25: pairs compared by meaning with the whole bank, including the batches x01 to x04 and x06 as they stood during the work. Other batches of this series were still being written: compare again at the end.
- Seven drafts were dropped because a question of another objective already tested the same decision (3b-competitor-closed-in-the-same-month, 4b-emails-almost-three-years-old, 4b-one-request-in-ten, 4a-four-alerts-before-full, 5c-forty-incidents-and-then-eighteen, 2b-hours-left-for-the-supplier, 5a-fingerprint-reader-with-four-settings), and a few others because they were close to an existing case.

## Rule 19
- The usual careful answers (estimate again, check again, wait, ask for consent, train more) are WRONG options in about 18 questions, because the stem shows that the step is done or decided. Examples: reserve-after-the-move, no-money-for-the-new-system, nine-nights-without-a-backup, three-failures-counted-twice, old-payroll-still-running, five-minutes-instead-of-eight, four-percent-after-three-months, deleted-in-ten-days, notice-without-the-carrier, no-reversal-in-june.
- About 20 questions offer names, amounts or departments that mean nothing without the stem.
- I read the options without the stems myself; this is not an independent measure. Keys most likely to be guessed: twelve-supplier-accounts, two-tools-one-source, laptops-bought-at-the-lowest-price, concluded-by-the-it-director, same-gap-after-the-removal, claims-that-nobody-examines.

## Second answer still close (what decides)
- no-money-for-the-new-system: status "accepted". IR 8286B says that an untreated risk is implicitly accepted; excluded because nobody with the authority has signed, and the risk is above the tolerance.
- cheaper-to-finish: two options say "finish"; only the reason separates them.
- televisions-for-almost-nothing: preventing the error is better than stopping it; the question asks what limits the loss once it has begun.
- four-percent-after-three-months: "too early to judge"; excluded by the first step that the board approved.
- no-reversal-in-june: "June remains uncertain"; excluded by the specialist's confirmation.
- two-restore-tests-a-month: more tests would be better; the stem says that it isn't possible.

## Answers that rest on professional judgement (no page states them)
- 2.2.1: a delayed sale isn't a loss (ticket-site); an insurance condition that isn't met (twelve-supplier-accounts); linked controls can't be multiplied (two-tools). IR 8286A shows event trees, not this error.
- 2.2.2: single shared indicator for two teams (laptops); incidents moved to a lower class (half-as-many); frozen data (five-months-at-3-2-percent); no exception needed when the limit isn't crossed (three-failures).
- 2.2.3: SP 800-100 supports only the cycle select, control, evaluate and the ranking on benefit, cost and risk. Penalty for stopping, dependency between projects, cost moved to another department and refusal of a second stage are professional practice.
- 2.2.4: the content of each law is invented and always given "according to legal counsel". No law, article or legal deadline is cited.
- 2.2.5: before the first loans end, comparing the input data is a usual method; SP 1270 only says that new data may stop matching the training data.
- The rules of the companies (limits, conditions, thresholds) are invented and written in the stems.

## Deduced results (recalculated with a script)
ticket-site 78,000; eight-branches 320,000; one-fire 80,000 a year; two-breakdowns 75,000 / 100,000 / 120,000 / 208,000; twice-as-many-users 0.20 and 0.15; three-failures 9.5 %; cheaper-to-finish 50,000 against 100,000; storage-at-seventy 1,000 more; two-hundred-changed-their-mind 5,800; four-files (dates); contracts-seen-before 80 %; no-reversal 95 %. Computed by hand: one-program, four-duties (17 months), limit-of-ten-percent, before-each-of-five-frauds.

## Sources
- Read by extracts, with curl's own identity: IR 8286 Rev. 1, 8286A Rev. 1, 8286B, 8286C Rev. 1; SP 800-55 Vol. 1, 800-53 Rev. 5, 800-100, 800-122, 1270; CSF 2.0; AI RMF 1.0; PCAOB AS 1105; OWASP Authentication Cheat Sheet. SP 800-35 and AI 600-1: searched only for the points cited. PCAOB AS 1105 is written for audits of financial statements: the principle only is taken.
- IR 8286 and SP 800-55 speak of cybersecurity risk and measures, SP 800-100 of security investments in US agencies: the questions extend the principle to IT.
- isaca.org and the refused hosts were not opened. No site refused access.

## Errors found elsewhere
- None in chapter 22 nor in the 50 stems already written on 2.2.x (their explanations were not read).
