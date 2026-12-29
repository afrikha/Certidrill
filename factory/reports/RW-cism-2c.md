# RW-cism-2c — rewrite of the 27 questions of the batch (2026-12-28)

## What changed
- All 27 questions rewritten: stem with one or two deciding facts, four options, explanations. Same ids, file names, objectives, `status: draft`.
- **The situation and the KEY changed in all 27**: the first check of the keys no longer covers them. They need a new human check.
- Each wrong option is a normal professional action or a plausible value; its explanation says when it is right and which fact of the stem rules it out.
- In 14 questions the usual "wise" option is wrong, because the step is done, the owner has decided, or the facts call for something else: board-paper-content, budget-cut-midway, choose-fewer-metrics, control-works-risk-stays, erm-main-benefit, loss-range-for-finance, overdue-action, pressure-on-threshold, register-purpose, retired-system-entry, same-risk-two-responses, sudden-indicator-jump, tolerance-exceeded-now, verify-before-closing.
- Some file names no longer describe the exact case: erm-main-benefit, choose-fewer-metrics, register-purpose, tolerance-exceeded-now (the tolerance is not exceeded), measure-more-often, verify-before-closing (the check is done).

## Controls
- `validate.ts`: 0 problem. Key positions a 7, b 7, c 6, d 7. Key strictly longest in 4 of 27.
- Difficulty 6 / 13 / 8 (easy / medium / hard), as before.
- `dups.py 0.25`: the pairs that contain a question of the batch share a subject, not the same decision. Nearest by meaning: average-hides-exposure and `cism-1b-indicator-average-hides-critical` (choice of the measure for a limit per server, against a separate line for critical systems); pressure-on-threshold and `cism-1b-indicator-early-warning` (who may move a warning, against its calculation); shared-provider-aggregate and `cism-1b-combined-exposure-same-supplier` (which losses add up, against who decides).
- Options read without the stems by the author only; this is not an independent measure. Keys that may still be guessed: average-hides-exposure, entries-as-scenarios, interim-measures, retired-system-entry, warning-below-tolerance.

## Second answer still close
- tolerance-exceeded-now: a message today is excluded by the eight months left, the owner already acting and the report due in three weeks.
- pressure-on-threshold: more frequent tests are excluded by the present pace, which respects the tolerance.
- retired-system-entry: "archive, and add the backups to the list of assets" is excluded because the theft is still possible.
- outdated-register: a review every six months is excluded by the monthly use of the register and by the cause (projects).
- measure-more-often: a daily calculation is excluded by the capacity of the team (two a week).

## Doubts for the human reviewer (judgement, no page states the answer)
- overdue-action, verify-before-closing, loss-range-for-finance: the answer applies a rule given in the stem.
- pressure-on-threshold: NIST separates the leading indicator from the tolerance; that the manager may move the warning alone is a fact of the stem and our reasoning.
- lower-appetite-cascade: the outages add up because the stem says that they never overlap. The equal share is the board's wish, not a method from a source.
- budget-cut-midway, lower-appetite-cascade, different-rating-scales, shared-provider-aggregate and sudden-indicator-jump need a small calculation or a comparison of figures.
- extract-for-owner, warning-below-tolerance: SP 800-39 supports sharing risk information with those affected, not this exact content or recipient.

## Sources
- Opened again and searched, not read whole: IR 8286 Rev. 1, 8286A Rev. 1, 8286C Rev. 1, SP 800-39, 800-37 Rev. 2, 800-30 Rev. 1; the NCSC page on boards was read through a summary tool. References changed where the point tested changed. isaca.org not opened.
