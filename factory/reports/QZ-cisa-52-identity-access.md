# QZ-cisa-52-identity-access — end-of-chapter quiz (2026-12-28)

## Result
- 10 `single` questions, English only, `status: draft`. Objectives: 5.2.1 (01, 05, 07), 5.2.2 (04, 06, 08), 5.2.3 (03, 10), 5.2.4 (02, 09). Difficulty: 1, 1, 2, 2, 2, then 3 five times. Right answers: a 2, b 3, c 3, d 2. Stems: 62 to 70 words, question included.
- `check-quiz.ts`: 0 problem, 0 warning. Compared by meaning with the 32 mock-exam questions of these objectives, and with the bank and the other quizzes by the method of `dups.py` (highest: 0.39, 06 / `cisa-2a-supplier-and-payment-rights`, where the task is to find who holds both rights).

## Rule 19: the fact that decides
| Q | Decision | Fact that decides | Usual answer that is wrong here |
| --- | --- | --- | --- |
| 01 | Password to change | It is on a list published yesterday | - |
| 02 | Right that became permanent | Renewed each day since March, for daily work | - |
| 03 | Review that meets the rule | The owner examined each right, even if none was rejected | - |
| 04 | Compare the rights across applications | Each owner sees one application; twelve reviews saw nothing | More frequent reviews, better evidence |
| 05 | Actions attributed to the wrong person | Names given again, no record of former holders; rights erased | - |
| 06 | Payments to examine first | Bank details changed before the payment, same person, same supplier | - |
| 07 | Deviation from the contract, 30 accounts | The clause covers the accounts that open the customer's data | - |
| 08 | Take the unit from the schedule | Weekly moves, monthly update of the profile | Periodic review |
| 09 | Password in a sealed envelope | The vault opens through the server that has to be repaired | Test again |
| 10 | Compare the dates typed with the last days worked | The program is tested and unchanged; managers type the date | Larger sample, inspect the approvals |

- The usual auditor's answers are wrong options in 4 questions of 10 (04, 08, 09, 10). None of the ten uses "speak to management first" or "assess the risk" as a wrong option.
- The author alone read the options without the stems: this is not an independent measure. Keys most likely to be guessed: 05, 08, 09, 10. The options of 01, 02, 03 and 06 are names, which say nothing without the stem.

## Second answer still close
- 10: comparing the active accounts with the personnel records is a standard test; it can't show a departure that was typed late, because both lists rest on the same date.
- 09: a second copy of the vault is good for another failure. A local sign-in to the vault would also solve the problem; it isn't offered.
- 08: an end date on each right is a good measure too; the question asks for the cause.
- 05: the dates in the logs could separate two holders if the company kept the history of names; the stem says that it doesn't.
- 02: eight hours granted for a one-hour task is also a weakness; the question asks which right became permanent.

## Close subjects in the bank (other decisions)
- 07 / `cisa-2a-passwords-changed-once-a-year`: there, an approved exception to an internal standard; here, a contract.
- 08 / `cisa-5a-project-name-in-the-profile`: there, users fill in the attribute; here, the attribute is out of date.
- 09 / `cisa-5b-envelope-sealed-again` (password not changed after use) and `cisa-qz-44-07` (sign-in server restored too late).
- 10 / `cisa-2b-leavers-announced-once-a-month` and `cisa-5a-twelve-salaries-that-stopped`: late notice to a supplier, incomplete list of leavers.

## Judgement, no page states the answer (human review)
- 09: Microsoft's page concerns emergency accounts of one cloud directory, for the case where the usual sign-in is down. The extension to a vault and a sealed envelope is ours; the explanation says that the principle is the same.
- 02: the page describes rights with an end date and their renewal; that renewals without a break amount to a permanent right comes from the chapter and is our reasoning.
- 10: AS 1105 is written for audits of financial statements; only the principle is taken. Badge or time records as the source of the real last day are ours.
- 05: IA-4 asks to prevent the reuse of identifiers for a defined period. It sets no length, and the question doesn't say that 90 days is too short in itself.
- 07: that a signed contract is a criterion for the audit comes from the chapter; no legal rule is claimed.

## Sources
- Read by extracts, with curl's own identity instead of WebFetch: NIST SP 800-53 Rev. 5 (AC-2, AC-5, AC-6, IA-2, IA-4, IA-5, AU-6, AU-9), SP 800-63B-4, SP 800-162; PCAOB AS 1105; two Microsoft Learn pages. AS 2315 was downloaded and is not cited.
- No site refused access. isaca.org and the refused hosts were not opened.
- No question depends on the points left open in C-cisa-4 (equal error rate, a password rule without a stated criterion).

## Deviations
- A temporary script, `show.py`, was first written at the root of the shared scratchpad instead of the task's own directory. Another file with the same name was there at the end; it was left alone. A script of another task may have been overwritten for a few minutes.
- No error found in chapter 52 or in the mock-exam questions read.
