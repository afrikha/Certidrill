# QZ-cisa-23-people-suppliers (2026-12-28)

- 10 `single` questions, English only, `status: draft`. Objectives: 2.3.1 ×3, 2.3.2 ×2, 2.3.3 ×2, 2.3.4 ×3. Keys: a 3, b 2, c 2, d 3. Difficulty 1, 1, 2, 2, 2, then 3 ×5. `check-quiz.ts`: 0 problem, 0 warning.
- Compared by meaning with the 28 mock-exam questions of 2.3.1 to 2.3.4, and with the bank questions of other objectives that mention suppliers, departures or leave (first part of their stems). Word similarity (stem and right answer, TF-IDF) with the bank and the other quizzes: 0.33 at most.
- Rule 19: the author alone read the options without the stems; this is not an independent measure. Keys most likely to be guessed: 04, 06, 07.

## Deciding fact of each question
| Q | Decision | Fact that decides | Usual answer that is wrong here |
| --- | --- | --- | --- |
| 01 | Practice that answers a fear | Fear of an interruption; the log is already reviewed | - |
| 02 | Task without evidence | The printer is a subcontractor, left out of the report | - |
| 03 | Who remains accountable | The staff are the town's; the contracts only share the cost | - |
| 04 | Put the promise in the contract | Only the text binds; the signature is tomorrow | More evidence, compare with the need, ask the director |
| 05 | Dates of two password changes | Emergencies handed over, backups not yet | Change everything today |
| 06 | Keep two people | The right to name them ends in three days | Assess the dependence, present it to the board |
| 07 | Begin the exit | The board's event has occurred; four months of cash, three of work | Verify again, test again, ask the board |
| 08 | Whose work first | Missing payments older than the leave; complaints during the leave only | - |
| 09 | Ground for leaving | One event meets its condition as written | - |
| 10 | Exception without effect | Ended in April; data arrived in July; control tested since | More evidence, new test, report it |

## Close subjects in the bank (other decisions)
- 10 / `cisa-2b-months-still-without-evidence` (months not covered; here everything is covered) and `cisa-2b-leavers-announced-once-a-month` (fault of the customer).
- 09 / `cisa-2b-subcontractor-lost-the-records` (missing clause) and `cisa-4b-two-months-in-a-row` (same way of counting months, in one wrong option only).
- 07 / `cisa-2b-agreement-before-the-platform-move` and `cisa-2b-hosting-ends-on-31-october`: also an action before a date, but another trigger and another action.
- 06 / `cisa-2b-extra-hours-signed-each-month`: recruiting is the right answer there, a wrong one here.
- 05 / `cisa-5b-still-connected-in-april` and `cisa-1a-shared-passwords-objective`.

## For the human reviewer (judgement, no page states the answer)
- 01: no page opened names cross-training. SP 800-34 supports only the principle of alternate team members.
- 03: SA-9 speaks of the officials who authorized the service; NCSC speaks of information in the cloud. The extension to a town as employer is ours.
- 05: a cautious auditor could change both passwords at once and give the new backup password to the administrator until 30 June. The stem doesn't mention this and no option offers it.
- 08: the pattern (complaints that appear during a leave) is professional practice. AS 2401 supports only that the lack of mandatory vacations is a risk factor.
- 06, 07, 09: the rules, time limits and grounds are invented and stated in the stem. No legal rule on staff transfers or contract termination is claimed.
- 02, 08, 10: PCAOB standards are written for audits of financial statements; the principle only is taken. AS 2601 doesn't discuss subcontractors in the extracts read.

## Sources
- Read by extracts, with curl's own identity instead of WebFetch: SP 800-34 Rev. 1, 800-35, 800-53 Rev. 5 (IA-5, PS-4, PS-5, SA-9), 800-161 Rev. 1; PCAOB AS 2401, AS 2601; NCSC supply chain principles, part II.
- One address tried by mistake on ncsc.gov.uk (`establish-control`) answered 404; the right one is `ii-establish-control`. No site refused access. isaca.org and the refused hosts were not opened.

## Deviations
- 5 stems exceed 70 words, question included (09 is the longest, about 100: four grounds and four events).
- No error found in chapter 23 or in the mock-exam questions read.
