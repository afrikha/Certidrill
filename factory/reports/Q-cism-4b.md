# Q-cism-4b — questions, CISM, domain `incident` (2026-12-28)

## Result
- 45 single questions in `content/cism/questions/incident/cism-4b-*.yaml`, English only, draft: 9 each for 4.2.1 to 4.2.5.
- Difficulty: 10 easy, 22 medium, 13 hard. Correct answers: a 11, b 12, c 11, d 11. The correct option is the longest in 9 questions out of 45, the shortest in 6.
- `factory/validate.ts --prefix cism-4b-`: 45 files, 0 problem.
- `dups.py cism 0.6 40`: 519 questions in the bank, 0 close pair (also 0 involving this batch at 0.4). **4c and 4d were not in the bank yet.** Run it again when they are, above all against 4c (4.3.4 restoring in business order, 4.3.2 evidence).

## Sources read (extracts by search, not whole documents)
SP 800-34 Rev. 1 (chapters 2 to 4, 5.1, appendix D), 800-53 Rev. 5 (CP family), 800-61 Rev. 3, 800-84, 800-184, IR 8286D (February 2025 update), IR 8374 Rev. 1; two NCSC pages on backups; three Microsoft Learn pages (continuity, recovery targets, disaster recovery), used for general principles under rule 17, with no product name in the questions. The references point to the csrc.nist.gov landing pages; the point tested is in the PDF. isaca.org was not opened and no host listed as refused was tried.

## Professional judgement, for the human reviewer
The principle has a source; the choice of the FIRST, NEXT or BEST action is our reasoning:
- `bia-one-hour-claim`: discuss the evidence with the owner before escalating.
- `supplier-slower-than-need`: a workaround until the contract is renewed. The sources require coordination with the provider's plans, not this exact solution.
- `rto-with-paper-procedure`: the RTO of an application may exceed the limit of the process when a proven manual procedure keeps the process running. SP 800-34 says that the RTO is normally shorter than the MTD; the explanation says why the case differs. **To be checked first.**
- `rpo-orders-and-stock`: matching recovery points for linked systems (from data consistency and dependencies in the Microsoft page).
- `rebuild-before-all-clear`: holding the rebuild is right only because the directory is shared and manual procedures hold for two days. SP 800-61 Rev. 3 allows recovery to start during the response.
- `server-kept-as-evidence`: recovery on other equipment. No legal rule is claimed.
- `who-decides-what-continues`: accountability of business management (chapter 42 also calls it the typical owner).
- `network-cut-versus-home-work`: joint solution by the two plan owners.

## Doubts
- SP 800-34 Rev. 1 dates from 2010. Section 3.4.3 gives cold sites telecommunications links, section 5.1.5 says that none are in place. No question depends on it.
- Chapter 42 has examples close to `rto-from-mtd`, `rto-missed-in-test` and `backups-never-restored`: other figures and situations, same principle.
- `cism-2a-backup-never-restored` (2.2.1) has a similar setting to `backups-never-restored` (4.2.5), but another decision (the risk rating).
- All organizations, figures and situations are invented.

## Deviations
None in number, type or prefix. Easy questions: 22 % instead of 20 %.
