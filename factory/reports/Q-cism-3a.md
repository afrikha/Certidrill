# Q-cism-3a — questions, domain `program`, 3.1.1 to 3.2.1 (2026-12-28)

## Result
- 54 `single` questions, English only, `status: draft`: 9 for each of 3.1.1, 3.1.2, 3.1.3, 3.1.4, 3.1.5 and 3.2.1.
- Difficulty: 12 easy, 26 medium, 16 hard (22 / 48 / 30 %). Right answers: a 13, b 13, c 15, d 13. The right option is the longest one (or level with it) in 8 questions.
- `validate.ts --prefix cism-3a-`: 0 problem. `dups.py cism 0.6 40`: 0 close pair in the bank as it was at the end of this task; the other CISM batches were being written at the same time.

## Overlap with the other batches
- 19 questions of my first draft tested the same decision as a question of batches 1a, 1b, 2a, 2b, 3b, 3c or 3d (budget cut, dismissal of an administrator, purchases by card, emergency change, duties split across two systems...). I replaced them with other decisions. `dups.py` did not report them at 0.6: a lower threshold (0.3) or a comparison of the right answers finds them.
- Near neighbors kept, because the decision differs: `roadmap-first-initiative` and `cism-1a-absorb-changes`; `hybrid-structure` and `cism-1a-structure-choice`; `cost-exceeds-benefit` and `cism-2b-when-acceptance-fits`; `new-use-of-customer-data` and `cism-1a-new-law-applicability`; `week-before-launch` and `cism-3c-payroll-offer-expires-friday`; `public-but-critical` and `cism-2a-timetable-sensitivity-criticality`.

## Sources
- Opened on 2026-12-28, read by extracts, not whole: SP 800-12 Rev. 1, 800-34 Rev. 1, 800-35, 800-37 Rev. 2, 800-39, 800-53 Rev. 5, 800-60 Vol. 1 Rev. 1, 800-88 Rev. 2, 800-100, 800-122, 800-128, 800-161 Rev. 1, 800-181 Rev. 1, 800-218, SP 1308, FIPS 199, CSF 2.0; NCSC pages on cyber expertise, storage media and secure development.
- The references are the csrc.nist.gov landing pages (title and status checked, none marked withdrawn); the facts were read in the PDF of each document.
- isaca.org and the hosts listed as refused were not opened. No site refused access.
- SP 800-35 (2003), 800-100 (2006), 800-60 Vol. 1 Rev. 1 (2008) and 800-122 (2010) are old. Only lasting principles are used. A Rev. 2 of SP 800-60 exists as a working draft and is not cited.

## Professional judgement, for the human reviewer
No page states these answers directly; the source supports the principle only.
- `week-before-launch`, `acting-manager-conflict`, `speed-against-verification`, `authority-letter`, `sanction-decision` (human resources leads the process: NIST asks only for a formal process), `project-to-operations`, `one-time-funding`, `year-end-surplus`, `everything-confidential` (review date on a class), `partner-scheme`.
- `deletion-before-claim`: SP 800-122 mentions litigation holds for US agencies. The question generalizes to any company whose legal department expects a claim.
- `failed-disk-warranty`: the stem states the policy so that the answer does not depend on one country's law.
- NIST documents are written for US federal agencies; the questions apply their principles to any organization, as the course does.
- All amounts are invented; arithmetic checked.

## Deviations
- None on counts or types. No doubtful point of the `C-cism-*` reports decides an answer. In particular, no question asks who approves access to a system.
