# G-cisa-03 — CISA, domain `auditing`, second series (2026-12-29)

## Result
- 49 `single` questions, English only, `status: draft`, prefix `cisa-x03-`: 13 for 1.3.2, 12 for each of 1.3.3, 1.3.4 and 1.3.5. None missing.
- Difficulty: 11 easy, 23 medium, 15 hard. Right answers: a 13, b 12, c 12, d 12. The right option is strictly the longest in 7 questions and strictly the shortest in 9. Stems of 70 words at most, tables and lists not counted.
- `validate.ts` and `content:validate`: 0 problem. `dups.py` 0.6: 0 pair. At 0.25, the pairs were compared by meaning, with the `cisa-x02-` questions too, which were written at the same time. Three drafts were replaced because `cisa-x02-` had the same decision (five-thousand-correct-payments, two-questions-fifty-payments, policy-changed-on-1-july).
- Closest pairs kept: sixty-days-without-protection / 1b-tool-delivered-late (reverse situation: nothing covers the risk); switched-off-for-one-payment / qz-13-08 (same rate, but a deliberate act); two-invoices-lost-in-a-flood / 1b-two-files-not-found (here the missing items can't change the result); from-200-customers-to-40000 / 1b-accepted-until-the-end-of-next-year (here the facts changed); one-sample-for-two-tests / x02-two-questions-fifty-payments (here the size of the sample).

## Sources
- Read by extracts, with curl's own identity: PCAOB AS 1105, 1201, 1215, 1220, 1305, 2201, 2301, 2305, 2315, 2401, 2810, 2901, 2905; NIST SP 800-37 Rev. 2, 800-53A Rev. 5, 800-137, SP 500-153. No site refused access. isaca.org and the refused hosts were not opened.
- The PCAOB standards are written for audits of financial statements; the explanations take the principle.

## Deduced results
- Sums redone with a script: approval-and-comparison (7), fifty-thousand-left-to-explain (50,000), four-extracts-in-a-table, four-measures-and-their-costs (40,000, 23,000, 7,000 and 26,500 in total).
- four-numbers-that-are-missing: the deletion is deduced from the numbering rule given in the stem.

## Unverified facts
- interest-on-forty-thousand-loans: SP 500-153 (1988) describes a simulation routine; the name "parallel simulation" comes from chapter 13. The option on an embedded audit module has no page in the sources read.

## Answers that rest on judgement (human review)
- four-thousand-below-the-limit: AS 2315 says that the auditor "may" judge the risk too high. The stem adds the smallest sample allowed.
- switched-off-for-one-payment: informing the head of audit before any question to the director is practice; the standard asks for a broader examination.
- a-false-refund-of-sixty: the thresholds of the audit committee, given in the stem, decide.
- a-partner-asks-for-the-report, visitors-register-at-the-reception, one-form-and-five-factories, one-page-for-the-committee: the references support the principle only.
- four-measures-and-their-costs: recommending the measure in proportion to the risk is practice; management remains free to choose.
- training-that-changed-nothing, from-200-customers-to-40000, sixty-days-without-protection, one-morning-for-the-follow-up, ninety-actions-out-of-a-hundred: follow-up practice, supported by SP 800-37 for the principle.
- twenty-two-instead-of-two: AS 2905 concerns facts discovered after the report; it is applied here to a copying error.

## Rule 19
- Usual auditor's answers are wrong options where the stem rules them out: more tests or a larger sample, a new confirmation, a second review, escalation to the board or the audit committee, recording the acceptance.
- I read the options without the stems myself; this is not an independent measure. Most likely to be guessed: customer-files-open-to-the-internet, a-program-that-blocks-invoices, forty-eight-pairs-of-payments, false-invoices-at-the-top, what-the-operator-said, from-200-customers-to-40000.

## Errors found elsewhere
- None.
