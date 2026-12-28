# QZ-cism-35-assurance-performance (2026-12-28)

- 10 `single` questions, English only, `status: draft`, difficulty 1,1,2,2,2,3,3,3,3,3. Objectives: 3.5.1 (01, 04, 06), 3.5.2 (02, 08, 10), 3.5.3 (03, 07), 3.5.4 (05, 09). Keys c a b d b c d b c a. `check-quiz.ts`: 0 problem, 0 warning.
- No question on "the condition is met, so act" or on "read the delegation and name the decider".

## Deciding fact of each question
| Q | Decision | Fact that decides |
| --- | --- | --- |
| 01 | Independent assessor | The only employee who neither chose, ran nor supervised the control |
| 02 | What to align before a comparison | One hospital counts from the task, the other from the discovery |
| 03 | Corrective action on the cause | The shops concerned close after the backup starts |
| 04 | Check of the design | The procedure is not in force yet |
| 05 | Change a target instead of adding resources | The owners accept 30 days; the slowest correction took 18 |
| 06 | Repeat a test that the filter stopped | The filter will be removed in January |
| 07 | Which action can be closed | The only one with evidence on the cause and on its operation |
| 08 | Reading of an average that rose | Simple flaws left the count: complex ones went from 20 to 14 days |
| 09 | Where new money has an effect | On the two higher risks, money is not what is missing |
| 10 | Net benefit of a control | The other region shows the effect of the bank's check alone |

## Checks
- Compared by TF-IDF and by meaning with the bank and the other CISM quizzes. Close subjects, other decisions: 01 / `cism-3d-reuse-self-assessment`; 02 / `cism-1b-indicator-inconsistent-sources`; 05 / `cism-2c-pressure-on-threshold`; 07 / `cism-3d-evidence-over-time`, `cism-3d-shared-template`; 08 / `cism-1b-indicator-scope-change`; 09 / `cism-3d-shift-resources`; 10 / `cism-3d-impact-invoice-fraud`.
- Options reread without the stems by the author only: not an independent measure. Most likely to be guessed: 03.
- Most stems exceed 70 words (56 to about 110). The longest (07, 09) list four facts, one per option.
- Calculations checked: 08, (100 x 11 - 60 x 5) / 40 = 20; 09, 200 x 500 = 10 x 10,000 = 100,000; 10, 420,000 - 300,000 - 90,000 = 30,000.

## Judgement, for the human reviewer
- 05: SP 800-55 Vol. 2 says that a corrective action may be too costly for the size of the problem. That the target itself should then change is our reasoning.
- 07: some organizations close an action once the control is in place and check it later. The key follows the chapter ("evidence that the control now operates closes it") and the new assessment described in SP 800-37.
- 09: the sources support finding the cause and weighing cost against effect, not the case itself.
- 10: assumes that the two regions are comparable, as the stem says.
- All organizations and figures are invented.

## Sources
- csrc.nist.gov pages of SP 800-37 Rev. 2, 800-53A Rev. 5, 800-55 Vol. 1 and 2, 800-100, 800-115 opened with WebFetch: final, none marked withdrawn. Their PDF files were searched, not read whole. SP 800-100 (2006) and 800-115 (2008) are old: lasting principles only.
- NCSC "Penetration testing" opened, not cited: it does not mention a filter that blocks the testers.
- isaca.org not opened. No site refused access.

No error found in the chapter or in the mock-exam questions of these objectives.
