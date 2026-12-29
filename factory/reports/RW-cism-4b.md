# RW-cism-4b — rewrite of the 45 questions (2026-12-28)

## What changed
- All 45 questions rewritten: deciding facts in the stem, four options, explanations. Ids, file names, objectives, type and `status: draft` kept.
- In most questions the situation and therefore the KEY changed. The first check of the keys no longer covers them: they need a new human check. Some ids describe the former situation (`rebuild-before-all-clear`, `backups-never-restored`, `plan-only-on-intranet`).
- Usual "wise" sentence as a wrong option (17): `acquired-training-business`, `application-moved-to-provider`, `bia-before-solution`, `bia-everything-critical`, `bia-limited-time`, `bia-one-hour-claim`, `dispatch-and-statistics`, `network-cut-versus-home-work`, `procedures-always-outdated`, `rebuild-before-all-clear`, `repair-longer-than-rto`, `rto-directory-dependency`, `rto-missed-in-test`, `server-kept-as-evidence`, `solution-costs-more-than-loss`, `supplier-slower-than-need`, `wrong-telephone-numbers`.

## Controls
- `validate.ts`: 45 files, 0 problem. Difficulty 10 / 22 / 13 (easy / medium / hard). Keys a 11, b 11, c 11, d 12. Key strictly longest in 10 of 45, strictly shortest in 9.
- `dups.py 0.25`: pairs inside the batch share vocabulary, not a decision; 4 pairs with other batches (0.26 to 0.28), read by meaning: same subjects, other decisions. Closest: `bia-shared-sign-in` / `cism-4c-directory-before-orders`; here the strictest process no longer uses the shared service, so the rank follows the second one.
- Options reread without the stems by the author only; the two independent tests remain to be run. Possibly still guessed more often than by chance: `board-wants-proof`, `smoke-in-server-room`, `application-moved-to-provider`, `bia-filled-by-it`, `bia-missing-people`, `plan-only-on-intranet`.

## Second answer still close
- `rebuild-before-all-clear`: waiting for the access to be closed is the usual rule (SP 800-184). It loses only because the alternate site shares nothing with the main one and manual work ends in 12 hours. **To be checked first.**
- `bia-everything-critical`: choosing six of nine is excluded by management's refusal to extend the limit.
- `rto-missed-in-test`: a faster restoration is excluded by the figures (5 hours of work for an objective of 6).
- `backup-keys-at-headquarters`: a third copy of the keys could also help; the test and the 12-hour limit point to the opening days.
- `wrong-telephone-numbers`: excluded by the owner's lack of time and the rule already forgotten.

## Doubts for the human reviewer (judgement, no page states the answer)
- `bia-limited-time` (analysis limited to the decision of the month), `bia-peak-week` (worst plausible moment), `bia-one-hour-claim`, `who-decides-what-continues`, `supplier-slower-than-need`: the source supports the principle, not the exact action.
- `rto-with-paper-procedure`: the RTO of the application exceeds the 4 hours of the process because paper keeps the process running (doubt already noted in Q-cism-4b).
- `server-kept-as-evidence`: the value of the copies as evidence is a decision of counsel in the stem, not a legal rule.
- `rpo-nightly-copy`: the 27 hours assume that the copy cannot be used before the end of its transfer, as the stem says.

## Sources
- Opened again and searched, not read whole: SP 800-34 Rev. 1, 800-84, 800-184, 800-61 Rev. 3, IR 8286D, IR 8374 Rev. 1, two NCSC pages on backups, three Microsoft Learn pages. SP 800-53 Rev. 5: headings and control CP-2(7) only.
- References changed: `application-moved-to-provider`, `bia-limited-time`, `files-fetched-from-main-site`, `network-cut-versus-home-work`, `rebuild-before-all-clear` (order), `server-kept-as-evidence`. isaca.org not opened.
