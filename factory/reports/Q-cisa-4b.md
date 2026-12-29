# Q-cisa-4b — questions, domain `operations`, 4.2.2 to 4.3.4 (2026-12-28)

## Result
- 54 `single` questions, English only, `status: draft`: 9 for each of 4.2.2, 4.2.3 and 4.3.1 to 4.3.4.
- Difficulty: 12 easy, 27 medium, 15 hard. Right answers: a 13, b 14, c 13, d 14. The right option is strictly the longest in 9 questions and strictly the shortest in 16. Average stem with its question: 66 words (easy: about 60, because several list four cases).
- `validate.ts` and `content:validate` with the prefix: 0 problem. `dups.py` at 0.6: 0 pair among the 396 questions present, 4a included. At 0.25: pairs read in extracts; same words, another decision. Stems compared by meaning with 1a to 3b and with the 54 files of 4a present at the time; three ideas were dropped because 4a already had them (interruptions inside agreed hours, availability seen by the users, search from the production log to the approvals).
- Four questions keep a fixed order (`shuffle: false`, ascending figures or months): interface-that-stopped-on-quiet-nights, two-months-in-a-row, maintenance-announced-three-days-ahead, servers-that-wait-for-a-restart.

## Rule 19
- The usual auditor's answers (assess the risk, ask for a decision again, larger sample, test again, restore first, treat at the source, escalate) are WRONG options in at least 20 questions: emails-almost-three-years-old, partner-refuses-to-check-its-form, two-counts-of-active-customers, plans-readable-for-thirty-years, weights-corrected-by-the-transport-team, services-used-at-customers-sites, files-too-large-for-the-approved-tool, last-forecast-before-march, memory-erased-by-the-restart, two-short-stops-a-year, shops-that-open-on-sundays, three-stops-seen-from-the-office, change-seven-switched-off, limit-raised-in-the-online-store-too, forty-deviations-on-one-port, exception-that-ended-on-30-june, function-switched-off-in-april, patch-that-stopped-the-cash-registers, file-changed-at-ten-past-two, laptops-that-stay-away.
- About 25 questions offer names, dates, figures or steps that mean little without the stem.
- I read the options without the stems and rewrote six questions after that. This is not an independent measure: the two blind tests are still to be run. Keys most likely to be guessed: emails-almost-three-years-old, plans-readable-for-thirty-years, port-opened-for-one-day, waiting-for-the-user, change-seven-switched-off, shops-that-open-on-sundays, laptops-that-stay-away.

## Second answer still close (what decides)
- last-forecast-before-march: training a second person is prudent; one use remains, and the actuary can produce the forecast alone.
- change-seven-switched-off: removing the change is safer; the owner accepts that it stays, switched off.
- two-short-stops-a-year: the owner's authority and the funded replacement decide.
- four-flaws-and-one-night: supposes that the auditor's check on the missing component is right.
- limit-raised-in-the-online-store-too: a recorded approval is the criterion given in the stem.
- elevator-inspections-on-a-laptop: a judgement; two facts have a tested control, the inventory gap can wait.

## Professional judgement, no page states the answer (human review)
- 4.2.2: readable format of an archive (SP 800-53 SI-12 supports retention in general only). SI-18 and PM-22 concern personal data; the explanations say so.
- 4.2.3: faults of spreadsheets (range, typed number), order of approval and sending, card statements as a source. AS 1105, AS 2201 and the NCSC page support the principle only. For the owner of an automated flow and for replacements, the pages describe one product; the stems name none.
- 4.3.1: difference between incident, problem and change management: the learn.microsoft.com pages cover restoration, search for the cause and follow-up, not the word "problem management" (already flagged in C-cisa-3).
- 4.3.2: sum of internal limits, suppliers' conditions, start of the clock. SP 800-35 (2003) is about security services: only the link between service level and need is used.
- 4.3.3: change freeze, conditions for closing a request.

## Sources
- Read by extracts, with curl's own identity: NIST SP 800-35, 800-37 Rev. 2, 800-40 Rev. 4, 800-53 Rev. 5, 800-55 Vol. 1, 800-61 Rev. 3, 800-88 Rev. 2 (not cited), 800-128, SP 500-307; PCAOB AS 1105 and AS 2201; NCSC "Shadow IT"; learn.microsoft.com (rule 17).
- The PCAOB standards are written for audits of financial statements; the principle only is taken.
- Some addresses on learn.microsoft.com that I had guessed answered 404 and are not cited. No site refused access. isaca.org and the refused hosts were not opened.
- Organizations, amounts and dates are invented; sums and dates checked.

## Deviations
- 12 easy questions (22 %) instead of 11. None on counts or types.
