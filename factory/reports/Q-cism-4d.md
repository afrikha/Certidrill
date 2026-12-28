# Q-cism-4d — questions, CISM, domain `incident` (2026-12-28)

## Result
- 36 `single` questions in `content/cism/questions/incident/cism-4d-*.yaml`, English only, `status: draft`: 9 each for 4.4.1, 4.4.2, 4.4.3 and 4.4.4.
- Difficulty: 7 easy, 18 medium, 11 hard (19 / 50 / 31 %). Right answers: 9 at each position. The right option is the longest in 12 questions out of 36, by a few characters.
- `validate.ts --prefix cism-4d-`: 36 files, 0 problem. `dups.py cism 0.6 40`: 0 close pair on the full bank (600 questions).
- I also compared the stems by hand with batches 4a, 4b, 4c, 3b, 3c, 3d and 2b, which were finished while I was writing. Six questions that repeated a decision (notification thresholds, plan kept on the intranet, actions without an owner, contacts out of date, closing time as a measure, removal of leavers' accounts) were replaced.

## Sources
- Opened on 2026-12-28 and read in extracts, not whole: SP 800-61 Rev. 3, SP 800-184, SP 800-55 Vol. 1, IR 8286 Rev. 1; NCSC pages on incident communications, culture principle 2, incident response processes and the board toolkit (incident planning). NIST references point to the csrc.nist.gov page; the point tested is in the PDF.
- isaca.org and the hosts listed as refused were not opened. No access was refused.

## Professional judgement, for the human reviewer
The principle has a source; these exact answers follow from the facts of the stem:
- `process-owner-suspected`: go above the process owner when that person may be involved, although the plan names the owner first.
- `investigator-asks-two-weeks`: the manager refers the police request to legal counsel and management. No rule of any country is stated.
- `customers-in-twelve-countries`: why the strictest rule of all isn't enough.
- `figure-ready-after-deadline`: the stem says that counsel confirmed the deadline and the right to complete the report later. No law is named.
- `action-too-expensive`: the stem gives the director the authority to accept the risk.
- `later-restoration-orders`: an unconfirmed estimate is given at once because the workaround needs time to start.
- `customer-lists-copied-on-purpose`: separate procedure for a deliberate act. NCSC supports fair treatment of innocent mistakes, and SP 800-61 Rev. 3 supports informing human resources; the separation is our reasoning.
- `caller-check-training-done`: unannounced calls as evidence before closing an action.
- `new-member-in-crisis-chat`: identity check by a known number. SP 800-184 asks for secure alternative means, without this detail.

## Doubts
- `friend-in-the-police` is close in theme to `cism-4a-who-calls-the-police` (there: what the plan must contain; here: applying it).
- `encrypted-laptop-no-notice` is close in theme to `cism-4c-lost-encrypted-laptop` (there: the evidence needed; here: recording the decision).
- Notification of the insurer was not tested: chapter 44 mentions it, but no public source was found (see C-cism-4).
- The NCSC page on incident response processes dates from 2019 (reviewed 19 September 2019). Only lasting principles were used.
- Difficulty is my estimate. All companies and figures are invented.

## Deviations
None.
