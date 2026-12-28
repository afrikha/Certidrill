# QZ-cisa-32-build-test-implement — end-of-chapter quiz (2026-12-28)

## Result
- 10 `single` questions, English only, `status: draft`. Objectives: 3.2.1 (02, 06), 3.2.2 (03, 08), 3.2.3 (01, 09), 3.2.4 (04, 10), 3.2.5 (05, 07). Difficulty: 1, 1, 2, 2, 2, then 3 five times. Right answers: a 3, b 2, c 2, d 3.
- `check-quiz.ts`: 0 problem, 0 warning. Stems 06, 07 and 10 are longer than 70 words (75, 80 and 91, question included).
- The quiz was compared with the bank and the other quizzes with the method of `dups.py`, and the closest pairs were read. Closest: 09 / function-switched-off-in-april (0.42: there, a function to switch on again; here, tests to run first), 04 / account-number-with-one-wrong-digit (0.33: there, a digit changed in an account number; here, two balances exchanged), 10 / return-to-friday-evening (0.33: there, an element missing from the plan; here, the limit applied to figures).
- By meaning, 07 is near faster-claims-promised (2b): there, which figure to use; here, hours saved presented in place of the cost that was promised.
- Two ideas were dropped because the bank has the decision: a limit changed for a few weeks (3a rule-switched-off-in-june) and code changed after its approval (3a code-changed-after-the-approval).

## Rule 19
- Usual auditor's answers are wrong options in 06 (more tests, second check, find the cause), 07 (new measurement), 08 (second approval, scan, list of components), 09 (run the tests first, tell the committee, assess the risk) and 10 (the cautious return, a new count). Also in 03 (search for more cases).
- 01, 02, 04 and 05 offer levels, comparisons or periods that mean little without the stem.
- I read the options without the stems myself; this is not an independent measure, and the two blind tests are still to be run. Most likely to be guessed: 08, 06 and 03, then 09.

## Second answer still close (what decides)
- 01: system testing could show the fault too; the question asks for the first level.
- 03: restricting the network between the two environments would also work; it isn't offered.
- 06: treating the cause; excluded because it is known and the company can't prevent it.
- 07: the hours have a value; excluded because the promise names overtime costs.
- 08: fixing the versions of the components would also work; it isn't offered.
- 09: running the tests before the start; excluded because the function is off by decision of the committee, and the rest was tested in that state.
- 10: return at 1.3%; excluded because 400 of the 650 payments were rightly refused and refunded, which leaves 0.5%.

## Professional judgement, no page states the answer (human review)
- 04: the exchange of two balances comes from the chapter; the page cited supports only checks of completeness and consistency beyond the count.
- 05: same season for the comparison. SP 800-55 supports comparable measures with a fixed reference, not the seasonal reasoning.
- 06: AS 2201 gives the difference between a control that prevents and one that detects; it concerns financial reporting, and only the principle is taken.
- 07: hours saved are not a cost saved. The page cited supports only the comparison with the business case.
- 09 and 10: follow-up of the tests, and a refused payment that isn't a lost one. The pages cited support open issues with an accepted plan, criteria for the decision and a rollback plan.
- Points flagged in `C-cisa-3.md` for this chapter (names of the totals, ranking of the cutover methods, order of the conversion steps, project closure against post-implementation review) are not used.

## Sources
- Read by extracts, with curl's own identity instead of WebFetch: NIST SP 800-53 Rev. 5 (CM-4, SA-11, SI-10), 800-55 Vol. 1, 800-218 (PO.5.1), 800-204D (not cited); PCAOB AS 2201; OWASP Input Validation Cheat Sheet; five pages of learn.microsoft.com on testing, supply chain, migration, evaluation and cutover (rule 17). Some of these describe a product; the stems and explanations name none.
- isaca.org and the refused hosts were not opened. No site refused access. Two guessed addresses on learn.microsoft.com answered 404 and are not cited.
- Organizations, amounts and dates are invented; sums checked.

## Chapter and bank
- No error found in chapter 32 or in the 35 mock-exam questions of 3.2.1 to 3.2.5.
