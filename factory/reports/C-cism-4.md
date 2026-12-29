# C-cism-4 — course report (2026-12-28)

Chapters 41, 42, 43, 44 written in English only, status draft. `check-cert.ts` and `content:validate`: 0 problem on these four chapters. `dups.py`: the bank was empty (0 question), so no stem could be compared.

## References proposed for course.yaml (not edited: not named in the task)
- 41: SP 800-61 Rev. 3 https://csrc.nist.gov/pubs/sp/800/61/r3/final ; SP 800-84 https://csrc.nist.gov/pubs/sp/800/84/final ; NCSC incident response processes https://www.ncsc.gov.uk/collection/incident-management/cyber-incident-response-processes ; NCSC response team https://www.ncsc.gov.uk/collection/incident-management/creating-incident-response-team
- 42: SP 800-34 Rev. 1 https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final ; NCSC ransomware-resistant backups https://www.ncsc.gov.uk/collection/ransomware-resistant-backups/principles-for-ransomware-resistant-cloud-backups
- 43: SP 800-61 Rev. 3 ; SP 800-86 https://csrc.nist.gov/pubs/sp/800/86/final ; SP 800-184 https://csrc.nist.gov/pubs/sp/800/184/final ; NCSC ransom payment guidance https://www.ncsc.gov.uk/guidance/organisations-considering-payment-in-ransomware-incidents
- 44: SP 800-61 Rev. 3 ; NCSC communications https://www.ncsc.gov.uk/guidance/effective-communications-in-a-cyber-incident ; NCSC culture principle 2 https://www.ncsc.gov.uk/collection/cyber-security-culture-principles/principle-2

## Sources
- Read in extracts, not whole. SP 800-61 Rev. 3 was read almost entirely.
- NIST IR 8374 (ransomware) was withdrawn on 11 June 2026 and replaced by IR 8374 Rev. 1 (June 2026): question writers must cite https://csrc.nist.gov/pubs/ir/8374/r1/final.
- The first request to each NCSC, FIRST and csrc.nist.gov page was sent with a browser-like User-Agent, which I should not have done. No site had refused access; later requests used curl's own identity. isaca.org, gao.gov, ffiec.gov, cisa.gov and eur-lex were not opened.
- No legal deadline or article number is given (EU law not readable). Chapter 44 says only that deadlines may be short and belong to legal counsel.

## Based on professional judgement, no page found: to be reviewed by a human
- 41: who approves the plan and the procedures; content of a retainer; insurer conditions.
- 42: typical owner of each plan; reciprocal agreement as a secondary option; "strictest requirement" for shared resources.
- 43: insider case (order of human resources, legal, interview); supplier suspension; "isolate rather than switch off" as a general rule (SP 800-86 warns that disconnecting can also lose data: the chapter says so); limits on observing the attacker beyond the legal advice that SP 800-61 Rev. 3 requires.
- 44: insurer notification, metrics and their interpretation, root cause questioning, page format of the management report.
- The tables "Choosing between two good answers" are our reasoning, not a statement by the exam vendor.

## Deviations
- 41 is the longest chapter, at the top of the length range; it carries many tables.
- SP 800-61 Rev. 3 distinguishes escalation from elevation; the objectives use "escalation" for both. The chapter explains it; questions should avoid making the answer depend on this vocabulary.
