# QZ-cisa-55-testing-monitoring-response — end-of-chapter quiz (2026-12-28)

## Result
- 10 `single` questions, English only, `status: draft`. Objectives: 5.5.1 (01, 07), 5.5.2 (03, 06), 5.5.3 (05, 09), 5.5.4 (02, 08), 5.5.5 (04, 10). Difficulty: 1, 1, 2, 2, 2, then 3 five times. Right answers: a 3, b 2, c 3, d 2. Question 02 keeps a fixed order (`shuffle: false`, times of day).
- `check-quiz.ts`: 0 problem, 0 warning. Stems: 70 words at most, question included.
- Compared with the CISA bank and the quizzes present at that time, by the method of `dups.py`: highest score 0.30 (05 / cisa-qz-31-09, a different subject).
- By meaning: 10 is near files-erased-one-after-another (there, cut the power; here, keep it on). 08 is near renamed-files-at-ten-past-two (there, the plan gives no criterion; here, it does and was followed). 09 is near nine-hundred-alerts-a-day (there, adjust a rule; here, the silence itself means nothing). 06 is near account-given-to-the-testers (there, what a test proves; here, how to set it up).

## Rule 19
- Usual auditor's answers are wrong options in four questions: 03 (ask another manager, assess the risk, report), 08 (agreement from management, assess the loss), 09 (assess the risk, more supervision), 10 (leave everything as it is for the specialist).
- 02, 04 and 05 offer times or names that mean nothing without the stem. 06 offers the four combinations of two choices.
- I read the options without the stems myself. This isn't an independent measure, and the two blind tests are still to be run. Most likely to be guessed: 09, 07 and 10.

## Second answer still close (what decides)
- 03: the sales manager's request is reasonable; the signed rules give the decision to the head of operations.
- 06: SP 800-115 says that a covert test isn't meant to find every flaw, because stealth slows it. The stem asks for no stealth, only for no notice to the analysts.
- 07: a second sign-in for the files would also have helped; it isn't offered.
- 08: the stolen files invite a judgement by the result; the question is about the disconnection and the plan.
- 09: a supervisor could force the analysts to look at each alarm; the question asks for the cause.
- 10: "leave it untouched" is the chapter's own advice; the battery, which stops before the specialist arrives, rules it out.

## Professional judgement, no page states the answer (human review)
- 10: RFC 3227 says not to shut down before the collection is complete, and SP 800-86 says that some devices need their power maintained. Neither describes an encrypted laptop on battery. The conclusion is ours.
- 09: SP 800-92 asks for the logging status of the sources to be monitored; the regular signal comes from a product page of learn.microsoft.com (rule 17). The stem and explanations name no product.
- 08: SP 800-61 Rev. 3 supports criteria and procedures for containment. The ten minutes, the hour and the doctor's role are invented.
- 05: SP 800-53 (AU-4, AU-9) supports a separate system and write-once media; the effect of the evening delay is our reasoning.
- 04: SP 800-86 supports an independent third party if a member of the team may be involved. "When to call a specialist" is flagged in `C-cisa-5.md`, but this case rests on that page.
- The other points flagged in `C-cisa-5.md` for chapter 55 (payment fraud with two approvers, provider contract, alterable against short log, first action after finding an intrusion, incident figures) and the order between memory and network connections aren't used.

## Sources
- Read by extracts, with curl's own identity instead of WebFetch: NIST SP 800-53 Rev. 5, 800-61 Rev. 3, 800-86, 800-92, 800-115; RFC 3227; MITRE ATT&CK T1195.002, T1486, M1030; one page of learn.microsoft.com.
- SP 800-86 and SP 800-92 date from 2006; their pages show no withdrawal. No question names a hash algorithm.
- isaca.org and the refused hosts were not opened. No site refused access.
- Organizations, dates and figures are invented.

## Chapter and bank
- No error found in chapter 55 or in the mock-exam questions of 5.5.1 to 5.5.5.
- The chapter says "leave the device untouched". A short note on a running laptop with an encrypted disk and a limited battery would prepare question 10 better.
