# QZ-cisa-53-network-endpoint-cloud — end-of-chapter quiz (2026-12-28)

## Result
- 10 `single` questions, English only, `status: draft`. Objectives: 5.3.1 (04, 08, 10), 5.3.2 (01, 06), 5.3.3 (03, 07), 5.3.4 (02, 05, 09). Difficulty: 1, 1, 2, 2, 2, then 3 five times. Right answers: a 3, b 3, c 2, d 2.
- `check-quiz.ts`: 0 problem, 0 warning. Stems: 70 words at most, question included.
- The usual auditor's answers are wrong options in 07 (assess the risk again, extend the search), 08 (more tests, approval by the team), 09 (larger sample) and 10 (wait for more evidence): 4 of 10. In 07, the well-known good practice (isolate the device) is wrong too, because it is already done.
- The author alone read the options without the stems. This isn't an independent measure; the two blind tests are still to be run. Keys most likely to be guessed: 03, 06, 08, 09.

## Deciding fact of each question
| Q | Decision | Fact that decides |
| --- | --- | --- |
| 01 | Incident that a VPN prevents | It protects the path, and nothing else has changed |
| 02 | Tests left to the provider's report | The publisher now runs the program: software as a service |
| 03 | Delay to reduce for a lost phone | Reported in ten minutes, order sent on Monday |
| 04 | Part of a rule that is too wide | One server to maintain, forty opened; the addresses change daily |
| 05 | Action undone by the return to a snapshot | Done on the machine, between 1 March and 3 June |
| 06 | Traffic sent through the VPN | Limit of 100; web traffic must be filtered; meetings may go direct (50 + 30 = 80) |
| 07 | Measure for a scanner without patches | The flaw is reached through a USB key; the segment exists already |
| 08 | Criterion for a firewall review | The list of approved flows was copied from the rules |
| 09 | Images scanned at the build | No scan since May; the question is about November |
| 10 | Rule that accepts any connection | The next rule already accepts its only use |

## Close subjects in the bank (other decisions)
- 02 / `cisa-5b-company-program-on-a-platform` and `cisa-qz-41-01`: same principle (shared responsibilities). There, find the service or the patch; here, a change of model and the tests that it moves.
- 03 / `cisa-5b-twenty-lost-phones`: there, conclude on the erasure; here, the delay to shorten.
- 05 / `cisa-5c-ten-old-flaws-each-quarter`: old flaws after a restoration; here, sort four actions by date and by place.
- 06 / `cisa-5b-filter-that-follows-the-laptop`: direct path accepted because the laptop filters the traffic; here, the capacity and the filter at the office decide.
- 09 / `cisa-5b-image-corrected-on-monday`: containers to replace; here, the age of the scan.
- 10 / `cisa-5b-four-rules-from-the-top` and `cisa-5b-rule-used-each-night`: same order of rules; here, the consequence of a removal.
- A draft on laptops unknown to the management tool was dropped: same decision as `cisa-5a-logs-from-392-servers`.

## Second answer still close (what decides)
- 07: a new assessment by the owner; excluded because the owner has asked for a reduction.
- 08: the log of used rules is a useful step; it shows use, not need.
- 09: rebuilding the images would also lead to a new scan; it isn't offered as an option.
- 10: limiting rule 4 to the transfer would be safe too, but rule 5 does this already. A cautious team would wait for the transfer; its success would prove nothing while rule 4 comes first.
- 04: a source "any" is often a finding; the changing addresses and the second factor explain it here.

## Professional judgement, no page states the answer (human review)
- 03: SP 800-124 supports the danger of the time before the erasure, not the choice of the delay.
- 05: SP 800-125 describes the snapshot as a state; the loss of later changes is our deduction.
- 08: independence of the criterion from the item tested. SP 800-41 supports only the list of needed traffic as the starting point.
- 10: SP 800-41 supports the reading of rules in sequence, on many firewalls, and specific rules; the stem states the order that applies.
- 07: MA-3(2) speaks of media with diagnostic and test programs; the question extends it to settings.

## Sources
- Read by extracts, with curl's own identity instead of WebFetch: NIST SP 800-41 Rev. 1, 800-46 Rev. 2, 800-53 Rev. 5, 800-124 Rev. 2, 800-125, 800-144, 800-190; one page of learn.microsoft.com (shared responsibility; rule 17, no product named in the stem). SP 800-41 (2009), 800-125 and 800-144 (2011) are old; their pages show no withdrawal.
- isaca.org and the refused hosts were not opened. No site refused access.
- Organizations, dates and figures are invented; sums checked.

## Chapter and bank
- No error found in chapter 53 or in the 32 mock-exam questions of 5.3.1 to 5.3.4. No question depends on the unverified points of `C-cisa-4.md`, except the usual split of responsibilities, which the Learn page cited confirms, and the order of rules, which SP 800-41 describes.
