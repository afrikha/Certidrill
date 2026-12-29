# Q-cisa-3b — questions, domain `development`, 3.2.1 to 3.2.5 (2026-12-28)

## Result
- 35 `single` questions, English only, `status: draft`: 7 for each of 3.2.1 to 3.2.5.
- Difficulty: 7 easy, 18 medium, 10 hard. Right answers: a 10, b 8, c 8, d 9. Average stem with its question: about 64 words (easy: about 50).
- `validate.ts` and `content:validate` with the prefix: 0 problem. `dups.py` at 0.6: 0 pair among 288 questions. At 0.25: a few pairs, same words but another decision. Stems compared by meaning with 1a, 1b, 2a, 2b, and with the 37 files of 3a present at the time.
- Four questions keep a fixed order (`shuffle: false`, ascending values): articles-after-the-clean-up, last-hour-to-go-back, staff-who-correct-by-hand, competitor-closed-in-the-same-month.

## Rule 19
- The usual auditor's answers (more tests, assess the risk, report it, take it to the sponsor, second approval, wait for a reply, the cautious changeover) are WRONG options in 12 questions of 35: form-accepts-eleven-boxes, refusals-forced-by-the-supervisor, version-number-on-the-screen, password-in-the-history, component-nobody-had-chosen, names-replaced-by-letters, two-columns-typed-by-hand, fourteen-payslips-differ, register-that-cannot-be-split, supplier-account-until-june, kit-saved-in-january, two-regions-still-on-paper.
- About 18 questions offer names, dates or figures that mean little without the stem.
- I read the options without the stems and rewrote four questions after that. This is not an independent measure: the two blind tests are still to be run. Keys most likely to be guessed: discounts-corrected-payment-refused, names-replaced-by-letters, orders-delivered-twice, test-with-twenty-thousand-files, two-columns-typed-by-hand, component-nobody-had-chosen.

## Second answer still close (what decides)
- last-hour-to-go-back: Sunday 22:00 leaves a reserve; the question asks for the latest time.
- fourteen-payslips-differ: equal results may both be wrong; the plan in the stem makes the third month depend on a difference caused by the new system.
- two-columns-typed-by-hand: other cases with the formulas would add coverage; they don't show what the system calculated.
- register-that-cannot-be-split: rests on "one register in force" and on immediate visibility between offices.
- component-in-four-applications: Archives also uses the function; it has no network.
- competitor-closed-in-the-same-month: supposes comparable regions; the stem says that sales were stable and that the shop is used equally.

## Professional judgement, no page states the answer (human review)
- 3.2.1: refusal of repeated order numbers, reading of the totals, choice of the untested case of a rule. The sources support only integrity between programs and the dependence on rates.
- 3.2.4: strengths of parallel, pilot and phased changeover (already flagged in C-cisa-3): the facts in the stem decide, not a general ranking. The terms "hash total" and "batch total" are not used.
- 3.2.5: moment of the review, running cost against single cost, separation of two causes. SP 800-100 supports only the question "did the investment reach the expected results".

## Sources
- Read by extracts, with curl's own identity: NIST SP 800-53 Rev. 5, 800-100, 800-128 (not cited), 800-204D, 800-218, SP 500-153 (1988); PCAOB AS 1105 and AS 2201; OWASP Input Validation Cheat Sheet; learn.microsoft.com for testing, cutover, data migration, evaluation after a migration and safe deployment (rule 17). Several of these pages describe one product: only the principle is used, and the stems name no product.
- The PCAOB standards are written for audits of financial statements; the principle only is taken.
- Some addresses on learn.microsoft.com that I had guessed answered 404 and are not cited. No site refused access. isaca.org and the refused hosts were not opened.
- Organizations, amounts and dates are invented; sums and times checked.

## Deviations
- None on counts or types.
