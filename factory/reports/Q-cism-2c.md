# Q-cism-2c — questions, CISM, domain `risk` (2026-12-28)

## Result
- 27 single questions in `content/cism/questions/risk/cism-2c-*.yaml`, English only, draft: 9 each for 2.3.3, 2.3.4 and 2.3.5.
- Difficulty: 6 easy, 13 medium, 8 hard. Correct answers: a 6, b 7, c 7, d 7. The correct option is the longest in 8 questions out of 27.
- `factory/validate.ts --prefix cism-2c-`: 27 files, 0 problem.
- `dups.py cism 0.6 40`: 27 questions, 0 close pair. **The bank held only this batch**: `content/cism/questions/` did not exist when I started. Run it again when 1a to 4d are written, especially against 2b (2.3.1, 2.3.2: acceptance, owners, escalation) and 1a/1b (1.3.3, 1.3.4: indicators, board reporting).

## Sources read (extracts by search, not whole documents)
IR 8286 Rev. 1, 8286A Rev. 1, 8286C Rev. 1; SP 800-39, 800-37 Rev. 2, 800-30 Rev. 1, 800-137; NCSC "Engaging with Boards". References point to the csrc.nist.gov landing pages, whose PDF was opened; the point tested is in the PDF, not on the landing page. No refused host was tried and isaca.org was not opened.

## Professional judgement, for the human reviewer
The principle has a source; the choice of the FIRST or NEXT action is our reasoning:
- `overdue-action`: ask the person responsible before escalating (the stem gives the procedure).
- `budget-cut-midway`: inform the risk owner before the board.
- `pressure-on-threshold`: the owner of a risk cannot move a tolerance set by the executive committee.
- `sudden-indicator-jump`: confirm the value before alerting the owners. `tolerance-exceeded-now` is the counterpart: the value is confirmed, so inform at once.
- `outdated-register`: owners reassess before the committee sets priorities.
- `lower-appetite-cascade`: update tolerances and compare before launching controls.
- `extract-for-owner`: communication suited to the reader; the sources support useful and consistent communication, not this exact format.

## Doubts
- "Leading" and "lagging" follow IR 8286C Rev. 1: before and after the tolerance is passed. The terms appear only in explanations.
- All figures and situations are invented.
- The restricted distribution of the register (chapter 23) was not tested: no source opened states it directly.

## Deviations
None.
