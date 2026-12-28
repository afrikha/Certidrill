# QZ-cisa-41-infrastructure-operations (2026-12-28)

- 10 `single` questions, English only, `status: draft`. Two per objective: 4.1.1 (01, 07), 4.1.2 (03, 08), 4.1.3 (04, 09), 4.1.4 (05, 06), 4.1.5 (02, 10). Difficulty 1, 1, 2, 2, 2, then 3 ×5. Keys: a 3, b 3, c 2, d 2. `check-quiz.ts`: 0 problem, 0 warning.
- Usual auditor's answers are wrong options in 07 (assess the risk), 08 (confirm, assess), 09 (report, ask for explanations, extend the test) and 10 (compare more days): 4 of 10.
- The author alone read the options without the stems; this is not an independent measure. Keys most likely to be guessed: 04, 07, 10.

## Deciding fact of each question
| Q | Decision | Fact that decides |
| --- | --- | --- |
| 01 | Patch that the customer installs | Rented virtual machines for the website, software as a service for payroll |
| 02 | Evidence about who could read a file | Unencrypted for an hour in a shared folder; the link is already tested |
| 03 | Who decides on a server | Claims took over the work and the data |
| 04 | Condition to start a job | The first job ended without an error, with an empty file |
| 05 | What to change in an alert | Sent in time, to someone who had changed department |
| 06 | Service overloaded after the loss of a server | 3 x 70 = 210 for two servers |
| 07 | Action before a date | The log of 1 May disappears on 31 May; the password is already changed |
| 08 | Licenses to buy | The contract counts copies installed during the year, even if removed |
| 09 | Conclude | One restart is allowed; each of the fourteen meets the conditions; whole year covered |
| 10 | Gap that looks explained | 25 of the 40 rejects were sent again and should be loaded: 4,985 expected, 4,960 found |

## Close subjects in the bank (other decisions)
- 08 / `cisa-4a-three-hundred-drawing-licenses` (closest by words, 0.40): there, count the licenses that are missing; here, removal doesn't cure the gap. A first version of 08 (buy the publisher's patches until the replacement) was dropped: same decision as `cisa-2a-machine-waits-for-summer`.
- 02 / `cisa-4a-price-file-in-a-shared-folder`: change of a file, control to add; here reading, evidence to examine.
- 01 / `cisa-5b-company-program-on-a-platform` and `cisa-2b-task-given-to-nobody`: same principle (shared responsibilities), another question.
- 10 / `cisa-3b-ten-rejected-sales` and `cisa-4a-results-rejected-in-spring`: rejects too, another gap.
- 07 / `cisa-5b-image-corrected-on-monday`: containers still running from an old image; here the log is what matters.

## Second answer still close (what decides)
- 07: an assessment by a deputy is useful; it needs the same log. The question supposes that the first entries disappear one by one after thirty days.
- 08: removing the copies is good for next year; the stem asks about this year.
- 10: the fifteen remaining rejects also need work, but their owner has until Friday.
- 03: IT could propose the stop; the decision stays with the department that took over the activity.

## Professional judgement, no page states the answer (human review)
- 03: SP 800-53 (CM-8) lists owners among the inventory data; the transfer of ownership with the activity is ours.
- 05: AU-5 (1) speaks of the storage of audit logs; the principle is extended to other storage.
- 09: AS 1105 is written for audits of financial statements; only the principle of sufficient evidence is taken.
- 10: the page cited shows the principle (rows read = rows copied + rows skipped); the case of rejects sent again is ours.
- 08: the contract terms are invented and stated in the stem.
- Learn pages cited for 04, 05, 06 and 10 describe products; the stems name none.

## Sources
- Read by extracts, with curl's own identity instead of WebFetch: SP 800-47 Rev. 1, 800-53 Rev. 5 (AU-5, AU-11, CM-8, CM-10), 800-145, 800-190; PCAOB AS 1105; four Microsoft Learn pages. SP 800-145 (2011) and SP 800-190 (2017) are old: principles only.
- No site refused access. isaca.org and the refused hosts were not opened.

## Deviations
- The stems of 07 to 10 have 72 to 74 words, question included.
- No error found in chapter 41 or in the mock-exam questions read.
