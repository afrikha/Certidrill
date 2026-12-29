# RW-cism-4d — rewrite of the 36 questions (2026-12-28)

## What changed
- All 36 questions rewritten: deciding facts in the stem, four options, explanations. Ids, file names, objectives, type and `status: draft` kept.
- In almost every question the situation and the KEY are new (the former answer is often already done in the stem). The first check of the keys no longer covers them: they need a new human check. Some ids describe the former situation (`announced-date-now-wrong`, `cause-still-unknown`, `health-details-copied`, `provider-says-nothing-to-do`).
- Usual "wise" sentence as a wrong option (17): `action-too-expensive`, `announced-date-now-wrong`, `cause-still-unknown`, `customer-lists-copied-on-purpose`, `customers-in-twelve-countries`, `decision-maker-on-flight`, `encrypted-laptop-no-notice`, `friend-in-the-police`, `health-details-copied`, `investigator-asks-two-weeks`, `journalist-direct-number`, `linked-partner-contract`, `one-alert-forty-thousand`, `provider-says-nothing-to-do`, `reports-after-containment`, `shortcut-known-by-one`, `stolen-files-not-published`.

## Controls
- `validate.ts` and `content:validate`: 36 files, 0 problem. Difficulty 8 / 17 / 11 (easy / medium / hard). Keys 9 / 9 / 9 / 9. Key strictly longest in 11 of 36, strictly shortest in 9.
- `dups.py 0.25`: 8 pairs contain a question of the batch, one of them inside it; compared by meaning, none has the same decision. Closest by subject: `encrypted-laptop-no-notice` / `cism-4c-lost-encrypted-laptop` (send the prepared notice / supply the evidence). Batch 4c was compared as it stood on this date, before its own rewrite.
- About ten stems have 70 to 74 words, above the usual limit.
- Options reread without the stems by the author only; the two independent tests remain to be run. Possibly still guessed more often than by chance: `caller-check-training-done`, `figure-ready-after-deadline`, `nine-hundred-trainings`, `no-data-affected-first-day`, `nothing-new-at-four`.

## Second answer still close
- `announced-date-now-wrong`: warning the president at once is the usual rule. It loses only because of the president's own rule and because the test ends before the update and the letter. **To be checked first.**
- `later-restoration-orders` is the opposite case (tell now, unconfirmed): the workaround needs two hours.
- `one-alert-forty-thousand`: a password reset could be added; it doesn't replace the notice due today.
- `reports-after-containment`: a slower pace is excluded by the decisions taken twice a day this week.
- `twenty-two-small-incidents`: the false emails are the largest group, but the filter stopped them.

## Doubts for the human reviewer (judgement, no page states the answer)
- `process-owner-suspected`: going to the audit committee when the owner and the chief executive may both be involved.
- `friend-in-the-police`: the exception for a threat to people is a fact of the case, not a rule taken from a source.
- `figure-ready-after-deadline`, `investigator-asks-two-weeks`, `encrypted-laptop-no-notice`: the legal rules are opinions of counsel in the stem; no law is named.
- `journalist-direct-number`: the manager as deputy spokesperson is a fact of the case.
- `three-versions-of-facts`, `software-named-in-draft`: the NCSC supports the principle, not the exact choice.

## Sources
- Opened again and searched, not read whole: SP 800-61 Rev. 3, 800-184, 800-55 Vol. 1, IR 8286 Rev. 1; NCSC pages on communications, response processes, board planning, culture principles 2 and 5. NIST references point to the csrc.nist.gov page; the text was read in the PDF.
- Reference added: culture principle 5 (`caller-check-training-done`). isaca.org was not opened, and no site refused access.
