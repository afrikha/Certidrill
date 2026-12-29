# G-cisa-10 — CISA, domain `operations`, second series, 4.1.5 and 4.2.1 to 4.2.3 (2026-12-29)

## Result
- 52 `single` questions, English only, `status: draft`, prefix `cisa-x10-`: 13 for each of 4.1.5, 4.2.1, 4.2.2 and 4.2.3. None missing.
- Difficulty: 11 easy, 26 medium, 15 hard. Right answers: 13 in each position. The right option is strictly the longest in 7 questions and strictly the shortest in 11. Average stem with its question: 56 words; none exceeds 70 (tables and lists not counted).
- `validate.ts --prefix cisa-x10-`: 0 problem. `dups.py` at 0.6: no pair with this batch. The three nearest questions of the bank were read for each new one.
- Four drafts were replaced because the bank already had the decision (`cisa-3b-orders-delivered-twice`, `cisa-x07-third-program-for-the-partners`, `cisa-5a-prices-typed-by-purchasing`, `cisa-x11-recalculated-from-the-same-entries`). Batches x11 and x13 were still being written, so they must be compared again at the end.
- Three questions keep a fixed order (`shuffle: false`): orders-around-ten-in-the-evening, power-cut-at-fourteen-minutes-past-ten, four-sessions-that-wait.

## Same subject as another question, other decision
- four-nights-without-an-order / `cisa-4b-creator-leaves-on-friday`: the move is done here; the address of the alerts was forgotten.
- lawsuit-ended-in-may / `cisa-4b-emails-almost-three-years-old`: the reverse situation.
- contracts-kept-too-long / `cisa-4b-five-years-after-which-date`: a missing date here, a wrong starting date there.
- orders-around-ten-in-the-evening / `cisa-4a-thirty-orders-at-midnight` and `cisa-x07-sales-after-ten-in-the-evening`.
- error-that-a-rule-lets-through / `cisa-4a-invoices-without-a-customer`: the limit of the rule here, its choice there.
- names-sorted-without-the-amounts / `cisa-4a-account-number-with-one-wrong-digit`: both concern what a total doesn't show.

## Rule 19
- Usual auditor's answers are wrong options where the stem rules them out: ask the owner or counsel again, larger sample, second review, study the risk, correct at the source, train the users, a register with owners.
- The author alone read the options without the stems; this isn't an independent measure. Most likely to be guessed: audit-log-full-on-a-sunday, thirty-orders-without-a-stock-change, forty-thousand-spreadsheets-one-day, screen-changed-on-friday-evening, two-hundred-pairs-of-customers, order-larger-than-the-approval.

## Answers that rest on judgement (human review)
- service-to-be-blocked-tonight: blocking at once is defensible under a strict policy. The stem lets the security team choose the date, and the data are harmless.
- ninety-six-percent-of-right-codes: many auditors would add a suggestion. The question is about the criterion.
- fax-numbers-in-a-customer-file: SI-18 names relevance and deletion for personal data; the order of the choice is ours.
- old-server-destroyed-on-friday, forty-customers-erased-in-october: SP 800-53 supports the principle (retention, deletion of what must go), not the step described.
- orders-with-another-address: design of data; the page on report models supports the idea of history, not the audit conclusion.
- fourteen-entries-overwritten, forty-thousand-spreadsheets-one-day, order-larger-than-the-approval, four-nights-without-an-order: practice; the pages support the principle only.
- one-credit-set-aside: refusing the whole file is common in accounting; the stem asks for the most entries possible.

## Deduced results
- Recalculated with a script: three-more-attempts-then-nothing (last attempts at 10:17, 10:21, 10:26, 10:22 and later), four-differences-under-the-limit (-5, +184, +1, 0), letter-with-an-invoice-attached (2025, 2028, 2030, 2028).
- By reasoning on the documentation, not run: power-cut-at-fourteen-minutes-past-ten, last-two-operators-on-duty, two-programs-ten-times-a-night, four-sessions-that-wait, table-deleted-at-eleven-twenty, dates-from-another-country, two-hundred-prices-corrected-by-script.

## Unverified facts
- exchange-rates-read-in-february: the page on links gives the settings (always, never, by choice). That the last values stay visible is stated in the stem, not taken from the page.
- total-under-a-filtered-list: the page shows that a function can ignore hidden rows; that an ordinary sum counts them is common knowledge.
- loaded-while-it-was-arriving: no page describes a closing line; SI-10 supports the check of the expected structure.
- The PCAOB standards are written for audits of financial statements; the explanations take the principle.

## Sources
- Read by extracts, with curl's own identity: NIST SP 800-53 Rev. 5, SP 800-47 Rev. 1, AI 600-1; PCAOB AS 1105, 2201, 2810; NCSC "Shadow IT"; OWASP Database Security; PostgreSQL 19 documentation; learn.microsoft.com. No product name in the stems.
- No site refused access; two guessed addresses on learn.microsoft.com answered 404 and aren't cited. isaca.org and the refused hosts weren't opened.

## Errors found elsewhere
- None in the questions and chapter sections read.
