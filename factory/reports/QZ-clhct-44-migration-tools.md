# QZ-clhct-44-migration-tools: end-of-chapter quiz

Date: 2026-12-23. File: `content/clhct/quizzes/44-migration-tools.yaml`, 10 questions, objective 4.3.1.

- Types: single 7, multi 1, dragdrop 1, ordering 1. Difficulty: 1, 1, 2, 2, 2, then 3 five times. Four exhibits.
- The right answer is the longest option in 1 of the 7 `single` questions, where the four options have the same length. Positions: b, d, a, c, b, a, c.
- Check: `npx tsx factory/check-quiz.ts clhct 44-migration-tools` gives 0 problem, 0 warning.
- The 16 mock-exam questions of 4.3.1, those of 5.1.2 and the quizzes of chapters 51 and 52 were read. The quiz tests other decisions: users that must exist first, Migration Insights changes nothing, missing call detail records, email address without a match, cause of the grey buttons, order of the whole task, errors and corrections, hunt groups that become queues, records that can be migrated, complete plan for the phones only.

## Pages read

With `curl`, code 200, on `https://help.webex.com/en-us/article/`: `x974bd`, `d2lemv`, `svoi86`, `n19c71`, `nk5whej`; `nqijxlv` (searched for voice messages and phone models only). No www.cisco.com page.

## Doubts

1. Question 5 asks for the cause of the grey buttons, which the page documents. It doesn't ask for one task per type of PSTN, which is advice of the chapter and not a sentence of the page.
2. Question 7: the page lists the error "Device isn't eligible" without its correction. The replacement comes from `n19c71`: only the 7800 and 8800 series can run both firmwares. The other three errors are quoted from `d2lemv`, slightly shortened.
3. Question 9: `x974bd` accepts phones with unknown eligibility. `n19c71` adds that their migration may fail. The question asks which records can be migrated without a correction, not which ones are sure to succeed.
4. The 9800 phones, the hardware versions and the order between users and features aren't used.

## Chapter to complete / correct

Chapter `44-migration-tools`:

- Section `migration-insights`: the names `UserWorkspaceLastUsage.csv` and `DIDUsageReport.csv` are written `UserWorksapceLastUsage.csv` and `DidUsageReport.csv` on the page. No question should depend on the exact name. https://help.webex.com/en-us/article/svoi86
- Section `convert-phones`: add that the file for **Generate device license only** has two columns, the model and the MAC address. https://help.webex.com/en-us/article/n19c71
- Section `migrate-features`, sentence "With optional files, a hunt group of Unified CM can become a **call queue**, and a hunt pilot a **virtual line**.": add the names `CallQueueBulkCsvFromUCMHuntGroup.csv` and `VirtualLineBulkFromUCMHuntPilot.csv`. https://help.webex.com/en-us/article/d2lemv
- Section `migrate-features`, typical errors, optional: add "Device isn't eligible". https://help.webex.com/en-us/article/d2lemv

No instruction addressed to an AI was noticed in the pages.
