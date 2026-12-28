# Q-cisa-5a — questions, domain `protection`, 5.1.1 to 5.1.4 and 5.2.1 to 5.2.3 (2026-12-28)

## Result
- 56 `single` questions, English only, `status: draft`: 8 for each of the seven objectives.
- Difficulty: 11 easy, 28 medium, 17 hard. Right answers: 14 in each position. The right option is strictly the longest in 7 questions and strictly the shortest in 10. The stem with its question has about 61 words on average; one exceeds 76 (risk-that-stayed-in-it, 77).
- `validate.ts --prefix cisa-5a-` and `content:validate`: 0 problem. `dups.py` at 0.6: 0 pair among the 500 questions present. At 0.25: the pairs that concern this batch were read; same subject or same form, another decision. Batches 4b and 4c were still being written: compare again when they are complete.
- Five questions keep a fixed order of options (`shuffle: false`): logs-from-392-servers, false-call-of-3-february, last-day-at-work, four-rooms-without-power and fingerprint-reader-with-four-settings.

## Rule 19
- The usual auditor's answers (more tests, larger sample, report it, ask for a confirmation, assess the risk, periodic review) are wrong options in 21 questions: three-launches-against-advice, contractors-and-the-rules-of-2023, routes-added-to-the-file, form-that-opens-on-confidential, contracts-opened-by-two-people, label-tool-in-september, minutes-between-arrival-and-blocking, four-minutes-to-sign-in, code-written-before-may, twelve-technicians-without-a-badge, technician-alone-in-the-server-room, two-lines-in-one-trench, company-name-in-forty-passwords, requests-on-the-telephone-at-night, cancelled-sales-and-the-cashier-role, project-name-in-the-profile, own-orders-refused-by-the-system, copy-program-and-a-former-account, codes-that-owners-confirm, payment-rights-that-came-back, twelve-salaries-that-stopped.
- About half of the questions offer names, dates, settings or levels that mean little without the stem.
- I read the options without the stems myself and rewrote nine questions after that. This is not an independent measure: the target of less than 50 % is not proven. Keys most likely to be guessed: twelve-technicians-without-a-badge, code-written-before-may, requests-on-the-telephone-at-night, codes-that-owners-confirm, two-lines-in-one-trench, group-with-a-second-step, file-passed-from-hand-to-hand, same-rights-as-a-colleague.

## Second answer still close (what decides)
- own-orders-refused-by-the-system: many auditors would report the 14 people; the aim in the stem concerns a person's own orders, and the refusal was tested and in place all year.
- form-that-opens-on-confidential: a lower default level is a real practice; the form would still choose for the user.
- requests-on-the-telephone-at-night: changing the known passwords would also help; it isn't offered as an option.
- twelve-technicians-without-a-badge: walking through without a badge is the usual test; the employees know the auditor.
- payment-rights-that-came-back: a new account is the usual solution; the law in the stem excludes it.
- label-tool-in-september: ranking by risk is a sound start; each owner has about three hours of work and four months.
- equipment-that-nobody-declared: an item may be lost on the site; the list remains the only one that can contain undeclared departures.
- level-above-the-clearance: an attribute-based system could apply the same rule; the uniform rule and the ban on passing access on point to the mandatory model.

## Professional judgement, no page states the answer (human review)
- Rules internal to the invented companies (levels, delays, lists, definition of an incident): the stem states them; the sources support only the principle.
- Direction of a test and choice of the starting list; description of rights in business words; role split for the cashiers; removal of rights when an account is closed: the references support the principle only.
- company-name-in-forty-passwords: SP 800-63B-4 asks to compare the whole password with a list that includes the name of the service and derivatives, not to search for a word inside it. The option says "based on the company's name" for this reason.
- requests-on-the-telephone-at-night: the limit on push notifications is a "should" in SP 800-63B-4.

## Sources
- Read by extracts, with curl's own identity: NIST SP 800-53 Rev. 5, 800-63B-4, 800-50 Rev. 1, 800-55 Vol. 1, 800-60 Vol. 1 Rev. 1, 800-162, 800-37 Rev. 2, 800-12 Rev. 1, FIPS 199, CSWP 29, TN 2276; PCAOB AS 1105 and AS 2315. SP 800-53B: page and search of the document only.
- SP 800-60 Vol. 1 Rev. 1 dates from 2008, FIPS 199 from 2004: principles only. The PCAOB standards are written for audits of financial statements; the explanations take the principle.
- isaca.org and the refused hosts were not opened. No site refused access. One guessed NIST address of TN 2276 answered 404; the right one was then found.
- All organizations, dates and amounts are invented; sums and dates checked.

## Deviations
- None on counts or types.
