# QZ-cism-34-third-parties-cloud-ai (2026-12-28)

## Result
- 10 `single` questions, English only, `status: draft`. Difficulty 1-1-2-2-2, then 3 x5. Objectives 3.4.1 to 3.4.5: two each. Keys a 2, b 3, c 3, d 2.
- `check-quiz.ts`: 0 problem, 0 warning. Options reread without the stems by the author only: not an independent measure. Probably the easiest to guess: 06, 08, 09.
- No question uses "the condition is met, so act" or "read the delegation rule and name the decider".

## Deciding fact of each question
01 permanent administrator connection. 02 the task on the tills has ended, although the access was used last week. 03 an option covers the operating system, not the database added. 04 same change for 300 customers on the same day, test version ready two months earlier. 05 the only result that takes effect without a check. 06 the logs show who changed the data, and disappear on Friday. 07 what the contract no longer lets the city change after signature. 08 volume of answers, and an attack from a real customer's address. 09 the general conditions prevail and can change. 10 nobody passes on the alerts.

## Close subjects in the bank (other decisions)
- 03 / `cism-3c-move-to-online-hr-service`: change of service model there; effect of a paid option here.
- 08 / `cism-3c-mail-assistant-with-payments`: number of payments to approve there; limit on the data that can be read here.
- 06 / `cism-4a-logs-after-cloud-move`: access to logs before a move there; last extraction at the end of a contract here.
- `dups.py` logic run at 0.2 on the bank and on all the quizzes present at that moment: no pair on the same decision.

## For the human reviewer (judgement, no page states the answer)
- 07: "first examine what can no longer be changed after signature" is our reasoning; the sources support due diligence and control of subcontractors.
- 09: a precedence clause is a legal matter. SP 800-144 supports the risk of unilateral changes and the legal review, not the clause itself.
- 06: SP 800-144 supports the dependence on the provider for event data; the choice between the four sets is ours.
- 05: the comparison of the four tasks is ours. The AI RMF says only that some systems need human oversight and others may not.
- 06 touches personal data and 08 a leak of personal data: no law is named.
- Stems of 06, 07, 08, 09 and 10 exceed 70 words (about 75 to 95): lists of facts that are needed.

## Sources
- Opened: NCSC (shared responsibility, principle 5, stage 2b, establish control, choosing an MSP) and OWASP (prompt injection) with WebFetch; csrc.nist.gov pages of SP 800-144 and SP 800-161 Rev. 1 (final, no withdrawal notice). SP 800-144, SP 800-161 Rev. 1, AI RMF 1.0 and AI 600-1 searched by keyword, not read whole. No site refused access. isaca.org not opened.
- SP 800-144 dates from 2011: lasting principles only.

## Chapter
- No error found. One nuance: the table of chapter 34 gives the operating system in IaaS to the customer. The NCSC page says that this varies, and that the provider may manage it for the customer. Question 03 relies on a paid option stated in the stem, so it does not depend on this point.
