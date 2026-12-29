# G-cism-01 — second series, domain `governance`, 1.1.1 to 1.1.4 (2026-12-29)

## Result
- 56 `single` questions, English only, `status: draft`, prefix `cism-x01-`: 14 for each objective. **None missing.**
- Difficulty: 12 easy, 29 medium, 15 hard (21 / 52 / 27 %). Right answers: 14 for each position. The right option is strictly the longest in 10 questions and strictly the shortest in 14. Stems with their question: 70 words at most, tables not counted.
- `validate.ts --prefix cism-x01-`: 0 problem. `dups.py` 0.6: no pair. At 0.25, the pairs were read, and the stems or answers of the batches x02 to x05 present at that time were compared by meaning. Batches x02 and after weren't finished: compare again once they are.
- Four of these questions keep a fixed order of options (`shuffle: false`): before-the-toy-season, between-six-and-twelve-months, two-hundred-and-fifty-employees, five-towns-one-platform.

## Replaced because of another question
- A company to be sold in ten months: same decision as `cism-x02-campsites-that-stay-separate`.
- A test whose law is repealed: same reason as `cism-x02-law-that-was-withdrawn`.

## Close subject, other decision (to be read by a person)
- a-request-from-a-clients-employee / `cism-x04-patient-data-lent-for-a-study`: the party that entrusts the data decides. There, a new recipient; here, a request from the person concerned.
- a-choice-in-six-weeks / `cism-1a-expert-appetite`: outside view for the board. There, on results; here, help to question management before a choice.
- nobody-but-you-can-read / `cism-qz-11-10`: public promise. There, a promise to change before a new use; here, a sentence that is already false.
- seven-weeks-before-the-meeting / `cism-1b-risk-above-tolerance-owner-first`, `cism-2b-signed-above-the-limit`: the level above decides. Here, the point is how it can decide in time.
- five-towns-one-platform / `cism-2c-lower-appetite-cascade`: same answer ("4 hours"), other reasoning.
- when-a-supplier-creates-the-accounts / `cism-qz-11-04`: accountability stays inside. Here, in a responsibility chart.

## Deduced results
- Recalculated with a script: before-the-toy-season (Mondays, observation from 12 to 25 July 2027), seven-weeks-before-the-meeting (16 February 2027), five-towns-one-platform (average 21.6 hours).
- Worked out by hand: two-hundred-and-fifty-employees (243, 259, 258, 278), two-readings-of-one-duty (26 - 17 = 9 weeks), one-gap-each-quarter, behind-the-ticket-sale, when-client-a-leaves, four-faculties-compared.

## Rewritten after the independent reading without the stems (68 % found, target 65 %)
- one-person-for-two-posts: the outside check already exists; the person lacks time. Right answer: two days a week kept for security. The number of days is ours.
- what-the-weekly-meeting-brought: the review and the test are in place; functions added after the approval escape them.
- callers-who-stay-anonymous: same answer. Blocking numbers, extra lines and a complaint are now ruled out by the promise or by the budget.
- two-lists-of-dependencies: a table with one partner on the wrong list; the options are bare names.
- judged-on-31-december: four objectives with a clear criterion; the data that the chain records decide.
- These five have a new stem and new options, and four a new key: they need a new check with and without the stem. I can't measure the new rate myself.

## Answers that rest on judgement (the references support the principle only)
- 1.1.1: a-door-held-out-of-courtesy (the NCSC page advises other controls when a rule contradicts a desirable norm; the choice of the reception desk is ours), debated-by-the-medical-council, a-firm-of-twelve-people, two-opposing-clients, callers-who-stay-anonymous.
- 1.1.2: every law, regulation, threshold, period and contract clause is invented and stated in the stem. The legal reading is always given by legal counsel in the stem, except in duties-found-after-the-signature and three-periods-for-a-correction (order of precedence written in the contract). A lawyer could reread nobody-but-you-can-read, exempt-but-bound and recorded-calls-and-private-calls.
- 1.1.3: a-director-who-gives-orders, one-seat-out-of-five, two-decisions-that-collide and seven-weeks-before-the-meeting use invented rules of the board. which-one-would-you-choose: the NCSC page says that the security leader advises; that a recommendation is part of the advice is our reasoning.
- 1.1.4: codes-instead-of-readers, a-letter-too-late, a-chief-risk-officer-arrives, what-the-weekly-meeting-brought, one-person-for-two-posts (SP 800-37 warns against conflicts of interest when one person holds several roles: "the priorities may be competing"; the reserved time is our answer), money-moved-in-june (SP 800-53 SA-2 asks for a separate budget line; the committee's agreement is ours).

## Second answer still close (what decides)
- a-door-held-out-of-courtesy: a one-person gate is a real solution; the crates exclude it.
- two-readings-of-one-duty: the strict reading done now also meets the date; the 300,000 decides.
- checked-once-a-week: buying the service applies the rule as written; the cost needs the owner's agreement.
- a-list-made-from-two-files: some companies let the source owners classify; here, marketing orders, funds and uses the list.
- one-rule-out-of-twelve: withdrawing the rule for the subsidiary is lawful; the group wants the fraud risk treated there.
- four-refused-offers: asking the hospitals directly would be as good, so it isn't an option.

## Rule 19
- I read the options without the stems myself; this isn't an independent measure. Most likely to be guessed: one-director-for-the-subject, duties-found-after-the-signature, checked-once-a-week, four-duties-for-an-owner, one-hour-with-legal-counsel.
- Usual careful answers (ask the board, compare the controls, ask internal audit, ask for an outside opinion, a regular report, a training course, a review of the logs) are WRONG options in more than twenty questions.

## Sources
- Read in extracts, with curl's own identity: CSF 2.0; SP 800-39 (2.3, 2.7, 2.8, appendix F); SP 800-37 Rev. 2 (roles, delegation, conflicts of interest); SP 800-53 Rev. 5 (PM-2, PM-3, PM-29, PT-5, SA-2); SP 800-12, 800-122, 800-161 and IR 8286 Rev. 1 by search only; NCSC pages on governance, boards, expertise and culture principles 1, 4, 5 and 6.
- SP 800-55 Vol. 1: page opened, text not read again (reference of judged-on-31-december).
- NIST Privacy Framework 1.1 (CSWP 40, 8 December 2026) is final and replaces version 1.0. Used as a reference in four questions; the landing page on csrc.nist.gov wasn't found (404), so the PDF address is cited.
- No site refused access. Some NIST downloads were slow and had to be started again. isaca.org and the hosts known to refuse weren't opened.

## Errors found elsewhere
- None in chapter 11 or in the 46 existing questions of these objectives.
- Outside this task: chapters and questions that cite the NIST Privacy Framework, if any, should be checked against version 1.1.
- One read-only `git status` was run by mistake at the end, against the "no git" instruction. It changed nothing.
