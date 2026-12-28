# QZ-cisa-43-service-change-patch — end-of-chapter quiz (2026-12-28)

## Result
- 10 `single` questions, English only, `status: draft`. 4.3.1: 01, 06, 10. 4.3.2: 02, 08. 4.3.3: 03, 05, 09. 4.3.4: 04, 07. Difficulty: 1, 1, 2, 2, 2, then 3 five times. Right answers: a 3, b 2, c 3, d 2.
- `check-quiz.ts`: 0 problem, 0 warning. Stems: 56 to 70 words, question included.

## Deciding fact of each question
| Q | Decision | Fact that decides | Usual auditor's answer that is wrong here |
| --- | --- | --- | --- |
| 01 | Which work is problem management | One team looked for the cause | - |
| 02 | Who must receive the report | The sales director may demand a plan | - |
| 03 | Type of change approved in advance | New model, six stops in forty, cause unknown, steps followed | Review the next day, second person |
| 04 | Server still exposed without a patch | The attack comes from the same network | - |
| 05 | Tool that replaced the committee | Tool tested for the whole year; the owner decided | Sample, later approval, return of the committee |
| 06 | Fault to analyze first | Minutes lost in a year; one cause is already known | - |
| 07 | Port open against the baseline | No approval, no use, evidence kept, correction allowed the same day | Look for an approval, assess the effect, submit to the committee |
| 08 | Credit to claim | Right ends on 30 October, meeting on 5 November | Compare the methods, ask for more data |
| 09 | Fault that comes back | The correction stayed in production only | Approval by the committee, more tests |
| 10 | Share of faults repaired in time | Two tickets for one fault | - |

## Rule 19
- Usual auditor's answers are wrong options in 03, 05, 07, 08 and 09 (5 of 10). 01, 02, 04, 06 and 10 offer names or figures.
- The author alone read the options without the stems; this is not an independent measure. The two blind tests are still to be run. Most likely to be guessed: 03, 05 and 09.

## Closest questions (other decisions; to be read by a person)
- Compared by meaning with the 36 mock-exam questions of 4.3.1 to 4.3.4 and with the related ones found by keyword in the bank and the quizzes. Two first ideas were dropped: a return plan without the new data (`cisa-3b-return-to-friday-evening`) and a count of patched servers (`cisa-4b-servers-that-wait-for-a-restart`).
- 09 / `cisa-4b-weights-corrected-by-the-transport-team`: also a correction overwritten from its source, but for data and their owner. This is the closest pair.
- 07 / `cisa-4b-forty-deviations-on-one-port` (the tool is out of date there) and `cisa-4b-port-opened-for-one-day` (condition for closing a request).
- 10 / `cisa-2a-requests-still-open-and-late` (share recalculated with open requests) and `cisa-4b-waiting-for-the-user` (clock stopped).
- 04 / `cisa-4b-four-flaws-and-one-night` (priority of a patch, not a substitute measure).
- 03 / `cisa-4b-disk-replaced-by-a-larger-one` (limits of the approved type; here the type itself is no longer low risk).

## Second answer still close (what decides)
- 03: a pause in the replacements, or a return to the old model, would be defensible; neither is offered.
- 05: the committee may still have a use for the main changes; the owner decided otherwise, and the tests show no gap.
- 08: the meeting remains useful after the claim.
- 09: a regression test of the release would also have found the fault; it isn't offered.

## Professional judgement, no page states the answer (human review)
- 01, 06: the Microsoft page covers restoration and root cause analysis, not the term "problem management" (already flagged in C-cisa-3 and Q-cisa-4b). The choice of the fault by minutes lost is ours.
- 02: SP 800-35 (2003, security services) supports only the use of the remedies of the agreement.
- 03: SP 800-128 asks for criteria for changes approved in advance; withdrawing a type after incidents is our conclusion.
- 10: the calculation is arithmetic; SP 800-55 supports only the clear definition of a measure.
- Rules internal to the invented companies (contracts, delays, powers) are stated in the stems.
- The terms OLA and "standard / normal change", which C-cisa-3 lists as unsupported, are not used.

## Sources
- Read by extracts, with curl's own identity instead of WebFetch: NIST SP 800-35, 800-40 Rev. 4, 800-53 Rev. 5, 800-55 Vol. 1, 800-128; four Microsoft Learn pages (rule 17), without a product name in the stems.
- No site refused access. isaca.org and the refused hosts were not opened.

## Chapter and bank
- No error found in chapter 43 or in the mock-exam questions of 4.3.1 to 4.3.4.
- Chapter 43, "Emergency changes": it doesn't say that the correction must also go into the developers' version (09), nor that a type of change can lose its approval in advance (03). The stems are enough to answer; a line on each would help.
