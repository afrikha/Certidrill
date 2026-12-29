# G-cism-09: second series, 3.1.5, 3.2.1, 3.2.2, 3.2.3 (2026-12-29)

## Result
- 56 `single` questions, English only, `status: draft`, prefix `cism-x09-`: 14 for each objective. None missing.
- Difficulty: 12 easy, 28 medium, 16 hard (21 / 50 / 29 %), 3 / 7 / 4 in each objective. Right answers: 14 for each letter. The right option is strictly the longest in 4 questions, strictly the shortest in 18.
- `validate.ts`: 0 problem. `dups.py` at 0.6: no pair. At 0.25, the pairs with `cism-x09-` were compared by meaning.

## Replaced while writing, because the decision already existed
- A legal requirement scored with points in a tender (`cism-x08-five-points-for-security`), a control that only serves confidentiality (`cism-x02-forecasts-that-everyone-can-read`), a control added to a baseline (`cism-1a-supplement-baseline`).

## Nearest neighbors kept (same subject, other decision)
- `claim-settled-in-october` / `cism-3a-deletion-before-claim`: end of a hold, against its start.
- `gone-in-four-minutes` / `cism-3b-alerts-without-response`: automatic action because people are too slow, against on-call staff.
- `treasurer-away-in-august` / `cism-x08-two-weeks-of-payments`: a short absence that needs no replacement, against the choice of a person without conflicting duties.
- `suitably-protected` / `cism-3c-adequate-security-clause`: how to word a requirement, against which one to choose first.
- `card-numbers-have-gone` / `cism-2a-mixed-data-system`: controls withdrawn after a new rating, against the rating itself.
- `drawings-of-forty-megabytes` / `cism-3b-parameter-value-choice`: a limit whose reason has gone, against a value copied from another company.
- `is-the-player-eighteen` / `cism-3a-retention-period`: a legal duty that prevails over the wish to collect less, against the period of a contract.

## Deduced results (calculated by script or by hand from the stem)
- `keys-for-customers-abroad`: 130,000 / 95,000 / 390,000 by 2029.
- `three-servers-out-of-forty`: 80,000 against 400,000 in the first year.
- `a-call-before-the-refund`: 13,000 of losses remain, tolerance 20,000.
- `two-hundred-payments-a-day`: 190 in May, 210 in June, 230 in July.
- `what-may-still-be-kept`: end dates 30 June 2026, 5 December 2026, 10 January 2027, 28 December 2024. Depends on "today" = 29 December 2026, given in the stem.
- `where-the-flaws-were-born`: 41 of 55.
- `treasurer-away-in-august`: from Friday 6 to Monday 16 August, ten days, for a limit of 14 (13 August is a Friday in 2027).

## Answers that rest on professional judgement (the source gives the principle, not the case)
- `sixty-projects-two-specialists`, `ten-days-that-became-two`, `figure-for-the-sponsor`, `demonstration-that-pleased`: security early in the life of a system (SP 800-53 SA-3, SP 800-37).
- `four-hundred-thousand-documents`: default class deduced from a sample.
- `two-names-for-one-rule`: two classes with the same rules have no effect.
- `one-patient-in-the-east`: SP 800-122 speaks of remaining details that identify a person; combining two districts is our example.
- `price-of-the-third-filter`, `file-server-taken-over`: reasoning on layers. The NCSC design principles support the approach, not the figures.
- `door-during-a-power-cut`: SP 800-53B accepts tailoring when a control could endanger people. No fire code is cited; the needs of the rescuers are facts of the stem.
- `messages-of-the-fire-brigade`: SP 800-53 has both "fail secure" and "fail in a known state according to the mission". The ratings in the stem decide.

## Second answer still close
- `from-recruiter-to-warehouse`: a cautious company could choose the stronger erasure. The owner's acceptance and the lowest cost decide (SP 800-88 Rev. 2 allows "clear" for moderate data as an accepted risk).
- `meeting-that-writes-itself`: switching the function off is excluded by the wish of the board, and by the existing files.
- `sign-in-service-for-emergency-calls`: SP 800-37 also allows additions specific to the system. The stem excludes them.

## Second version of eight questions (2026-12-29)
An independent reader confirmed the 56 answers with the stems, but found 70 % of them without (target: 65 % at most). Rule 12 of `BRIEF-2027C.md` applied; ids, objectives, difficulty and key letters kept. The new versions need a new check, with and without the stem.
- Case reversed, new right answer: `three-unknown-numbers` (the copying error is proven, so correct the certificate), `treasurer-away-in-august` (the examination waits three days), `refused-four-thousand-times` (the refusals show that the nightly copy has failed; no intruder), `accounts-of-fifteen-testers` (accounts already removed; a developers' function remains).
- Same answer, wrong options replaced by good practices already in place or unable to reach the cause: `sixty-projects-two-specialists`, `forty-programs-one-password`, `eight-workshops-one-network`, `suitably-protected`.
- Some ids now describe the first version. `back-to-the-thursday-copy` was corrected by the coordinator, not by this task.
- Judgement: in `refused-four-thousand-times`, making the missing copy before improving the alerts is our order of priority; no page states it.

## Third version, seven more questions (2026-12-29)
After the second version, the 56 answers were confirmed with the stems, and 68 % were still found without (target: 65 % at most). Ids, objectives, difficulty and key letters kept. The new versions need a new check, with and without the stem.
- Case reversed, new right answer: `door-during-a-power-cut` (unlocked on both sides, for the rescuers), `is-the-player-eighteen` (the law requires the copy), `six-copiers-for-four-years` (the office keeps the disks), `drawings-of-forty-megabytes` (raise a limit whose reason has gone), `always-the-next-cycle` (one reserved cycle for the old functions).
- Same answer, wrong options replaced by good practices already in place: `open-since-eight`, `two-openings-and-a-move`.
- `is-the-player-eighteen`: the duty to hold a copy for five years is a fact of the stem, not a real law.

## Not verified or left out
- No law is named: legal obligations are facts of the stems. No EU article or deadline.
- The options were read without the stems by the author only. This is not an independent measure. The easy questions remain the most guessable (`results-on-12-march`, `boxes-in-the-basement`).
- NIST documents were searched in the PDF files, not read whole. SP 800-60 Vol. 1 Rev. 1 (2008), 800-100 (2006), 800-122 (2010) and 800-128 (2011) are old and not marked withdrawn; only lasting principles are used.

## Errors found elsewhere
- None. The objectives 1.2.2 and 3.2.2 overlap (tailoring of a baseline): writers of one must read the stems of the other.

## Access
- csrc.nist.gov, nvlpubs.nist.gov and www.ncsc.gov.uk: open, no refusal. isaca.org not opened.
