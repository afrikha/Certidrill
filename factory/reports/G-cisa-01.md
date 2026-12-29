# G-cisa-01 — second series, domain `auditing`, 1.1.1 to 1.1.4 and 1.2.1 (2026-12-29)

## Result
- 61 `single` questions, English only, `status: draft`, prefix `cisa-x01-`: 12 / 12 / 12 / 12 / 13. **None missing.**
- Difficulty: 12 easy, 30 medium, 19 hard. Right answers: 15 / 16 / 15 / 15 by position. The right option is strictly the longest in 10 questions, strictly the shortest in 17. Stems: 70 words at most.
- `validate.ts --prefix cisa-x01-`: 0 problem. `dups.py` 0.6: 0 pair. At 0.25, the pairs were compared by meaning. Two questions were replaced for this reason: one on the choice of a site (close to `cisa-x02-four-sites-one-visit`), one on services unknown to IT (close to `cisa-4b-services-used-at-customers-sites`). Batches written at the same time (x02 and after) must be compared again once complete.

## Deduced results
- Recomputed by script: days-for-the-plan (405), plan-above-130-days (145, then 130; wrong options 135, 141, 135), two-step-filter (14, 18, 12, 13), four-activities-one-score (average 2), fifth-lunch (48, then 60), which-pair-has-the-skills (one possible pair).
- Worked out by hand from the rule in the stem: two-points-for-good-controls (stock 8, treasury 7, personnel 7, travel 5).

## Answers that rest on judgement (human review)
No page states the answer; the reference supports the principle only.
- 1.1.1: subsidiary-never-signed, post-that-no-longer-exists, budget-cut-of-eight-percent, disciplinary-files, two-more-weeks-to-comment. The powers in the charters are invented rules of the stem.
- 1.1.2: fifth-audit-in-a-row and fifth-lunch (invented rules; EI 1000 only covers conflicts of interest in general), link-found-after-the-report.
- 1.1.4: director-in-the-workshop (NCSC page on security culture, not on self-assessment), nine-hundred-shops, invoices-paid-twice-by-mistake, payments-left-to-investigators.
- 1.2.1: four-activities-one-score, order-of-four-audits, each-area-before-2030, system-still-being-built. SP 500-153 (1988) supports the inventory, mandatory audits, two steps and common criteria, not these cases.

## Second answer still close (what decides)
- explanation-and-stock-log: some would go to investigators at once; the stem shows a contradiction, not a sign of fraud.
- control-recommended-last-year: a cautious manager would change the auditor; the question asks what the stated rule requires.
- committee-that-no-longer-meets: the chief executive should also know; the decision exceeds this person's powers.
- former-head-of-it-audit: the team would also be a problem if it had worked for the former head; it arrived after the move.
- same-causes-in-eight-applications: depends on the change of methods since last year, stated in the stem.
- first-cloud-audit-in-three-weeks: a permanent outside firm is defensible elsewhere; the committee's wish excludes it.

## Rule 19
- I read the options without the stems myself; this is not an independent measure. Most likely to be guessed: letter-narrower-than-agreed, internal-auditors-lent-to-a-firm, ten-tests-repeated, finding-removed-by-the-manager, two-similar-warehouses, link-found-after-the-report, program-lent-to-finance.
- Escalating, reporting a limit, disclosing, testing more or waiting for the committee are WRONG options in more than twenty questions.

## Unverified or limited facts
- The PCAOB texts concern financial audits of companies. Explanations take the principle and don't present them as rules for IS auditors. AS 1210 excludes specialists in information technology from its scope (AS 1201 applies), as earlier reports note.
- ET Section 101 and Rules 3521 and 3525 bind external firms; they are used by analogy for internal auditors in job-offer-during-the-audit, three-weeks-of-tests and former-head-of-it-audit. The page shows a version of two paragraphs effective since 15 December 2026: that version was read.
- AT Sections 101 and 201 name the engagements "examination", "review" and "agreed-upon procedures". The questions say "audit", "limited review" and "agreed-upon procedures". Chapter 11 doesn't cover the last two: a line in its table of engagements would help candidates.

## Found elsewhere (not changed)
- `cisa-x03-a-program-that-blocks-invoices` says that audit can test, once finance runs it, a program that audit runs as "its own". If audit also wrote it, this contradicts `cisa-x01-program-lent-to-finance`, where the authors don't examine their own program. The x03 stem should say who wrote the program or who will test it. To be settled by a person.

## Sources
- Read by extracts, with curl's own identity: PCAOB AS 1000, 1105, 1201, 1210, 1220, 1301, 2101, 2201, 2401, 2601, 2605, 2610, AT 101, AT 201, EI 1000, ET 101, Section 3 of the rules; NIST SP 800-37 Rev. 2, 800-53 Rev. 5, 800-53A Rev. 5, 800-86, 800-115, SP 500-153; NCSC, "Developing a positive cyber security culture".
- The short address of AS 1206 answers 404: not used. No site refused access. isaca.org and the hosts known to refuse were not opened.
