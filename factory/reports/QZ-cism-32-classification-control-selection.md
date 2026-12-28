# QZ-cism-32-classification-control-selection (2026-12-28)

- 10 `single` questions, English only, `status: draft`. Objectives: 3.2.1 to 3.2.5, two questions each. Keys: a 3, b 2, c 3, d 2. Difficulty 1, 1, 2, 2, 2, then 3 x5. `check-quiz.ts`: 0 problem, 0 warning.
- Compared by meaning with the mock-exam questions of objectives 3.2.x, the questions on risk treatment (2.3.1, 2.3.2) and the other CISM quizzes present. No question uses "condition met, so act" or "read the delegation rule".
- The options were read without the stems by the author only: this is not an independent measure. Keys most likely to be guessed: 04 and 08.

## Deciding fact of each question
| Q | Decision | Fact that decides |
| --- | --- | --- |
| 01 | Rating of a system with two types of information | Highest rating for each type of loss, taken separately |
| 02 | Missing type of control | The correction works within 48 hours, the discovery takes weeks |
| 03 | Control that does not apply (scoping) | Nobody logs in to a station |
| 04 | Last step after the use of a reserve account | The engineer knows the password; the other steps are done |
| 05 | Date of a patch | Certification, period without changes and limit of 45 days |
| 06 | Class of a list that completes published lists | Painting to crate to truck is already public |
| 07 | Shared control lost in a move | The logs will no longer reach the central service |
| 08 | Traces erased by an administrator | Erased after 20 minutes, before the nightly copy |
| 09 | Patch lost after a restoration | The backup is older than the patch |
| 10 | Control chosen by risk, time and coverage | The best code reaches only half of the customers |

## Close subjects in the bank (other decisions)
- 02 / `cism-3b-missing-detection` (records exist but are not read; here the bank's deadline decides).
- 03 / `cism-3b-tailoring-without-reasons` (removed control to put back).
- 07 / `cism-3b-common-control-weakness` (parameter of a shared service).
- 08 / `cism-3a-duties-conflict` (conflict between granting rights and administering logs), `cism-3c-suspect-administers-logs` (secret inquiry).
- 10 / `cism-qz-23-10` (also four responses with figures; there the total of two registers decides, here the coverage and the time).

## For the human reviewer (judgement or invented facts)
- All situations and figures are invented. 05: 20 November + 45 days = 4 January; + three weeks = 11 December. 10: loss left 25,000 / 262,500 / 75,000 / 150,000.
- 01: FIPS 199 rates each objective separately. Other NIST documents then use the single highest value to choose a baseline: the stem says that the hotel rates each type separately, and asks for three ratings.
- 04: SP 800-53 (AC-2) asks for the password of a shared account to be changed when a person leaves the group. Its extension to a reserve account after use is our reasoning.
- 07: the loss of a shared control after a move is our reasoning from the definition of common controls in SP 800-53B.
- 08: an administrator could also stop the transfer of the logs; the interruption would then be visible. The question does not mention it.
- Stems 04, 05 and 07 to 10 exceed the 70 words advised (73 to 110), because they give the rules or compare four cases.

## Sources
- Downloaded and searched, not read whole: FIPS 199, SP 800-40 Rev. 4, SP 800-53 Rev. 5, SP 800-53B, SP 800-60 Vol. 1 Rev. 1. Their csrc.nist.gov pages were opened with curl. No site refused access. isaca.org not opened.
- SP 800-60 Vol. 1 Rev. 1 dates from 2008. A draft Rev. 2 exists and is not used.
- No error found in the chapter or in the mock-exam questions of these objectives.
