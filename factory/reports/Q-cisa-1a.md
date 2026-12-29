# Q-cisa-1a — questions, domain `auditing`, 1.1.1 to 1.2.3 (2026-12-28)

## Result
- 60 `single` questions, English only, `status: draft`: 9 for each of 1.1.1 to 1.1.4, 8 for each of 1.2.1 to 1.2.3.
- Difficulty: 12 easy, 30 medium, 18 hard. Right answers: 15 in each position. The right option is strictly the longest in 12 questions and strictly the shortest in 14.
- `validate.ts --prefix cisa-1a-`: 0 problem. `dups.py` 0.6: 0 pair. At 0.25: 3 pairs, same subject but another decision. No other CISA question existed at that time: batch 1b must be compared later.

## Rule 19
- The usual auditor's answers (more evidence, talk to management first, report it, assess the risk, escalate) are WRONG options in about 25 questions, because the stem says that the step is done, that the committee has decided, or that time has run out. Examples: treasury-audit-confirmed, promotion-remark, sister-left-the-supplier, three-old-keys-explained, advice-with-a-threshold, gap-refused-for-treasury, reserve-for-the-unexpected, revised-plan-just-approved, eleven-unlisted-services, contract-lowers-the-threshold.
- About 15 questions offer names (areas, firms, auditors, months, risks) that mean nothing without the stem.
- I read the options without the stems myself; this is not an independent measure. The keys most likely to be guessed: logs-refused-twice, bonus-and-dismissal, auditors-fill-the-gaps, one-time-outside-review, joint-venture-notice, unknown-programming-language, specialist-falls-ill, five-systems-two-sources, new-risk-fixed-date, sales-figures-scope, lender-wants-an-opinion.

## Second answer still close (what decides)
- water-plant-single-expert: disclosing the role; excluded because two engineers can check the results (SP 800-53, CA-2(1)).
- eleven-unlisted-services: holding the plan back; excluded by the regulator's work that begins on Monday.
- where-to-save-five-days: travel costs; excluded because the controls were not tested.
- sister-left-the-supplier: a cautious manager could replace the auditor; the question asks what the stated rule requires.
- advice-with-a-threshold: some would inform the committee anyway; the threshold it approved decides.
- payroll-provider-no-clause: depends on the report having the same controls and the same period.

## Professional judgement, no page states the answer (human review)
- Content and approval of a charter, engagement letter, escalation of a refusal, types of engagement (operational, integrated, advisory), self-assessment as a source of ownership, multi-year frequencies, reserve of days, choice between training, borrowing and a specialist. The references support the principle only.
- joint-venture-notice: the right to audit comes from the agreement in the stem; SP 800-53A only says that assessors of external systems review the agreements.

## Sources
- Read by extracts, with curl's own identity: PCAOB AS 1000, 1101, 1105, 1201, 1210, 1215, 2101, 2105, 2110, 2201, 2301, 2401, 2601, 2605; NIST SP 800-37 Rev. 2, 800-53 Rev. 5, 800-53A Rev. 5, 800-86, SP 500-153 (1988, principles only). The short addresses of AS 1000 and AS 2101 answer 404; the full ones come from the index of the site.
- The PCAOB standards are written for audits of financial statements. The explanations take the principle; AS 1210 excludes specialists in information technology from its scope, as C-cisa-1 notes.
- isaca.org and the refused hosts were not opened. No site refused access.
- All amounts, scores and organizations are invented; sums checked.

## Deviations
- None on counts or types. One read-only `git status` was run at the end by mistake, although the instructions exclude git commands.
