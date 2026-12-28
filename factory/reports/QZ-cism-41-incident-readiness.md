# QZ-cism-41-incident-readiness (2026-12-28)

## Result
- 10 `single` questions, English only, `status: draft`. Difficulty 1-1-2-2-2, then 3 x5. Objectives: 4.1.1 (01, 07), 4.1.2 (03, 06), 4.1.3 (05, 08), 4.1.4 (04, 10), 4.1.5 (02, 09). Keys a 3, b 2, c 2, d 3.
- `check-quiz.ts`: 0 problem, 0 warning. Options reread without the stems by the author only: not an independent measure. Probably the easiest to guess: 01, 04, 05.
- No question uses "the condition is met, so act" or "read the delegation rule and name the decider".

## Deciding fact of each question
01 the pharmacy contests the authority of the plan's approver. 02 a time limit is in question; numbers and roles are known. 03 members and deputies were present but busy with their managers' work. 04 only the suspect knows the disk password. 05 the criterion needs a fact proven after six days. 06 the team on duty has no account on the server. 07 the laptop belongs to someone whom the policy does not bind. 08 the entry method is known after five days, the activity within the hour. 09 the facilitator gave the name that the team has to find in real attacks. 10 the source with the longest present retention is the one to extend: the sign-in records have a second copy.

## Close subjects in the bank (other decisions)
- 08 / `cism-4c-purpose-of-category`: why record the type there; on what to base the types here.
- 05 / `cism-4a-everything-is-declared`: sound criteria there, inapplicable criterion here.
- 06 / `cism-4a-round-the-clock-request`: which hours to cover there; hours covered but no access here.
- 10 / `cism-4a-first-log-sources`: which source to collect there, which one to keep longer here.
- 09 / `cism-4a-executives-decide-suspension`: missing participant there, help given by the scenario here.
- Closest pairs by wording (TF-IDF, bank and quizzes): 0.30 (04 / `cism-3c-leaver-downloads-design-files`), 0.27 (10 / `cism-3a-retention-period`); decisions differ.

## For the human reviewer (judgement, no page states the answer)
- 01: "approved by senior management" comes from the chapter. SP 800-61 Rev. 3 lists management commitment, scope and the power to disconnect among policy elements; it names no approver.
- 07: the clause in the access conditions is our reasoning from SP 800-53 (AC-20). Local law may limit such an examination, hence the mention of legal counsel.
- 08: basing categories on the intruder's activity is our reasoning; the example categories of the NCSC mix entry methods and effects.
- 06: 79 words; 09: 81; 10: 95 (four sources). All organizations and figures are invented.

## Sources
- SP 800-61 Rev. 3, SP 800-84 and SP 800-53 Rev. 5 searched by keyword, not read whole; their csrc.nist.gov pages opened with WebFetch. SP 800-53 has a later minor release (5.2.0, August 2025); AU-11 and SC-12(1) were read in the PDF of the 2020 update, AC-2 and AC-20 only in extracts; none was compared with 5.2.0.
- Five NCSC pages (processes, team, technical capabilities, exercise creation, logging) opened with WebFetch, which returns a summary. isaca.org not opened. No refusal of access.

## Chapter 41 and mock-exam questions
- No error found. Two points taught by NCSC and absent from the chapter: recovery keys of encrypted disks (question 04 can be solved from its stem) and a minimum log retention (at least three months on one page, at least six on another; no question depends on it).
