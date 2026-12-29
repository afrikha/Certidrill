# QZ-cisa-51-security-program-physical — end-of-chapter quiz (2026-12-28)

## Result
- 10 `single` questions, English only, `status: draft`. Objectives: 5.1.1 (05, 08), 5.1.2 (02, 04, 09), 5.1.3 (06, 07), 5.1.4 (01, 03, 10). Difficulty: 1, 1, 2, 2, 2, then 3 five times. Right answers: a 2, b 3, c 2, d 3.
- `check-quiz.ts`: 0 problem, 0 warning. Stems: 70 words at most, question included. The right option is strictly the longest in no question.
- Compared by meaning with the 32 mock-exam questions of these objectives, and by the method of `dups.py` (0.2) with the bank and the other CISA quizzes.

## Rule 19: the fact that decides
| Q | Decision | Fact that decides | Usual answer that is wrong here |
| --- | --- | --- | --- |
| 01 | Compare the badges with the transfers | The building manager is told of arrivals and departures, not of transfers | Leavers list |
| 02 | Check of each change | Public list, other sources available, harm from a false address | - |
| 03 | Batteries for the network equipment | Servers never stop; the network needs five minutes to restart | Test the generator more often |
| 04 | Customer's written agreement | The contract leaves the level to the customer | - |
| 05 | Address the author of the settings | Two pages of the same document give two values | - |
| 06 | Behaviour unchanged | 75 of the 500 people who received the message | Run another test |
| 07 | Right to the eight trained people | Six are enough; the old contract ends on Sunday | Assess the risk, compensating control |
| 08 | Right figure to the chair now | Decision effective on 31 December; the chair can suspend it | Find the cause first, report at the next meeting |
| 09 | Protect the copy as confidential | The owner has already set the level for each case | Refer to the owner, larger sample |
| 10 | Numbered seals checked at each step | Each step counts closed boxes; both lists are exact | Second check of the list |

- The usual auditor's answers are wrong options in 6 questions of 10 (03, 06, 07, 08, 09, 10). The author alone read the options without the stems: this is not an independent measure. Keys most likely to be guessed: 01, 07, 10.

## Second answer still close
- 07: giving the right to the twelve with a check is a real practice; excluded by the rule and by the number of people needed.
- 08: the explanation of the error is needed too; the option delays the figure, which is already agreed.
- 09: removing or blurring the dates of birth would also help. It isn't offered as an option; the explanation mentions it.
- 10: a seal doesn't show a loss during the packing or the final opening; if the seals are intact, the loss lies in one of these two steps.
- 06: people may recognize a message sent twice, which would lower the rate. It didn't fall, so the conclusion holds.

## Close subjects in the bank (other decisions)
- 01 / `cisa-5a-technician-moved-to-sales` (door code to change) and `cisa-1b-four-departments-reply` (which reply treats the cause).
- 03 / `cisa-5a-four-rooms-without-power` (which room stops).
- 04 / `cisa-2b-agreement-before-the-platform-move`: also a written agreement, but there the customer has decided and must send it; here the wrong party decided.
- 06 / `cisa-5a-false-invoice-in-march` (which two results to compare).
- 07 / `cisa-5a-fraud-course-before-the-right` (same rule, who breaks it).
- Two drafts were dropped as duplicates: a procedure that contradicts the policy (`cisa-2a-archive-keeps-five-years`) and a register with an old end date (`cisa-2b-test-moved-to-february`).

## Judgement, no page states the answer (human review)
- 03: PE-11 describes the role of the uninterruptible supply; that the network equipment needs it as well is our reasoning.
- 04: SP 800-171 Rev. 3 concerns US federal information held by other organizations. Only the principle is taken: information shared under an agreement keeps its need for protection.
- 08: that the chair must be told before the next meeting is our reasoning; SP 800-55 supports the link between measures and decisions.
- 09: the owner's rule is invented; SP 800-188 and SP 800-53 (SI-19) support the risk of recognition by combining data.
- 10: MP-5 asks for tracking during transport; numbered seals are our example.
- No question depends on the points that `C-cisa-4.md` lists as unverified (reporting line, generator tests under load, types of fire suppression, safety of occupants). Fire and water are not tested in this quiz.

## Sources
- Read by extracts, with curl's own identity instead of WebFetch: NIST SP 800-53 Rev. 5 (AT-3, CM-6, MP-5, PE-11, PM-6, PS-5, SI-19), SP 800-50 Rev. 1, SP 800-55 Vol. 1, SP 800-171 Rev. 3, SP 800-188, FIPS 199 (2004: principle only). None is marked withdrawn on its page.
- No site refused access. isaca.org and the refused hosts were not opened.

## Deviations
- None on counts or types. No error found in chapter 51 or in the mock-exam questions read.
