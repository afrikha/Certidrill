# G-cisa-07 — second series, domain `development`, 3.1.1 to 3.1.5 and 3.2.1 (2026-12-29)

## Result
- 64 `single` questions, English only, `status: draft`, prefix `cisa-x07-`: 10 for 3.1.1, 10 for 3.1.2, 11 for each of 3.1.3, 3.1.4, 3.1.5 and 3.2.1. None missing.
- Difficulty: 14 easy, 31 medium, 19 hard (22 / 48 / 30 %). Right answers: 15 a, 16 b, 18 c, 15 d. The right answer is the longest option in about one question out of five.
- Stems have 70 words at most, without the final question.
- `validate.ts --prefix cisa-x07-`: 0 problem. `dups.py cisa 0.6`: 0 pair of this batch above 0.6 with the same decision (one pair at 0.61, see below). Run at 0.25 too: same subjects, other decisions.
- Seven questions with fixed-order values have `shuffle: false`: one-archive-room-two-projects, running-cost-in-the-annex, two-more-programmers, work-delivered-but-not-invoiced, dinner-orders, thirty-three-agreements, orders-of-one-thousand-or-more. differences-of-a-few-cents keeps the order of the days.

## Closest existing questions (compared by meaning)
- criterion-changed-on-tuesday / 3a stage-three-goes-on (0.61): both speak of a stage and its tests. The first asks which approval proves least (criterion lowered after the result), the second what to do with a stage that must stop.
- one-archive-room-two-projects / qz-31-06: the quiz removes a saving that occurs without the project; here two projects claim the same saving.
- code-deposited-in-january and supplier-bought-by-a-competitor / 3a planning-software-in-a-factory: the existing question chooses the clause; these two test the age of the deposit and the events that release it.
- offers-that-dont-cover-the-same / 3a used-for-three-years: same kind of table, but the reason is a different content, not a different duration.
- claims-in-a-prototype / 3a prototype-with-invented-patients: the reverse situation.
- third-program-for-the-partners / 4.2.1 foreign key question: both end with a rule in the database; there the type of rule is asked, here its place.

## Rule 19
- The usual prudent answer (present the risk again, have it accepted, take it higher, keep a margin, wait for the next review, apply the strict rule) is a WRONG option in: tests-cut-to-two-weeks, two-hours-or-eight, regulator-replies-in-may, claims-in-a-prototype, mail-server-down-before-noon, correction-during-a-leave, place-of-birth, prescriptions-by-fax, branches-with-a-single-employee, directory-expected-in-may.
- About 27 questions offer names, amounts, dates or records that mean little without the stem.
- I read the options without the stems myself and changed two questions. This is not an independent measure. Keys most likely to be guessed: records-of-price-changes, trial-with-the-suppliers-helpers, reason-for-the-visit, fourth-vote-on-the-committee, nurses-who-must-see-the-screens, swapped-digits-in-a-parcel-number, approvals-of-last-march.

## Deduced results (computed with a script)
- Amounts, delays, scores, licenses, payments and rounding limits in: one-archive-room-two-projects, margin-of-error-of-four-estimates, support-that-will-cost-more, running-cost-in-the-annex, two-more-programmers, issue-due-on-19-june, work-delivered-but-not-invoiced, dinner-orders, offers-that-dont-cover-the-same, eight-out-of-ten-for-quality, licenses-for-three-shifts, supplier-closes-after-eight-months, thirty-three-agreements, account-4512-or-4521, differences-of-a-few-cents.

## Answers that rest on judgement (what decides)
- regulator-replies-in-may: signing nothing is more cautious; 20,000 at risk against the time of the design, and the bank wants to open early.
- rival-bought-in-march: moving to the rival's system may be right in the end; nobody has examined it, and the price holds until September.
- tests-cut-to-two-weeks: informing the audit committee could be defended elsewhere; the decision is documented, informed and within the committee's powers.
- support-taken-out-of-the-contract: signing with North is quicker; a lead of two points against a third of the price. Procurement law was not consulted, and the stem names none.
- mail-server-down-before-noon: rests on the exception written in the invented tender rules.
- four-customers-as-references: North is a little smaller and in four countries; it is the only one with experience of the version in several countries.
- claims-in-a-prototype: adding the controls would be ready one month before the replacement.
- four-errors-found-at-the-end: "most likely", from the general rule on late correction in SP 500-153.

## Professional knowledge, no page states the answer (human review)
- Reserve of a project, critical path, cost owed but not invoiced, payment plans, ways of counting licenses, deposit of source code at each version, check digit, rounding tolerance, comparison by date of sale, limit on the lines of a report. The stem gives the facts; the reference supports only the principle.
- SP 800-160 describes the security side of project, requirements and acquisition processes; the questions extend the principle to the whole project, as in the first series.
- SP 500-153 dates from 1988. The factors of ten and one hundred for late corrections are an estimate that it repeats from another author; the explanation says so.

## Sources
- Read by extracts with curl's own identity: SP 500-153, SP 800-53 Rev. 5, SP 800-160 Vol. 1 Rev. 1, SP 800-161 Rev. 1, SP 800-204D; PCAOB AS 1105; OWASP Input Validation Cheat Sheet; PostgreSQL 5.5; learn.microsoft.com (agile, velocity, infrastructure as code, feature flags, extensions, business value, development practices, message sequencing). Stems name no product.
- No site refused access. isaca.org and the refused hosts were not opened. A few guessed addresses (NIST file, Learn pages) answered 404 and are not cited.

## Errors found elsewhere
- None in the questions, quizzes and chapter sections read for these objectives.
