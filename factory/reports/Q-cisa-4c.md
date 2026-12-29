# Q-cisa-4c — questions, domain `operations`, 4.4.1 to 4.4.6 (2026-12-28)

## Result
- 48 `single` questions, English only, `status: draft`: 8 for each of 4.4.1 to 4.4.6.
- Difficulty: 10 easy, 24 medium, 14 hard. Right answers: 12 in each position. Average stem with its question: 56 words, 70 at most.
- `validate.ts` and `content:validate` with the prefix: 0 problem. `dups.py` at 0.6: 0 pair among the questions present at the end (4a complete; 4b was still being written, so run it again once 4b is finished). At 0.25: about 24 pairs with this batch, read one by one: same words, another decision. One close pair (0.82, two comparisons of offers) was found and rewritten.
- Three questions keep a fixed order (`shuffle: false`, ascending values): loss-that-speeds-up, twenty-minutes-for-each-hour, eight-working-hours.

## Rule 19
- The usual auditor's answers (confirm again, higher approval, another test, larger sample, assess the risk, record it, escalate) are WRONG options in 17 questions: enrolment-in-september, two-directors-want-to-be-first, three-processes-left-out, on-paper-until-june, forms-kept-for-a-year, moved-in-may-found-in-november, patients-at-the-desk, key-in-the-main-building, price-errors-after-ninety-days, statistics-rebuilt-every-night, ten-minutes-for-an-archive, eight-days-with-an-empty-room, nine-changes-out-of-fourteen, a-real-day-of-payments, password-nobody-can-find, messages-to-real-customers, full-stop-on-a-quiet-sunday.
- About 20 questions offer names, dates or figures that mean little without the stem.
- I read the options without the stems, then rewrote the options of four questions (key-in-the-main-building, orders-that-left-the-paper, patients-at-the-desk, invoices-that-would-not-print). This is not an independent measure: the two blind tests are still to be run. Keys most likely to be guessed: key-in-the-main-building, patients-at-the-desk, nine-changes-out-of-fourteen, messages-to-real-customers, password-nobody-can-find, six-managers-with-new-roles, rooms-rented-to-twelve-companies.

## Second answer still close (what decides)
- moved-in-may-found-in-november, nine-changes-out-of-fourteen: a periodic review is useful too; the policy in the stem asks for the plan or the site to be right at any time.
- statistics-rebuilt-every-night: the policy in the stem decides (backup or recorded exception).
- full-stop-on-a-quiet-sunday: a cautious auditor could ask for more; the stem says that each step has been taken, the risk examined and the date approved.
- on-paper-until-june: supposes that a failure doesn't last longer than the 14 hours stated.
- rooms-rented-to-twelve-companies: other customers could ask for the rooms on the same day for unrelated reasons; the flood is the only event that affects them together.
- key-in-the-main-building: the stem says that no other copy of the key is mentioned.

## Professional judgement, no page states the answer (human review)
- The observer who doesn't help the team (password-nobody-can-find): SP 800-84 supports recording observations, not the auditor's abstention. Already noted in C-cisa-4.
- "A day of payments processed at both sites": SP 800-53 (CP-4) names parallel simulation without defining it. The words "parallel" and "full interruption" are avoided in the options.
- Bringing back the data entered at the recovery site before the return: the Microsoft page on continuity speaks of data written after the failover; the order of the steps is ours.
- An excessive solution as an audit finding (ten-minutes-for-an-archive): SP 800-34 supports the balance of costs, not the finding.
- Participation of users in the exercise (invoices-that-would-not-print): SP 800-34 supports the verification of functions; the role of the users is ours.
- Catch-up time in proportion to the interruption: the principle is in SP 800-34, the calculation is ours.

## Sources
- Read by extracts, with curl's own identity: NIST SP 800-34 Rev. 1, 800-53 Rev. 5 (CP family), 800-84, 800-209; learn.microsoft.com, two pages (business continuity; redundancy, replication and backup), for the principle only: no product is named in the questions. SP 800-34 dates from 2010 and SP 800-84 from 2006; their pages show no withdrawal.
- The NCSC page on ransomware-resistant backups was opened and isn't cited.
- isaca.org and the refused hosts were not opened. No site refused access.
- Organizations, amounts and dates are invented; sums and times checked.

## Deviations
- None on counts or types.
