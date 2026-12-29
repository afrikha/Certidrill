# Q-cisa-3a — questions, domain `development`, 3.1.1 to 3.1.5 (2026-12-28)

## Result
- 37 `single` questions, English only, `status: draft`: 8 for 3.1.1, 8 for 3.1.2, 7 for each of 3.1.3, 3.1.4 and 3.1.5.
- Difficulty: 8 easy, 18 medium, 11 hard (22 / 49 / 30 %). Right answers: 8 a, 9 b, 10 c, 10 d. The stem with its question has 26 to 72 words; one exceeds 70.
- `validate.ts --prefix cisa-3a-`: 0 problem. `dups.py cisa 0.6 40`: 0 pair. Run at 0.25 too: pairs share a subject, not a decision.
- Batch 2b was being written at the same time. Its stems on projects and suppliers were compared by meaning. Two of my drafts were too close (money already spent, costs left out of a comparison) and were replaced by gain-that-falls and a new old-data-left-out.
- Four questions keep a fixed order of options (`shuffle: false`): eight-of-twenty-accepted, changes-that-add-up, plan-in-four-versions, requirements-without-proof.

## Rule 19
- The usual auditor's answers (more tests, larger sample, ask again, report higher, assess the risk, have the risk accepted) are wrong options in 13 questions: medicines-traced-by-january, gain-that-falls, stage-three-goes-on, credit-limit-function, spelling-corrected-in-version-4, trace-moved-to-version-2, orders-kept-for-seven-years, question-asked-by-telephone, third-approval-of-an-order, forty-acceptance-tests, rule-switched-off-in-june, program-written-for-another-method, prototype-with-invented-patients.
- About 20 questions offer names, amounts, versions or roles that mean little without the stem.
- I read the options without the stems myself and rewrote five questions. This is not an independent measure: the target of less than 50 % is not proven. Keys most likely to be guessed: number-missing-on-the-form, proposals-without-an-author, credit-limit-function, from-shops-to-telephone, forty-acceptance-tests, program-written-for-another-method.

## Second answer still close (what decides)
- orders-kept-for-seven-years: postponing is more cautious; the system starts empty and deletes nothing for twelve months.
- stage-three-goes-on: assessing the two failures; excluded because the committee has already set the consequence.
- medicines-traced-by-january: assessing the risks again; nothing in the stem calls for it, and the law leaves no choice.
- spelling-corrected-in-version-4: a new signature costs little; the rule asks for it only if the content changes, and the auditor compared the texts.
- question-asked-by-telephone: writing to each bidder costs little too; the option also moves the deadline, and the rule covers new information only.
- planning-software-in-a-factory: an open data format is useful; the factory already holds its data in its own database.
- four-kinds-of-savings: without the returned goods, the project also falls below the limit; a trial supports that figure, and nothing but the supplier's word supports the errors.

## Professional judgement, no page states the answer (human review)
- Rules internal to the invented companies (limits for changes, sponsor's proposals, return of a case to the board, tender rules): the stem states them; the sources support only the principle.
- Risk against issue, reserve of a task, projection of a cost at the present pace: common project vocabulary, explained in the stem or by simple arithmetic.
- Adapting the process rather than the package; launching before a correction that is due later; leaving a throwaway prototype without controls.
- Escrow (listed as unsupported in C-cisa-2): the key is the delivery of the source code if support ends, which SA-4(2) and SA-22 support. The third party is mentioned in the explanation only, as a common practice.
- Customization and supplier viability (also listed there) now have a source: SP 500-153 on modified packages, SP 800-161 Rev. 1 on financial health, years in business and customer base.
- "The auditor recommends launching" or "paying" is an opinion given to management, which decides.

## Sources
- Read by extracts, with curl's own identity: NIST SP 500-153 (1988, principles only), SP 800-53 Rev. 5 (CM-3, SA-3, SA-4, SA-22), SP 800-160 Vol. 1 Rev. 1, SP 800-161 Rev. 1, SP 800-204D, SP 800-218; Microsoft Learn (Scrum, Agile development, branch policies, development practices), without a product name in the stems.
- SP 800-160 describes the security side of project and requirements processes; the questions extend the principle to the whole project.
- PCAOB AS 2201 is cited once (rule-switched-off-in-june) (benchmarking of automated controls, Appendix B), taken as a principle only.
- isaca.org and the refused hosts were not opened. No site refused access. Five guessed addresses answered 404 (two NIST files, one NIST page, two Learn pages); the right NIST address came from csrc.nist.gov.
- All organizations and amounts are invented; sums checked.

## Deviations
- None on counts or types.
