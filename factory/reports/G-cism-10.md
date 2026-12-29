# G-cism-10 — questions, second series, domain `program`, 3.2.4, 3.2.5 and 3.3.1 (2026-12-29)

## Result
- 42 `single` questions, English only, `status: draft`, prefix `cism-x10-`: 14 per objective. **None missing.**
- Difficulty: 9 easy, 21 medium, 12 hard (21 / 50 / 29 %), the same mix in each objective. Right answers: a 10, b 13, c 10, d 9. The right option is strictly the longest in 7 questions (17 %) and strictly the shortest in 11. Stems: 70 words at most, tables and lists not counted.
- `validate.ts` and `content:validate` with the prefix: 0 problem. `dups.py` 0.6: 0 pair. At 0.25, the closest pairs were compared by meaning. Batches x01 to x09 were in the bank at that time, but not x11 (3.3.x) or the later ones: compare again at the end.
- 12 questions keep a fixed order (`shuffle: false`): dates, or options named after the lines of a table or list.

## Dropped because the bank has the decision
- Conflict of duties across two applications (`cism-3a-branch-administrator`); device with a single account (`cism-x09-one-login-for-the-oven`); arrivals announced late (`cism-x08-eighty-people-on-1-june`); privileges granted for a short time, readable names of rights, group chosen by risk (`cism-3b-*`).

## Same subject as another question, other decision (to be read by a person)
- salary-in-an-answer / `cism-3c-search-assistant-reveals-salaries`: here the assistant has rights that are too wide; there it already uses the rights of the person, and the cause is elsewhere. The stem of one gives the answer of the other.
- change-at-three-in-the-morning / `cism-3b-single-setting-deviation`: both end with a change to the approved configuration, for different reasons.
- exercise-without-the-sign-in-service / `cism-qz-32-04`: both concern a reserve account; its dependence here, its password after use there.
- friday-is-the-last-day / `cism-qz-32-04`: which shared secret a leaver knows; there, a secret used once.
- request-to-postpone-a-patch: reads a request; no other question does it.
- result-of-four-reviews / `cism-3b-recertification-quality`: find the doubtful review here, improve the next one there.
- module-for-2000-shop-assistants, session-for-eight-administrators and forty-minutes-not-taken share words with other stems, not the decision.

## Rule 12 (options read without the stems)
- My own reading, after a first count of about 25 of 42 and a rewrite of about 15 questions: about 16 to 19 of 42 (40 to 45 %). This isn't an independent measure, and a reader who hasn't written them should do it again.
- Most likely to be guessed: four-groups-in-the-archive, salary-in-an-answer, two-accounts-on-one-laptop, nine-updates-before-the-patch, patched-on-thursday, nine-hours-for-one-decision, definitions-known-by-90-percent, law-firm-opens-its-tool.
- Usual careful answers that are WRONG here: limit the traffic (scanner-with-a-certificate), patch after tests or isolate (last-three-weeks-of-a-server), protect administrators first (one-group-this-month), ask the committee or the owner again (partner-with-a-password), wait for the owner (consultants-stay-until-december), grant a short delay (forty-minutes-not-taken), present the losses avoided (fruit-company-in-august), write the acceptance of the risk (no-interruption-before-summer).

## Second answer still close (what decides)
- consultants-stay-until-december: an extension to Monday, to let the owner decide; excluded by the wording of the approval and by the rule on new approvals.
- scanner-with-a-certificate: traffic limited to the backup server; excluded because that server has the same flaw.
- partner-announces-departures-late: a monthly list; excluded by the partner's repeated delays.
- two-accounts-on-one-laptop: a virtual or remote workstation would also be defensible; it isn't offered.
- patched-on-thursday: the review of the delay is needed too, but later ("NEXT").
- nurses-and-office-examples: the nurse needs time for this, which the stem doesn't mention.

## Answers that rest on judgement, without a page that states them
- 3.2.4: result-of-four-reviews, rights-in-the-buyers-role, one-group-this-month (NCSC would protect administrators and exposed accounts alike; the order comes from the stem), exercise-without-the-sign-in-service (the hardware key).
- 3.2.5: no-interruption-before-summer, two-hundred-invoices-by-hand; last-three-weeks-of-a-server follows an example given by NCSC (system soon to be retired, flaw hard to reach).
- 3.3.1: fruit-company-in-august, drivers-and-lost-ticket-machines, definitions-known-by-90-percent, five-campaigns-in-october. SP 800-50 Rev. 1 and NCSC support the principle, not the cases.
- Rules, powers, limits and figures belong to the invented organizations and are written in the stems. No law is named.

## Deduced results (recalculated with a script)
- budget-of-65000 (all combinations: 400,000 for 65,000); evening-of-20-may (limits 22, 16, 19 and 25 May); six-hundred-new-positions (about 12 and 24 June); offers-for-the-harbor-gates (11, 46, 16 and 28 days). By hand: session-for-eight-administrators, four-formats-tested, result-of-four-reviews.

## Unverified facts
- None used knowingly. NCSC's timescales for updates are not quoted.

## Sources
- Searched and read by extracts: SP 800-40 Rev. 4 (sections 2 and 3), SP 800-50 Rev. 1 (sections 2 to 4), SP 800-53 Rev. 5 (AC-2, AC-5, AC-6, AT-3, CM-3, SI-2), SP 800-128 (3.3). NCSC: 10 Steps (identity, training, vulnerability management) and the six pages of the vulnerability management guidance. SP 800-63B-4 was downloaded but not used.
- No site refused access. Two NCSC addresses that I guessed answered 404 (privileged access management, obsolete products). isaca.org not opened.

## Errors found elsewhere
- None in chapters 32 and 33 (sections of these objectives), nor in the 34 questions already written on them (stems and answers read, not their explanations).
