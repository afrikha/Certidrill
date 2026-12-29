# QZ-cism-42-impact-continuity-recovery (2026-12-28)

## Result
- 10 `single` questions, English only, `status: draft`. Difficulty 1-1-2-2-2, then 3 x5. Objectives 4.2.1 to 4.2.5: two each. Keys a 3, b 3, c 2, d 2.
- `check-quiz.ts`: 0 problem, 0 warning. Options reread without the stems by the author only: not an independent measure. Probably the easiest to guess: 01, 02, 07.
- No question uses "the condition is met, so act" or "read the delegation rule and name the decider".

## Deciding fact of each question
01 no duration in the analysis. 02 only the joint decisions of the department heads are unproven, and no system may stop. 03 the systems and the supply work; the answers given outside conflict. 04 four hours at a time, not in total. 05 the shortage affects the competitors too; ten days are confirmed. 06 the last failover is older than the move of the database. 07 a set can be restored only as a whole. 08 the loss between day 1 and day 3. 09 the exact repair time is known three hours before the last moment to move. 10 the lost data has to be entered again.

## Close subjects in the bank (other decisions)
- 09 / `cism-4b-repair-longer-than-rto` (TF-IDF 0.44): the repair time is known there, so the plan is activated; here it is not known yet, so the decision waits.
- 10 / `cism-4b-rto-from-mtd` (0.46): both add times within the downtime limit; the longest RTO is computed there, here the copy interval turns out to be the way to shorten the outage.
- 05 / `cism-4b-site-ten-days` (0.30): type of site there; purchase of the equipment here.
- 07 / `cism-4b-replica-and-ransomware`: retention there; content of the isolated set here.
- 01 / `cism-4b-bia-versus-risk-ranking`: what the risk assessment adds there; what the impact analysis lacks here.

## For the human reviewer (judgement, no page states the answer)
- 09: SP 800-34 gives the criterion (expected outage longer than the RTO), not the moment of the decision. "Now" stays the closest second answer; the day of lost bookings and the three hours of margin rule it out. **To be checked first.**
- 06: SP 800-34 supports failover for high-impact systems and tests after a significant change; the comparison of the four systems is ours. Booking (14 months) is the second answer.
- 08: the comparison by avoided loss is our reasoning from the cost balance of SP 800-34. It assumes that money is the only harm, as the stem says.
- 07: that a real-time replica also copies the encrypted data comes from the chapter; the two pages cited support the isolated copies and the priority, not this sentence.
- 05: the prices are not given; "stored servers cost less than a mirrored site" is a general rule.
- Stems of 06, 08, 09 and 10 exceed 70 words (80 to 90), and 05 and 07 have 72: figures needed for the answer. 08, 09 and 10 require a short calculation.

## Sources
- SP 800-34 Rev. 1, SP 800-84 and IR 8374 Rev. 1 searched by keyword, not read whole; their csrc.nist.gov pages were opened. NCSC (communications, cloud backups) and Microsoft Learn (reliability targets, disaster recovery, SLA) opened with WebFetch. No site refused access. isaca.org not opened.
- The first edition of NIST IR 8286D is marked as withdrawn on csrc.nist.gov; the updated edition is at `/pubs/ir/8286/d/upd1/final`. Not cited here.

## Chapter
- No error found. One nuance: its exam tip covers a repair time known to exceed the RTO; it does not say what to do while the estimate is uncertain (question 09).
