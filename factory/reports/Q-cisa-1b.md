# Q-cisa-1b — questions, domain `auditing`, 1.2.4 to 1.3.5 (2026-12-28)

## Result
- 48 `single` questions, English only, `status: draft`: 8 for each of 1.2.4 and 1.3.1 to 1.3.5.
- Difficulty: 11 easy, 23 medium, 14 hard. Right answers: 12 in each position. The right option is strictly the longest in 8 questions and strictly the shortest in 12. Average stem with its question: 60 words.
- `validate.ts --prefix cisa-1b-` and `content:validate`: 0 problem. `dups.py` at 0.6: 0 pair among the 108 questions. At 0.25: 17 pairs, read one by one; same subject, another decision.
- Two questions keep a fixed order of options (`shuffle: false`, ascending numbers): three-times-more-requests, overcharges-in-the-year.

## Rule 19
- The usual auditor's answers (more tests, larger sample, talk to management, report it, assess the risk, escalate) are wrong options in 17 questions: two-servers-out-of-nine, limits-kept-in-a-table, approvals-by-a-trainee, last-month-of-the-year, query-run-in-front-of-the-auditor, two-files-not-found, branches-no-longer-approve, changes-during-an-outage, approved-in-the-old-tool, three-times-more-requests, connections-at-night, thirty-servers-not-enrolled, eight-people-who-moved, list-sent-to-the-owner, system-not-yet-in-service, tool-delivered-late, accepted-until-the-end-of-next-year.
- About 20 questions offer names, types or numbers that mean nothing without the stem.
- I read the options without the stems myself, and rewrote six questions after that (half-a-day-left, patch-levels-in-march, face-and-signature, fifty-originals-traced, orders-that-were-cancelled, twenty-five-changes). This is not an independent measure: the target of less than 50 % is not proven. Keys most likely to be guessed: two-files-not-found, changes-during-an-outage, records-open-to-doctors, passwords-replaced-in-april, process-corrected-in-june, tapes-that-left-the-site, accepted-until-the-end-of-next-year.

## Second answer still close (what decides)
- last-month-of-the-year: testing ten cases is more cautious; the audit manual in the stem accepts an inquiry, and AS 2201 (.56) says that inquiry "might" be enough when the risk is low.
- limits-kept-in-a-table: testing the program again is sound too; the question asks for the least work.
- two-servers-out-of-nine: testing the quarterly restores has a value of its own; it can't change the conclusion that is asked for.
- tool-delivered-late, loss-in-three-departments, action-to-close, files-past-their-date: the rule given in the stem decides.
- contract-ended-in-may: the provider's log is not independent; the question is about relevance only.
- system-not-yet-in-service: some would send an alert anyway; the audit rule in the stem sets the condition.
- two-files-not-found: AS 2315 says that such items are "ordinarily" deviations.

## Professional judgement, no page states the answer (human review)
- "Corrective" as a type of control: SP 800-53 CM-6(2) supports the action (restoring settings), not the word. AS 2201 defines preventive and detective only.
- Elements of a finding, treatment of the cause, removal of a finding that proves wrong, management's choice of the solution, embedded audit module, continuous auditing, closing rules for actions. The references support the principle only.
- SP 500-153 (1988) supports test data and early planning of audit tools; it does not describe the embedded module by name.

## Sources
- Read by extracts, with curl's own identity: PCAOB AS 1105, 1201, 1215, 1305, 2201, 2301, 2310, 2315, 2401; NIST SP 800-37 Rev. 2, 800-53 Rev. 5, 800-53A Rev. 5, 800-92, 800-137, SP 500-153. AS 2310 and AS 2401 were read but are not cited.
- The PCAOB standards are written for audits of financial statements; the explanations take the principle.
- isaca.org and the refused hosts were not opened. No site refused access. One address of SP 500-153 that I had guessed answered 404; the right one comes from the NIST page.
- All amounts, dates and organizations are invented; sums and dates checked.

## Deviations
- None on counts or types.
